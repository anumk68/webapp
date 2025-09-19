import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import printer from "../assets/image/printer.webp"
// --- Mock data & helpers ---
const mockPrinters = [
  {
    id: "hp-2700e",
    name: "HP DeskJet 2700e",
    ip: "192.168.1.45",
    ssid: "Home_WiFi",
    status: "Ready",
    signal: 4, // 1..4
    connection: "Wi-Fi",
    model: "DeskJet 2700e All-in-One",
    serial: "CNB1XYZ123",
    ink: { black: 72, triColor: 58 },
     image: printer,
  },
  {
    id: "hp-laser-mfp",
    name: "HP Laser MFP 138",
    ip: "192.168.1.57",
    ssid: "Home_WiFi",
    status: "Ready",
    signal: 3,
    connection: "Wi-Fi",
    model: "Laser MFP 138",
    serial: "VNB2ABC456",
    ink: { black: 88 },
    image: printer,
  },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Thunks ---
export const searchPrinters = createAsyncThunk("printers/search", async () => {
  await sleep(1800);
  // Simulate: sometimes none found
  const found = Math.random() > 0.35;
  return found ? mockPrinters : [];
});

export const addPrinterByIp = createAsyncThunk("printers/addByIp", async (ip) => {
  await sleep(900);
  // In real life: fetch details by IP; here we mock
  const hit = mockPrinters.find((p) => p.ip === ip);
  return hit || {
    id: `manual-${ip}`,
    name: "HP Printer (Manual)",
    ip,
    ssid: "Unknown",
    status: "Ready",
    signal: 2,
    connection: "Wi-Fi",
    model: "Unknown Model",
    serial: "UNKNOWN",
    ink: { black: 50 },
    image: printer,
  };
});

export const connectToPrinter = createAsyncThunk(
  "printers/connect",
  async (printer) => {
    // Simulated multi-step connect
    // step 1
    await sleep(900);
    // step 2 (send Wi-Fi creds if needed)
    await sleep(900);
    // step 3 finalize
    await sleep(900);
    return printer;
  }
);

// --- Slice ---
const printerSlice = createSlice({
  name: "printers",
  initialState: {
    status: "idle", // idle | searching | found | not_found
    items: [],
    selected: null,
    connecting: false,
    connected: false,
    error: null,
  },
  reducers: {
    resetFlow: (state) => {
      state.status = "idle";
      state.items = [];
      state.selected = null;
      state.connecting = false;
      state.connected = false;
      state.error = null;
    },
    selectPrinter: (state, action) => {
      state.selected = action.payload;
    },
  },
  extraReducers: (b) => {
    b.addCase(searchPrinters.pending, (s) => {
      s.status = "searching";
      s.items = [];
      s.selected = null;
      s.connected = false;
      s.error = null;
    });
    b.addCase(searchPrinters.fulfilled, (s, a) => {
      if (a.payload.length) {
        s.status = "found";
        s.items = a.payload;
      } else {
        s.status = "not_found";
      }
    });
    b.addCase(addPrinterByIp.fulfilled, (s, a) => {
      s.status = "found";
      // Ensure added printer is in list & selected
      const exists = s.items.find((p) => p.id === a.payload.id);
      if (!exists) s.items.push(a.payload);
      s.selected = a.payload;
    });
    b.addCase(connectToPrinter.pending, (s) => {
      s.connecting = true;
      s.connected = false;
      s.error = null;
    });
    b.addCase(connectToPrinter.fulfilled, (s, a) => {
      s.connecting = false;
      s.connected = true;
      s.selected = a.payload;
    });
  },
});

export const { resetFlow, selectPrinter } = printerSlice.actions;
export default printerSlice.reducer;
