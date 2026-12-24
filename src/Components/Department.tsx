import DepartmentCard from "./DepartmentCard";

function Department() {
  return (
    <section className="w-full bg-[#E7EDEF] py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col gap-6 mb-10 max-w-2xl">
          <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
            CARE THAT COVERS MORE
          </p>

          <h2 className="flex flex-col text-4xl sm:text-5xl lg:text-6xl leading-tight font-manrope font-bold">
            Find the right care for
            <span className="font-normal font-playfair text-[#126B82]">
              what matters
            </span>
          </h2>
        </div>

        <DepartmentCard />
      </div>
    </section>
  );
}

export default Department;
