import { useDispatch, useSelector } from "react-redux";
import { connectToPrinter, selectPrinter } from "../slice/printerSlice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const Signal = ({ bars = 0 }) => (
  <div className="flex items-end gap-0.5">
    {[1,2,3,4].map((i) => (
      <span key={i} className={`w-1.5 rounded-sm ${i<=bars ? "bg-[#0187a2]" : "bg-gray-300"}`} style={{height: 4 + i*3}}/>
    ))}
  </div>
);
Signal.propTypes = {
  bars: PropTypes.number.isRequired,
};
export default function PrinterFoundPage() {
  const { items, selected, connecting, connected } = useSelector((s) => s.printers);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0 idle, 1..3 connecting steps

  useEffect(() => {
    if (connected && selected) navigate(`/printer-details/${selected.id}`);
  }, [connected, selected, navigate]);

  const startConnect = async (p) => {
    dispatch(selectPrinter(p));
    // fake stepper animation while thunk runs
    setStep(1);
    setTimeout(()=>setStep(2), 900);
    setTimeout(()=>setStep(3), 1800);
    dispatch(connectToPrinter(p));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">Printers found</h1>

      <div className="grid sm:grid-cols-2 gap-4">
        {items.map((p) => (
          <div key={p.id} className="border rounded-xl p-4 flex gap-4 items-center">
            <img src={p.image} alt="" className="w-24 h-24 object-contain" />
            <div className="flex-1">
              <div className="font-medium text-gray-900">{p.name}</div>
              <div className="text-sm text-gray-500">{p.model}</div>
              <div className="text-sm text-gray-600 mt-1">IP: {p.ip} • SSID: {p.ssid}</div>
              <div className="flex items-center gap-2 mt-1">
                <Signal bars={p.signal} />
                <span className="text-xs text-gray-500">{p.connection}</span>
                <span className="text-xs text-green-600">{p.status}</span>
              </div>
            </div>
            <button
              onClick={() => startConnect(p)}
              className="px-4 py-2 bg-[#0187a2] text-white rounded-md hover:bg-[#0c5868]"
              disabled={connecting}
            >
              {selected?.id === p.id && connecting ? "Connecting..." : "Connect"}
            </button>
          </div>
        ))}
      </div>

      {/* Inline connect wizard when connecting */}
      {connecting && selected && (
        <div className="mt-6 border rounded-xl p-4 bg-white shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-2">Setting up {selected.name}</h2>
          <ol className="space-y-2">
            <li className={`flex items-center gap-2 ${step>=1?"text-gray-800":"text-gray-400"}`}>
              <span className={`w-2 h-2 rounded-full ${step>=1?"bg-[#0187a2]":"bg-gray-300"}`}/> Connecting to printer
            </li>
            <li className={`flex items-center gap-2 ${step>=2?"text-gray-800":"text-gray-400"}`}>
              <span className={`w-2 h-2 rounded-full ${step>=2?"bg-[#0187a2]":"bg-gray-300"}`}/> Sending Wi-Fi credentials
            </li>
            <li className={`flex items-center gap-2 ${step>=3?"text-gray-800":"text-gray-400"}`}>
              <span className={`w-2 h-2 rounded-full ${step>=3?"bg-[#0187a2]":"bg-gray-300"}`}/> Finalizing setup
            </li>
          </ol>
          <div className="mt-3 h-2 bg-gray-200 rounded">
            <div
              className="h-2 bg-[#0187a2] rounded transition-all"
              style={{ width: `${step*33.34}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">Do not power off the printer during setup.</p>
        </div>
      )}
    </div>
  );
}
