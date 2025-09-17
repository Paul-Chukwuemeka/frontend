import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <div className="w-11/12 max-sm:h-[60px] h-[70px] items-center flex justify-between p-[15px] rounded-full fixed left-1/2 -translate-x-1/2 top-6 bg-white max-w-5xl m-auto">
      <div className="">
        <Image
          src={"/wordmark.png"}
          alt="QwikConnect Logo"
          width={200}
          height={80}
          className="w-50 max-sm:w-40 aspect-auto"
        />
      </div>
      <div className="flex items-center text-md max-sm:text-xs h-fit w-fit gap-2 max-sm:gap-2 font-semibold ">
        <Link
          href={"/auth/login"}
          className="w-32 max-sm:w-24 max-sm:h-11 h-13 rounded-lg flex text-gray-900 bg-gray-200 items-center justify-center "
        >
          Log in
        </Link>
        <Link
          href={"/auth/signup"}
          className="w-32 max-sm:w-24 max-sm:h-11 h-15 rounded-full flex text-white bg-[#02303F] items-center justify-center"
        >
          Sign up Free
        </Link>
      </div>
    </div>
  );
};

export default Header;
