import { House, UsersRound, Plus, Info, Settings } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="h-screen w-auto bg-white flex flex-col justify-between px-5 py-8 josefin-sans">
      {/* top */}
      <div className="flex flex-col text-gray-600 font-medium gap-6 overflow-y-hidden">
        <div className="flex items-center gap-3 hover:bg-gray-100 hover:text-indigo-600 px-3 py-3 rounded-xl">
          <House className="size-5 " />
          <span>Dashboard</span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 hover:text-indigo-600 rounded-xl cursor-pointer">
          <UsersRound className="size-5" />
          <span>Students</span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 hover:text-indigo-600 rounded-xl cursor-pointer">
          <Plus className="size-5" />
          <span>Student</span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 hover:text-indigo-600 rounded-xl cursor-pointer">
          <Info className="size-5" />
          <span>About</span>
        </div>
      </div>

      {/* bottom */}
      <div className="flex items-center gap-3 text-gray-600 font-medium px-3 py-2 hover:bg-gray-100 hover:text-indigo-600 rounded-xl cursor-pointer">
        <Settings className="size-5" />
        <span>Settings</span>
      </div>
    </div>
  );
};

export default Dashboard;
