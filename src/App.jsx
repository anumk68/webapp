// import { Routes, Route } from "react-router-dom";
// import Sidebar from "./components/Sidebar.jsx";
// import AddPrinterCard from "./components/AddPrinterCard.jsx";
// import DoMoreSection from "./components/DoMoreSection.jsx";
// import FeatureButtons from "./components/FeatureButtons.jsx";
// import PWABadge from "./PWABadge.jsx";

// import SearchingPage from "./pages/SearchingPage.jsx";
// import PrinterFoundPage from "./pages/PrinterFound.jsx";
// import PrinterNotFoundPage from "./pages/PrinterNotFound.jsx";

// function App() {
//   return (
//     <>
//       <div className="flex min-h-screen">
//         <Sidebar />
//         <main className="flex-1 p-8 justify-center items-center">
//           <Routes>
//             <Route
//               path="/"
//               element={
//                 <>
//                   <AddPrinterCard />
//                   <DoMoreSection />
//                   <FeatureButtons />
//                 </>
//               }
//             />
//             <Route path="/searching" element={<SearchingPage />} />
//             <Route path="/printer-found" element={<PrinterFoundPage />} />
//             <Route path="/printer-not-found" element={<PrinterNotFoundPage />} />
//           </Routes>
//         </main>
//       </div>
//       <PWABadge />
//     </>
//   );
// }

// export default App;


import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import AddPrinterCard from "./components/AddPrinterCard";
import DoMoreSection from "./components/DoMoreSection";
import FeatureButtons from "./components/FeatureButtons";
import PWABadge from "./PWABadge";
import SearchingPage from "./pages/SearchingPage";
import PrinterFoundPage from "./pages/PrinterFound";
import PrinterNotFoundPage from "./pages/PrinterNotFound";
import PrinterDetailsPage from "./pages/PrinterDetailsPage";

export default function App() {
  return (
    <>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 p-8">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <AddPrinterCard />
                  <DoMoreSection />
                  <FeatureButtons />
                </>
              }
            />
            <Route path="/searching" element={<SearchingPage />} />
            <Route path="/printer-found" element={<PrinterFoundPage />} />
            <Route path="/printer-not-found" element={<PrinterNotFoundPage />} />
            <Route path="/printer-details/:id" element={<PrinterDetailsPage />} />
          </Routes>
        </main>
      </div>
      <PWABadge />
    </>
  );
}
