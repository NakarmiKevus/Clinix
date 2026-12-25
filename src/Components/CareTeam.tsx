import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";
import DoctorCard from "./DoctorCard";

function CareTeam() {
  return (
    <section className="w-full py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10 items-center">
          {/* Left Section */}
          <div className="flex flex-col gap-7">
            <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
              MEET YOUR CARE TEAM
            </p>

            <h2 className="flex flex-col text-4xl sm:text-5xl lg:text-6xl leading-tight font-manrope font-bold">
              Good people.
              <span className="font-normal font-playfair text-[#126B82]">
                Great care.
              </span>
            </h2>

            <p className="text-gray-500">
              Get to know the specialists who will be with you at every step.
            </p>

            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#126B82] transition-all duration-300 hover:translate-x-1"
            >
              Meet all doctors
              <MoveRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right Section */}
          <DoctorCard limit={3} selectedSpecialization={""} />
        </div>
      </div>
    </section>
  );
}

export default CareTeam;
