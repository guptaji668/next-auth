import React, { useState } from "react";
import Image from "next/image";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Login({ error, setAlert, setType,setRefresh }) {

  const router =useRouter()
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
  
      setFormData({ ...formData, [name]: value });
    
  };

  const handleSubmit= async()=>{
    if(formData.email==="" || formData.password===""){
      setAlert("Please fill all the fields");
      setType("warning");
      setRefresh(true);
      return;
      }

      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
        const response = await axios.post(`${API_BASE_URL}/rohan/login`, {
          email:formData?.email,
          password:formData?.password

      });
    
        const result = response?.data;
        console.log("result",result)
        if (result.success) {
          setType("success");
          setAlert(result.message);
          console.log("Login successful");
          router.push("/dashboard")
         // Redirect to dashboard
        } 
        else {
          setType("error");
          setAlert(result.message);
          setRefresh(false);
        }
      } catch (error) {
        console.error("Error during login:", error.message);

        // Extract error message from server response
        const errorMessage = error.response?.data?.message || "Something went wrong";
        setType("error");
        setAlert(errorMessage);
        setRefresh(false);
      }
      
 
  }

  return (
    <>
      <h2>Login</h2>

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        id="email"
        value={formData.email}
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        id="password"
        value={formData.password}
        onChange={handleChange}
      />
     

      <button onClick={handleSubmit} className="button-form">Login</button>
    </>
  );
}
