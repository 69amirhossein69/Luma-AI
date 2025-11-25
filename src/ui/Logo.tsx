import Image from "next/image";
import union from "../../public/Union.svg";

export default function Login() {
  return (
    <div>
      <Image src={union} width={141} height={40.33} alt="logo" className="w-24 md:w-32 lg:w-[141px] h-auto" />
    </div>
  );
}
