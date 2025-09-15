import React, { useState } from "react";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      navigate("/admin-dashboard"); // ✅ Admin Dashboard route
    } catch (err) {
      console.error(err);
      setError("Invalid email or password.");
    }
  };

  // ✅ Forgot Password
  const handleResetPassword = async () => {
    if (!form.email) return setError("Please enter your registered email.");
    try {
      await sendPasswordResetEmail(auth, form.email);
      alert("Password reset link has been sent to your email.");
    } catch (err) {
      console.error(err);
      setError("This email is not registered.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 shadow-xl rounded-2xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <input
          type="email"
          name="email"
          placeholder="Admin Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-3 p-3 border rounded-lg"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-3 p-3 border rounded-lg"
          required
        />

        <button
          type="submit"
          className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700"
        >
          Login
        </button>

        {/* ✅ Reset Password Button */}
        <button
          type="button"
          onClick={handleResetPassword}
          className="text-red-600 hover:underline mt-3 block mx-auto"
        >
          Forgot Password?
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
