import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="w-full flex justify-center ">
      <div className=" w-full overflow-hidden h-200 mt-20 p-10 max-md:p-4 items-center flex gap-10 max-md:gap-2 lg:gap-30 max-w-[1500px]">
        <div className="flex w-1/2 max-lg:w-3/5 flex-col gap-4 items-start justify-center">
          <h1 className=" text-7xl max-2xl:text-6xl text-white max-md:text-5xl max-md:min-w-80 font-bold">
            Share your <span>World</span>. With just a link.
          </h1>
          <p className="text-3xl text-gray-200 max-md:text-[16px]">
            Share your socials, your work, and your life — all in one link.
          </p>
          <Link href={"/auth/signup"}>
            <button className="cursor-pointer bg-[#EBBC22] md:w-63 w-50 h-14 text-white text-sm   md:h-15 p-4 md:text-lg font-bold rounded-lg">
              Create Your free link{" "}
            </button>
          </Link>
        </div>
        <Image
          src={"/phone_mockup.png"}
          alt="phone Mockup"
          width={300}
          height={700}
          className="lg:w-120 max-md:w-60"
        />
      </div>
    </div>
  );
};

export default Hero;
