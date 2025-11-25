import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/"); // token yo'q bo'lsa login ga
  }, [navigate]);



  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-indigo-50">
      <h1 className="text-3xl font-bold mb-4">Xush kelibsiz!</h1>

    </div>
  );
}
