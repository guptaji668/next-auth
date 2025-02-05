"use client";
import React, { useState } from "react";
import "./otp.scss";
import { MuiOtpInput } from "mui-one-time-password-input";
import { useRouter } from "next/navigation";
import { useUserContext } from "../../context/navigationConstext";
import axios from "axios";
import { CircularProgress } from "@mui/material";

export default function OtpComponent() {
  const [otp, setOtp] = useState("");
  const router =useRouter()
  const [loader,setLoader]=useState(false)
  const {userContextData} = useUserContext()

  const handleChange = (newValue) => {
    setOtp(newValue);
  };
  console.log("usercontext",userContextData)

  const VerifyOTP = async() => {

    try {
      setLoader(!loader)
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
      const respone=await axios.post(`${API_BASE_URL}/rohan/verify-otp`,{
        email:userContextData,
        otp:otp
      }) 
      const result=respone?.data
      console.log("response11",respone.data)
      setLoader(false)

      if(result?.success){
        router.push("/dashboard")
      }

      
      
    } catch (error) {
      console.log("error11",error)
      setLoader(false)
      
    }

  };
  return (
    <div className="otpContainer">
      <div className="inside-img-container">
        <div className="img-otp-container">
          <h1>One Step Away !</h1>
          <span>
            Please enter the 6-digit OTP sent to your registered email !
          </span>
          <MuiOtpInput value={otp} onChange={handleChange} length={6} />

          <button className="verityotp-btn" onClick={VerifyOTP}>
           
            {
          loader ? (
            <CircularProgress  sx={{
              color: "#ffffff", 
              
            }} size={20} />
          ):(
            " Verify OTP"
          )
        }
          </button>
        </div>
      </div>
    </div>
  );
}
