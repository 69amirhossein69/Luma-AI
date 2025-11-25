import Link from "next/link";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { RiTelegram2Fill } from "react-icons/ri";
import zarin from "../../../public/svgs/zarin.svg";
import namd from "../../../public/svgs/namd.svg";
import empty from "../../../public/svgs/empty.svg";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="border-t border-solid border-transparent bg-[linear-gradient(135deg,#0B0A0D_0%,#160A14_30%,#1A0A10_60%,#0F0A0C_100%)] py-8 md:py-12 [border-image-slice:1_0_0_0] [border-image-source:linear-gradient(90deg,#DA8FFF_0%,#FF6482_50%,#FFB340_100%)]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:gap-12 lg:gap-16 px-4 md:px-6 lg:flex-row">
        {/* Links */}
        <div className="flex flex-col gap-4 md:gap-6">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold whitespace-nowrap">لینک‌های مهم</h3>
          <ul className="flex flex-col gap-2 text-xs md:text-sm leading-6 md:leading-7">
            {[
              "راهکار ها",
              "سرویس ها",
              "منابع",
              "قیمت",
              "وبلاگ",
              "حریم خصوصی",
              "قوانین و مقررات",
            ].map((item) => (
              <li key={item}>
                <Link className="font-semibold hover:text-gray-300" href="">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4 md:gap-6">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold">اطلاعات تماس</h3>
          <div className="flex flex-col gap-2 md:gap-3 text-xs md:text-sm leading-6 md:leading-7">
            <p>
              آدرس دفتر مرکزی : تهران ، خیابان سهروردی شمالی، خیابان کوشش، پلاک
              35، واحد 7
            </p>
            <p>شماره تماس دفتر تهران : 02188511051</p>
            <p>
              آدرس دفتر نرم افزاری : بابلسر ، بلوار پاسداران ، پاسداران 24 ،
              ساختمان ترنم طبقه -1
            </p>
            <p>شماره تماس دفتر بابلسر : 35279771</p>
            <p>ایمیل پشتیبانی : SUPPORT@LUMAI.IR</p>

            <p className="mt-2">شبکه‌های اجتماعی:</p>

            <div className="flex flex-row items-center gap-4 md:gap-5 text-2xl md:text-3xl lg:text-4xl">
              <RiTelegram2Fill />
              <FaXTwitter />
              <FaInstagram />
            </div>
          </div>
        </div>

        {/* Licenses */}
        <div className="flex flex-col gap-4 md:gap-6">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold whitespace-nowrap">مجوزهای رسمی</h3>

          <div className="flex flex-row items-center gap-3 md:gap-4 flex-wrap">
            <Image src={zarin} alt="zarinpal" className="w-auto h-12 md:h-16" />
            <Image src={namd} alt="license" className="w-auto h-12 md:h-16" />
            <Image src={empty} alt="empty" className="w-auto h-12 md:h-16" />
          </div>
        </div>
      </div>

      <p className="mt-8 md:mt-10 text-center font-bold text-[#6C757D] opacity-80 text-xs md:text-sm px-4">
        تمامی حقوق این سایت متعلق به نبیولا است.
      </p>
    </footer>
  );
}
