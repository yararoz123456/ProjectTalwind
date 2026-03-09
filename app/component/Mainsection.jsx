import React from "react";
import RightAngleSolid from "./icon/iconZawea";
import ZigzagUpIcon from "./icon/iconmstkem";
import { CheckIcon, PlayIcon, UsersIcon } from "@heroicons/react/24/solid";
function Mainsection() {
  return (
    <div className="flex justify-between w-300 m-auto min-h-screen pt-17">
      {/* Content */}
      <div className="">
        <h1 className="font-bold text-7xl w-150">
          We Create <span className="text-blue-600">Digital Success</span> for
          Your Brand{" "}
        </h1>
        <p className="mt-4 text-gray-600 w-lg text-lg">
          We provide integrated marketing solutions that help your company grow
          and increase sales through innovative strategies.
        </p>
        {/* icon dic */}
        <div className="flex gap-5 mt-5">
          <div className="flex gap-2">
            <CheckIcon
              width="25"
              height="25"
              className="rounded-full bg-green-500 text-white p-1"
            />
            <p>10+ Years Experience</p>
          </div>
          <div className="flex gap-2">
            <CheckIcon
              width="25"
              height="25"
              className="rounded-full bg-green-500 text-white p-1"
            />

            <p>+500 Clients</p>
          </div>
          <div className="flex gap-2">
            <CheckIcon
              width="25"
              height="25"
              className="rounded-full bg-green-500 text-white p-1"
            />

            <p>Professional Team</p>
          </div>
        </div>
        {/* button div */}
        <div className="flex gap-3 mt-7">
          <button className="bg-blue-600 hover:shadow-2xl text-white w-64 h-15 rounded-lg cursor-pointer font-medium">Start Your Journey Now</button>
          <button className="bg-white hover:border-blue-500 hover:text-blue-500 text-gray-500 w-64 h-15 border-3 border-gray-300 font-medium rounded-lg flex justify-center items-center gap-1 cursor-pointer">
            <PlayIcon  width={20} height={20} />
            Watch the Video</button>
        </div>
      </div>
      {/* Image */}
      <div className="relative  w-140 rounded-3xl h-100 bg-linear-to-r from-blue-500/50 to-blue-900/50 flex justify-center items-center">
        <RightAngleSolid className="absolute  w-50 h-50  text-white/60" />
        <ZigzagUpIcon className="absolute left-54 top-25 -rotate-22 text-white/60  w-40 h-40" />
        <div className="absolute w-20 h-20 bg-white/20 rounded-full left-110 bottom-70"></div>
        <div className="absolute w-30 h-30 bg-white/20 rounded-full left-7 top-60"></div>
        <div className="bg-white top-85 flex justify-center items-center gap-6 -left-10  absolute w-50 h-20 shadow-[0_0_40px_6px_rgba(0,0,0,0.2)] rounded-lg">
          <UsersIcon  width={40} height={40} className="bg-gray-300 p-1 text-green-600 rounded-full"  />
          <div className="flex flex-col gap-1">
            <p className="text-gray-400">Happy Clients</p>
            <p className="font-bold text-2xl">+500</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mainsection;
