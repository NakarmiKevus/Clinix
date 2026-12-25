import HeroLogo from "../assets/herologo.png";
import Up from "../assets/up.png";
import Down from "../assets/down.png";
import Button from "./Button";
import Container from "../assets/Container.png";
import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8 justify-between">
          <div className="flex flex-col gap-8 mt-10">
            <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
              YOUR HEALTH, OUR PRIORITY
            </p>
            <h1 className="flex  flex-col text-4xl sm:text-5xl lg:text-6xl leading-tight font-manrope font-extrabold">
              Care that puts
              <span className="font-normal font-playfair text-[#126B82]">
                you first.
              </span>
            </h1>
            <p className="text-gray-500">
              Expert doctors, thoughtful care, and a simpler way to manage your
              health — all in one place.
            </p>
            <div className="flex gap-4 justify-start">
              <Link to="/doctors">
                <Button className="flex items-center gap-3">
                  Book an appointment
                  <MoveRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/doctors">
                <Button varient="secondary" className="text-teal-700">
                  Explore our doctors
                </Button>
              </Link>
            </div>
            <div className="flex gap-4 justify-start">
              <img src={Container} alt="container" />
              <div className="flex flex-col">
                <p className="font-manrope text-xs sm:text-sm font-semibold">
                  Experienced specialists
                </p>
                <p className="font-manrope text-xs sm:text-sm font-medium text-gray-500">
                  Here for your wellbeing
                </p>
              </div>
            </div>
          </div>
          {/* right */}
          <div className="relative mt-10">
            {/* Main Image */}
            <img src={HeroLogo} alt="hero" className="w-full" />

            {/* Top Floating Image */}
            <img
              src={Up}
              alt="Patient-first care"
              className="absolute -top-2 right-0 w-44 animate-float"
            />

            {/* Bottom Floating Image */}
            <img
              src={Down}
              alt="Easy appointments"
              className="absolute bottom-10 -left-5 w-48 animate-float-reverse"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;
