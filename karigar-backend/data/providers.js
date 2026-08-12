// In-memory "database" for Project 2.
// A real database (MongoDB/PostgreSQL) gets swapped in during a later project —
// for now this array is our single source of truth on the server.

const CATEGORIES = [
  { id: "electrician", label: "Electrician" },
  { id: "plumber", label: "Plumber" },
  { id: "tutor", label: "Tutor" },
  { id: "tailor", label: "Tailor" },
  { id: "mechanic", label: "Mechanic" },
  { id: "painter", label: "Painter" },
  { id: "carpenter", label: "Carpenter" },
  { id: "beautician", label: "Beautician" }
];

let providers = [
  { id: 1, name: "Rakesh Verma", category: "electrician", area: "Gomti Nagar", rating: 4.8, reviews: 132, verified: true,
    bio: "14 years wiring homes and shops across Gomti Nagar. Same-day emergency callouts.", tags: ["Wiring", "Inverter setup", "Emergency"], phone: "+911234567890" },
  { id: 2, name: "Salma Khan", category: "tutor", area: "Hazratganj", rating: 4.9, reviews: 88, verified: true,
    bio: "Maths and Science tutor for grades 6-10. Patient, exam-focused teaching style.", tags: ["CBSE", "Maths", "Home visits"], phone: "+911234567891" },
  { id: 3, name: "Deepak Singh", category: "plumber", area: "Alambagh", rating: 4.6, reviews: 64, verified: true,
    bio: "Leak repairs, bathroom fittings and full pipeline installation. Transparent quotes.", tags: ["Leak repair", "Fittings"], phone: "+911234567892" },
  { id: 4, name: "Imran Ansari", category: "tailor", area: "Indira Nagar", rating: 4.7, reviews: 51, verified: false,
    bio: "Custom stitching and alterations for men's formalwear. 48-hour turnaround.", tags: ["Alterations", "Formalwear"], phone: "+911234567893" },
  { id: 5, name: "Sunita Yadav", category: "beautician", area: "Aliganj", rating: 4.9, reviews: 97, verified: true,
    bio: "Bridal and party makeup, home service available across Aliganj and Indira Nagar.", tags: ["Bridal", "Home service"], phone: "+911234567894" },
  { id: 6, name: "Arvind Kumar", category: "mechanic", area: "Gomti Nagar", rating: 4.5, reviews: 73, verified: true,
    bio: "Two-wheeler and small car servicing. Doorstep pickup for major repairs.", tags: ["Doorstep pickup", "Servicing"], phone: "+911234567895" },
  { id: 7, name: "Rehana Begum", category: "painter", area: "Hazratganj", rating: 4.4, reviews: 39, verified: false,
    bio: "Interior and exterior painting, texture work and waterproofing.", tags: ["Texture work", "Waterproofing"], phone: "+911234567896" },
  { id: 8, name: "Manoj Tiwari", category: "carpenter", area: "Alambagh", rating: 4.8, reviews: 110, verified: true,
    bio: "Custom furniture, modular kitchens and repair work. Free on-site estimates.", tags: ["Modular kitchen", "Estimates"], phone: "+911234567897" },
  { id: 9, name: "Farah Sheikh", category: "tutor", area: "Aliganj", rating: 4.6, reviews: 44, verified: true,
    bio: "English and Spoken English coaching for school students and adults.", tags: ["English", "Spoken English"], phone: "+911234567898" },
  { id: 10, name: "Vikram Chauhan", category: "electrician", area: "Indira Nagar", rating: 4.3, reviews: 29, verified: false,
    bio: "Residential wiring and appliance repair. Evening and weekend availability.", tags: ["Appliance repair", "Weekends"], phone: "+911234567899" }
];

let nextId = providers.length + 1;

function getNextId() {
  return nextId++;
}

module.exports = {
  providers,
  CATEGORIES,
  getNextId
};
