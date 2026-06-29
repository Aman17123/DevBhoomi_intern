import { GraduationCap, Moon, UserIcon, Sun } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);
  return (
    <div className="flex bg-gradient-to-r from-indigo-600 to-violet-500 px-6 py-4 items-center text-white justify-between w-auto ml-3 rounded-xl  mt-1">
      <div className="flex items-center gap-3">
        <GraduationCap className="size-7 text-white" />
        <h1 className="text-xl font-semibold josefin-sans">
          Student Management Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
        <button
          onClick={() => {
            setDarkMode(!darkMode);
          }}
          className="hover:bg-white/10 p-1.5 sm:p-2 rounded-full transition"
        >
          {darkMode ? (
            <Sun className="size-4 sm:size-5" />
          ) : (
            <Moon className="size-4 sm:size-5" />
          )}
        </button>

        <button className="hover:bg-white/10 p-1.5 sm:p-2 rounded-full transition">
          <UserIcon className="size-4 sm:size-5" />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
