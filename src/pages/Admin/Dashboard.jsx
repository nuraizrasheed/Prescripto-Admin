
import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import { assets } from "../../assets/assets";
import axios from "axios";

const Dashboard = () => {
  const { aToken, dashData, getDashData, getAllAppointments } =
    useContext(AdminContext);

  const [loadingAI, setLoadingAI] = useState(false);
  const [aiResult, setAiResult] = useState("");

  useEffect(() => {
    if (!aToken) return;

    getDashData();
    getAllAppointments();

    const interval = setInterval(() => {
      getDashData();
      getAllAppointments();
    }, 5000);

    return () => clearInterval(interval);
  }, [aToken]);

  // DATE FORMAT
  const formatDate = (dateStr) => {
    if (!dateStr) return "";

    const months = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ];

    const [day, month, year] = dateStr.split("_");
    return `${day} ${months[Number(month) - 1]} ${year}`;
  };

  // 🧠 AI INSIGHT FUNCTION (READY FOR YOUR BACKEND AI ROUTE)
  const getAIInsight = async () => {
    try {
      setLoadingAI(true);
      setAiResult("");

      const { data } = await axios.get(
        import.meta.env.VITE_BACKEND_URL + "/api/ai/admin-insight",
        {
          headers: {
            Authorization: `Bearer ${aToken}`,
          },
        }
      );

      if (data.success) {
        setAiResult(data.reply);
      } else {
        setAiResult("Failed to load AI insights");
      }
    } catch (error) {
      console.log(error);
      setAiResult("Server error while fetching AI insights");
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        {/* AI BUTTON */}
        <button
          onClick={getAIInsight}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-xl font-semibold transition"
        >
          {loadingAI ? "Analyzing..." : "🧠 AI Insights"}
        </button>
      </div>

      {/* AI RESULT BOX */}
      {aiResult && (
        <div className="bg-purple-50 border border-purple-200 p-4 rounded-xl mb-6 whitespace-pre-line text-sm text-gray-700">
          {aiResult}
        </div>
      )}

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">

        <div className="bg-white p-5 sm:p-6 rounded-xl shadow flex items-center gap-4">
          <img src={assets.doctor_icon} className="w-10 sm:w-12" />
          <div>
            <p className="text-xl sm:text-2xl font-bold">
              {dashData?.doctors || 0}
            </p>
            <p className="text-gray-500 text-sm">Doctors</p>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-xl shadow flex items-center gap-4">
          <img src={assets.appointments_icon} className="w-10 sm:w-12" />
          <div>
            <p className="text-xl sm:text-2xl font-bold">
              {dashData?.appointments || 0}
            </p>
            <p className="text-gray-500 text-sm">Appointments</p>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-xl shadow flex items-center gap-4">
          <img src={assets.patients_icon} className="w-10 sm:w-12" />
          <div>
            <p className="text-xl sm:text-2xl font-bold">
              {dashData?.patients || 0}
            </p>
            <p className="text-gray-500 text-sm">Patients</p>
          </div>
        </div>

      </div>

      {/* LATEST APPOINTMENTS */}
      <div className="mt-8 bg-white p-5 sm:p-6 rounded-xl shadow">

        <h2 className="text-lg font-semibold mb-5">
          Latest Appointments
        </h2>

        <div className="space-y-5">

          {dashData?.latestAppointments?.map((item, index) => (
            <div
              key={index}
              className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b pb-4"
            >

              {/* USERS */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">

                {/* PATIENT */}
                <div className="flex items-center gap-3">
                  <img
                    src={item.userData?.image}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium">
                      {item.userData?.name}
                    </p>
                    <p className="text-xs text-gray-400">Patient</p>
                  </div>
                </div>

                {/* DOCTOR */}
                <div className="flex items-center gap-3">
                  <img
                    src={item.docData?.image}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium">
                      {item.docData?.name}
                    </p>
                    <p className="text-xs text-gray-400">Doctor</p>
                  </div>
                </div>

              </div>

              {/* DATE */}
              <div className="text-sm text-gray-600">
                <p className="font-medium">
                  {formatDate(item.slotDate)}
                </p>
                <p className="text-gray-400">
                  {item.slotTime}
                </p>
              </div>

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

            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Dashboard;




// import React, { useContext, useEffect } from "react";
// import { AdminContext } from "../../context/AdminContext";
// import { assets } from "../../assets/assets";

// const Dashboard = () => {
//   const { aToken, dashData, getDashData, getAllAppointments } = useContext(AdminContext);

//  useEffect(() => {
//   if (!aToken) return;

//   // initial load
//   getDashData();
//   getAllAppointments();

//   // auto refresh every 5 seconds
//   const interval = setInterval(() => {
//     getDashData();
//     getAllAppointments();
//   }, 5000);

//   return () => clearInterval(interval);

// }, [aToken]);

//   // DATE FORMAT: 12 July 2026
//   const formatDate = (dateStr) => {
//     const months = [
//       "January","February","March","April","May","June",
//       "July","August","September","October","November","December"
//     ];

//     const [day, month, year] = dateStr.split("_");
//     return `${day} ${months[Number(month) - 1]} ${year}`;
//   };

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">

//       {/* TITLE */}
//       <h1 className="text-2xl font-bold text-gray-800 mb-6">
//         Admin Dashboard
//       </h1>

//       {/* STATS CARDS */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

//         {/* DOCTORS */}
//         <div className="bg-white p-6 rounded-xl shadow flex items-center gap-4">
//           <img
//             src={assets.doctor_icon}
//             className="w-12 h-12"
//             alt="Doctors"
//           />
//           <div>
//             <p className="text-2xl font-bold text-gray-800">
//               {dashData?.doctors || 0}
//             </p>
//             <p className="text-gray-500">Doctors</p>
//           </div>
//         </div>

//         {/* APPOINTMENTS */}
//         <div className="bg-white p-6 rounded-xl shadow flex items-center gap-4">
//           <img
//             src={assets.appointments_icon}
//             className="w-12 h-12"
//             alt="Appointments"
//           />
//           <div>
//             <p className="text-2xl font-bold text-gray-800">
//               {dashData?.appointments || 0}
//             </p>
//             <p className="text-gray-500">Appointments</p>
//           </div>
//         </div>

//         {/* PATIENTS */}
//         <div className="bg-white p-6 rounded-xl shadow flex items-center gap-4">
//           <img
//             src={assets.patients_icon}
//             className="w-12 h-12"
//             alt="Patients"
//           />
//           <div>
//             <p className="text-2xl font-bold text-gray-800">
//               {dashData?.patients || 0}
//             </p>
//             <p className="text-gray-500">Patients</p>
//           </div>
//         </div>

//       </div>

//       {/* LATEST APPOINTMENTS */}
//       <div className="mt-10 bg-white p-6 rounded-xl shadow">

//         <h2 className="text-lg font-semibold mb-6">
//           Latest Appointments
//         </h2>

//         <div className="space-y-6">

//           {dashData?.latestAppointments?.map((item, index) => (
//             <div
//               key={index}
//               className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4 gap-4"
//             >

//               {/* PATIENT + DOCTOR */}
//               <div className="flex flex-col sm:flex-row sm:items-center gap-6">

//                 {/* PATIENT */}
//                 <div className="flex items-center gap-3">
//                   <img
//                     src={item.userData?.image}
//                     className="w-10 h-10 rounded-full object-cover"
//                     alt="patient"
//                   />
//                   <div>
//                     <p className="font-medium text-gray-800">
//                       {item.userData?.name}
//                     </p>
//                     <p className="text-xs text-gray-400">Patient</p>
//                   </div>
//                 </div>

//                 {/* DOCTOR */}
//                 <div className="flex items-center gap-3">
//                   <img
//                     src={item.docData?.image}
//                     className="w-10 h-10 rounded-full object-cover"
//                     alt="doctor"
//                   />
//                   <div>
//                     <p className="font-medium text-gray-800">
//                       {item.docData?.name}
//                     </p>
//                     <p className="text-xs text-gray-400">Doctor</p>
//                   </div>
//                 </div>

//               </div>

//               {/* DATE & TIME */}
//               <div className="text-sm text-gray-600">
//                 <p className="font-medium">
//                   {formatDate(item.slotDate)}
//                 </p>
//                 <p className="text-gray-400">
//                   {item.slotTime}
//                 </p>
//               </div>

//               {/* STATUS */}
//               <div>
//                 {item.cancelled ? (
//                   <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600">
//                     Cancelled
//                   </span>
//                 ) : item.paymentStatus === "paid" ? (
//                   <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">
//                     Paid
//                   </span>
//                 ) : (
//                   <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
//                     Pending
//                   </span>
//                 )}
//               </div>

//             </div>
//           ))}

//         </div>
//       </div>

//     </div>
//   );
// };

// export default Dashboard;