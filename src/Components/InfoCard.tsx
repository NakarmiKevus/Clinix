type InfoProps = {
  title?: string;
  desc: string;
  className?: string;
};

function InfoCard({ title, desc, className = "" }: InfoProps) {
  return (
    <div
      className={`flex min-w-0 flex-col border border-gray-200 rounded-lg p-4 sm:p-6 outline-none ${className}`}
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-gray-500 break-words">
        {title}
      </p>
      <p className="mt-2 text-lg sm:text-xl lg:text-2xl font-semibold font-manrope text-gray-900 break-words">
        {desc}
      </p>
    </div>
  );
}
export default InfoCard;
