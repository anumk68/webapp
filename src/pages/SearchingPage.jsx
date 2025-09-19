import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchingDots from "../components/SearchingDots";

const SearchingPage = () => {
  const navigate = useNavigate();
  const [dots, setDots] = useState("");

  // Looping dot animation
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Simulate searching result
  useEffect(() => {
    const timer = setTimeout(() => {
      const found = Math.random() > 0.5; // Random result
      if (found) {
        navigate("/printer-found");
      } else {
        navigate("/printer-not-found");
      }
    }, 4000); // 4 seconds searching
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      {/* Loader circle */}
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid"></div>

      {/* Searching text with animated dots */}
      <p className="mt-6 text-lg font-semibold text-gray-700">
        Searching for printers{dots}
      </p>
      <p className="mt-2 text-sm text-gray-500">
        When available printers display, select the printer you want to set up.
        <SearchingDots/>
      </p>
    </div>
  );
};

export default SearchingPage;
