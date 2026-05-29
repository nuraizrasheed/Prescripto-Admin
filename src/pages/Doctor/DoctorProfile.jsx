import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";

const DoctorProfile = () => {
  const { getDoctorProfile, updateDoctorProfile } =
    useContext(DoctorContext);

  const [profileData, setProfileData] = useState(null);
  const [image, setImage] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [backup, setBackup] = useState(null);

  // FETCH PROFILE
  const fetchProfile = async () => {
    const data = await getDoctorProfile();
    if (data) {
      setProfileData(data);
      setBackup(data);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ADDRESS CHANGE
  const handleAddressChange = (field, value) => {
    setProfileData((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value,
      },
    }));
  };

  // SAVE
  const handleSave = async () => {
    await updateDoctorProfile(profileData, image);
    setIsEdit(false);
    setImage(false);
    fetchProfile();
  };

  // CANCEL
  const handleCancel = () => {
    setProfileData(backup);
    setIsEdit(false);
    setImage(false);
  };

  if (!profileData) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-400">
        Loading profile...
      </div>
    );
  }

  const inputClass =
    "w-full mt-1 px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:border-blue-500 transition";

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 sm:p-6 lg:p-10">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
            Doctor Profile
          </h1>
          <p className="text-slate-500 mt-1">
            Manage your professional information
          </p>
        </div>

        {!isEdit ? (
          <button
            onClick={() => setIsEdit(true)}
            className="px-6 py-2 rounded-xl bg-blue-600 text-white shadow hover:bg-blue-700"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="px-6 py-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="px-6 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700"
            >
              Save
            </button>
          </div>
        )}
      </div>

      {/* MAIN CARD */}
      <div className="w-full bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">

        {/* HEADER (FIXED - NO OVERLAP) */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 p-6 sm:p-8">

          <div className="flex flex-col sm:flex-row items-center gap-6">

            {/* IMAGE */}
            <label htmlFor="image" className="cursor-pointer">
              <img
                src={
                  image
                    ? URL.createObjectURL(image)
                    : profileData.image
                }
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-gray-200 shadow-lg bg-white"
              />
            </label>

            {isEdit && (
              <input
                type="file"
                id="image"
                hidden
                onChange={(e) => setImage(e.target.files[0])}
              />
            )}

            {/* NAME */}
            <div className="text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {profileData.name}
              </h2>

              <p className="text-blue-100">
                {profileData.speciality}
              </p>
            </div>

          </div>
        </div>

        {/* BODY */}
        <div className="p-5 sm:p-8 lg:p-10 space-y-7">

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {[
              { label: "Name", name: "name" },
              { label: "Speciality", name: "speciality" },
              { label: "Degree", name: "degree" },
              { label: "Experience", name: "experience" },
              { label: "Fees", name: "fees" },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-sm font-medium text-gray-600">
                  {field.label}
                </label>

                <input
                  disabled={!isEdit}
                  name={field.name}
                  value={profileData[field.name] || ""}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            ))}

          </div>

          {/* ABOUT */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              About
            </label>

            <textarea
              disabled={!isEdit}
              name="about"
              rows={4}
              value={profileData.about || ""}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          {/* ADDRESS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="text-sm font-medium text-gray-600">
                Address Line 1
              </label>

              <input
                disabled={!isEdit}
                value={profileData.address?.line1 || ""}
                onChange={(e) =>
                  handleAddressChange("line1", e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Address Line 2
              </label>

              <input
                disabled={!isEdit}
                value={profileData.address?.line2 || ""}
                onChange={(e) =>
                  handleAddressChange("line2", e.target.value)
                }
                className={inputClass}
              />
            </div>

          </div>

          {/* AVAILABLE (FIXED) */}
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">

            <input
              disabled={!isEdit}
              type="checkbox"
              checked={profileData.available}
              onChange={(e) =>
                setProfileData((prev) => ({
                  ...prev,
                  available: e.target.checked,
                }))
              }
              className="w-5 h-5"
            />

            <p className="text-gray-600 font-medium">
              Available for appointments
            </p>

          </div>

        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;