"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Blog from "../../public/images/Blog.png";
import Chane from "../../public/svgs/Chane.svg";
import Helm from "../../public/svgs/Helm.svg";
import React from "../../public/svgs/React.svg";
import Button from "@/ui/Button";
import Frame from "../../public/images/Frame.png";
import { fadeInUp, staggerContainer, staggerItem, scaleIn } from "@/utils/animations";

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="mx-4 md:mx-8 lg:mx-[216px] mt-16 md:mt-24 lg:mt-[134px]">
      <motion.div
        className="flex flex-col md:flex-row rounded-lg border border-[#343A40]"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.div
          className="m-3 md:m-5 flex flex-col items-center rounded-lg border border-[#343A40] px-4 md:px-8 lg:px-18 pt-4 md:pt-7.5"
          variants={staggerItem}
          whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
        >
          <div className="glow-orange w-full max-w-[324px]">
            <Image src={Helm} width={324} height={216} alt="Helm" className="w-full h-auto" />
          </div>
          <span className="m-3 md:m-5 text-lg md:text-xl lg:text-[24px] font-bold text-center">پشتیبانی ۲۴/۷</span>
          <p className="text-sm md:text-base text-center">همیشه آماده پاسخ به مشتریان بر اساس دانش اختصاصی</p>
          <div className="my-6 md:my-9">
            <Button type="third">اطلاعات بیشتر</Button>
          </div>
        </motion.div>
        <motion.div
          className="m-3 md:m-5 flex flex-col items-center rounded-lg border border-[#343A40] px-4 md:px-8 lg:px-18 pt-4 md:pt-7.5"
          variants={staggerItem}
          whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
        >
          <div className="glow-red w-full max-w-[324px]">
            <Image src={Chane} width={324} height={216} alt="chane" className="w-full h-auto" />
          </div>
          <span className="m-3 md:m-5 text-lg md:text-xl lg:text-[24px] font-bold text-center">ادغام آسان </span>
          <p className="text-sm md:text-base text-center">دستیار را با سایت یا اپلیکیشن‌تان یکپارچه کنید، بدون پیچیدگی.</p>
          <div className="my-6 md:my-9">
            <Button type="third">اطلاعات بیشتر</Button>
          </div>
        </motion.div>
        <motion.div
          className="m-3 md:m-5 flex flex-col items-center rounded-lg border border-[#343A40] px-4 md:px-8 lg:px-18 pt-4 md:pt-7.5"
          variants={staggerItem}
          whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
        >
          <div className="glow-purple w-full max-w-[324px]">
            <Image src={React} width={324} height={216} alt="React" className="w-full h-auto" />
          </div>
          <span className="m-3 md:m-5 text-lg md:text-xl lg:text-[24px] font-bold text-center">سفارشی‌سازی کامل</span>
          <p className="text-sm md:text-base text-center">اطلاعات برندتان را وارد کنید و دستیاری منحصربه‌فرد بسازید.</p>
          <div className="my-6 md:my-9">
            <Button type="third">اطلاعات بیشتر</Button>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="flex flex-col items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <motion.h1
          className="mt-[13px] bg-clip-text text-2xl md:text-4xl lg:text-[50px] font-bold text-transparent text-center px-4"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #DA8FFF 0%, #FF6482 50%, #FFB340 100%)",
          }}
          variants={fadeInUp}
        >
          قبل از استفاده حتما باید مطالعه کنید
        </motion.h1>
        <div className="cards-container-with-gradient w-full">
          <motion.div
            className="mt-7 flex flex-col md:flex-row gap-4 md:gap-7 relative z-10 px-4"
            variants={staggerContainer}
          >
            <motion.div
              className="animated-border-card w-full md:w-1/3"
              variants={staggerItem}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="animated-border-card-inner">
                <Image src={Blog} alt="blog" className="w-full h-auto" />
                <p className="pt-3 text-sm md:text-base">
                  چگونه با کمک ساخت تصاویر مشابه ، تصاویر با کیفیتی تولید کنیم ؟
                </p>
              </div>
            </motion.div>
            <motion.div
              className="animated-border-card card-with-bubbles w-full md:w-1/3"
              variants={staggerItem}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="animated-border-card-inner">
                <Image src={Blog} alt="blog" className="w-full h-auto" />
                <p className="pt-3 text-sm md:text-base">
                  شما مالک تمامی تصاویر هستید ! وقتی به ابزار 
                  ساخت تصویر مشابه دسترسی دارید.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="animated-border-card w-full md:w-1/3"
              variants={staggerItem}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="animated-border-card-inner">
                <Image src={Blog} alt="blog" className="w-full h-auto" />
                <p className="pt-3 text-sm md:text-base">
                  ایده های متن به تصویر خود را با تصاویر مشابه گسترش دهید.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="mt-16 md:mt-32 lg:mt-47 flex flex-col items-center justify-center px-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <motion.h2
          className="mt-[13px] mb-6 md:mb-10 bg-clip-text text-xl md:text-3xl lg:text-[40px] font-bold text-transparent text-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #DA8FFF 0%, #FF6482 50%, #FFB340 100%)",
          }}
          variants={fadeInUp}
        >
          با دستیار هوش مصنوعی سفارشی لوما، پشتیبانی و راهنمایی اختصاصی لحظه‌ای
          برای شما!
        </motion.h2>
        <motion.div variants={scaleIn}>
          <Image height={700} width={1244} className="w-full h-auto max-w-[1244px]" src={Frame} alt="frame" />
        </motion.div>
        <motion.div
          className="mt-6 md:mt-10 flex flex-col sm:flex-row gap-4 md:gap-7"
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem}>
            <Button type="primary">درخواست دمو رایگان</Button>
          </motion.div>
          <motion.div variants={staggerItem}>
            <Button type="primary">راهکارها</Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
