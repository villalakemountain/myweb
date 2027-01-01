import { useNavigate } from "react-router-dom";
import VillaCard from "./reusable/VillaCard";
import { home, upperVilla, groundVilla, entireVilla } from "../content";

const villas = [
  { ...upperVilla, route: "/villa/upper" },
  { ...groundVilla, route: "/villa/ground" },
  { ...entireVilla, route: "/villa/entire" },
];

const VillaSection = () => {
  const navigate = useNavigate();

  const handleLearnMore = (route) => {
    navigate(route);
  };

  return (
    <section id="villas" className="px-4 sm:px-6 lg:px-8 py-16">
      <div className="px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-[#586460] mb-3 font-medium">
              {home.villas.smallHeading}
            </p>
            <h2 className="text-4xl sm:text-5xl font-serif text-gray-900 mb-4">
              {home.villas.heading}
            </h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="block w-12 h-px bg-[#586460]/30"></span>
              <span className="block w-2 h-2 rounded-full bg-[#586460]/40"></span>
              <span className="block w-12 h-px bg-[#586460]/30"></span>
            </div>
          </div>
          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> */}
          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center max-w-4xl mx-auto"> */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {villas.map((villa) => (
              <VillaCard
                key={villa.route}
                image={villa.card.image}
                villaName={villa.name}
                description={[villa.card.description]}
                altText={villa.card.alt}
                onLearnMore={() => handleLearnMore(villa.route)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VillaSection;
