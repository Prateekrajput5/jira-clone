import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthLanding({ setIsAuth }) {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    // DEMO LOGIN (no backend)
    setIsAuth(true);

    // REDIRECT TO DASHBOARD
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* LEFT */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-16 py-10">

        <h2 className="text-xl font-bold mb-6">adon</h2>

        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Welcome back, Olivia!
        </h1>

        <p className="text-gray-500 mb-8">
          Please, enter your details
        </p>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border px-4 py-3 rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Enter password"
          className="w-full border px-4 py-3 rounded-lg mb-4"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-3 rounded-lg"
        >
          Login
        </button>
      </div>

      {/* RIGHT */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-orange-300 to-orange-500 flex items-center justify-center">

        <div className="bg-white p-6 rounded-2xl shadow-xl w-[300px]">
          <h2 className="text-2xl font-bold">+84.32%</h2>

          <div className="flex items-end gap-2 mt-6 h-40">
            <div className="w-10 bg-gray-200 h-20 rounded"></div>
            <div className="w-10 bg-gray-300 h-28 rounded"></div>
            <div className="w-10 bg-orange-300 h-32 rounded"></div>
            <div className="w-10 bg-orange-500 h-36 rounded"></div>
          </div>
        </div>

      </div>
    </div>
  );
}