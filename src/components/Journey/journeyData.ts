export type JourneyEducation = {
  degree: string;
  period: string;
  institution: string;
  place: string;
  cgpa: string;
};

export type JourneyRole = {
  title: string;
  period: string;
};

export type JourneyEmployer = {
  name: string;
  location: string;
  logo: string;
  roles: JourneyRole[];
};

export type JourneyAchievement = {
  title: string;
  description: string;
};

export const journeyEducation: JourneyEducation = {
  degree: "B.Tech in Computer Science and Engineering",
  period: "July 2019 - June 2023",
  institution: "Lovely Professional University",
  place: "Phagwara, Punjab, India",
  cgpa: "8.45/10",
};

export const journeyAchievements: JourneyAchievement[] = [
  {
    title: "Spotlight Award",
    description: "Outstanding individual impact and excellence",
  },
  {
    title: "Squad Synergy Award",
    description: "Exceptional teamwork driving collective success",
  },
  {
    title: "Great India Alexa Hackathon",
    description: "You've Got Skills Winner",
  },
  {
    title: "ISRO Space Week",
    description: "Finalist (Indian Space Research Organisation)",
  },
];

export const journeyEmployers: JourneyEmployer[] = [
  {
    name: "Arrise Solutions India Pvt.Ltd.",
    location: "Hyderabad, Telangana, India",
    logo: "https://arrise.com/assets/icon-512.png",
    roles: [
      {
        title: "Software Development Engineer - I",
        period: "July 2024 - Present",
      },
      {
        title: "Associate Software Engineer",
        period: "July 2023 - June 2024",
      },
      {
        title: "Software Development Intern",
        period: "January 2023 - June 2023",
      },
    ],
  },
  {
    name: "Trident Group",
    location: "Ludhiana, Punjab, India",
    logo: "https://assets.tridentindia.com/favicon_32x32_1b05f460d9.png",
    roles: [
      {
        title: "IT Intern",
        period: "January 2022 - June 2022",
      },
    ],
  },
];