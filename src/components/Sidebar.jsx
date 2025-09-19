import { Home, Printer, Settings, AlignJustify, User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "../slice/sidebarSlice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.sidebar.isOpen);

  const [showLabels, setShowLabels] = useState(false);

  const navigate= useNavigate();

  useEffect(() => {
    let timer;
    if (isOpen) {
      timer = setTimeout(() => setShowLabels(true), 250);
    } else {
      setShowLabels(false);
    }
    return () => clearTimeout(timer);
  }, [isOpen]);

  return (
    <aside
      className={`${
        isOpen ? "w-52" : "w-16"
      } h-screen bg-white shadow-md flex flex-col justify-between transition-all duration-300`}
    >
      <div>
        <div className="p-4 text-xs font-semibold text-gray-700 whitespace-nowrap">
          {showLabels ? "PrinterDesktop" : "App"}
        </div>

        <div className="flex items-center p-2">
          <div className="w-10 flex justify-center">
            <User className="w-6 h-6 text-gray-500" />
          </div>
          {/* {showLabels && <span className="text-sm text-gray-700 ml-2">Profile</span>} */}
        </div>

        <button
          onClick={() => dispatch(toggleSidebar())}
          className="flex items-center p-2 w-full hover:bg-gray-100 cursor-pointer"
        >
          <div className="w-10 flex justify-center">
            <AlignJustify className="w-6 h-6 text-gray-500" />
          </div>
          {/* {showLabels && <span className="text-sm text-gray-700 ml-2">Menu</span>} */}
        </button>

        <button className="flex items-center p-2 w-full hover:bg-gray-100 cursor-pointer">
          <div className="w-10 flex justify-center">
            <Home  onClick={()=>navigate("/")} className="w-6 h-6 text-[#0187a2]" />
          </div>
          {showLabels && <span onClick={()=>navigate("/")} className="text-sm text-[#0187a2] ml-2">Home</span>}
        </button>

        <button className="flex items-center p-2 w-full hover:bg-gray-100 cursor-pointer">
          <div className="w-10 flex justify-center">
            <Printer onClick={()=>navigate("/searching")} className="w-6 h-6 text-gray-500" />
          </div>
          {showLabels && <span onClick={()=>navigate("/searching")} className="text-sm text-gray-700 ml-2">Add / Setup a Printer</span>}
        </button>
      </div>

      <button className="flex items-center p-2 w-full hover:bg-gray-100 cursor-pointer">
        <div className="w-10 flex justify-center">
          <Settings className="w-6 h-6 text-gray-500" />
        </div>
        {showLabels && <span className="text-sm text-gray-700 ml-2">App Settings</span>}
      </button>
    </aside>
  );
}
