export interface TeamMember {
  id: string;
  initials: string;
  name: {
    ar: string;
    en: string;
  };
  role: string;
  bio: {
    ar: string;
    en: string;
  };
  profileUrl: string;
}

export const teamData: TeamMember[] = [
  {
    id: "mazen-alkhadami",
    initials: "MA",
    name: {
      ar: "Mazen Alkhadami",
      en: "Mazen Alkhadami",
    },
    role: "Web & Software Developer",
    bio: {
      ar: "مطور مواقع وبرمجيات، أركز على بناء حلول رقمية عملية وعالية الجودة.",
      en: "Web and software developer focused on building practical, high-quality digital solutions.",
    },
    profileUrl: "https://mazenalkhadami-protofilo.vercel.app/",
  },
  {
    id: "musab-al-nagri",
    initials: "MN",
    name: {
      ar: "Musab Al-Nagri",
      en: "Musab Al-Nagri",
    },
    role: "Senior Full-Stack Developer & IT Specialist",
    bio: {
      ar: "متخصص في تطوير الحلول الرقمية المتكاملة وتقنيات المعلومات.",
      en: "Specialist in developing integrated digital solutions and information technology.",
    },
    profileUrl: "https://musabalnagri.lovable.app/",
  },
  {
    id: "ramzi",
    initials: "R",
    name: {
      ar: "Ramzi",
      en: "Ramzi",
    },
    role: "Visual Identity & Print Designer",
    bio: {
      ar: "متخصص في الهوية البصرية والعلامات التجارية والتصميم التحريري والإنتاج الطباعي.",
      en: "Specialist in visual identity, branding, editorial design, and print production.",
    },
    profileUrl: "https://www.instagram.com/9rmzi_?dmpr=Zng0eHF0YnA5N3Zx",
  },
];
