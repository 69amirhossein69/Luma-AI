"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Blog from "../../public/images/Blog.png";
import Button from "@/ui/Button";
import { fadeInUp, staggerContainer, staggerItem } from "@/utils/animations";

export default function Weblogs() {
  return (
    <section className="mt-16 md:mt-24 lg:mt-36 mb-16 md:mb-24 lg:mb-[154px] flex flex-col items-center justify-center px-4">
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
        وبلاگ ها
      </motion.h1>

      <motion.div
        className="mt-7 flex flex-col md:flex-row gap-6 md:gap-7 w-full max-w-7xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div
          className="rounded-lg px-4 pt-4 pb-12 md:pb-20 w-full md:w-1/3"
          variants={staggerItem}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
        >
          <Image src={Blog} alt="blog" className="w-full h-auto" />
          <p className="pt-3 font-bold text-sm md:text-base">
            یک متن آزمایشی خبر در اینجا قرار گرفته است.
          </p>
        </motion.div>
        <motion.div
          className="rounded-lg px-4 pt-4 pb-12 md:pb-20 w-full md:w-1/3"
          variants={staggerItem}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
        >
          <Image src={Blog} alt="blog" className="w-full h-auto" />
          <p className="pt-3 font-bold text-sm md:text-base">
            یک متن آزمایشی خبر در اینجا قرار گرفته است.
          </p>
        </motion.div>
        <motion.div
          className="rounded-lg px-4 pt-4 pb-12 md:pb-20 w-full md:w-1/3"
          variants={staggerItem}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
        >
          <Image src={Blog} alt="blog" className="w-full h-auto" />
          <p className="pt-3 font-bold text-sm md:text-base">
            یک متن آزمایشی خبر در اینجا قرار گرفته است.
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <Button type="primary"><span className="font-bold">مشاهده تمامی وبلاگ ها</span></Button>
      </motion.div>
    </section>
  );
}
