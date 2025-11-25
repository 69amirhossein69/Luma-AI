"use client";

import { motion } from "framer-motion";
import Button from "@/ui/Button";
import Slider from "./Slider";
import { fadeInUp, slideInRight } from "@/utils/animations";

export default function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 text-justify-inter-word gap-8 md:gap-12 mt-12 md:mt-20 lg:mt-[116.67px] mx-4 md:mx-8 lg:mx-[216px]">
      <motion.div
        className="flex flex-col justify-between gap-6"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <motion.h1
          className="bg-clip-text text-transparent font-bold text-3xl md:text-4xl lg:text-[50px] leading-tight"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #DA8FFF 0%, #FF6482 50%, #FFB340 100%)",
          }}
          variants={fadeInUp}
        >
          هوش مصنوعی، سفارشی برای شما!
        </motion.h1>
        <motion.p
          className="text-base md:text-lg lg:text-[20px] tracking-widest font-bold text-[#ADB5BD]"
          variants={fadeInUp}
          transition={{ delay: 0.2 }}
        >
          با این سرویس، شما می‌توانید یک دستیار هوش مصنوعی اختصاصی بسازید که با
          استفاده از اطلاعات برند، محتوای سایت، یا داده‌های شخصی‌سازی‌شده شما
          شکل می‌گیرد، پاسخ‌های دقیق و هوشمند به سؤالات مشتریان ارائه دهد،
          پشتیبانی مداوم به‌صورت ۲۴ ساعته فراهم کند، و به‌راحتی با پلتفرم‌ها و
          وب‌سایت‌های مختلف ادغام شود تا تجربه کاربری منحصربه‌فردی برای شما و
          مخاطبانتان ایجاد کند.
        </motion.p>
        <motion.div
          className="my-5"
          variants={fadeInUp}
          transition={{ delay: 0.4 }}
        >
          <Button type="primary">شروع به چت</Button>
        </motion.div>
      </motion.div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={slideInRight}
        transition={{ delay: 0.3 }}
      >
        <Slider />
      </motion.div>
    </section>
  );
}
