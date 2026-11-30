import React from "react";
//import components
import VillaNav from "../VillaNav";
import AmenitiesSection from "../AmenitiesSection";
import ImageGallery from "../ImageGallery";
import Footer from "../../../components/Footer";

// Import Entire Villa images as ES modules
import img5028 from "../../../assets/villaPages/entireVillaImages/MN0_5028.webp";
import img5094 from "../../../assets/villaPages/entireVillaImages/MN0_5094.webp";
import img4719 from "../../../assets/villaPages/groundVillaImages/MN0_4719.webp";
import img4772 from "../../../assets/villaPages/groundVillaImages/MN0_4772.webp";
import img72 from "../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -72.webp";
import img4838 from "../../../assets/villaPages/groundVillaImages/MN0_4838.webp";
import img4883 from "../../../assets/villaPages/groundVillaImages/MN0_4883.webp";
import img4985 from "../../../assets/villaPages/groundVillaImages/MN0_4985.webp";
import img4994 from "../../../assets/villaPages/groundVillaImages/MN0_4994.webp";
import img127 from "../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -127.webp";
import img5136 from "../../../assets/villaPages/groundVillaImages/MN0_5136.webp";
import img95 from "../../../assets/villaPages/upperVillaImages/Villa Lake Mountain -95.webp";

import { MessageCircle } from "lucide-react";

// Entire Villa Main Component - Mobile Responsive
const EntireVilla = () => {
  const descriptions = [
    "Take it easy at this unique, tranquil hilltop escape in Weligama. This peaceful lake-view villa by Artios combines both the Upper and Ground units into a single private booking for up to 10 guests—surrounded by lush coconut and cinnamon plantations.",
    "Close enough to the beach yet secluded from the crowds, it's ideal for families, group stays, and workations—just a 5–7 minute drive to Weligama Beach (4 km to Kai Beach Club, 6 km to Secret Pearl Bar).",
  ];

  const experiencePoints = [
    {
      title: "Upper Villa (Sleeps 7)",
      items: [
        "3 air-conditioned double bedrooms (sleeps 6) & 1 non-AC single bedroom with ceiling fan",
        "2 attached bathrooms & 1 shared common bathroom",
        "Private balconies overlooking the lake and fully equipped kitchen",
      ],
    },
    {
      title: "Ground Villa (Sleeps 3)",
      items: [
        "1 air-conditioned double bedroom (sleeps 2) & 1 air-conditioned single bedroom (sleeps 1)",
        "1 shared common bathroom",
        "Second fully equipped kitchen and private ground-floor living space",
      ],
    },
    {
      title: "Private Grounds, Lake & Forest Access",
      items: [
        "Full access to the entire property, large private garden, and sit-out spaces",
        "Direct lake access plus walking access to the natural forest area behind the garden",
        "BBQ grill, hammock, washing machine, and free parking on premises",
      ],
    },
    {
      title: "Experiences (On Request · Extra Cost)",
      items: [
        "Private chef & lake boat experiences",
        "Scooter rental, car rental & airport transfers",
        "Guided cycling tours around Weligama",
      ],
    },
  ];

  const stayNotes = [
    "Full villa booking grants exclusive access to both Upper and Ground units (up to 10 guests total).",
    "Air conditioning is available in all main bedrooms; one upper single bedroom has a ceiling fan (non-AC).",
    "An on-site caretaker is available from morning to night to assist during your stay.",
  ];

  const amenities = [
    "Air conditioning",
    "Wi-fi",
    "Lake access",
    "Lake views",
    "Sleeps ten",
    "Bed linens",
    "Hot water",
    "Ceiling fan",
    "Desk Space",
    "BBQ grill",
    "Refrigerator",
    "Kitchen & equipments",
    "Clothing storage",
    "Dining table",
    "Dishes and silverware",
    "Free parking on premises",
    "Private living room",
    "Private entrance",
    "Safe provided",
    "Mosquito nets",
    "Private garden",
    "Private Backyard",
    "Patio",
    "Hammock",
    "Cooking basics",
    "Essentials",
    "Washing machine",
    "Long term stays allowed",
  ];

  const images = [
    {
      url: img5028,
      alt: "Couple enjoying the lake house",
    },
    {
      url: img5094,
      alt: "Interior view of the lake house",
    },
    {
      url: img4719,
      alt: "Interior with Buddhist statue decoration",
    },
    {
      url: img4772,
      alt: "Lake house lobby area",
    },
    {
      url: img72,
      alt: "Outdoor area of the lake house",
    },
    {
      url: img4838,
      alt: "Guest enjoying the outdoor space",
    },
    {
      url: img4883,
      alt: "Working space in outdoor area",
    },
    {
      url: img4985,
      alt: "Ground villa view",
    },
    {
      url: img4994,
      alt: "Ground villa view",
    },
    {
      url: img127,
      alt: "Ground villa view",
    },
    {
      url: img5136,
      alt: "Ground villa view",
    },
    {
      url: img95,
      alt: "Ground villa view",
    },
  ];

  const handleBookNow = () => {
    const message = "Hello, I would like to book the Entire Villa.";
    const phoneNumber = "+917709589459";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-white">
      <VillaNav currentPage="entire" />

      {/* Header: two-column layout */}
      <div className="bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-2 leading-tight">
            Entire Villa
          </h1>
          <p className="text-sm sm:text-base text-[#608578] font-medium mb-4 sm:mb-6">
            Private Hilltop Retreat in Weligama · Upper &amp; Ground Units
            Combined (Up to 10 Guests)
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
                    <h3 className="text-lg font-semibold text-gray-900">
                      {point.title}
                    </h3>
                    <ul className="mt-2 space-y-1.5">
                      {point.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-gray-600 text-sm sm:text-base"
                        >
                          <span className="text-[#608578] mt-1.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: description + book now + guest notes */}
            <div className="md:border-l md:border-gray-200 md:pl-14">
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-4">
                About your stay
              </h2>
              <div className="space-y-4">
                {descriptions.map((desc, index) => (
                  <p
                    key={index}
                    className="text-gray-600 text-base sm:text-lg leading-relaxed"
                  >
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

              {/* Guest Access & Good to Know */}
              <div className="mt-8 p-5 rounded-xl bg-[#608578]/5 border border-[#608578]/20">
                <h3 className="text-base font-semibold text-gray-900 mb-2.5">
                  Guest Access &amp; Good to Know
                </h3>
                <ul className="space-y-2">
                  {stayNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-gray-600 text-sm leading-relaxed"
                    >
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

export default EntireVilla;
