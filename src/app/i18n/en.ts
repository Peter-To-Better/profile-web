import type { Dictionary } from ".";

const en: Dictionary = {
  meta: {
    title: "Peter Chen | Full-stack and AI developer",
    description:
      "Peter Chen builds web platforms, back ends and AI agents, and writes about lessons learned along the way. Think clear. Build better. Grow forward.",
    projectsTitle: "All projects | Peter Chen",
    projectsDescription: "Web platforms, online stores, AI agents and landing pages built by Peter Chen.",
  },
  skip: "Skip to content",
  nav: {
    label: "Main",
    home: "Peter to better, home",
    open: "Open menu",
    close: "Close menu",
    work: "Work",
    stack: "Stack",
    about: "About",
    contact: "Contact",
    blog: "Blog",
    switchTo: "中文",
  },
  hero: {
    lines: ["Think clear.", "Build better.", "Grow forward."],
    intro:
      "I'm Peter Chen, a developer in Taiwan. I build web platforms, the back ends behind them and AI agents, one draft at a time.",
    work: "See the work",
    contact: "Get in touch",
    draftBefore: "Draft",
    draftAfter: (total) => `of ${total}`,
    hint: "Scroll, or drag the P",
    dot: "Every draft stays. Drag the P to look behind it.",
    canvas: "The letter P drawn as a stack of 24 drafts, rough at the back and finished at the front",
  },
  work: {
    heading: ["Things I took from a problem to a working system"],
    all: "All projects",
    visit: (site) => `Visit ${site}`,
    code: "View the code on GitHub",
  },
  stack: {
    heading: ["How the pieces connect"],
    intro: "What each project runs on, from the screen down to the data.",
    pick: "Project",
    layers: ["Interface", "Services", "Agents and integrations", "Data and delivery"],
    usedIn: (project) => ` (used in ${project})`,
  },
  about: {
    heading: ["Better is a habit, not a finish line"],
    photo: "Peter Chen in a dark suit",
    dot: "That's Peter.",
    paragraphs: [
      "I started on the front end, moved into back ends, and now spend much of my time on AI agents and retrieval. Each step began the same way: something I couldn't do yet.",
      "I like to understand how the work is really done before I write code. If something has to be repeated by hand every day, it's probably worth automating. If it isn't, I'll say so.",
    ],
    blogBefore: "Then I write it down, including the parts that went wrong, on ",
    blogLink: "my blog",
    blogAfter: ".",
  },
  writing: { heading: "Lately on the blog", intro: "Working notes, in Traditional Chinese.", all: "Read all posts" },
  contact: {
    heading: ["What would you like to make better?"],
    intro: "A project, a question or a suggestion. A rough first draft is fine.",
    name: "Name",
    email: "Email",
    subject: "Subject (optional)",
    message: "Message",
    send: "Send message",
    sending: "Sending",
    missing: "Add your name, email and a message, then send again.",
    sent: "Message sent. I'll reply to the email you gave.",
    failed: (email) => `The message didn't go through. Try again, or write to ${email}.`,
  },
  notFound: { heading: "This page doesn't exist", intro: "The address may be mistyped, or the page has moved.", home: "Back to home" },
  footer: { rest: "Let Dot rest", wake: "Wake Dot up" },
  projects: {
    heading: "All projects",
    intro: "From live platforms to the landing pages I learned on.",
    builtWith: (tech) => `Built with ${tech.join(", ")}`,
    visit: "Visit site",
    code: "View code",
  },
};

export default en;
