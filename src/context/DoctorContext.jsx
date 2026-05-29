import { useState } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export const DoctorContext = createContext();

const DoctorContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [dToken, setDToken] = useState(
    localStorage.getItem("dToken") ? localStorage.getItem("dToken") : "",
  );
  const [appointments, setAppointments] = useState([]);

  const getAppointments = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/doctor/appointments",
        {
          headers: {
            Authorization: `Bearer ${dToken}`,
          },
        },
      );

      if (data.success) {
        setAppointments(data.appointments.reverse());
        console.log(data.appointments);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/cancel-appointment",
        { appointmentId },
        {
          headers: {
            Authorization: `Bearer ${dToken}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message);

        getAppointments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const completeAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/complete-appointment",
        { appointmentId },
        {
          headers: {
            Authorization: `Bearer ${dToken}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message);

        getAppointments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

 const getDashboard = async () => {
  try {
    const { data } = await axios.get(
      backendUrl + "/api/doctor/dashboard",
      {
        headers: {
          Authorization: `Bearer ${dToken}`,
        },
      }
    );

    if (data.success) {
      return data.dashboard; // 👈 IMPORTANT
    } else {
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

const getDoctorProfile = async () => {
  try {
    const { data } = await axios.get(
      backendUrl + "/api/doctor/profile",
      {
        headers: {
          Authorization: `Bearer ${dToken}`,
        },
      }
    );

    if (data.success) {
      return data.doctor;
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};

const updateDoctorProfile = async (profileData, image) => {
  try {

    const formData = new FormData();

    formData.append("name", profileData.name);

    formData.append("speciality", profileData.speciality);

    formData.append("degree", profileData.degree);

    formData.append("experience", profileData.experience);

    formData.append("about", profileData.about);

    formData.append("fees", profileData.fees);

    formData.append("available", profileData.available);

    formData.append(
      "address",
      JSON.stringify(profileData.address)
    );

    // IMAGE
    if (image) {
      formData.append("image", image);
    }

    const { data } = await axios.post(
      backendUrl + "/api/doctor/update-profile",
      formData,
      {
        headers: {
          Authorization: `Bearer ${dToken}`,
        },
      }
    );

    if (data.success) {
      toast.success(data.message);
     
      return true;
    } else {
      toast.error(data.message);
      return false;
    }

  } catch (error) {
    console.log(error);
    toast.error(error.message);
    return false;
  }
};
 

  const value = {
    dToken,
    setDToken,
    backendUrl,
    getAppointments,
    setAppointments,
    appointments,
    cancelAppointment,completeAppointment,getDashboard,getDoctorProfile,updateDoctorProfile
  };

  return (
    <DoctorContext.Provider value={value}>
      {props.children}
    </DoctorContext.Provider>
  );
};

export default DoctorContextProvider;
