"use client"
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import logo from "../../public/images/logo.webp";
import Signup from "../../component/signup/signup";
import Login from "../../component/login/login";
import CustomError from "../../component/Error/CustomError";

export default function SignUpHomePage() {
  const [isLogin, setIsLogin] = useState(false);
  const [error, setError] = useState("");
  const [type,setType]=useState("error")
  const [refresh ,setRefresh]=useState(false)
 
  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
  };
  useEffect(()=>{},[refresh])


  return (
    <div>
      <div className={`signup-wrapper ${isLogin ? "show-login" : ""}`}>
        <div className="signup-container">
          <div className={`left-side ${isLogin ? "slide-out" : "slide-in"}`}>
            {error && <CustomError error={error} setError={setError} type={type} />}
            <Image width={150} height={150} alt="img" src={logo} />
            {isLogin ? (
              <>
                <h6>Welcome Back</h6>
                <span>Login to continue!</span>
              </>
            ) : (
              <>
                <h6>Welcome User</h6>
                <span>How are You!</span>
              </>
            )}
            <button onClick={toggleAuthMode} className="button-form">
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </div>
          <div className={`right-side ${isLogin ? "slide-in" : "slide-out"}`}>
            {isLogin ? <Login error={error} setAlert={setError}  setType={setType} setRefresh={setRefresh}/> : <Signup error={error} setAlert={setError}  setType={setType} setRefresh={setRefresh}/>}
          </div>
        </div>
      </div>
    </div>
  );
}
