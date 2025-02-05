"use client"
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

function AuthDashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
        const response = await axios.get(`${API_BASE_URL}/rohan/protectedRoute`, { withCredentials: true });
        setUser(response.data.user);
      } catch (err) {
        setError("Unauthorized");
        // router.push("/");
      }
    };

    fetchUser();
  }, [router]);

  if (error) return <p>{error}</p>;
  if (!user) return <p>Loading...</p>;

  return <h1>Welcome, {user.email}</h1>;
}

export default AuthDashboard;
