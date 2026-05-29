import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import {
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Wallet,
  CalendarDays,
} from "lucide-react";

const DoctorDashboard = () => {
  const { dToken, getDashboard } = useContext(DoctorContext);

  const [dashboard, setDashboard] = useState(null);

  const formatDate = (dateStr) => {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const [day, month, year] = dateStr.split("_");

  return `${day} ${months[Number(month) - 1]} ${year}`;
};

  // FETCH DASHBOARD
  const fetchDashboard = async () => {
    const data = await getDashboard();

    if (data) {
      setDashboard(data);
    }
  };

  useEffect(() => {
    if (dToken) {
      fetchDashboard();
    }
  }, [dToken]);

  // DASHBOARD CARDS
  const cards = [
    {
      title: "Total Appointments",
      value: dashboard?.totalAppointments || 0,
      icon: Calendar,
      color: "bg-blue-500",
    },
    {
      title: "Completed",
      value: dashboard?.completedAppointments || 0,
      icon: CheckCircle,
      color: "bg-green-500",
    },
    {
      title: "Cancelled",
      value: dashboard?.cancelledAppointments || 0,
      icon: XCircle,
      color: "bg-red-500",
    },
    {
      title: "Pending",
      value: dashboard?.pendingAppointments || 0,
      icon: Clock,
      color: "bg-yellow-500",
    },
    {
      title: "Earnings",
      value: `$${dashboard?.totalEarnings || 0}`,
      icon: Wallet,
      color: "bg-purple-500",
    },
    {
      title: "Today",
      value: dashboard?.todayAppointments || 0,
      icon: CalendarDays,
      color: "bg-indigo-500",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-6">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Doctor Dashboard
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Track appointments, earnings & performance
        </p>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {cards.map((card, i) => {
          const Icon = card.icon;

          return (
            <div
              key={i}
              className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 hover:shadow-lg transition-all duration-300"
            >

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500 font-medium">
                    {card.title}
                  </p>

                  <h2 className="text-3xl font-bold text-slate-800 mt-3">
                    {card.value}
                  </h2>
                </div>

                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md ${card.color}`}
                >
                  <Icon size={24} />
                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* LATEST BOOKINGS */}
      <div className="mt-10 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">

        {/* TOP */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Latest Bookings
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Recent patient appointments
            </p>
          </div>

        </div>

        {/* BOOKINGS */}
        <div className="divide-y divide-slate-100">

          {dashboard?.latestAppointments?.length > 0 ? (

            dashboard.latestAppointments.map((item, index) => (

              <div
                key={index}
                className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-all duration-200"
              >

                {/* LEFT */}
                <div className="flex items-center gap-4">

                  <img
                    src={item.userData?.image}
                    alt=""
                    className="w-12 h-12 rounded-full object-cover border border-slate-200"
                  />

                  <div>

                    <p className="font-semibold text-slate-800">
                      {item.userData?.name}
                    </p>

                    <p className="text-sm text-slate-500 mt-1">
                   {formatDate(item.slotDate)} • {item.slotTime}
                    </p>

                  </div>

                </div>

                {/* RIGHT STATUS */}
                <div>

                  {item.cancelled ? (

                    <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600 font-medium">
                      Cancelled
                    </span>

                  ) : item.isCompleted ? (

                    <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700 font-medium">
                      Completed
                    </span>

                  ) : (

                    <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700 font-medium">
                      Pending
                    </span>

                  )}

                </div>

              </div>

            ))

          ) : (

            <div className="py-14 text-center">

              <p className="text-slate-400 text-lg font-medium">
                No recent bookings
              </p>

            </div>

          )}

        </div>

      </div>

      {/* LOADING */}
      {!dashboard && (
        <div className="mt-10 text-center text-slate-400 text-lg">
          Loading dashboard...
        </div>
      )}

    </div>
  );
};

export default DoctorDashboard;