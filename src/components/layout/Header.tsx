import Button from "@/ui/Button";
import Logo from "@/ui/Logo";
import Link from "next/link";
import { FaRegMoon } from "react-icons/fa";
import { FiSun } from "react-icons/fi";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

export default function Header() {
  return (
    <nav className="mt-6 md:mt-[55px] text-2xl mx-4 md:mx-8 lg:mx-[216px] font-bold">
      <ul className="flex flex-col md:flex-row justify-between gap-4 md:gap-2 items-center">
        <li className="w-full md:w-auto flex justify-center md:justify-start">
          <Logo />
        </li>
        <ul className="flex flex-wrap justify-center gap-3 md:gap-6 items-center text-sm md:text-base">
          <li>
            <Link href="">راهکارها</Link>
          </li>
          <li>
            <Link href="" className="flex flex-row-reverse items-center gap-1">
              <span> سرویس ها </span>
              <span>
                <MdOutlineKeyboardArrowDown />
              </span>
            </Link>
          </li>
          <li>
            <Link href="" className="flex flex-row-reverse items-center gap-1">
              <span>منابع</span>{" "}
            </Link>
          </li>
          <li>
            <Link href="">تعرفه</Link>
          </li>
          <li>
            <Link href="">وبلاگ</Link>
          </li>
        </ul>
        <ul className="flex gap-2 items-center">
          <li className="flex flex-row-reverse gap-2 border-[3C0061] px-1 py-1 bg-[#3C0061] items-center rounded-full">
            <FaRegMoon className="h-[20px] md:h-[25px]" />
            <div className="bg-white rounded-full px-1 text-black">
              <FiSun className="h-[20px] md:h-[25px]" />
            </div>
          </li>
          <li className="hidden sm:block">
            <Button type="secondary">ورود به حساب</Button>
          </li>
        </ul>
      </ul>
    </nav>
  );
}
