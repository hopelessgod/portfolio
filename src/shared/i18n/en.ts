import type { ru } from './ru'

/** Widens the literal types of the Russian dictionary to plain strings. */
type Shape<T> = { readonly [K in keyof T]: T[K] extends string ? string : Shape<T[K]> }

export const en = {
  meta: {
    title: 'Andrey Grigorev — Frontend Developer (React, TypeScript)',
    description:
      'Projects, experience and stack of Andrey Grigorev: interfaces for large internal systems in React and TypeScript.',
  },
  a11y: {
    skipToContent: 'Skip to Content',
    mainNav: 'Site sections',
    language: 'Language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
  },
  nav: {
    log: 'Projects',
    stack: 'Stack',
    experience: 'Experience',
    contact: 'Contact',
  },
  hero: {
    role: 'Frontend Developer · React, TypeScript',
    summary:
      'I build interfaces for large internal systems: real-time data, role-based workflows, a corporate UI kit. 1.5+ years of commercial work and 250+ merge requests to production.',
    write: 'Email Me',
    github: 'GitHub',
  },
  log: {
    title: 'Projects',
    lead: 'A well log of my career: current work at the top, earlier work below. The curves show where the effort went in each project.',
    tracks: {
      interface: 'Interface',
      data: 'Data',
      quality: 'Quality',
    },
    tracksShort: {
      interface: 'I',
      data: 'D',
      quality: 'Q',
    },
    remarks: 'Interval Description',
    trackScale: 'less — more',
    groups: {
      work: 'Commercial Projects',
      personal: 'Personal Projects',
    },
    depth: 'Depth',
    interval: 'Interval',
    index: 'Intervals',
    present: 'now',
    dateUnknown: 'date to be confirmed',
    role: 'Role',
    whatIDid: 'What I Did',
    stack: 'Stack',
    stackRest: 'Rest of the Stack',
    stackMore_one: '{{count}} more technology — open the core',
    stackMore_few: '{{count}} more technologies — open the core',
    stackMore_many: '{{count}} more technologies — open the core',
    stackMore_other: '{{count}} more technologies — open the core',
    open: 'Open the Core',
    close: 'Close the Core',
    filterOn: 'Showing projects with {{tech}}',
    filterCount_one: '{{count}} project',
    filterCount_few: '{{count}} projects',
    filterCount_many: '{{count}} projects',
    filterCount_other: '{{count}} projects',
    filterReset: 'Clear Filter',
    filterBy: 'Show projects with {{tech}}',
    noMatch: 'Not used in this project',
  },
  stack: {
    title: 'Stack Lithology',
    lead: 'Pick a technology to light up every interval on the log where it was used.',
    projects_one: '{{count}} project',
    projects_few: '{{count}} projects',
    projects_many: '{{count}} projects',
    projects_other: '{{count}} projects',
    notInProjects: 'outside the projects listed',
  },
  experience: {
    title: 'Experience',
    education: 'Education',
    certificates: 'Certificates',
    english: 'English',
  },
  contact: {
    title: 'Bottom Hole: Let’s Talk',
    lead: 'Open to frontend developer roles. Email works best — I reply within a day.',
    email: 'Email',
    copy: 'Copy Address',
    copied: 'Address copied',
    copyFailed: 'Could not copy — select the address manually',
    illustration: 'Illustration: a rock core sample in the site colours',
  },
  footer: {
    builtWith: 'Built with React, TypeScript and Vite.',
  },
} as const satisfies Shape<typeof ru>
