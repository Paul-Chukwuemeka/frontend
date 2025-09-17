"use client";
import Image from "next/image";
import Link from "next/link";
import GoogleIcon from "../../../components/ui/svgs/googleIcon";
import { useState } from "react";

const Page = () => {
  const [isInputActive, setIsInputActive] = useState(false);
  return (
    <div className="h-screen w-full flex p-4">
      <div className="h-full w-full lg:w-1/2">
        <header className="flex items-center gap-1">
          <Image
            width={180}
            height={50}
            src={"/wordmark.png"}
            className="max-lg:w-35 lg:w-55"
            alt="wordmark logo for qwikconnect"
          />
        </header>
        <main className="flex items-center flex-col gap-3 px-10 p-6 mt-10">
          <h2 className="text-5xl max-lg:text-[36px] tracking-tight font-[900]">
            Join QwikConnect
          </h2>
          <p className="font-medium  text-gray-500 text-md ">
            Sign up for free!
          </p>
          <form className="w-full md:max-w-120 flex flex-col gap-4 mt-5">
            <div className={`${isInputActive ? "active" : "email"} relative`}>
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
              disabled
              className="w-full h-13 rounded-2xl disabled:bg-stone-200 disabled:text-gray-400 font-semibold text-lg "
            >
              Continue
            </button>
          </form>
          <p className="text-lg text-gray-500 ">OR</p>
          <button className="w-full cursor-pointer hover:bg-gray-100 md:max-w-120 h-13 border border-gray-300 items-center rounded-xl font-medium text-lg flex justify-center gap-2 ">
            <GoogleIcon width={25} height={25} />
            <span>Sign up with Google</span>
          </button>
          <p className="py-2 font-medium text-gray-500">
            Don't have an account?{" "}
            <Link
              href={"/auth/login"}
              className="text-blue-500 visited:text-purple-500 "
            >
              {" "}
              Log in
            </Link>
          </p>
        </main>
      </div>
      <div className="max-lg:hidden h-full max-lg:w-1/2 border"></div>
    </div>
  );
};

export default Page;
