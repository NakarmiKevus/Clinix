import { Search } from "lucide-react";

type SearchProps = {
  search: string;
  setSearch: (value: string) => void;
  placeholder: string;
};

function SearchBar({ search, setSearch, placeholder }: SearchProps) {
  return (
    <div className="flex flex-2 items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#126B82] m-5">
      <Search className="h-5 w-5 text-gray-400" />

      <input
        type="text"
        placeholder={placeholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full outline-none text-sm"
      />
    </div>
  );
}
export default SearchBar;
