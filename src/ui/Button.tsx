export default function Button({
  children,
  type = "primary",
}: {
  children: React.ReactNode;
  type?: "primary" | "secondary" | "third";
}) {
  const style = {
    primary:
      "bg-[#BF5AF2] px-4 md:px-[20px] py-[6px] border rounded-md border-[#BF5AF2] cursor-pointer hover:bg-[#9A31F5] text-sm md:text-base",
    secondary: "bg-[#3C0061] px-4 md:px-8 py-1 border rounded-md border-[#3C0061] cursor-pointer text-sm md:text-base",
    third:
      "border rounded-lg font-bold border-[#343A40] px-3 md:px-5 py-1 hover:bg-[#BF5AF2] cursor-pointer text-sm md:text-base",
  };

  return <button className={style[type]}>{children}</button>;
}
