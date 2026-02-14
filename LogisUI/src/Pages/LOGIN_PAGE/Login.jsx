import React, { useState } from "react";
import { authAPI } from "../../api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const nav1=useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await authAPI.login({
        username: formData.username,
        password: formData.password
      });

      alert("Login Successful ✅");
      nav1('/gate-in');
      

      console.log(res);

      // Example: store user in localStorage
      localStorage.setItem("user", JSON.stringify(res.user));

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-blue-100 to-blue-300 px-4">

      <div className="w-full max-w-md backdrop-blur-lg bg-white/80 shadow-2xl rounded-3xl p-10 border border-white/40 transition-all duration-300 hover:shadow-blue-300">

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 tracking-wide">
            Welcome to{" "}
            <span className="text-blue-600">ILogis</span>
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Container & Logistics Management
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-100 p-2 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>

          {/* Username */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">
              Login ID
            </label>
            <input
              type="text"
              name="username"
              placeholder="Enter Login ID"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 shadow-sm"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 shadow-sm"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-white transition duration-300 shadow-lg 
              ${loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 hover:scale-105"
              }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <h3 className="mt-6 text-center text-sm text-gray-600">
  Don’t have an account?{" "}
  <a
    href="http://localhost:5173/register"
    className="text-blue-600 font-semibold hover:text-blue-800 hover:underline transition duration-300"
  >
    Click Here
  </a>
</h3>
        {/* Footer */}
        <div className="text-center text-xs text-gray-400 mt-6">
          © 2026 ILogis all rights reserved to Rahul 
        </div>

      </div>
    </div>
  );
};

export default Login;
