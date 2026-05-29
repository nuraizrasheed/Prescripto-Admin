import { useState } from "react";
import { createContext } from "react";


export const AppContext = createContext();

const AppContextProvider = (props) => {
  // const [doctors, setDoctors] = useState([])

  //   const getDoctorsData = async () => {
  //   try {
  //     const { data } = await axios.get(backendUrl + "/api/doctor/list");
  //     if (data.success) {
  //       setDoctors(data.doctors);
  //     } else {
  //       toast.error(data.message);
  //     }
  //   } catch (error) {
  //     console.log(error);
  //     toast.error(error.message);
  //   }
  // };

  const value = {
    //getDoctorsData,doctors,

  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;