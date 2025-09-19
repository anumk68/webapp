import { X } from "lucide-react";

export default function DoMoreSection() {
  const cards = [
    {
      title: "Your gaming toolbox",
      desc: "Discover better ways to play with OMEN Gaming Hub",
      link: "Download today",
      img: "https://via.placeholder.com/40", // replace with real image
    },
    {
      title: "Gift of learning by HP PLC!",
      desc: "Get 2000+ free worksheets.",
      link: "Learn more",
      img: "https://via.placeholder.com/40",
    },
    {
      title: "Unlock cloud features",
      desc: "Access exclusive app features with an HP account",
      link: "Create account or sign in",
      img: "https://via.placeholder.com/40",
    },
  ];

  return (
    <div className="flex justify-center">
      <section className="w-full max-w-5xl mt-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-md font-semibold">Do more with HP Smart</h3>
          <a href="#" className="text-blue-500 text-sm">See All</a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-4 ">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-white shadow rounded-xl p-4 flex items-start gap-3 relative min-h-[100px] shadow-[50px_50px_100px_50px_rgba(0,_0,_0,_0.1)]"
            >
              {/* Image */}
              <img src={card.img} alt="feature" className="w-10 h-10 rounded-md" />

              {/* Text */}
              <div className="flex-1">
                <p className="font-medium text-sm">{card.title}</p>
                <p className="text-xs text-gray-500 mt-1">{card.desc}</p>
                <a
                  href="#"
                  className="text-blue-500 text-xs mt-1 inline-block"
                >
                  {card.link}
                </a>
              </div>

              {/* Close Button */}
              <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
