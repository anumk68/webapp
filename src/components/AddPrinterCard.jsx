import { useNavigate } from "react-router-dom";
import printer from "../assets/image/printer.webp";

export default function AddPrinterCard() {

const navigate= useNavigate()
  return (
    <div className="flex justify-center items-center">
<div className="bg-white shadow-[50px_50px_100px_50px_rgba(0,_0,_0,_0.1)] rounded-2xl flex overflow-hidden w-[700px]">
        
        {/* Left Section */}
        <div className="flex item-start gap-4 p-6 flex-1">
          <img src={printer} alt="Printer" className="w-28 h-28" />
          <div>
            <h2 className="text-[23px] font-semibold text-gray-800">
              Set up or add printer
            </h2>
            <p className="text-base font-serif text-gray-600 mt-1 leading-relaxed">
              Select <span className="font-semibold text-gray-800">Add Printer</span> 
              to set up a new printer or to add a printer that is already 
              connected to a network.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-center border-l border-gray-300 px-6 ">
          <button onClick={()=>navigate("/searching")} className="px-4 py-2 bg-[#0187a2] text-white rounded-md hover:bg-[#0c5868] cursor-pointer">
            Add Printer
          </button>
        </div>
      </div>
    </div>
  );
}
