import { Plus } from "lucide-react";
import Button from "../Button";
import { Link } from "react-router-dom";

type OutletHeadingProps = {
  heading: string;
  subHeading: string;
  desc: string;
  btnText?: string;
  navigateTo?: string;
};

function OutletHeading({
  heading,
  subHeading,
  desc,
  btnText,
  navigateTo,
}: OutletHeadingProps) {
  return (
    <div className="flex justify-between items-end">
      <div className="flex flex-col gap-1">
        <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
          {subHeading}
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl leading-tight font-manrope font-extrabold">
          {heading}
        </h1>
        <p className="mt-2 text-gray-500">{desc}</p>
      </div>

      {btnText && navigateTo && (
        <Link to={navigateTo}>
          <Button className="flex gap-2 items-center justify-center">
            <Plus className="h-4 w-4" />
            {btnText}
          </Button>
        </Link>
      )}
    </div>
  );
}
export default OutletHeading;
