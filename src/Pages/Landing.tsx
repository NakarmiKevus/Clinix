import BookingBanner from "../Components/BookingBanner";
import CareTeam from "../Components/CareTeam";
import Department from "../Components/Department";
import Hero from "../Components/Hero";
import TrustStrip from "../Components/TrustStrip";

function Landing() {
  return (
    <div className="flex flex-col gap-12">
      <Hero />
      <TrustStrip />
      <CareTeam />
      <Department />
      <BookingBanner />
    </div>
  );
}

export default Landing;
