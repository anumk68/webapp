import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { resetFlow } from "../slice/printerSlice";

export default function PrinterDetailsPage() {
  const { id } = useParams();
  const { items, selected } = useSelector((s) => s.printers);
  const printer = selected?.id === id ? selected : items.find((p) => p.id === id);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  if (!printer) {
    return (
      <div className="p-6">
        <p className="text-gray-600">Printer not in current context.</p>
        <button className="mt-3 px-3 py-2 border rounded" onClick={() => navigate("/")}>Back</button>
      </div>
    );
  }

  const InkBar = ({ pct }) => (
    <div className="h-2 w-40 bg-gray-200 rounded">
      <div className="h-2 bg-[#0187a2] rounded" style={{ width: `${pct}%` }} />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex gap-4 items-center mb-6">
        <img src={printer.image} alt="" className="w-28 h-28 object-contain" />
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">{printer.name}</h1>
          <p className="text-sm text-gray-500">{printer.model} • {printer.serial}</p>
          <p className="text-sm text-gray-600 mt-1">IP: {printer.ip} • SSID: {printer.ssid}</p>
          <p className="text-sm text-green-600 mt-1">{printer.status}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="border rounded-xl p-4">
          <h3 className="font-medium text-gray-800 mb-2">Supplies</h3>
          {"black" in (printer.ink||{}) && (
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm w-16 text-gray-600">Black</span>
              <InkBar pct={printer.ink.black} />
              <span className="text-sm text-gray-600">{printer.ink.black}%</span>
            </div>
          )}
          {"triColor" in (printer.ink||{}) && (
            <div className="flex items-center gap-3">
              <span className="text-sm w-16 text-gray-600">Tri-color</span>
              <InkBar pct={printer.ink.triColor} />
              <span className="text-sm text-gray-600">{printer.ink.triColor}%</span>
            </div>
          )}
        </div>

        <div className="border rounded-xl p-4">
          <h3 className="font-medium text-gray-800 mb-3">Actions</h3>
          <div className="flex gap-2 flex-wrap">
            <button className="px-4 py-2 bg-[#0187a2] text-white rounded-md hover:bg-[#0c5868]">
              Print test page
            </button>
            <button className="px-4 py-2 border rounded-md">Rename</button>
            <button
              className="px-4 py-2 border rounded-md"
              onClick={() => { dispatch(resetFlow()); navigate("/"); }}
            >
              Forget this printer
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-3">Some actions are simulated in web builds.</p>
        </div>
      </div>
    </div>
  );
}
