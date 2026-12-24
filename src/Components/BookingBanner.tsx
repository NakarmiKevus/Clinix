import { MoveRight } from "lucide-react";
import Button from "./Button";

function BookingBanner() {
  return (
    <section className="w-full py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between gap-6 bg-[#153D4B] rounded-xl px-8 py-8">
          <div>
            <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-white">
              YOUR NEXT STEP STARTS HERE
            </p>
            <h2 className="flex  flex-col text-xl sm:text-5xl lg:text-5xl leading-tight font-manrope font-bold text-white">
              Let's make your health
            </h2>
            <h2 className="flex text-xl sm:text-5xl lg:text-5xl leading-tight font-manrope font-bold text-white">
              a little
              <span className="font-normal font-playfair text-white ml-2">
                easier.
              </span>
            </h2>
          </div>
          <div className="flex items-center justify-center">
            <Button
              varient="secondary"
              className="flex items-center justify-between gap-2 text-teal-700 font-semibold"
            >
              Find a doctor <MoveRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
export default BookingBanner;
