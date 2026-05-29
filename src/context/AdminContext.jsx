import { useState } from "react";
import { createContext } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

export const AdminContext = createContext();

const AdminContextProvider = (props) => {
  const [aToken,setAToken] = useState(localStorage.getItem('aToken')?localStorage.getItem('aToken'):'')
  const [doctors,setDoctors] = useState([])
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState(false)

  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const getAllDoctors = async () =>{
  try {

    const {data} = await axios.post(
      backendUrl + '/api/admin/all-doctors',
      {},
      {
        headers:{
          Authorization: `Bearer ${aToken}`
        }
      }
    )

    if (data.success){
      setDoctors(data.doctors)
      console.log(data.doctors)
    }
    else{
      toast.error(data.message)
    }

  } catch (error) {
    console.log(error)
    toast.error(error.message)
  }
}

//   changeAvailability.   

const changeAvailablity = async (docId) => {

  try {

    const { data } = await axios.post(
      backendUrl + '/api/admin/change-availablity',
      { docId },
      {
        headers: {
          Authorization: `Bearer ${aToken}`
        }
      }
    )

    if(data.success){
      toast.success(data.message)
      getAllDoctors()
    }
    else{
      toast.error(data.message)
    }

  } catch (error) {
    console.log(error)
    toast.error(error.message)
  }

}

const getAllAppointments = async () => {
  try {
    const { data } = await axios.get(
      backendUrl + `/api/admin/appointments?t=${Date.now()}`,
      {
        headers: {
          Authorization: `Bearer ${aToken}`,
        },
      }
    );

    //console.log("ADMIN DATA:", data);

    if (data.success && Array.isArray(data.appointments)) {
      setAppointments([...data.appointments].reverse()); // safer than reverse mutation
    }
  } catch (error) {
    console.log(error);
  }
};

const cancelAppointment = async (appointmentId) => {
  try {

    const { data } = await axios.post(
      backendUrl + "/api/admin/cancel-appointment",
      { appointmentId },
      {
        headers: {
          Authorization: `Bearer ${aToken}`,
        },
      }
    );

    if (data.success) {
      toast.success(data.message);
      getAllAppointments();
    } else {
      toast.error(data.message);
    }

  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};



const getDashData = async () => {

  try {

    const { data } = await axios.get(
      backendUrl + '/api/admin/dashboard',
      {
        headers: {
          Authorization: `Bearer ${aToken}`,
        }
      }
    )

    if (data.success) {

      setDashData(data.dashData)

    } else {

      toast.error(data.message)

    }

  } catch (error) {

    console.log(error)
    toast.error(error.message)

  }

}

  const value = {
    aToken,setAToken,cancelAppointment,dashData,getDashData,
    backendUrl,doctors,getAllDoctors,changeAvailablity,appointments,setAppointments,getAllAppointments
  }

  

  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;