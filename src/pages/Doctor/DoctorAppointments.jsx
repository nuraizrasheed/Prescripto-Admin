import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";

const DoctorAppointments = () => {
  const {
    dToken,
    appointments,
    getAppointments,
    cancelAppointment,
    completeAppointment,
  } = useContext(DoctorContext);

  // FETCH APPOINTMENTS
  useEffect(() => {
    if (dToken) {
      getAppointments();

      // AUTO REFRESH
      const interval = setInterval(() => {
        getAppointments();
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [dToken]);

  // FORMAT DATE
  const formatDate = (dateStr) => {
    if (!dateStr) return "";

    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    const [day, month, year] = dateStr.split("_");

    return `${day} ${months[Number(month) - 1]} ${year}`;
  };

  // CALCULATE AGE FROM DOB
  const calculateAge = (dob) => {
    if (!dob) return "N/A";

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
      today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] p-6">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1E293B]">
          Doctor Appointments
        </h1>

        <p className="text-sm text-[#64748B] mt-1">
          Manage all patient appointments easily
        </p>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-3xl shadow-sm border border-[#E2E8F0] overflow-hidden">

        {/* HEADER ROW */}
        <div className="grid grid-cols-7 bg-[#F1F5F9] px-6 py-4 text-sm font-semibold text-[#475569]">
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p className="text-center">Action</p>
        </div>

        {/* BODY */}
        <div className="divide-y divide-[#F1F5F9]">

          {[...appointments].reverse().map((item, index) => (
            <div
              key={item._id || index}
              className="grid grid-cols-7 items-center px-6 py-5 hover:bg-[#FAFAFA] transition-all duration-200"
            >

              {/* INDEX */}
              <p className="text-[#64748B] font-medium">
                {index + 1}
              </p>

              {/* PATIENT */}
              <div className="flex items-center gap-3">
                <img
                  src={item.userData?.image}
                  alt=""
                  className="w-11 h-11 rounded-full object-cover border border-gray-200"
                />

                <div>
                  <p className="font-semibold text-[#1E293B]">
                    {item.userData?.name}
                  </p>
                  <p className="text-xs text-[#94A3B8]">Patient</p>
                </div>
              </div>

              {/* PAYMENT STATUS */}
              <div>
                {item.cancelled ? (
                  <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600 font-medium">
                    Cancelled
                  </span>
                ) : item.isCompleted ? (
                  <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700 font-medium">
                    Completed
                  </span>
                ) : item.paymentStatus === "paid" ? (
                  <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
                    Paid
                  </span>
                ) : (
                  <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700 font-medium">
                    Pending
                  </span>
                )}
              </div>

              {/* AGE */}
              <p className="text-[#475569] font-medium">
                {calculateAge(item.userData?.dob)}
              </p>

              {/* DATE & TIME */}
              <div>
                <p className="font-semibold text-[#1E293B]">
                  {formatDate(item.slotDate)}
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">
                  {item.slotTime}
                </p>
              </div>

              {/* FEES */}
              <p className="font-bold text-[#2563EB] text-base">
                ${item.amount}
              </p>

              {/* ACTIONS */}
              <div className="flex items-center justify-center gap-2">

                {item.cancelled ? (
                  <span className="px-3 py-2 text-xs rounded-lg bg-red-50 text-red-600 font-semibold">
                    Cancelled
                  </span>
                ) : item.isCompleted ? (
                  <span className="px-3 py-2 text-xs rounded-lg bg-blue-100 text-blue-700 font-semibold">
                    Completed
                  </span>
                ) : (
                  <>
                    <button
                      onClick={() => completeAppointment(item._id)}
                      className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-all duration-200 shadow-sm"
                    >
                      Complete
                    </button>

                    <button
                      onClick={() => cancelAppointment(item._id)}
                      className="px-4 py-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-white text-xs font-semibold transition-all duration-200 shadow-sm"
                    >
                      Cancel
                    </button>
                  </>
                )}

              </div>

            </div>
          ))}

          {/* EMPTY STATE */}
          {appointments.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-lg font-medium text-gray-400">
                No appointments found
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default DoctorAppointments;