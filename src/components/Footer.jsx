import VLM_LOGO from "../assets/vlm_logo.png";
import {
  Facebook,
  Instagram,
  MessageCircle,
  Send,
  Home,
  Mountain,
} from "lucide-react";
import {
  contact,
  groundVilla,
  upperVilla,
  entireVilla,
  whatsappUrl,
} from "../content";

const Footer = () => {
  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: contact.links?.facebook,
      color: "hover:text-blue-600",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: whatsappUrl(),
      color: "hover:text-green-600",
    },
    {
      name: "Telegram",
      icon: Send,
      url: contact.links?.telegram,
      color: "hover:text-blue-500",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: contact.links?.instagram,
      color: "hover:text-pink-600",
    },
    {
      name: "Airbnb",
      icon: Home,
      url: contact.links?.airbnb,
      color: "hover:text-red-500",
    },
    {
      name: "Booking.com",
      icon: Mountain,
      url: contact.links?.booking,
      color: "hover:text-blue-700",
    },
  ].filter((social) => social.url); // a link left empty in the editor is hidden

  return (
    <footer className="text-white" style={{ backgroundColor: "#586460" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              {/* <div className="w-10 h-10 bg-white rounded flex items-center justify-center"> */}
              {/* <Mountain className="w-6 h-6 text-gray-900" /> */}
              <img src={VLM_LOGO} alt="logo" className="h-8 w-auto" />

              {/* </div> */}
              <span className="text-xl font-serif font-semibold">
                {contact.siteName}
              </span>
            </div>
            <p className="text-gray-300 text-sm">
              {contact.footerText}
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a
                href="/"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                Home
              </a>
              <a
                href="/villa/upper"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                {upperVilla.name}
              </a>
              <a
                href="/villa/ground"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                {groundVilla.name}
              </a>
              {/* check the followng link again */}
              <a
                href="/villa/entire" 
                className="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                {entireVilla.name}
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-sm text-gray-300">
              {contact.address.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
              <p>Email: {contact.email}</p>
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center gap-6">
            <h3 className="text-lg font-semibold">Follow Us & Book</h3>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center gap-2 text-gray-400 transition-colors ${social.color} group`}
                    aria-label={social.name}
                  >
                    <div
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center group-hover:bg-gray-700 transition-colors"
                      style={{ backgroundColor: "#46504D" }}
                    >
                      <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <span className="text-xs sm:text-sm">{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-grey-800 mt-8 pt-6 text-center">
          <p className="text-white-500 text-sm">
            © {new Date().getFullYear()} {contact.siteName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
