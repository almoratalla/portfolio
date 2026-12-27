// import tallya from "../public/showcase/ShowcaseTallya.png";
// import foryou from "../public/showcase/ShowcaseForYou.png";
// import ccphean from "../public/showcase/ShowcaseCcphean.png";

export const navLinks = [
  {
    name: 'Home',
    url: '',
  },
  {
    name: 'Projects',
    url: 'projects',
  },
  {
    name: 'Experience',
    url: 'experiences',
  },

  {
    name: 'About',
    url: 'about',
  },
  {
    name: 'Contact',
    url: 'contact',
  },
]

export const contactLinks = {
  github: 'https://github.com/almoratalla',
  linkedin: 'https://www.linkedin.com/in/realmoratalla/',
  fem: 'https://www.frontendmentor.io/profile/almoratalla',
  codewars: 'https://www.codewars.com/users/realmoratalla',
}

export const featuredProjects = [
  {
    name: 'Giku',
    description:
      'A budgeting and bill-splitting app for iPhone and Android. Track spending, set budgets, and split costs with friends to see who owes whom.',
    techStack: ['Typescript', 'React Native', 'Expo', 'Firebase', 'SQLite'],
    demo: '../showcase/ShowcaseGiku.png',
    url: 'https://giku.alainmoratalla.com/',
  },
  {
    name: 'GuessAI',
    description:
      'GuessAI is a futuristic, playful, and social guessing game powered by artificial intelligence.',
    techStack: ['OpenAI', 'Firebase', 'LangChain'],
    demo: '../showcase/ShowcaseGuessAI.png',
    url: 'https://guessai-iota.vercel.app/',
  },
  {
    name: 'TALLYA',
    description:
      'A versatile tallying app for managing seating capacity, realtime seat counts, and creating seat plans.',
    techStack: ['Next.js', 'Firebase', 'Pusher'],
    demo: '../showcase/ShowcaseTallya.png',
    url: 'https://usher-tally.vercel.app/',
  },
  {
    name: 'ForYou',
    description:
      'A concept that visualizes personal youtube profile data using React and Node.js built around googleapis; OAuth2 and youtube data api v3.',
    techStack: ['Typescript', 'React', 'Node.js', 'Youtube Data API'],
    demo: '../showcase/ShowcaseForYou.png',
    url: 'https://foryou-ahk2.onrender.com/',
  },
  {
    name: 'Ccphean',
    description:
      'A bug tracking app that lets you manage projects, issues and tasks while providing insights on data and productivity.',
    techStack: ['Typescript', 'Angular', 'ASP .Net Core', 'SQL Server', 'Azure'],
    demo: '../showcase/ShowcaseCcphean.png',
    url: 'https://ccphean.azurewebsites.net/',
  },
]
