// Single source of truth for the portfolio's content.
// Dates are 'YYYY-MM'. Every duration and "X+ years" on the site is calculated from them,
// so nothing here needs updating as time passes. Set `end: null` for the current role.

export const portfolio = {
  // palette: 'sun' | 'night' | 'studio'
  // font: 'editorial' | 'grotesk' | 'condensed' | 'poster'
  // Fonts other than 'editorial' also need their Google Fonts family added in public/index.html.
  theme: { palette: 'sun', font: 'editorial' },

  person: {
    name: 'Sanjeet Kumar Sangam',
    firstName: 'Sanjeet',
    lastName: 'Sangam',
    initials: 'SS.',
    title: 'Software Engineer',
    location: 'Gurugram',
    email: 'asanjeetsangam15@gmail.com',
    // Generated from resume/resume.md (npm run resume, or the "Build résumé PDF" GitHub Action).
    resumeUrl: `${process.env.PUBLIC_URL}/Sanjeet-Kumar-Sangam-Resume.pdf`,
    careerStart: '2022-07',
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sanjeet-kumar-sangam-09097421a/' },
      { label: 'GitHub', href: 'https://github.com/sanjeetSangam' },
      { label: 'VellaMotion', href: 'https://vellamotion.com' },
    ],
  },

  hero: {
    headline: 'Building accessible web products,',
    headlineHighlight: 'and shipping original software.',
    intro:
      "Full-stack engineer at Think Future Technologies. Creator of VellaMotion, a desktop app for video editors that's live on the Microsoft Store.",
  },

  glance: [
    { label: 'Experience', value: '{years}', note: 'Shipping production React apps since 2022' },
    { label: 'Shipped product', value: 'VellaMotion', note: 'Self-built desktop app, live on Microsoft Store' },
    { label: 'Specialty', value: 'Accessible React', note: 'React, Next.js, TypeScript, WCAG' },
    { label: 'Also comfortable with', value: 'Full stack', note: 'FastAPI, Supabase, MongoDB, Docker' },
  ],

  roles: [
    {
      company: 'Think Future Technologies',
      title: 'Software Engineer L2',
      focus: 'Web accessibility · WCAG',
      where: 'Gurugram',
      start: '2024-12',
      end: null,
      summary: 'Web accessibility (WCAG) for enterprise React apps: around 1,000 accessibility issues resolved so far.',
      description:
        'Making large enterprise React apps usable for everyone: auditing them against WCAG, fixing what fails (around 1,000 accessibility issues resolved so far) and building accessible components the rest of the team reuses, alongside regular product feature work.',
    },
    {
      company: 'Codinova Technologies',
      title: 'Software Engineer L1',
      focus: 'Next.js · React Native · GraphQL',
      where: 'Noida',
      start: '2024-06',
      end: '2024-11',
      description:
        'Built web and mobile apps with Next.js and React Native (NativeWind), and moved data fetching to GraphQL to cut over-fetching and server load.',
    },
    {
      company: 'DemandFarm',
      title: 'Product Solution Engineer',
      focus: 'Salesforce · Enterprise SaaS · Account Planner',
      where: 'Pune',
      start: '2022-07',
      end: '2024-06',
      description:
        'Around two years of Salesforce development and feature work on Account Planner Enterprise, including the full comments system with tagging for the review and main apps, plus parameter-driven components and data visualisations.',
    },
  ],

  work: {
    heading: ['Two products,', 'both in production.'],
    intro: 'A self-built desktop app sold on the Microsoft Store, and an ERP that contractors run real sites with.',
    vellamotion: {
      meta: 'Live on Microsoft Store · Windows 10/11 · Premiere Pro panel',
      facts: [
        ['Problem', 'A parallax shot from a still photo takes an editor about an hour by hand.'],
        ['Solution', 'One click: on-device ML splits the photo into depth layers and puts an animated shot on the Premiere timeline. Also animates newspapers and charts.'],
        ['Built', 'The desktop app, the Premiere UXP panel, the ML pipeline, licensing and checkout, store packaging, and the website.'],
        ['Status', 'Live with its first active users. Free, Pro and subscription tiers.'],
      ],
      builtWith: 'On-device ML, Premiere UXP, Windows · MSIX, Polar checkout',
      storeUrl: 'https://apps.microsoft.com/detail/9PCZXNG12X2N',
      siteUrl: 'https://vellamotion.com',
    },
    thekedar: {
      meta: 'In daily use · Commercial · Web app',
      facts: [
        ['Problem', 'Contractors track labour, wages, advances and site costs in paper registers that never add up.'],
        ['Solution', 'A construction ERP: daily attendance drives wages automatically, every expense is categorised, and budget vs. actual is always visible.'],
        ['Built', 'Product design, the React front end, the Supabase data model and auth, and PDF site reports.'],
      ],
      builtWith: 'React 19, Supabase, Tailwind v4, React Router 7, jsPDF',
      liveUrl: 'https://thekedar.gharbnao.in/',
    },
  },

  toolkit: [
    { group: 'Frontend', items: ['React · Next.js', 'TypeScript', 'React Native', 'Tailwind CSS', 'WCAG · ARIA'] },
    { group: 'Backend', items: ['Node.js · Express', 'Python · FastAPI', 'GraphQL · Socket.io', 'MongoDB · Supabase', 'Salesforce'] },
    { group: 'DevOps', items: ['Google Cloud (GCP)', 'Docker · Compose', 'GitHub Actions', 'Linux · Bash', 'Caddy · Netlify'] },
    { group: 'Desktop & media', items: ['Premiere Pro UXP', 'On-device ML', 'After Effects', 'Blender', 'Figma'] },
  ],

  contact: {
    eyebrow: 'Hiring for frontend or full-stack?',
    text: 'Open to teams that care about accessible, well-built products. Usually replies within a day.',
  },
};
