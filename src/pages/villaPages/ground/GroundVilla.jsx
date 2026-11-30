import React from 'react';
//import components
import VillaNav from '../VillaNav';
import AmenitiesSection from '../AmenitiesSection';
import ImageGallery from '../ImageGallery';
import Footer from '../../../components/Footer';

// Import Ground Villa images as ES modules
import img4702 from '../../../assets/villaPages/groundVillaImages/MN0_4702.webp';
import img4719 from '../../../assets/villaPages/groundVillaImages/MN0_4719.webp';
import img4742_2 from '../../../assets/villaPages/groundVillaImages/MN0_4742 2.webp';
import img4772 from '../../../assets/villaPages/groundVillaImages/MN0_4772.webp';
import img4835 from '../../../assets/villaPages/groundVillaImages/MN0_4835.webp';
import img4838 from '../../../assets/villaPages/groundVillaImages/MN0_4838.webp';
import img4883 from '../../../assets/villaPages/groundVillaImages/MN0_4883.webp';
import img4985 from '../../../assets/villaPages/groundVillaImages/MN0_4985.webp';
import img4994 from '../../../assets/villaPages/groundVillaImages/MN0_4994.webp';
import img5040 from '../../../assets/villaPages/groundVillaImages/MN0_5040.webp';
import img5136 from '../../../assets/villaPages/groundVillaImages/MN0_5136.webp';
import img5403 from '../../../assets/villaPages/groundVillaImages/MN0_5403.webp';

import { MessageCircle } from 'lucide-react';

// Lake House Main Component
const GroundVilla = () => {
  const descriptions = [
    "Make some memories at this unique, family-friendly lakeside retreat in Weligama. Enjoy a peaceful stay at our fully furnished Lake Mountain Villa, featuring stunning lake views and a private ground-floor entrance.",
    "Ideal for families, couples, or long stays, the villa offers complete privacy with 2 comfortable bedrooms (one double, one single), 1 shared bathroom, a cozy living area with a sofa, dining space, sun beds overlooking the water, a BBQ setup, and private parking."
  ];

  const experiencePoints = [
    {
      title: "Your Private Lakeside Retreat",
      items: [
        "Ground-floor villa with a private entrance for complete privacy",
        "Sun beds and outdoor seating overlooking the lake",
        "Private parking on the premises"
      ]
    },
    {
      title: "Bedrooms & Living Space",
      items: [
        "2 bedrooms (1 double bed, 1 single bed) with 1 shared common bathroom",
        "Cozy living area with a sofa, AC, ceiling fans, and hot water",
        "Fast wifi with a dedicated desk space"
      ]
    },
    {
      title: "Kitchen, Dining & BBQ",
      items: [
        "Fully equipped private kitchen with cooking basics and refrigerator",
        "Dedicated indoor dining area for relaxed meals",
        "Private outdoor BBQ setup"
      ]
    }
  ];

  const stayNotes = [
    "Housekeeping is provided daily.",
    "Linen and towel changes are included every two days (daily changes available upon request for an additional charge).",
    "While there is no 24-hour caretaker on the property, our team is always available to assist you whenever required."
  ];

  const amenities = [
    'Air conditioning',
    'Wifi',
    'Washing machine',
    'Refrigerator',
    'Sleeps three',
    'Lake access',
    'Private entrance',
    'Private garden',
    'Mosquito net',
    'Hot water',
    'Patio',
    'Desk Space',
    'Ceiling fan',
    'Dining table',
    'Essentials',
    'Dishes and silverware',
    'Bed linens',
    'Private Backyard',
    'Cooking basics',
    'Hammock',
    'Kitchen',
    'BBQ grill',
    'Free parking on premises',
    'Long term stays allowed'
  ];

  const images = [
    {
      url: img4702,
      alt: "Couple enjoying the lake house"
    },
    {
      url: img4719,
      alt: "Interior view of the lake house"
    },
    {
      url: img4742_2,
      alt: "Interior with Buddhist statue decoration"
    },
    {
      url: img4772,
      alt: "Lake house lobby area"
    },
    {
      url: img4835,
      alt: "Outdoor area of the lake house"
    },
    {
      url: img4838,
      alt: "Guest enjoying the outdoor space"
    },
    {
      url: img4883,
      alt: "Working space in outdoor area"
    },
    {
      url: img4985,
      alt: "Ground villa view"
    },
    {
      url: img4994,
      alt: "Ground villa view"
    },
    {
      url: img5040,
      alt: "Ground villa view"
    },
    {
      url: img5136,
      alt: "Ground villa view"
    },
    {
      url: img5403,
      alt: "Ground villa view"
    }
  ];

  const handleBookNow = () => {
    const message = 'Hello, I would like to book the Ground Villa.';
    const phoneNumber = '+917709589459';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      <VillaNav currentPage="ground" />

      {/* Header: two-column layout */}
      <div className="bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-2 leading-tight">
            Ground Villa
          </h1>
          <p className="text-sm sm:text-base text-[#608578] font-medium mb-4 sm:mb-6">
            Lake View Villa in Weligama · Private Kitchen &amp; Peaceful Stay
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

export default GroundVilla;