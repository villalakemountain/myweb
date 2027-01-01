import { MessageCircle } from 'lucide-react';
import VillaNav from './VillaNav';
import AmenitiesSection from './AmenitiesSection';
import ImageGallery from './ImageGallery';
import Footer from '../../components/Footer';
import { whatsappUrl } from '../../content';

// Shared layout for the Ground, Upper and Entire Villa pages.
const VillaPage = ({ villa, currentPage }) => {
  const handleBookNow = () => {
    window.open(whatsappUrl(`Hello, I would like to book the ${villa.name}.`), '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      <VillaNav currentPage={currentPage} />

      {/* Header: two-column layout */}
      <div className="bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-2 leading-tight">
            {villa.name}
          </h1>
          <p className="text-sm sm:text-base text-[#608578] font-medium mb-4 sm:mb-6">
            {villa.tagline}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 mt-6">
            {/* Left: key points */}
            <div className="space-y-8">
              {villa.highlights.map((point, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#608578]/10 text-[#608578] flex items-center justify-center font-serif font-semibold text-lg">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{point.title}</h3>
                    <ul className="mt-2 space-y-1.5">
                      {point.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-2 text-gray-600 text-sm sm:text-base">
                          <span className="text-[#608578] mt-1.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: description + book now + housekeeping notes */}
            <div className="md:border-l md:border-gray-200 md:pl-14">
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-4">
                {villa.aboutHeading}
              </h2>
              <div className="space-y-4">
                {villa.about.map((desc, index) => (
                  <p key={index} className="text-gray-600 text-base sm:text-lg leading-relaxed">
                    {desc}
                  </p>
                ))}
              </div>

              <button
                onClick={handleBookNow}
                className="mt-6 sm:mt-8 inline-flex items-center gap-2 hover:opacity-90 text-white font-semibold px-6 py-3 rounded-lg transition-opacity duration-200 shadow-md hover:shadow-lg"
                style={{ backgroundColor: "#608578ff" }}
              >
                <MessageCircle size={20} />
                <span>Book Now</span>
              </button>

              {/* Housekeeping & Guest Notes */}
              <div className="mt-8 p-5 rounded-xl bg-[#608578]/5 border border-[#608578]/20">
                <h3 className="text-base font-semibold text-gray-900 mb-2.5">
                  {villa.notesHeading}
                </h3>
                <ul className="space-y-2">
                  {villa.notes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm leading-relaxed">
                      <span className="text-[#608578] font-bold">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AmenitiesSection amenities={villa.amenities} />
      <ImageGallery images={villa.gallery} columns={3} />
      <Footer />
    </div>
  );
};

export default VillaPage;
