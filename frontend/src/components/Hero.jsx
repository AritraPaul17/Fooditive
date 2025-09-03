import React, { useState, useEffect, useRef } from "react";
import slider1 from '../assets/slider1.jpg'
import slider2 from '../assets/slider2.jpg'
import slider3 from '../assets/slider3.jpg'

import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const Hero = () => {

  const img1 = useRef()
  const img2 = useRef()
  const img3 = useRef()
  const [prevIndex, setPrevIndex] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(1);
  const [nextIndex, setNextIndex] = useState(2);

  const banners = [slider1, slider2, slider3];

  const goToPrevious = () => {

    setPrevIndex(((prevIndex - 1) + banners.length) % banners.length)

    setCurrentIndex(((currentIndex - 1) + banners.length) % banners.length)

    setNextIndex(((nextIndex - 1) + banners.length) % banners.length)
  };

  const goToNext = () => {
    setPrevIndex((prevIndex + 1) % banners.length)
    setCurrentIndex((currentIndex + 1) % banners.length)
    setNextIndex((nextIndex + 1) % banners.length)
  };

  return (
    <div className="h-[50%] md:h-[70%] p-6 mb-7">
      <div className="h-full w-full relative overflow-hidden">
        <div ref={img1} className="w-1/2 hidden sm:block h-full scale-85 rounded-2xl absolute -left-[26%]">
          <img src={banners[prevIndex]} alt="banner image" className="w-full h-full rounded-4xl brightness-40" />
        </div>
        <div ref={img2} className="sm:w-1/2 w-full h-full scale-x-110 rounded-4xl absolute translate-x-[-50%] left-[50%]">
          <img src={banners[currentIndex]} alt="banner image" className="w-full h-full rounded-4xl brightness-110" />
        </div>
        <div ref={img3} className="w-1/2 hidden sm:block h-full scale-85 rounded-2xl absolute left-[76%]">
          <img src={banners[nextIndex]} alt="banner image" className="w-full h-full rounded-4xl brightness-40" />
        </div>

        {/* left shift button */}
        <button className="absolute left-3 top-1/2 translate-y-[-25%] p-2 backdrop-blur-4xl text-gray-100 text-5xl cursor-pointer "
          onClick={goToPrevious}
        >
          <FaAngleLeft />
        </button>

        {/* right shift button */}
        <button className="absolute right-3 top-1/2 translate-y-[-25%] py-3 px-2 backdrop-blur-4xl text-gray-100 text-5xl cursor-pointer"
          onClick={goToNext}
        >
          <FaAngleRight />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-5">
        {banners.map((image, ind) => {
          return (
            <span
            key={ind}
              className={`px-1.5 py-1 text-sm ${ind===currentIndex ? 'bg-gray-500 scale-120' : 'bg-gray-700'} shadow-2xl font-semibold`}
            >{ind + 1}
            </span>
          )
        })}
      </div>
    </div>
  );
};

export default Hero;
