import React, { useState } from "react";
import { authAPI } from "../../api";

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    userType: "1"
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    let newErrors = {};

    if (!formData.fullName.trim())
      newErrors.fullName = "Full Name is required";

    if (!formData.email.trim())
      newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Enter valid email";

    if (!formData.username.trim())
      newErrors.username = "Username required";

    if (!formData.password)
      newErrors.password = "Password required";
    else if (formData.password.length < 6)
      newErrors.password = "Minimum 6 characters";

    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({});
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);

      const res = await authAPI.register({
        EMPLOYEECODE: "EMP" + Math.floor(Math.random() * 1000),
        LOGINID: formData.username,
        LOGINPASSWORD: formData.password,
        USERNAME: formData.fullName,
        EMAILID: formData.email,
        USERTYPE: formData.userType,
        CREATEDBY: 1
      });

      if (res.success) {
        setSuccess("User Registered Successfully ✅");
        setFormData({
          fullName: "",
          email: "",
          username: "",
          password: "",
          confirmPassword: "",
          userType: "1"
        });
      }

    } catch (err) {
      setErrors({
        api: err.response?.data?.message || "Registration failed"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-blue-100 to-blue-300 px-4">

      <div className="w-full max-w-lg backdrop-blur-lg bg-white/90 shadow-2xl rounded-3xl p-10 border border-white/40">

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Register for <span className="text-blue-600">ILogis</span>
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Logistics Management System
          </p>
        </div>

        {success && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-sm text-center">
            {success}
          </div>
        )}

        {errors.api && (
          <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-lg text-sm text-center">
            {errors.api}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName}</p>}

          <input
            type="text"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}

          <input
            type="text"
            name="username"
            placeholder="Login ID"
            value={formData.username}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.username && <p className="text-red-500 text-xs">{errors.username}</p>}

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3 text-sm text-blue-600 cursor-pointer"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>
          {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs">{errors.confirmPassword}</p>
          )}

          {/* Role Selection */}
          <select
            name="userType"
            value={formData.userType}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="1">Admin</option>
            <option value="2">Gate Operator</option>
            <option value="3">Yard User</option>
            <option value="4">Billing</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-white transition duration-300 shadow-lg
              ${loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 hover:scale-105"
              }`}
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

      </div>
    </div>
  );
}
