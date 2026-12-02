/**
 * The projects, in the order they appear on the front page. `allArchiveProjects`
 * adds the campaign work that only shows on the Archive page and in the nav's
 * Archive dropdown.
 *
 * `noMedia` marks a project whose imagery doesn't exist yet — the card renders
 * its plate with no image requests.
 */
export const allProjects = [
  {
    id: 'zliide-app',
    title: "Zliide In-Store Ordering App",
    description: "Redesigned an in-store ordering app increasing physical fashion stores monthly store revenue.",
    // summary: short line for the nav dropdown previews (2026-12-02).
    summary: "Ordering app for fashion stores, at retail tech company Zliide.",
    tags: ["Product Design", "Design System"]
  },
  {
    id: 'apple-home-app',
    title: "Apple Home App",
    description: "Solved several user frictions and added consumption tracking to add awareness of electricty, water and heat consumption.",
    summary: "Concept redesign of Apple's smart home app, adding energy tracking.",
    tags: ["Product Design", "Design System"]
  },
  {
    id: 'zliide-website',
    title: "Zliide Website",
    description: "Redesigned the company website, enhancing the user experience and improving engagement and conversion rate.",
    summary: "Company website for Zliide, a fashion retail tech company.",
    tags: ["Product Design", "Design System", "Frontend Development"]
  },
  {
    id: 'adservice-website',
    title: "Adservice Website",
    description: "Redesigned the company website, enhancing the user experience and improving engagement and conversion rate.",
    summary: "Company website for Adservice, an affiliate marketing company.",
    tags: ["Product Design", "Design System", "Frontend Development"]
  },
  {
    id: 'leadplatform-website',
    title: "Adservice LeadPlatform Website",
    description: "Designed a marketing website for a gamification lead generating concept increasing conversion rate.",
    summary: "Marketing website for a game-based lead tool.",
    tags: ["Product Design", "Frontend Development"]
  },
  {
    id: 'zliide-dashboard',
    title: "Zliide Dashboard",
    description: "Designed a dashboard interface providing fashion brand stakeholders with important data statistics.",
    summary: "Data dashboard for fashion brands, at Zliide.",
    tags: ["Product Design", "Design System"]
  },
]

// Additional archive-only projects (campaigns) — shown on the Archive page and
// in the nav's Archive dropdown.
export const archiveProjects = [
  {
    id: 'ekstrabladet-comparison',
    title: "Ekstra Bladet Comparison Website",
    description: "Designed the comparison website and campaign material for Ekstra Bladet at Adservice.",
    summary: "Deal comparison website for Danish newspaper Ekstra Bladet.",
    tags: ["Product Design", "Design System", "Marketing Design", "Frontend Development"]
  },
  {
    id: 'telia-campaign',
    title: "Telia Campaign",
    description: "Designed the campaign website and campaign material for Telia's affiliate campaign at Adservice.",
    summary: "Game-based lead campaign site for telecom company Telia.",
    tags: ["Product Design", "Design System", "Marketing Design"]
  },
  {
    id: 'talkmore-campaign',
    title: "Talkmore Campaign",
    description: "Designed the campaign website and campaign material for Talkmore's affiliate campaign at Adservice.",
    summary: "Game-based lead campaign site for mobile operator Talkmore.",
    tags: ["Product Design", "Design System", "Marketing Design"]
  },
  {
    id: 'benergy-campaign',
    title: "b.energy Campaign",
    description: "Designed the campaign website and campaign material for b.energy's affiliate campaign at Adservice.",
    summary: "Game-based lead campaign site for electricity company b.energy.",
    tags: ["Product Design", "Design System", "Marketing Design"]
  },
  {
    id: 'aarstiderne-campaign',
    title: "Aarstiderne Campaign",
    description: "Designed the campaign website and campaign material for Aarstiderne affiliate campaign at Adservice.",
    summary: "Game-based lead campaign for meal box company Aarstiderne.",
    tags: ["Product Design", "Design System", "Marketing Design"],
    // No imagery exists for this project yet — skips the hero/thumb requests
    // (they used to 404 through every format) but keeps the placeholder frame.
    noMedia: true
  },
]

export const allArchiveProjects = [...allProjects, ...archiveProjects]
