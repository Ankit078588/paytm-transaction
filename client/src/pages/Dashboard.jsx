import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Dashboard = () => {
  const navigate = useNavigate();

  // Fake auth check (replace with real check later)
  // useEffect(() => {
  //   const user = localStorage.getItem("user"); // or use cookies/token/session
  //   if (!user) {
  //     toast.error("You must be logged in.");

  return (
    <div className="w-full h-screen bg-zinc-100 flex justify-center items-center">
      <div className="bg-white px-10 py-8 rounded-md shadow-md text-center">
        <h1 className="text-3xl font-bold mb-2">Welcome to the Dashboard 🎉</h1>
        <p className="text-gray-600 text-sm">You are successfully signed in.</p>
        <button
          className="mt-5 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
          onClick={() => {
            localStorage.removeItem("user"); // just a placeholder logout
            toast.success("Logged out!");
            navigate("/signin");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
