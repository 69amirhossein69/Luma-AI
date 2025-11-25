import userIcon from "../../public/svgs/user.svg";
import Link from "next/link";
import { MdLink } from "react-icons/md";
import Image from "next/image";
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


export default function CommentCard({ comment }: { comment: (typeof comments)[0] }) {
  return (
    <div
      className="flex h-auto min-h-[280px] w-[90vw] shrink-0 flex-col justify-between bg-[#171717] p-4 sm:w-[450px] md:min-h-[320px] md:w-[500px] md:p-6 lg:w-[538px]"
      style={{
        border: "1px solid transparent",
        backgroundImage: `
          linear-gradient(#171717, #171717),
          linear-gradient(90deg, #DA8FFF 0%, #FF6482 50%, #FFB340 100%)
        `,
        backgroundOrigin: "border-box",
        backgroundClip: "padding-box, border-box",
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 md:gap-3">
          <Image
            src={userIcon}
            width={40}
            height={40}
            alt="user"
            className="h-8 w-8 md:h-12 md:w-12"
          />
          <span className="text-sm font-bold text-white md:text-base">
            {comment.name}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-yellow-400">⭐</span>
          <span className="text-sm text-white md:text-base">
            {comment.rating}
          </span>
        </div>
      </div>

      <p className="mt-3 flex-1 text-xs leading-relaxed text-white md:mt-4 md:text-sm">
        {comment.text}
      </p>

      <div className="mt-3 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center md:mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold"> تگ ها: </span>
          {comment.tags.map((tag, index) => (
            <span
              key={index}
              className="rounded-full px-2 py-1 text-xs font-bold text-[#8944AB] md:px-3"
              style={{
                background: "#F0DCF5",
                border: "1px solid #F0DCF5",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="boreder-t my-5 border border-[#FFFFFFBF]"></div>
      <Link
        href="#"
        className="flex items-center justify-center gap-1 text-xs font-bold whitespace-nowrap text-blue-400 md:text-sm"
      >
        {comment.link} <MdLink className="text-3xl" />
      </Link>
    </div>
  );
}
