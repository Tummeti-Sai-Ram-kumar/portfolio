export type SkillTech = {
  name: string;
  icon: string;
  href: string;
};

export type SkillCategory = {
  header: string;
  tech: SkillTech[];
};

export const skills: SkillCategory[] = [
  {
    header: "Languages",
    tech: [
      {
        name: "C",
        icon: "https://upload.wikimedia.org/wikipedia/commons/1/18/C_Programming_Language.svg",
        href: "https://en.cppreference.com/w/c",
      },
      {
        name: "C++",
        icon: "https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg",
        href: "https://isocpp.org/",
      },
      {
        name: "JavaScript",
        icon: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
        href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      },
      {
        name: "TypeScript",
        icon: "https://www.typescriptlang.org/favicon-32x32.png",
        href: "https://www.typescriptlang.org/",
      },
    ],
  },
  {
    header: "Technologies",
    tech: [
      {
        name: "HTML5",
        icon: "https://www.w3.org/html/logo/badge/html5-badge-h-solo.png",
        href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      },
      {
        name: "CSS3",
        icon: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg",
        href: "https://www.w3.org/Style/CSS/",
      },
      {
        name: "Tailwind CSS",
        icon: "https://tailwindcss.com/favicons/favicon-32x32.png",
        href: "https://tailwindcss.com/",
      },
      {
        name: "REST APIs",
        icon: "src/components/Skills/assets/restapi.png",
        href: "https://developer.mozilla.org/en-US/docs/Glossary/REST",
      },
      {
        name: "GraphQL",
        icon: "https://upload.wikimedia.org/wikipedia/commons/1/17/GraphQL_Logo.svg",
        href: "https://graphql.org/",
      },
      {
        name: "SQL",
        icon: "https://www.postgresql.org/media/img/about/press/elephant.png",
        href: "https://www.w3schools.com/sql/",
      },
      {
        name: "NoSQL",
        icon: "https://www.mongodb.com/favicon.ico",
        href: "https://www.mongodb.com/nosql-explained",
      },
      {
        name: "AWS S3",
        icon: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
        href: "https://aws.amazon.com/s3/",
      },
    ],
  },
  {
    header: "Libraries",
    tech: [
      {
        name: "React.js",
        icon: "https://react.dev/favicon.ico",
        href: "https://react.dev/",
      },
      {
        name: "Next.js",
        icon: "https://nextjs.org/favicon.ico",
        href: "https://nextjs.org/",
      },
      {
        name: "PixiJS",
        icon: "https://pixijs.com/images/favicon.png",
        href: "https://pixijs.com/",
      },
      {
        name: "Redux",
        icon: "https://redux.js.org/img/redux.svg",
        href: "https://redux.js.org/",
      },
      {
        name: "Node.js",
        icon: "https://nodejs.org/static/images/logo.svg",
        href: "https://nodejs.org/",
      },
      {
        name: "Jest",
        icon: "https://jestjs.io/img/jest.png",
        href: "https://jestjs.io/",
      },
    ],
  },
  {
    header: "Tools",
    tech: [
      {
        name: "Git",
        icon: "https://git-scm.com/images/logos/downloads/Git-Icon-1788C.svg",
        href: "https://git-scm.com/",
      },
      {
        name: "GitLab",
        icon: "https://gitlab.com/favicon.ico",
        href: "https://about.gitlab.com/",
      },
      {
        name: "Webpack",
        icon: "https://cdn.jsdelivr.net/gh/webpack/media@master/logo/icon.png",
        href: "https://webpack.js.org/",
      },
      {
        name: "Babel",
        icon: "https://raw.githubusercontent.com/babel/logo/master/babel.svg",
        href: "https://babeljs.io/",
      },
      {
        name: "Figma",
        icon: "https://www.figma.com/favicon.ico",
        href: "https://www.figma.com/",
      },
      {
        name: "Storybook",
        icon: "https://raw.githubusercontent.com/storybookjs/brand/master/icon/icon-storybook-default.svg",
        href: "https://storybook.js.org/",
      },
      {
        name: "Postman",
        icon: "src/components/Skills/assets/postman.svg",
        href: "https://www.postman.com/",
      },
      {
        name: "MongoDB",
        icon: "https://www.mongodb.com/favicon.ico",
        href: "https://www.mongodb.com/",
      },
    ],
  },
  {
    header: "DevOps",
    tech: [
      {
        name: "Vercel",
        icon: "https://vercel.com/favicon.ico",
        href: "https://vercel.com/",
      },
      {
        name: "GitLab CI/CD",
        icon: "https://gitlab.com/favicon.ico",
        href: "https://docs.gitlab.com/ee/ci/",
      },
      {
        name: "Agile/Scrum",
        icon: "https://www.scrumalliance.org/favicon.ico",
        href: "https://agilemanifesto.org/",
      },
      {
        name: "Jira",
        icon: "https://jira.atlassian.com/favicon.ico",
        href: "https://www.atlassian.com/software/jira",
      },
      {
        name: "Confluence",
        icon: "https://confluence.atlassian.com/favicon.ico",
        href: "https://www.atlassian.com/software/confluence",
      },
    ],
  },
  {
    header: "AI Tools",
    tech: [
      {
        name: "Cursor",
        icon: "https://cursor.com/favicon.ico",
        href: "https://cursor.com/",
      },
      {
        name: "Copilot",
        icon: "https://github.githubassets.com/images/modules/site/copilot/copilot.png",
        href: "https://github.com/features/copilot",
      },
    ],
  },
];