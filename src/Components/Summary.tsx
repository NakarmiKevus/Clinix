type SummaryProps = {
  value?: string;
  title?: string;
};

function Summary({ value, title }: SummaryProps) {
  return (
    <section>
      <div className="flex flex-col gap-2">
        <p className="font-manrope text-xl font-semibold text-gray-900 sm:text-2xl">
          {value}
        </p>
        <p className=" text-gray-500">{title}</p>
      </div>
    </section>
  );
}
export default Summary;
