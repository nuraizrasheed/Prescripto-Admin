import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";

const AllAppointments = () => {
  const {
    appointments = [],
    getAllAppointments,
    cancelAppointment,
    aToken,
  } = useContext(AdminContext);

  const formatDate = (dateStr) => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const [day, month, year] = dateStr.split("_");

    return `${day} ${months[Number(month) - 1]} ${year}`;
  };

  useEffect(() => {
    if (!aToken) return;

    getAllAppointments();

    const interval = setInterval(() => {
      getAllAppointments();
    }, 5000);

    return () => clearInterval(interval);
  }, [aToken]);

  return (
    <div className="p-6 w-full bg-gray-50 min-h-screen">
      {/* TITLE */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>

        <p className="text-sm text-gray-500">
          Manage all hospital appointments
        </p>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        {/* HEADER */}
        <div className="grid grid-cols-7 bg-gray-100 p-4 text-sm font-semibold text-gray-600">
          <p>#</p>
          <p>Patient</p>
          <p>Doctor</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Status</p>
          <p>Action</p>
        </div>

        {/* BODY */}
        <div className="divide-y">
          {appointments.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-7 items-center p-4 text-sm hover:bg-gray-50 transition-all"
            >
              {/* INDEX */}
              <p className="text-gray-500 font-medium">{index + 1}</p>

              {/* PATIENT */}
              <div className="flex items-center gap-3">
                <img
                  src={item.userData?.image}
                  alt="patient"
                  className="w-10 h-10 rounded-full object-cover bg-gray-200"
                />

                <div>
                  <p className="font-medium text-gray-800">
                    {item.userData?.name}
                  </p>

                  <p className="text-xs text-gray-400">Patient</p>
                </div>
              </div>

              {/* DOCTOR */}
              <div className="flex items-center gap-3">
                <img
                  src={item.docData?.image}
                  alt="doctor"
                  className="w-10 h-10 rounded-full object-cover bg-gray-200"
                />

                <div>
                  <p className="font-medium text-gray-800">
                    {item.docData?.name}
                  </p>

                  <p className="text-xs text-gray-400">Doctor</p>
                </div>
              </div>

              {/* DATE & TIME */}
              <div>
                <p className="text-gray-700">{formatDate(item.slotDate)}</p>

                <p className="text-xs text-gray-400">{item.slotTime}</p>
              </div>

              {/* FEES */}
              <p className="font-semibold text-green-600">${item.amount}</p>

              {/* STATUS */}
              <div>
                {item.cancelled ? (
                  <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600">
                    Cancelled
                  </span>
                ) : item.paymentStatus === "paid" ? (
                  <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">
                    Paid
                  </span>
                ) : (
                  <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
                    Pending
                  </span>
                )}
              </div>

              {/* ACTION */}
              {/* ACTION */}
              <div>
                {item.cancelled ? (
                  <span className="text-xs text-gray-400">No Action</span>
                ) : item.isCompleted ? (
                  <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">
                    Completed
                  </span>
                ) : (
                  <button
                    onClick={() => cancelAppointment(item._id)}
                    className="px-4 py-2 rounded-lg bg-red-500 text-white text-xs hover:bg-red-600 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllAppointments;
