import CTA from "@/components/CTA";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import UserComments from "@/components/UsersComments";
import Weblogs from "@/components/Weblogs";

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <CTA />
      <UserComments />
      <Weblogs />
    </>
  );
}
