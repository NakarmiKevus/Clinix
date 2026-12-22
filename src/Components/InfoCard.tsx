type InfoProps = {
  title?: string;
  desc: string;
  className?: string;
};

function InfoCard({ title, desc, className = "" }: InfoProps) {
  return (
    <div
      className={`flex flex-col border border-gray-200 rounded-lg p-6 outline-none ${className}`}
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-gray-500">
        {title}
      </p>
      <p className="mt-2 text-2xl font-semibold font-manrope text-gray-900">
        {desc}
      </p>
    </div>
  );
}
export default InfoCard;
