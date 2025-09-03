// src/pages/ThankYouPage.jsx
import { useEffect, useState } from "react";
import success from "../assets/success.mp4";
import audio from "../assets/success.mp4";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link } from "react-router-dom";

const ThankYouPage = () => {

  useEffect(()=>{
    const timer = setTimeout(() => {
      const audio = new Audio('/success.mp3');
      audio.play();
      console.log("jfhghbgh")
    }, 3000);

    // Cleanup in case the component unmounts before 5s
    return () => clearTimeout(timer);
  },[])

  return (
    <div className="flex flex-col items-center justify-center h-max w-full px-4 text-center">
      <video autoPlay muted playsInline className="mb-5">
        <source src={success} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {/* <img src={paymentgif} alt="successfull" /> */}
      <p className="text-xl mb-2">Thank you for your order.</p>

      <div className="mb-4 text-right">
        <Link
          to={"/"}
          className="flex items-center gap-2 bg-[#2dec60] hover:bg-[#04c738] cursor-pointer active:bg-[#09bd39] rounded-3xl px-4 py-2"
        >
          Go back <FaArrowLeftLong />
        </Link>
      </div>
      {/* {transaction && (
        <div className="mt-4 bg-gray-100 p-4 rounded shadow w-full max-w-md">
          <p>
            <strong>Amount Paid:</strong> ₹{transaction.amount}
          </p>
          <p>
            <strong>Status:</strong> {transaction.status}
          </p>
          <p>
            <strong>Date:</strong> {new Date(transaction.date).toLocaleString()}
          </p>
        </div>
      )} */}
    </div>
  );
};

export default ThankYouPage;
