// All text and photos shown on the website live in the /content folder.
// The client edits those files through Pages CMS (forms are set up in .pages.yml).
import contact from "../content/contact.json";
import home from "../content/home.json";
import services from "../content/services.json";
import reviews from "../content/reviews.json";
import groundVilla from "../content/ground-villa.json";
import upperVilla from "../content/upper-villa.json";
import entireVilla from "../content/entire-villa.json";

export { contact, home, services, reviews, groundVilla, upperVilla, entireVilla };

// Opens WhatsApp with an optional ready-written message.
export const whatsappUrl = (message) => {
  const number = String(contact.whatsappNumber).replace(/\D/g, "");
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${query}`;
};
