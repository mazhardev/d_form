// ─── Edit your business details here ────────────────────────────────
export const BUSINESS = {
  name: "Muhammad Dairy",
  tagline: "Khalis Desi Ghee, made from fresh cream",
  since: 1975,
  city: "Okara, Punjab, Pakistan",
  street: "Opposite Azhar Residences, Sheikh Basti, GT Road",
  address: "Opposite Azhar Residences, Sheikh Basti, GT Road, Okara, Punjab, Pakistan",
  whatsappDisplay: "0305 684 7007",
  whatsappIntl: "923056847007", // international format, no + or spaces
};

// Social profiles. Paste the real URL of each page you have; leave the rest null.
// Every non-null link shows in the footer AND is added to the site's structured
// data (sameAs), which helps Google and AI assistants connect your brand.
export const SOCIAL = {
  whatsapp: `https://wa.me/${BUSINESS.whatsappIntl}`,
  facebook: null, // e.g. "https://www.facebook.com/MuhammadDairyOkara"
  instagram: null, // e.g. "https://www.instagram.com/muhammaddairy"
  tiktok: null, // e.g. "https://www.tiktok.com/@muhammaddairy"
  youtube: null, // e.g. "https://www.youtube.com/@muhammaddairy"
};

// TEMPORARY sample prices — replace with real prices.
// Set `price` to a number (in PKR) to show prices and order totals.
// Leave it as null to show "Price on WhatsApp".
export const PRODUCTS = [
  {
    id: "ghee-1kg",
    name: "Desi Ghee",
    size: "1 kg",
    price: 3200,
    note: "Our everyday pack, slow-cooked from fresh cream",
    image: "/media/ghee-1kg.jpg",
    policy: "returnable",
    courierCharge: 890, // highest PKR courier charge for this pack (see SHIPPING below)
  },
  {
    id: "ghee-2-5kg",
    name: "Desi Ghee",
    size: "2.5 kg",
    price: 7800,
    note: "Family pack for the month's cooking",
    image: "/media/ghee-2-5kg.jpg",
    policy: "returnable",
    courierCharge: 1860,
  },
  {
    id: "ghee-5kg",
    name: "Desi Ghee",
    size: "5 kg",
    price: 15200,
    note: "Bulk pack for big families, shops and events",
    image: "/media/ghee-5kg.jpg",
    policy: "returnable",
    courierCharge: 2485,
  },
  {
    id: "makhan-1kg",
    name: "Fresh Makhan",
    size: "1 kg",
    price: 2400,
    note: "Hand-churned white butter, made to order",
    image: "/media/step3.jpg",
    policy: "returnable",
    courierCharge: 890, // TCS Express 1 kg, same as the 1 kg ghee pack
  },
];

// Delivery and returns, used for Google's product data (shippingDetails and
// hasMerchantReturnPolicy). Keep this in step with the delivery and returns FAQ in lib/i18n.js.
// - Okara city: free delivery, same day (doodh, dahi, makhan and ghee).
// - Other cities: desi ghee and makhan, by courier, usually about 2 days; the charge depends on weight.
//   Doodh and dahi are Okara city only.
//   Google only accepts a shipping rate for the whole of Pakistan, so each couriered pack's
//   `courierCharge` is the most it costs: TCS's own rate calculator, Okara to Karachi, checked
//   Dec 25, 2026, incl. fuel surcharge and GST. 5 kg: Economy 5kg box Rs 2,485 (Lahore Rs 1,765).
//   TCS offers Economy only for 5 kg, so 1 kg and 2.5 kg use TCS Express Delivery (Rs 890, Rs 1,860).
//   Set `courierCharge` to null to drop a pack's shipping data.
export const SHIPPING = {
  courierTransitDays: [1, 2], // usual min and max days on the way by courier
  courierHandlingDays: [0, 1], // days to pack and hand to the courier
};

export const RETURNS = {
  returnable: { days: 7, freeReturn: true }, // desi ghee and makhan: 7 days, the dairy pays the return courier
  fresh: { days: 0 }, // doodh and dahi: no returns; replaced the same day if they arrive spoiled
};

// Our animals. All photos below are free to use without credit. If you add a photo whose
// licence asks for credit, add `credit: { by, license, url }` and a strip is shown on it.
// To use your own photo, put it in public/media/herd/ and point `image` at it.
// List two photos under `images` to show them as a pair. With `image: null` an illustration is shown.
export const HERD = [
  {
    id: "nili-ravi",
    name: "Nili-Ravi Buffalo",
    label: "The buffalo of Okara & Sahiwal",
    text: "Named after the Ravi river and famous across Punjab for rich, creamy milk with high butterfat, the best start for desi ghee.",
    // Two free stock photos of black buffaloes side by side (look-alikes, breed not confirmed).
    // No credit needed: Pixabay Content License and Unsplash License.
    // https://pixabay.com/photos/animals-murrah-buffalo-mammals-8352685/
    // https://unsplash.com/photos/a-black-cow-standing-on-top-of-a-dirt-field-P5k-ApR77gA
    image: "/media/herd/nili-ravi.jpg",
    alt: "Two young black buffaloes standing in green grass",
    images: [
      { src: "/media/herd/nili-ravi.jpg", alt: "Two young black buffaloes standing in green grass" },
      { src: "/media/herd/nili-ravi-2.jpg", alt: "A black buffalo on a village path beside a wheat field" },
    ],
    icon: "buffalo",
  },
  {
    id: "sahiwal",
    name: "Sahiwal Cow",
    label: "From neighbouring Sahiwal",
    text: "Pakistan's best-known dairy cow: hardy, calm and prized for good, wholesome milk.",
    // Public domain (USAID Pakistan, Sahiwal herd book launch, Lahore 2017), no credit needed:
    // https://commons.wikimedia.org/wiki/File:USAID_and_Punjab_Livestock_and_Dairy_Department_Launch_the_First_Ever_Livestock_Herd_Book_in_Punjab_(38402399316).jpg
    image: "/media/herd/sahiwal.jpg",
    alt: "Red-brown Sahiwal cow in a decorated red halter, held by its keeper",
    icon: "cow",
  },
  {
    id: "care",
    name: "Cared for daily",
    label: "Healthy animals, pure milk",
    text: "Our animals are fed, watered and looked after every day, because pure ghee starts with healthy animals.",
    // Two photos side by side. Both Pexels licence, no credit needed:
    // https://www.pexels.com/photo/buffalo-in-a-sunlit-barn-shelter-41212972/
    // https://www.pexels.com/photo/woman-tending-to-buffalo-in-rural-setting-34407912/
    image: "/media/herd/care.jpg",
    alt: "A buffalo standing in a clean, shaded dairy shed",
    images: [
      { src: "/media/herd/care.jpg", alt: "A buffalo standing in a clean, shaded dairy shed" },
      { src: "/media/herd/care-2.jpg", alt: "A woman in white looking after buffaloes in a village yard" },
    ],
    icon: "care",
  },
];

// Milk and dahi: daily supply in Okara city, and bulk orders for weddings, functions and hotels.
// Photos and credits work the same way as HERD.
export const DAIRY_ITEMS = [
  {
    id: "doodh",
    name: "Khalis Doodh",
    urdu: "خالص دودھ",
    text: "Pure milk from our dairy, nothing mixed in. Daily for your home or hotel, or in bulk for your function.",
    // Pexels licence, no credit needed (Karachi, Pakistan):
    // https://www.pexels.com/photo/a-man-milking-a-cow-7983055/
    image: "/media/doodh.jpg",
    alt: "A farmer milking a buffalo into a steel bucket",
    icon: "milk",
  },
  {
    id: "dahi",
    name: "Khalis Dahi",
    urdu: "خالص دہی",
    text: "Fresh dahi made from pure milk, ready for raita, lassi and serving your guests.",
    // Two photos, one above the other. Both Pexels licence, no credit needed:
    // https://www.pexels.com/photo/yogurt-on-a-clay-bowl-with-mint-leaves-5191723/
    // https://www.pexels.com/photo/white-ceramic-bowl-filled-with-yogurt-10809259/
    image: "/media/dahi.jpg",
    alt: "Fresh white dahi in a clay bowl with mint",
    images: [
      { src: "/media/dahi.jpg", alt: "Fresh white dahi in a clay bowl with mint" },
      { src: "/media/dahi-2.jpg", alt: "Creamy dahi in a ceramic bowl" },
    ],
    icon: "dahi",
  },
];

// `at` is where each step starts in the process video, in seconds.
export const STEPS = [
  { at: 0, img: "/media/step1.jpg", title: "Fresh cream", text: "We start with fresh cream collected from milk." },
  { at: 10.5, img: "/media/step2.jpg", title: "Churning", text: "The cream is churned by hand until the makhan separates." },
  { at: 34, img: "/media/step3.jpg", title: "Makhan", text: "Soft white butter is gathered, washed and kept clean." },
  { at: 43.5, img: "/media/step4.jpg", title: "Slow cooking", text: "The makhan is melted and cooked slowly in a large degchi." },
  { at: 49.5, img: "/media/step5.jpg", title: "Clarifying", text: "It simmers until the water cooks off and the ghee turns golden." },
  { at: 56.5, img: "/media/step6.jpg", title: "Filtering", text: "The hot ghee is strained to remove every bit of residue." },
  { at: 62.5, img: "/media/step7.jpg", title: "Weighed & packed", text: "Every pack is weighed and sealed, ready for your kitchen." },
];

const BP = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p) => `${BP}${p}`;

export const waLink = (text) =>
  `https://wa.me/${BUSINESS.whatsappIntl}?text=${encodeURIComponent(text)}`;

export const mapsLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address)}`;

export const formatPKR = (n) => "Rs " + Number(n).toLocaleString("en-PK");

// Public site URL (with trailing slash), used for SEO: canonical link, sitemap, Google business data.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://muhammaddairy.online/";
