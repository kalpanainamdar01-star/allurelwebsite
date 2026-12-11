export const slugify = (value) => value
  .toLowerCase()
  .trim()
  .replace(/&/g, "and")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

export const collections = [
  {
    title: "Sarees",
    text: "Silk drapes and elegant sarees for celebrations and everyday occasions.",
    images: [
      { title: "Ivory & green silk", img: "/img1.jpg", alt: "Model wearing an ivory saree with a green blouse", description: "An elegant ivory drape paired with a contrasting green blouse, suited to celebrations and special gatherings.", price: "Price on request" },
      { title: "Ivory wedding silk", img: "/img2.jpg", alt: "Model wearing an ivory saree with a gold border", description: "A classic ivory saree with a warm gold border for wedding ceremonies and traditional occasions.", price: "Price on request" },
      { title: "Classic cream drape", img: "/img3.jpg", alt: "Model wearing a cream saree with a gold border", description: "A graceful cream drape with a subtle gold finish, styled for an understated festive look.", price: "Price on request" },
      { title: "Cream zari saree", img: "/img4.jpg", alt: "Model wearing a cream saree with a gold border", description: "A soft cream saree finished with a traditional gold border for a timeless occasion look.", price: "Price on request" },
      { title: "Mint green silk", img: "/img5.jpg", alt: "Model wearing a mint green silk saree", description: "A fresh mint-green silk look with delicate traditional detailing and a soft sheen.", price: "Price on request" },
      { title: "Rose party saree", img: "/img6.jpg", alt: "Model wearing a rose pink saree", description: "A graceful rose-pink saree that brings a soft pop of colour to parties and festive events.", price: "Price on request" },
      { title: "Blue zari saree", img: "/img7.jpg", alt: "Model wearing a pale blue saree with a blue zari border", description: "A pale blue drape with a refined zari border, balancing a traditional finish with a light palette.", price: "Price on request" },
      { title: "Seafoam embroidered saree", img: "/img8.jpg", alt: "Model wearing a pale seafoam saree with embroidery", description: "A pale seafoam saree with light embroidery for elegant daytime celebrations.", price: "Price on request" },
      { title: "Rose and teal silk", img: "/img9.jpg", alt: "Model wearing a rose saree with a teal blouse and border", description: "A rose-toned saree paired with a contrasting teal blouse and richly detailed border.", price: "Price on request" },
    ],
  },
  {
    title: "Dresses",
    text: "Modern ethnic styles with thoughtful details for day and evening.",
    images: [
      { title: "Blush occasion suit", img: "/img10.jpg", alt: "Model wearing a blush pink occasion suit", description: "A blush-toned occasion suit with delicate details for celebrations and evening gatherings.", price: "Price on request" },
      { title: "Sage embroidered co-ord", img: "/img12.jpg", alt: "Model wearing a pale sage embroidered co-ord set", description: "A relaxed pale-sage set with subtle embroidery and a coordinated finish.", price: "Price on request" },
      { title: "Seafoam co-ord", img: "/img13.jpg", alt: "Model wearing a seafoam embroidered co-ord set", description: "A fresh seafoam co-ord with embroidery, designed for an easy yet polished look.", price: "Price on request" },
      { title: "Floral white dress", img: "/img17.jpg", alt: "Model wearing a white floral embroidered dress", description: "A light white dress with floral embroidery, bringing a graceful feel to daytime occasions.", price: "Price on request" },
      { title: "Pink floral occasion set", img: "/img20.jpg", alt: "Model wearing a light outfit with pink floral detailing", description: "A light occasion look with floral colour and delicate finishing for daytime celebrations.", price: "Price on request" },
      { title: "Champagne embroidered set", img: "/img22.jpg", alt: "Model wearing a champagne embroidered suit with a draped dupatta", description: "A champagne-toned suit with delicate embroidery and a flowing dupatta.", price: "Price on request" },
      { title: "Ivory floral occasion suit", img: "/img23.jpg", alt: "Model wearing an ivory suit with floral embroidery", description: "An ivory suit with soft floral embroidery and a coordinating dupatta for an elegant occasion look.", price: "Price on request" },
      { title: "Emerald embroidered set", img: "/img24.jpg", alt: "Model wearing an emerald green embroidered kurta set", description: "A rich emerald-green kurta set accented with embroidery for a polished festive look.", price: "Price on request" },
    ],
  },
  {
    title: "Festive wear",
    text: "Rich colours and refined embroidery for your special moments.",
    images: [
      { title: "Plum embroidered gown", img: "/img11.jpg", alt: "Model wearing a plum embroidered gown", description: "A deep plum gown with ornate embroidery for evening celebrations and special occasions.", price: "Price on request" },
      { title: "Scarlet embroidered anarkali", img: "/img14.jpg", alt: "Model wearing a scarlet red embroidered anarkali", description: "A vivid scarlet anarkali with gold embroidery, made for wedding and festive gatherings.", price: "Price on request" },
      { title: "Plum evening dress", img: "/img15.jpg", alt: "Model wearing a plum embroidered evening dress", description: "A richly coloured plum evening style with decorative embroidery for a statement finish.", price: "Price on request" },
      { title: "Ivory anarkali", img: "/img16.jpg", alt: "Model wearing an ivory embroidered anarkali", description: "An ivory anarkali with embroidery, made for weddings, family occasions and festive gatherings.", price: "Price on request" },
      { title: "Magenta celebration suit", img: "/img18.jpg", alt: "Model wearing a magenta embroidered festive suit", description: "A vivid magenta festive suit with embroidered accents for celebrations and special events.", price: "Price on request" },
      { title: "Royal blue festive suit", img: "/img19.jpg", alt: "Model wearing a royal blue embroidered suit", description: "A royal-blue embroidered suit with a bold, celebratory colour story.", price: "Price on request" },
      { title: "Olive embroidered suit", img: "/img21.jpg", alt: "Model wearing an olive embroidered suit", description: "An olive-toned suit with embroidered detail for a distinctive festive look.", price: "Price on request" },
    ],
  },
];

export const lookbook = [
  { cls: "m1", img: "img26.jpg", w: 1024, h: 1024, alt: "Maroon bridal lehenga with gold embroidery displayed on a mannequin" },
  { cls: "m2", img: "img27.jpg", w: 1024, h: 1024, alt: "Folded silk sarees in rich colours with gold borders" },
  { cls: "m3", img: "img28.jpg", w: 900, h: 1350, alt: "Close-up of ivory fabric with detailed gold embroidery" },
  { cls: "m4", img: "img29.jpg", w: 1024, h: 1024, alt: "Model wearing a teal saree with a gold border" },
  { cls: "m5", img: "img30.jpg", w: 1280, h: 640, alt: "Maroon silk fabric with intricate gold floral embroidery" },
  { cls: "m6", img: "img31.jpg", w: 620, h: 620, alt: "Artisan hand-embroidering a red and gold textile" },
  { cls: "m7", img: "img32.jpg", w: 1024, h: 1024, alt: "Purple embroidered outfit with gold detailing" },
  { cls: "m8", img: "img33.jpg", w: 2048, h: 1024, alt: "Fashion design sketch and fabrics arranged on a work table" },
  { cls: "m9", img: "img34.jpg", w: 3000, h: 1000, alt: "Colourful embroidered outfits displayed on a clothing rack" },
];

export const whyUs = [
  { title: "Checked piece by piece", text: "Every saree and dress is inspected for stitching, colour and finish before it ships." },
  { title: "Bulk without compromise", text: "Large orders keep the same fabric and embroidery quality as the sample you approved." },
  { title: "Fresh designs, often", text: "New patterns arrive through the season, so your shelves never look the same twice." },
];

export const processSteps = [
  { title: "Design", text: "Our designers draw the pattern, border and colour story." },
  { title: "Fabric", text: "We choose silk, georgette and cotton by touch and drape." },
  { title: "Stitch and embroider", text: "Skilled hands cut, stitch and add gold work." },
  { title: "Check and dispatch", text: "Each piece is inspected, packed and sent on time." },
];

export const stats = [
  { to: 500, label: "Designs in catalogue" },
  { to: 100, label: "% quality checked" },
  { to: 25, label: "Cities supplied" },
  { to: 10, label: "+ years of craft" },
];

export const marquee = ["Silk Sarees", "Designer Dresses", "Bridal Wear", "Festive Edit", "Everyday Elegance"];
