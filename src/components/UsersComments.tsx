"use client";


import { motion } from "framer-motion";

import CommentCard from "@/ui/CommentCard";
const comments = [
  {
    name: "رضا قاسمی",
    rating: 4.7,
    text: "قبل از لوما، اشتراک سه سرویس هوش مصنوعی مختلف را داشتم. الان تمام کارهایم را با نصف هزینه و در یک پلتفرم یکپارچه انجام می‌دهم. دسترسی به همه مدل‌ها، همه‌چیز را ساده کرده.",
    tags: ["چت هوشمند", "تجربه کاربری"],
    link: "لینک به X",
  },
  {
    name: "رضا قاسمی",
    rating: 4.7,
    text: "قبل از لوما، اشتراک سه سرویس هوش مصنوعی مختلف را داشتم. الان تمام کارهایم را با نصف هزینه و در یک پلتفرم یکپارچه انجام می‌دهم. دسترسی به همه مدل‌ها، همه‌چیز را ساده کرده.",
    tags: ["چت هوشمند", "تجربه کاربری"],
    link: "لینک به X",
  },
  {
    name: "رضا قاسمی",
    rating: 4.7,
    text: "قبل از لوما، اشتراک سه سرویس هوش مصنوعی مختلف را داشتم. الان تمام کارهایم را با نصف هزینه و در یک پلتفرم یکپارچه انجام می‌دهم. دسترسی به همه مدل‌ها، همه‌چیز را ساده کرده.",
    tags: ["چت هوشمند", "تجربه کاربری"],
    link: "لینک به X",
  },
];

export default function UserComments() {
  // Double the comments for seamless infinite loop
  const duplicatedComments = [...comments, ...comments];

  return (
    <section className="relative mt-16 flex flex-col items-center overflow-hidden md:mt-24 lg:mt-[106px]">
      <h1
        className="mb-8 bg-clip-text px-4 text-center text-2xl font-bold text-transparent md:mb-12 md:text-4xl lg:text-[50px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #DA8FFF 0%, #FF6482 50%, #FFB340 100%)",
        }}
      >
        نظرات کاربران
      </h1>

      {/* Fade overlay on sides */}
      <div className="pointer-events-none absolute top-[80px] bottom-0 left-0 z-10 w-16 bg-linear-to-r from-[#0a0a0a] to-transparent md:top-[120px] md:w-32" />
      <div className="pointer-events-none absolute top-[80px] right-0 bottom-0 z-10 w-16 bg-linear-to-l from-[#0a0a0a] to-transparent md:top-[120px] md:w-32" />

      {/* First Row - Scrolling Left continuously */}
      <div className="mb-8 w-full overflow-hidden md:mb-12">
        <motion.div
          className="flex"
          animate={{ x: "-50%" }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop",
          }}
          style={{ x: 0 }}
        >
          {duplicatedComments.map((comment, index) => (
            <CommentCard key={`row1-${index}`} comment={comment} />
          ))}
          {duplicatedComments.map((comment, index) => (
            <CommentCard key={`row1-duplicate-${index}`} comment={comment} />
          ))}
        </motion.div>
      </div>

      {/* Second Row - Scrolling Right continuously */}
      <div className="w-full overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: 0 }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop",
          }}
          style={{ x: "-50%" }}
        >
          {duplicatedComments.map((comment, index) => (
            <CommentCard key={`row2-${index}`} comment={comment} />
          ))}
          {duplicatedComments.map((comment, index) => (
            <CommentCard key={`row2-duplicate-${index}`} comment={comment} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
