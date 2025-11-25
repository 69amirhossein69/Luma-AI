"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import bot from "../../public/images/bot.png";

const slides = [
  { id: 1, image: bot, alt: "AI Bot 1" },
  { id: 2, image: bot, alt: "AI Bot 2" },
  { id: 3, image: bot, alt: "AI Bot 3" },
];

export default function Slider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full max-w-[744px] mx-auto">
      <div className="relative h-[250px] md:h-[320px] lg:h-[384px] rounded-lg overflow-hidden">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.95, x: 100 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: -100 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0"
          >
            <Image
              className="rounded-lg h-full w-full object-cover"
              src={slides[currentSlide].image}
              width={744}
              height={384}
              alt={slides[currentSlide].alt}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => handleSlideChange(index)}
            className="relative h-1 transition-all duration-300"
            style={{ width: index === currentSlide ? "80px" : "40px" }}
            aria-label={`Go to slide ${index + 1}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-white"
                  : "bg-white/30"
              }`}
            >
              {index === currentSlide && (
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              )}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}