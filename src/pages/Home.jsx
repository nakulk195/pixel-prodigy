import Hero from "../components/Hero";
import Founder from "../components/Founder";
import Clients from "../components/Clients";

export default function Home() {
  return (
    <>
      <Hero />
      <Founder />
      <Clients showIndustries={false} />
    </>
  );
}
