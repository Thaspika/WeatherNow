
import SearchBar from "./SearchBar";

const Navbar = () => {
  return (
    <header className="flex flex-col xl:flex-row items-center justify-between gap-5 mb-8">

      {/* Search */}
      <div className="flex-1 w-full">
        <SearchBar />
      </div>

    </header>
  );
};

export default Navbar;
