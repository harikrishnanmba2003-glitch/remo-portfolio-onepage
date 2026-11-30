/* =====================================================================
   YOUR DETAILS. This is the only file you need to edit.

   - Leave a value as "" (empty) or a list as [] to hide it.
     An empty list hides the whole section and its menu link.
   - Put images in the  portfolio/images/  folder and write their
     path here, for example  photo: "images/portrait.webp".
   - Save the file and refresh the browser to see the change.
   ===================================================================== */

window.PORTFOLIO = {
  profile: {
    name: "Remo Joshuva R",
    // Optional: the letters in the top-left badge. Leave "" to use the first
    // letters of the first and last words of the name.
    initials: "RJ",
    role: "Analytics Consultant",

    // The hero types these one after another. Use [] to show only `role`.
    rotatingRoles: [
      "Analytics Consultant",
      "Business & Data Analytics Student",
      "English Literature Graduate",
    ],

    tagline:
      "I completed my undergraduate degree in English Literature at Loyola College, Chennai. I am currently pursuing postgraduate studies in business and data analytics at VELS University. I am a curious person who enjoys learning new things and exploring different opportunities.",
    location: "Chennai, India",
    email: "remojoshuva7878@gmail.com",
    // Shown in the contact section and on the printed resume. Leave "" to keep it off the site.
    phone: "+91 9042671607",

    // Photo: a file in the images/ folder. A cut-out with a transparent
    // background stands in front of the coloured card. Leave "" to show
    // your initials instead.
    photo: "images/portrait.webp",

    // Resume PDF: a file in the images/ folder that visitors can download.
    // Leave "" and the Resume button prints this page as a clean one-column
    // resume instead. The PDF is a snapshot: replace it after you change
    // your details.
    resumePdf: "images/Remo_Joshuva_R_Resume.pdf",

    // Green "available" note at the top and the spinning badge by the photo.
    // Set available: false to hide both.
    available: true,
    availabilityText: "Open to internships",
    badgeText: "Open to internships",

    // Each paragraph is one string. The first one is shown larger.
    about: [
      "Hi, I’m Remo Joshuva. I’m a friendly and curious person who loves learning new things and exploring different ideas. I enjoy meeting new people, working with others, and taking on new challenges. I believe in improving myself every day and making the most of every opportunity. I’m someone who likes to keep things simple, stay positive, and enjoy life.",
      "I am currently learning Python and data analytics, and I am interested in exploring opportunities in technology and software development.",
      "I am eager to learn new skills, gain practical experience, and contribute to meaningful projects. I am open to internships and opportunities that help me grow professionally.",
    ],

    // Small cards under the About text. Use [] to hide them.
    highlights: [
      { title: "Learning new skills", text: "I am curious and enjoy learning new things." },
      { title: "Practical experience", text: "I want to gain hands-on experience through internships." },
      { title: "Meaningful projects", text: "I want to contribute to projects that matter." },
    ],
  },

  // Numbers shown under the hero, e.g. { value: "2", label: "Years of experience" }. Use [] to hide.
  stats: [],

  // featured: true makes a project full width at the top.
  // image: "images/project-1.jpg" (leave "" for a coloured cover).
  projects: [
    {
      title: "Community Welfare and Education Project",
      year: "2026",
      role: "Intern, Janodayam NGO",
      summary: "A community-based project focused on social welfare and education.",
      highlights: [
        "Participated in community outreach activities and interacted with sanitation workers.",
        "Conducted needs assessment meetings to understand community challenges.",
        "Assisted in explaining government welfare schemes to community members.",
        "Participated in field visits to support educational and social welfare initiatives.",
      ],
      tech: ["Community interaction", "Communication", "Needs assessment", "Field visits"],
      image: "",
      live: "",
      code: "",
      featured: true,
    },
  ],

  // Newest first. start and end are shown as "start — end".
  // Leave end: "" for a current role (shows "Present"); leave start: "" to show only the end year.
  experience: [
    {
      role: "Social Welfare and Education Intern",
      company: "Janodayam Social Education Centre",
      location: "Chennai",
      start: "Dec 2025",
      end: "Jan 2026",
      points: [
        "Participated in community outreach activities and interacted with sanitation workers and local communities.",
        "Assisted in conducting needs assessment meetings and understanding community challenges.",
        "Helped explain government welfare schemes and educational opportunities to community members.",
        "Participated in field visits and supported social welfare and educational initiatives.",
      ],
    },
  ],

  skills: [
    { group: "Strengths", items: ["Communication", "Adaptability", "Community interaction"] },
    { group: "Learning", items: ["Python", "Data analytics", "Business analytics"] },
  ],

  // Newest first. year is optional, e.g. "2024 – 2026".
  education: [
    {
      degree: "Postgraduate studies in business and data analytics",
      school: "VELS University",
      year: "Present",
      note: "",
    },
    {
      degree: "B.A. English Literature",
      school: "Loyola College, Chennai",
      year: "",
      note: "",
    },
  ],

  // e.g. { name: "Google Data Analytics", issuer: "Google", year: "2026", url: "" }. url and points are optional.
  certifications: [
    { name: "Internship Completion Certificate: Social Welfare and Education (10 Dec 2025 – 9 Jan 2026)", issuer: "Janodayam Social Education Centre, Chennai", year: "2026", url: "",
      points: [
        "Visited field work areas in Aynavaram (Dr. Ambedkar Nagar and Pudhu Nagar), Saidapet and Korukkupet, meeting community leaders, students and youth groups.",
        "Completed the internship with a certificate from the Project Director, noting my punctuality, commitment and sincere involvement.",
      ],
    },
  ],

  contact: {
    heading: "Let's work together.",
    text: "I am open to internships and opportunities that help me grow professionally. The fastest way to reach me is email.",
  },

  // e.g. { label: "LinkedIn", url: "https://linkedin.com/in/username" }.
  // label decides the icon: GitHub, LinkedIn, X, Twitter, Instagram,
  // YouTube, Dribbble. Anything else (Medium, Behance, a blog) gets a globe.
  socials: [],
};
