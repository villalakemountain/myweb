import React from 'react';
//import components
import VillaNav from '../VillaNav';
import AmenitiesSection from '../AmenitiesSection';
import ImageGallery from '../ImageGallery';
import Footer from '../../../components/Footer';

// Import Upper Villa images as ES modules
import img3 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -3.webp';
import img72 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -72.webp';
import img77 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -77.webp';
import img83 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -83.webp';
import img90 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -90.webp';
import img95 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -95.webp';
import img98 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -98.webp';
import img106 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -106.webp';
import img108 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -108.webp';
import img114 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -114.webp';
import img120 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -120.webp';
import img127 from '../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -127.webp';

import { MessageCircle } from 'lucide-react';

// Upper Villa Main Component - Mobile Responsive
const UpperVilla = () => {
  const descriptions = [
    "Welcome to Villa Lake Mountain, a serene retreat nestled between lush tropical greenery, lake, and stunning mountain views in the heart of Weligama. Designed for privacy and comfort, our spacious Upper Villa accommodates up to 6 guests just minutes from Weligama town and the southern coast.",
    "Ideal for families or groups seeking their own private escape, the villa features exclusive access via a private walkway, lake-facing balconies, a fully equipped kitchen for 6, and tranquil surroundings complete with frequent peacock sightings."
  ];

  const experiencePoints = [
    {
      title: "Bedrooms & Bathrooms (Sleeps 6)",
      items: [
        "3 air-conditioned double bedrooms (2 with attached bathrooms)",
        "1 non-AC single bedroom with a ceiling fan",
        "1 common bathroom shared between one double room and the single room"
      ]
    },
    {
      title: "Private Balconies & Exclusive Access",
      items: [
        "Private walkway leading to the upper villa for exclusive access",
        "Private balconies overlooking the lake and surrounding hills",
        "Access to the whole property with free parking on premises"
      ]
    },
    {
      title: "Kitchen & Laundry",
      items: [
        "Private kitchen fully equipped for up to 6 guests",
        "Refrigerator, dining table, dishes, and silverware",
        "Washing machine and hairdryer available"
      ]
    },
    {
      title: "Nature & Island Charm",
      items: [
        "Surrounded by lush greenery, fresh air, and frequent peacock sightings",
        "Peaceful jungle setting minutes from Weligama town and beach",
        "High-speed Wi-Fi, mosquito nets, safe, and dedicated desk space"
      ]
    }
  ];

  const stayNotes = [
    "Fresh bedsheets and toiletries are provided (note: bedsheets are provided rather than heavy blankets).",
    "Cleaning with fresh linen and towel changes is done every 2 days (daily service available upon request for an additional charge).",
    "Guests have full privacy and access to the entire property.",
    "Surrounded by nature and jungle greenery—occasional harmless insects may pass by."
  ];

  const amenities = [
    'Air conditioning',
    'Wi-fi',
    'Lake views',
    'Mosquito nets',
    'Sleeps six',
    'Bed linens',
    'Hot water',
    'Ceiling fan',
    'Desk Space',
    'BBQ grill',
    'Refrigerator',
    'Kitchen & equipments',
    'Washing machine',
    'Hair dryer',
    'Clothing storage',
    'Dining table',
    'Dishes and silverware',
    'Free parking on premises',
    'Private living room',
    'Private entrance',
    'Safe provided',
    'Long term stays allowed'
  ];

  const images = [
    {
      url: img3,
      alt: "Villa balcony with lake view"
    },
    {
      url: img72,
      alt: "Villa balcony with guests enjoying the view"
    },
    {
      url: img77,
      alt: "Villa balcony relaxation area"
    },
    {
      url: img83,
      alt: "Villa bedroom interior"
    },
    {
      url: img90,
      alt: "Villa balcony seating area"
    },
    {
      url: img95,
      alt: "Guest enjoying the balcony view"
    },
    {
      url: img98,
      alt: "Guests enjoying their stay"
    },
    {
      url: img106,
      alt: "Balcony dining area with guests"
    },
    {
      url: img108,
      alt: "Upper villa view"
    },
    {
      url: img114,
      alt: "Upper villa view"
    },
    {
      url: img120,
      alt: "Upper villa view"
    },
    {
      url: img127,
      alt: "Upper villa view"
    }
  ];

  const handleBookNow = () => {
    const message = 'Hello, I would like to book the Upper Villa.';
    const phoneNumber = '+917709589459';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      <VillaNav currentPage="upper" />

      {/* Header: two-column layout */}
      <div className="bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-2 leading-tight">
            Upper Villa
          </h1>
          <p className="text-sm sm:text-base text-[#608578] font-medium mb-4 sm:mb-6">
            Private Stay with Lake Views in Weligama · Up to 6 Guests
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 mt-6">
            {/* Left: key points */}
            <div className="space-y-8">
              {experiencePoints.map((point, index) => (
                <div key={point.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#608578]/10 text-[#608578] flex items-center justify-center font-serif font-semibold text-lg">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{point.title}</h3>
                    <ul className="mt-2 space-y-1.5">
                      {point.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-gray-600 text-sm sm:text-base">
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
                About your stay
              </h2>
              <div className="space-y-4">
                {descriptions.map((desc, index) => (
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
                  Housekeeping &amp; Good to Know
                </h3>
                <ul className="space-y-2">
                  {stayNotes.map((note, idx) => (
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

      <AmenitiesSection amenities={amenities} />
      <ImageGallery images={images} columns={3} />
      <Footer />
    </div>
  );
};

export default UpperVilla;