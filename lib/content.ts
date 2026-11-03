export const nav = [
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Kampni", href: "#kampni" },
  { label: "Art Reach", href: "#art-reach" },
  { label: "Reach Us", href: "#reach-us" },
];

export const social = [
  { label: "Instagram", href: "https://www.instagram.com/natyastemdancekampni/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UC2I6hCW_7X3bCZPoE66rwtg" },
  { label: "Facebook", href: "https://www.facebook.com/NIKCSTEMDanceKampni" },
] as const;

export const contact = {
  email: "natyakathak@gmail.com",
  phones: ["+91 98860 43111", "+91 97423 91724"],
  address: ["37, Bhoomika, 17th Cross Road", "Malleshwaram, Bengaluru 560055"],
  hours: [
    { day: "Monday to Friday", time: "11 am – 2 pm, 4:30 – 8 pm" },
    { day: "Saturday", time: "8 – 11 am" },
  ],
  map: "https://www.google.com/maps?q=37+Bhoomika+17th+Cross+Road+Malleshwaram+Bengaluru+560055&output=embed",
};

export const timeline = [
  {
    year: "1964",
    text: "Founded by Padma Vibhushan Kamaladevi Chattopadhyay with Dr Maya Rao, under Bharatiya Natya Sangh, the Indian centre of UNESCO's International Theatre Institute.",
  },
  {
    year: "1987",
    text: "Moved to Bengaluru with the support of the Government of Karnataka.",
  },
  {
    year: "1995",
    text: "Madhu Nataraj founds the STEM Dance Kampni, the institute's contemporary wing.",
  },
];

export const gurus = [
  {
    id: "maya",
    name: "Dr Maya Rao",
    role: "Founder, 1928 – 2014",
    image: "/media/maya-rao.webp",
    position: "50% 30%",
    fit: "cover",
    points: [
      "Trained under Shambhu Maharaj of the Lucknow Gharana and Sunder Prasad of the Jaipur Gharana",
      "The only Indian with a post-graduate certificate in choreography from the former USSR",
      "Sangeet Natak Akademi Award, Shantala Prashasti, Purandara Award and Tagore Ratna",
      "Her choreographies have been staged in more than 45 countries",
    ],
  },
  {
    id: "madhu",
    name: "Madhu Nataraj",
    role: "Director",
    image: "/media/madhu-nataraj.webp",
    position: "50% 50%",
    fit: "contain",
    points: [
      "Trained in Kathak under Dr Maya Rao and Guru Chitra Venugopal, and in contemporary dance in New York",
      "One of India Today's 50 Young Achievers and a Bismillah Khan Yuva Puraskar awardee",
      "Over 200 choreographies, performed in more than 50 countries",
      "Ananta Aspen Global Leadership Fellow",
    ],
  },
];

export const faculty = [
  { name: "Lakshmamma G", role: "Administrator", image: "/media/lakshmamma.webp" },
  { name: "Ramya Nagaraja", role: "Chief Co-ordinator, Faculty", image: "/media/ramya.webp" },
  { name: "Keerthi Kumar", role: "Faculty", image: "/media/keerthi.webp" },
];

export const courses = [
  {
    id: "diploma",
    name: "Diploma in Kathak",
    text: "A year-long diploma that joins Dr Maya Rao's method with Guru Shambhu Maharaj's Lucknow Gharana training, with mentorship, workshops and assessments.",
    chips: ["One year", "Three days a week", "Age 16+, 10th pass", "NIKC and JAINx certified"],
    next: "Continues into a one-year Intermediate and a two-year Advanced course.",
    image: "/media/course-2.webp",
    position: "50% 40%",
  },
  {
    id: "choreography",
    name: "Certification in Choreography",
    text: "Indian contemporary vocabulary drawn from yoga, Kathak and martial arts, taught by artists and academics.",
    chips: ["JAINx accredited"],
    image: "/media/course-4.webp",
    position: "50% 35%",
  },
  {
    id: "kathak",
    name: "Kathak Classes",
    text: "Technique, repertoire, rhythm and history on Dr Maya Rao's syllabus.",
    chips: ["Children: weekends, 10 – 11 am", "Adults: twice a week, 6 – 7 pm"],
    image: "/media/course-1.webp",
    position: "50% 55%",
  },
  {
    id: "movement",
    name: "Creative Movement",
    text: "The STEM Dance Kampni's signature regimen, open to children and adults with no prior training.",
    chips: ["Morning and evening batches"],
    image: "/media/course-3.webp",
    position: "50% 40%",
  },
];

export const disciplines = ["Kathak", "Contemporary", "Yoga", "Kalaripayattu", "Thang-Ta", "Folk and ritual forms", "Mime"];

export const programmes = [
  {
    id: "yatra",
    name: "Aseem Kala Yatra",
    lines: [
      "Since 2006, six dancers and a technician have toured rural districts and satellite towns, teaching choreography, the Natya Shastra, mime and stagecraft.",
      "Each day closes with the performance Indian Dance: From Tradition to Modernity.",
    ],
    images: [{ src: "/media/reach-1.webp", fit: "cover" as const }],
  },
  {
    id: "sankalan",
    name: "Sankalan",
    lines: [
      "Books, archival photographs and DVDs on dance, including Kathak textbooks for the Karnataka Secondary Education Examination Board.",
      "Publications include Maya Rao: A Lifetime in Choreography, and the DVD Maya to Matter.",
    ],
    images: [{ src: "/media/reach-2.webp", fit: "contain" as const }],
  },
  {
    id: "sahaja",
    name: "Sahaja",
    lines: [
      "Kampni Kutcheri: intimate solo salon concerts since 2015, with stalwarts and young artists of music, dance and theatre.",
      "Kampni Konversations: informal evenings that bring together people with different ideas and ways of life.",
    ],
    images: [
      { src: "/media/kutcheri-3.webp", fit: "contain" as const },
      { src: "/media/kutcheri-4.webp", fit: "contain" as const },
    ],
  },
  {
    id: "shaalwe",
    name: "Dance Shaal(w)e",
    lines: [
      "Dance for children in urban slums, rural areas and satellite towns, engaging mind, body and spirit through shared expression.",
      "Shaale is the Kannada word for school.",
    ],
    images: [{ src: "/media/reach-3.webp", fit: "cover" as const }],
  },
];
