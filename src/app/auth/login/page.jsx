"use client";
import Image from "next/image";
import Link from "next/link";
import GoogleIcon from "../../../components/ui/svgs/googleIcon";
import { useState } from "react";

const Page = () => {
  const [isInputActive, setIsInputActive] = useState(false);
  return (
    <div className="h-screen w-full flex">
      <div className="h-full w-full lg:w-1/2">
        <main className="flex items-center flex-col gap-3 px-10 p-4 mt-10">
          <div className="flex flex-col items-center gap-1 ">
            <h2 className="text-5xl max-lg:text-[36px] tracking-tight font-[900]">
              Welcome back
            </h2>
            <p className="font-medium  text-gray-500 text-md ">
              Log in to your QwikConnect
            </p>
          </div>
          <form className="w-full md:max-w-120 flex flex-col gap-4 mt-5">
            <div
              className={`after:block after:absolute after:font-medium after:duration-300 ${
                isInputActive ? "after:top-0 after:bg-white after:text-gray-800" : "after:top-1/2 after:text-gray-500 "
              }  after:-translate-y-1/2 after:left-5 after:content-['Email_or_Username'] relative`}
            >
              <input
                type="text"
                className="relative w-full p-2 block bg-gray-100 hover:border focus:bg-white hover:border-gray-200 h-13 rounded-lg "
                onFocus={() => {
                  setIsInputActive(true);
                }}
                onBlur={() => {
                  setIsInputActive(false);
                }}
              />
            </div>
            <button
              className="w-full h-13 hover:bg-secondary rounded-2xl bg-black text-white cursor-pointer hover: font-semibold text-lg "
            >
              Continue
            </button>
          </form>
          <p className="text-lg text-gray-500 ">OR</p>
          <button className="w-full cursor-pointer hover:bg-gray-100 md:max-w-120 h-13 border border-gray-300 items-center rounded-xl font-bold text-md flex justify-center gap-2 ">
            <GoogleIcon width={20} height={20} />
            <span>Continue with Google</span>
          </button>
          <p className="py-2 font-medium text-gray-500">
            Don't have an account?{" "}
            <Link
              href={"/auth/signup"}
              className="text-blue-500 visited:text-purple-500 "
            >
              {" "}
              Sign up
            </Link>
          </p>
        </main>
      </div>
      <div className="max-lg:hidden h-full max-lg:w-1/2 border"></div>
    </div>
  );
};

export default Page;
