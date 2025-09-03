import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { GiPlagueDoctorProfile } from "react-icons/gi";

// file importing
import { localstorageName, port } from "../utils/backendapi";
import { UserContext } from "../contexts/UserContext";
import ButtonLoader from "../helpers/ButtonLoader";

const Login = () => {
  const { getUser } = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const toastOptions = {
    position: "top-right",
    autoClose: 4000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;
    if (email.length < 3 || password.length < 4) {
      toast.error("Invalid Username/Password.", toastOptions);
      return;
    }

    const backendPort = `${port}/api/auth/login`;
    setIsLoading(true);
    try {
      const userData = await fetch(backendPort, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      const result = await userData.json();
      if (!result.success) {
        setIsLoading(false);
        toast.error(result.message, toastOptions);
        return;
      }

      // console.log(result);
      localStorage.setItem(localstorageName, result.authtoken);

      toast.success(result.message, toastOptions);
      setIsLoading(false);
      getUser();
      navigate("/");
    } catch (err) {
      toast.error("Some internal error occured.", toastOptions);
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full  flex items-center justify-center px-4">
      <div className="auth-container relative h-max bg-[#1e1b1b] p-8 rounded-xl w-full max-w-md text-white">
        <div className="flex justify-center -mt-20 mb-3 ">
          <div className="bg-blue-200 rounded-full w-24 h-24 flex items-center justify-center border-4 border-[#380ae0]">
            <GiPlagueDoctorProfile  className="w-12 sm:w-16 h-12 sm:h-16 text-blue-800 relative left-2"/>
          </div>
        </div>
        <h2 className="text-center text-2xl font-semibold mb-2">
          LOGIN
        </h2>
        <form className="space-y-2 " onSubmit={handleSubmit}>
          <label className="text-lg hover:text-green-400 relative top-3 left-2" htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            id="email"
            className="w-full p-3 rounded-md text-gray-100 placeholder-gray-600 border-1 border-gray-500 outline-none"
          />
          <label className="text-lg hover:text-green-400 relative top-3 left-2" htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            required
            id="password"
            className="w-full p-3 rounded-md text-gray-100 border-1 border-gray-500 placeholder-gray-600 outline-none"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-400 hover:bg-blue-500 active:bg-blue-600 text-white text-lg font-bold py-3 rounded-md transition cursor-pointer"
          >
            {isLoading ? <ButtonLoader /> : "Log In"}
          </button>
          <div className="flex items-center mt-2">
            <input type="checkbox" id="remember" className="mr-2" />
            <label htmlFor="remember" className="text-sm">
              Remember me
            </label>
          </div>
        </form>
        {/* <div className="text-center mt-4">
          <a href="#" className="text-sm text-blue-200 hover:underline">
            Forgot password?
          </a>
        </div> */}
        <div className="text-center mt-2">
          <span className="text-sm">Do not have a account? </span>
          <Link
            to={"/signup"}
            className="text-sm font-semibold text-blue-100 hover:text-bule-400 hover:underline"
          >
            CREATE ACCOUNT
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
