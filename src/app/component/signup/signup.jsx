import React, { useEffect, useState } from "react";
import Image from "next/image";
import logo from "../../public/images/profile0.png";
import { Alert, CircularProgress } from "@mui/material";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useUserContext } from "../../context/navigationConstext";

export default function Signup({ error, setAlert, setType,setRefresh }) {
  const [userImage, setUserImage] = useState(null);
  const [loader,setLoader]=useState(false)
  
  const router =useRouter()
// use the cousto useContext data 
const { userContextData, setUserContextData } = useUserContext();



  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    profilePhoto: null,
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      const file = files[0];
      const reader = new FileReader();

      if (file) {
        console.log("file", file);
        const imageUrl = URL.createObjectURL(file);
        // reader.onload = () => {
        //   const base64File = reader.result;
        // };
        setFormData((prev) => ({ ...prev, profilePhoto: file })); // Update form data with base64 string

        setUserImage(imageUrl);
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };




  const handleSubmit = async () => {
    const { name, email, phone, password, confirmPassword, profilePhoto } =
      formData;

    if (!name || !email || !phone || !password || !confirmPassword) {
      setType("warning");
      setAlert("Please fill all fields!");
      return;
    }
    if (!profilePhoto) {
      setType("warning");
      setAlert("Please upload a profile photo!");
      return;
    }
    if (password !== confirmPassword) {
      setType("warning");
      setAlert("Passwords don't match!");
      return;
    }

    const data = {
      name,
      email,
      phone,
      password,
      profilePhoto,
    };

    try {
      setLoader(!loader)
      setRefresh(true)
      console.log("Dataa", data);
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
      const res = await axios.post(`${API_BASE_URL}/rohan/signup`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      const response=res?.data
      console.log("Response", res);
      console.log("Response22", res?.data);
      if (response?.success) {
        
        setType("success");
        console.log("iff ")
        setAlert(response.message);
        setLoader(false)
        setRefresh(false)
        setFormData({
          name: "",
          email: "",
          phone: "",
          password: "",
          confirmPassword: "",
          profilePhoto: "",
        });
        setUserImage("")
        setUserContextData(email);
       router.push("/verify-otp")
      }
     
    } 
    catch (error) {
      setLoader(false)
      console.log("catch",error)
      setType("error");
      setAlert(error.response?.data?.message);
      // setRefresh(false)
    }
    
    
  };

  
  return (
    <>
      <h2>Sign Up</h2>
      <div>
        {/* Display the uploaded image or default logo */}
        <label htmlFor="user-img" className="user-img-container">
          <Image
            src={userImage || logo} // Display user image if available, otherwise fallback to default logo
            alt="User"
            className="user-img"
            width={150}
            height={150}
          />
        </label>
        <input
          type="file"
          id="user-img"
          name="profilePhoto"
          accept="image/*"
          className="user-img-input"
          onChange={handleChange}
          hidden
        />
      </div>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        id="name"
        value={formData.name}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        id="email"
        value={formData.email}
        onChange={handleChange}
      />
      <input
        type="number"
        name="phone"
        placeholder="Mobile Number"
        id="phone"
        value={formData.phone}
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
      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleChange}
      />

      <button onClick={handleSubmit} className="button-form">
        {
          loader ? (
            <CircularProgress  sx={{
              color: "#ffffff", 
              
            }} size={20} />
          ):(
            "Sign up"
          )
        }
      

      </button>
    
    </>
  );
}
