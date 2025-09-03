import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { GiPlagueDoctorProfile } from "react-icons/gi";

// file importing
import { localstorageName, port } from "../utils/backendapi";
import { UserContext } from "../contexts/UserContext";
import ButtonLoader from "../helpers/ButtonLoader";

const Signup = () => {
  const { getUser } = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);
  // const [showPassword, setShowPassword] = useState(false);
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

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
    const { username, email, password, confirmPassword } = formData;
    if (username.length < 3 || username.length > 12) {
      toast.error(
        "Username length should be minimum 3 & maximum 12.",
        toastOptions
      );
      return;
    }
    if (password.length < 4) {
      toast.error("password length should be atleast 4.", toastOptions);
      return;
    }
    if (password != confirmPassword) {
      toast.error(
        "password and confirmPassword is not matching.",
        toastOptions
      );
      return;
    }
    const backendPort = `${port}/api/auth/signup`;
    setIsLoading(true);
    try {
      const userData = await fetch(backendPort, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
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
      <div className="auth-container relative h-max  bg-[#1e1b1b] mt-3 pt-3 md:pt-8 px-8 pb-4 rounded-xl w-full max-w-md text-white">
        <div className="flex justify-center absolute top-0 left-[50%] translate-[-50%]">
          <div className="bg-blue-200 rounded-full h-20 w-20 md:w-24 md:h-24 flex items-center justify-center border-4 border-[#380ae0]">
            <GiPlagueDoctorProfile  className="w-12 sm:w-16 h-12 sm:h-16 text-blue-800 relative left-2"/>
          </div>
        </div>
        <h2 className="text-center text-xl md:text-2xl font-semibold mt-10 mb-3">
          CREATE ACCOUNT
        </h2>
        <form className="space-y-2" onSubmit={handleSubmit}>
          <label className="text-lg hover:text-green-400 relative top-3 left-2" htmlFor="username">Name</label>
          <input
            type="text"
            placeholder="Your Name"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            id="username"
            className="w-full p-3 rounded-md text-gray-100 placeholder-gray-600 border-1 border-gray-500 outline-none"
          />
          <label className="text-lg hover:text-green-400 relative top-3 left-2" htmlFor="email">Email</label>
          <input
            type="email"
            placeholder="Your Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            id="email"
            className="w-full p-3 rounded-md text-gray-100 placeholder-gray-600 border-1 border-gray-500 outline-none"
          />
          <label className="text-lg hover:text-green-400 relative top-3 left-2" htmlFor="password">Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            id="password"
            className="w-full p-3 rounded-md text-gray-100 border-1 border-gray-500 placeholder-gray-600 outline-none"
          />
          <label className="text-lg hover:text-green-400 relative top-3 left-2" htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your Password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            id="confirmPassword"
            className="w-full p-3 rounded-md text-gray-100 border-1 border-gray-500 placeholder-gray-600 outline-none"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-400 hover:bg-blue-500 active:bg-blue-600 text-white text-md font-bold py-2 mt-1 cursor-pointer rounded-md transition"
          >
            {isLoading ? <ButtonLoader /> : "Sign Up"}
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
          <span className="text-sm">Already Have an account? </span>
          <Link
            to={"/login"}
            className="text-sm font-semibold text-blue-100 hover:text-bule-400 hover:underline"
          >
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
