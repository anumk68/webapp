import { useDispatch } from "react-redux";
import { addPrinterByIp, searchPrinters } from "../slice/printerSlice";
import { useState } from "react";

const isIPv4 = (v) => {
  const parts = v.trim().split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d+$/.test(p) && +p >= 0 && +p <= 255);
};

export default function PrinterNotFoundPage() {
  const dispatch = useDispatch();
  const [ip, setIp] = useState("");
  const [error, setError] = useState("");

  const onAdd = () => {
    if (!isIPv4(ip)) {
      setError("Enter a valid IPv4 address, e.g., 192.168.1.45");
      return;
    }
    setError("");
    dispatch(addPrinterByIp(ip));
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-800 mb-2">No printers found</h1>
      <p className="text-gray-600 mb-6">
        Make sure the printer is powered on and your device is on the same Wi-Fi network.
      </p>

      <div className="flex gap-3 mb-8">
        <button
          onClick={() => dispatch(searchPrinters())}
          className="px-4 py-2 bg-[#0187a2] text-white rounded-md hover:bg-[#0c5868]"
        >
          Search again
        </button>
        <div className="flex items-center gap-2">
          <input
            className="border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-[#0187a2]"
            placeholder="Add using IP (e.g., 192.168.1.45)"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
          />
          <button
            onClick={onAdd}
            className="px-3 py-2 border border-[#0187a2] text-[#0187a2] rounded-md hover:bg-[#e6f5f8]"
          >
            Add manually
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border p-4">
        <h2 className="font-medium text-gray-800 mb-2">Try these steps</h2>
        <ul className="list-disc pl-6 text-gray-600 space-y-2">
          <li>Ensure the printer is powered on and not in sleep mode.</li>
          <li>Connect your device to the same Wi-Fi network as the printer.</li>
          <li>For WPS: press the router’s WPS button, then the printer’s Wi-Fi button.</li>
          <li>Temporarily disable VPNs or firewalls that block local network discovery.</li>
          <li>Try USB setup if wireless discovery is blocked.</li>
        </ul>
        {error && <p className="text-red-600 text-sm mt-3">{error}</p>}
      </div>
    </div>
  );
}
