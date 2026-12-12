export const site = {
  name: "Elton Sakyi",
  url: "https://elton-sakyi-portfolio.vercel.app",
  title: "Elton Sakyi, software engineer",
  description:
    "Backend engineer in Atlanta. I build the parts of software that have to be right the first time: ledgers that explain every balance, permissions that hold on the server, data that admits what it doesn't know.",
  email: "eltonsakyi@proton.me",
  mailto: "mailto:eltonsakyi@proton.me?subject=Hello%20Elton",
  linkedin: "https://www.linkedin.com/in/elton-sakyi/",
  github: "https://github.com/Knight-Frost",
  resume: "/Elton_Sakyi_CV.pdf",
} as const;

/**
 * The handwritten notes in the margins. These are the only lines on the page
 * written as asides from Elton rather than to the reader, so they are
 * kept here, apart from the rest of the copy, where they are easy to rewrite
 * in Elton's own voice.
 */
export const notes = {
  ledger: "nothing here can be edited. mistakes get a new line, so every balance can be explained.",
  work: "the numbers are real. I counted.",
  contact: "I answer my own email.",
} as const;
