"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Bot from "../../public/images/bot.png";
import { IoSettings } from "react-icons/io5";
import { fadeInUp, staggerContainer, staggerItem } from "@/utils/animations";

export default function CTA() {
  return (
    <section className="mt-16 md:mt-24 lg:mt-[168px] flex flex-col items-center px-4">
      <motion.h1
        className="bg-clip-text text-2xl md:text-4xl lg:text-[50px] font-bold text-transparent text-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #DA8FFF 0%, #FF6482 50%, #FFB340 100%)",
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        همکار دیجیتال خود را خلق کنید
      </motion.h1>

      <motion.div
        className="mt-12 md:mt-20 lg:mt-[122px] flex flex-col md:flex-row items-center md:items-end gap-8 md:gap-12 lg:gap-20 w-full max-w-7xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div
          className="relative flex h-[380px] md:h-[434px] w-full md:w-[320px] lg:w-[369px] flex-col items-center justify-center gap-4 md:gap-6 rounded-lg border border-[#343A40] px-6 md:px-8 pt-12 md:pt-16 pb-6 md:pb-8"
          variants={staggerItem}
          whileHover={{ y: -10, transition: { duration: 0.3 } }}
        >
          <div className="absolute top-4 left-4">
            <IoSettings className="text-2xl md:text-3xl text-[#6C757D]" />
          </div>
          <div className="p-4 w-full max-w-[200px]">
            <Image src={Bot} alt="bot" className="w-full h-auto" />
          </div>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-center">دستیار رها اکسچنج</p>
          <p className="text-[#6C757D] text-sm md:text-base text-center">استفاده 24 ساعت اخیر: 15 پیام</p>
        </motion.div>
        <motion.div
          className="relative flex h-[420px] md:h-[480px] lg:h-[514px] w-full md:w-[360px] lg:w-[437px] flex-col items-center justify-center gap-4 md:gap-6 rounded-lg border border-[#343A40] px-6 md:px-8 pt-12 md:pt-16 pb-6 md:pb-8"
          variants={staggerItem}
          whileHover={{ y: -10, scale: 1.05, transition: { duration: 0.3 } }}
        >
          <div className="absolute top-4 left-4">
            <IoSettings className="text-3xl md:text-4xl text-[#6C757D]" />
          </div>
          <div className="p-4 w-full max-w-[220px]">
            <Image src={Bot} alt="bot" className="w-full h-auto" />
          </div>
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-center">دستیار موشن تایم</p>
          <p className="text-[#6C757D] text-sm md:text-base text-center">استفاده 24 ساعت اخیر: 15 پیام</p>
        </motion.div>
        <motion.div
          className="relative flex h-[380px] md:h-[434px] w-full md:w-[320px] lg:w-[369px] flex-col items-center justify-center gap-4 md:gap-6 rounded-lg border border-[#343A40] px-6 md:px-8 pt-12 md:pt-16 pb-6 md:pb-8"
          variants={staggerItem}
          whileHover={{ y: -10, transition: { duration: 0.3 } }}
        >
          <div className="absolute top-4 left-4">
            <IoSettings className="text-2xl md:text-3xl text-[#6C757D]" />
          </div>
          <div className="p-4 w-full max-w-[200px]">
            <Image src={Bot} alt="bot" className="w-full h-auto" />
          </div>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-center">دستیار لمپا بات</p>
          <p className="text-[#6C757D] text-sm md:text-base text-center">استفاده 24 ساعت اخیر: 15 پیام</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
