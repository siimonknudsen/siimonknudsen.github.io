import { useId, useState } from 'react'
import ScrollAnimation from '../components/animations/ScrollAnimation'
import { Reveal } from '../components/motion'
import LogoGrid from '../components/grids/LogoGrid'
import ImageGrid from '../components/grids/ImageGrid'
import SkillCard from '../components/cards/SkillCard'
import ProcessTimeline from '../components/about/ProcessTimeline'
import LogoTile from '../components/LogoTile'
// Symbol marks (Simon, 2026-12-02), white-on-transparent masks made from
// each company's own favicon on its site.
import adtractionMark from '../assets/experience/adtraction-mark.png'
import beefitMark from '../assets/experience/beefit-mark.png'
// Zliide's "Z": its app icon from the archived zliide.com (the live site is down).
import zliideMark from '../assets/experience/zliide-mark.png'
import { LenusMark } from '../components/home/WorkedAtLogos'
import { AVATAR_SRC, onAvatarError } from '../lib/avatar'
import styles from './About.module.css'

// Simon's own roles and dates, newest first. Each job opens to two parts
// (Simon, 2026-12-02): "About the company" (a plain one-line summary) and
// "My responsibilities" (his LinkedIn intro, verbatim, from git commit
// 5a95f8a) and "Key projects" (a plain one-line explanation of each). Industry comes from the same
// source as the companies row. "Now", not "Present" — the read.cv/editorial
// convention ("Present" is LinkedIn vocabulary).
const EXPERIENCE = [
  {
    time: 'Mar 2025 — Now',
    company: 'Lenus',
    // Brand colours (2026-12-02): Lenus = its site's dark teal; Beefit = its
    // site's button blue; Zliide and Adservice = sampled from Simon's case-study
    // screenshots of their sites (zliide.com is down, adservice.com now
    // redirects to Adtraction). Freelance shows Simon's photo.
    // Logo scales re-tuned for the 56x56 tiles (2026-12-02): larger marks.
    tile: { Logo: LenusMark, scale: 0.6, bg: '#334f4f' },
    role: 'Product Designer',
    industry: 'Health & fitness software',
    about: 'Lenus is an online platform where health and fitness coaches coach their clients.',
    // My responsibilities: Simon's LinkedIn text, verbatim (git 5a95f8a).
    intro:
      'Designing the world’s leading online health coaching platform end to end: user research, UI, user testing, developer handoff, and QA, working closely with product and engineering to drive a cohesive design vision across coach acquisition, productivity, retention, and growth.',
    // Key projects: a plain title, then one sentence on what it was and what
    // I did. Facts from the LinkedIn highlights only (Simon, 2026-12-02).
    projects: [
      ['Coach sign-up', 'I designed the sign-up and onboarding flow every new coach goes through, in every country.'],
      ['Client sign-up', 'I designed the sign-up journey every new client goes through, from the first screen until they’re inside the app.'],
      ['Lena, the AI assistant', 'I designed Lena, an AI assistant inside Lenus that helps coaches do their best work in less time.'],
      ['Lenus Care', 'I designed how clients get medical GLP-1 treatment alongside their coaching, all inside the app.'],
      ['HSA/FSA payments', 'I designed how US clients can pay for one-on-one coaching with their health savings or flexible spending account.'],
      ['Food diary for coaches', 'I designed the overview where coaches see what each client eats: calories, macros, recipes and ingredients.'],
      ['Meal plan builder', 'I designed the tool coaches use to plan their clients’ meals, with shared meal plans and ingredients built from other ingredients.'],
      ['Courses and training plans', 'I designed the tools coaches use to add articles, images and text to their clients’ training plans.'],
      ['Design system', 'I worked on the shared components and styles the whole Lenus product is designed with.'],
    ],
  },
  {
    time: 'Aug 2024 — Jan 2025',
    company: 'Beefit',
    tile: { maskSrc: beefitMark, scale: 1.1, bg: '#063ef9' },
    role: 'Product Designer',
    industry: 'Health & fitness software',
    about: 'Beefit made branded mobile apps for fitness coaches. Lenus later acquired it.',
    // My responsibilities: Simon's LinkedIn text, verbatim (git 5a95f8a).
    intro:
      'I designed and built fully customized, branded mobile apps for coaches, owning each one end to end from user research and UX through UI design and launch. Every app was shaped around the coach’s brand, content, and the way they actually work with clients, so they had something genuinely their own rather than an off-the-shelf product.',
    // Key projects: a plain title, then one sentence on what it was and what
    // I did. Facts from the LinkedIn highlights only (Simon, 2026-12-02).
    projects: [
      ['Branded coaching apps', 'I designed custom mobile apps for individual fitness coaches, each one in the coach’s own brand.'],
      ['Coach websites', 'I designed and built websites for fitness coaches in WordPress.'],
      ['The Beefit platform', 'I designed screens across the wider Beefit platform, before Lenus acquired it.'],
    ],
  },
  {
    time: 'May 2023 — Feb 2024',
    company: 'Zliide',
    tile: { maskSrc: zliideMark, scale: 0.7, bg: '#0018ec' },
    role: 'Product Designer',
    industry: 'Fashion technology',
    about: 'Zliide made software for physical fashion stores.',
    // My responsibilities: Simon's LinkedIn text, verbatim (git 5a95f8a).
    intro:
      'I designed across Zliide’s platform to improve the physical fashion retail experience, working on everything from the customer-facing app to the internal tools that stores and brands rely on. I owned this work end to end, from user research through UI design and developer handoff.',
    // Key projects: a plain title, then one sentence on what it was and what
    // I did. Facts from the LinkedIn highlights only (Simon, 2026-12-02).
    projects: [
      ['In-store ordering app', 'I designed the app that lets shoppers order an item that’s out of stock, right there in the store.'],
      ['Zliide website', 'I designed Zliide’s own company website.'],
      ['Store performance dashboard', 'I designed a dashboard that shows fashion brands and store staff how their stores are doing.'],
      ['Internal dashboard', 'I designed the dashboard Zliide’s own team uses to follow the business and the product.'],
    ],
  },
  {
    time: 'Jan 2024 — Jul 2024',
    company: 'Freelance',
    // Simon's own photo, the one the home hero uses (2026-12-02; was 'SK').
    tile: { src: `${import.meta.env.BASE_URL}hero-inline/simon.jpg` },
    role: 'Product Designer',
    industry: 'Freelance',
    about: 'Freelance projects alongside my main roles.',
    // My responsibilities: Simon's LinkedIn text, verbatim (git 5a95f8a).
    intro:
      'Took on freelance design and development work alongside my main roles, handling each project hands-on.',
    // Key projects: a plain title, then one sentence on what it was and what
    // I did. Facts from the LinkedIn highlights only (Simon, 2026-12-02).
    projects: [
      ['Radio station website', 'I built the front end of the website for Sydhavnsbølgen, a community radio station in Aarhus where DJs and podcasters host their own shows.'],
      ['Zliide staff app', 'I designed an iPad app for the staff in stores that use Zliide.'],
    ],
  },
  {
    time: 'Jul 2021 — Apr 2023',
    // Adtraction acquired Adservice (Simon, 2026-12-02: show Adtraction).
    company: 'Adtraction',
    tile: { maskSrc: adtractionMark, scale: 0.9, bg: '#0d1e79' },
    role: 'Product Designer',
    industry: 'Affiliate marketing',
    about: 'Adtraction is an affiliate marketing network that connects advertisers with publishers. It acquired Adservice.',
    // My responsibilities: Simon's LinkedIn text, verbatim (git 5a95f8a).
    intro:
      'I designed across Adservice’s affiliate marketing platform, working on everything from public-facing websites to self-service tools and campaign work for major European telecom brands. I covered the full process, from user research and UX through UI design and front-end implementation.',
    // Key projects: a plain title, then one sentence on what it was and what
    // I did. Facts from the LinkedIn highlights only (Simon, 2026-12-02).
    projects: [
      ['Company websites', 'I designed Adservice’s website and the site for LeadPlatform, its lead generation product.'],
      ['Self-service campaign tool', 'I designed a tool that lets advertisers set up and run their own affiliate campaigns.'],
      ['Contest and comparison sites', 'I designed game-based contest sites for telecom campaigns, and price comparison sites for publishers.'],
      ['Campaign sites', 'I designed campaign sites and marketing material for European telecom and media brands.'],
    ],
  },
]

// Deliberately employer-agnostic: an About page outlives any one job, and a bio
// that leads with the current role reads as a LinkedIn summary and dates itself
// the moment he moves. Positioning, then range, then how he works — the current
// role is on the Experience table right below, where it belongs.
const BIO = [
  "I'm a product designer with five years of experience across health tech, fashion retail and affiliate marketing.",
  "I work end to end with product design — user research and journey mapping, UI, prototyping and user testing, then developer handoff and QA — on consumer apps, the internal tools teams run on, and the platforms behind both.",
  "I build and maintain the design systems that work sits on, and I write production-ready front-end code — this site included. That's why I care as much about what ships as what's in the file.",
]

// ExperienceRow: one job as an accordion row (Simon's blankit.supply
// "Awards" reference, 2026-11-25). Closed, it reads as a list of companies:
// the company's real logo on a tile, the company name, the dates as a quiet chip and a +/-.
// Open, it shows role · industry, then the company / what I did / result.
// The whole header row is the button, so the hit area is the full row.
// Only one row open at a time (Simon, 2026-12-02): the list owns which one
// is open; opening a row closes the others.
function ExperienceRow({ job, open, onToggle }) {
  const panelId = useId()

  return (
    <li className={styles.role} data-open={open || undefined}>
      <button
        type="button"
        className={styles.roleHeader}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <LogoTile {...job.tile} className={styles.roleMark} />
        <span className={styles.roleCompany}>{job.company}</span>
        {/* Role and industry are part of the row, visible while collapsed
            (Simon, 2026-12-02). On wide screens each takes its own column,
            lined up with the story columns below; on smaller screens they
            share one line under the company. */}
        <span className={styles.roleMetaRow}>
          <span className={styles.roleRole}>{job.role}</span>
          <span className={styles.roleDot} aria-hidden="true"> · </span>
          <span className={styles.roleIndustry}>{job.industry}</span>
        </span>
        <span className={styles.roleTime}>{job.time}</span>
        <span className={styles.roleToggle} aria-hidden="true" />
      </button>

      <div id={panelId} className={styles.rolePanel} inert={!open || undefined}>
        <div className={styles.rolePanelInner}>
          <dl className={styles.roleStory}>
            <div>
              <dt>About the company</dt>
              <dd>{job.about}</dd>
            </div>
            <div>
              <dt>My responsibilities</dt>
              <dd>
                {job.intro}
              </dd>
            </div>
            <div>
              <dt>Key projects</dt>
              <dd>
                <ul className={styles.roleProjects}>
                  {job.projects.map(([name, what]) => (
                    <li key={name}>
                      <span className={styles.roleProjectName}>{name}</span>
                      <span className={styles.roleProjectWhat}>{what}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </li>
  )
}

function About() {
  // Which experience row is open (its company), or null for none.
  const [openRole, setOpenRole] = useState(null)
  // Automatically load all logos from src/assets/logos/ folder
  // Just add your logo files to that folder - no need to update this code!
  // Supports: .png, .jpg, .jpeg, .svg, .webp
  const logoModules = import.meta.glob('../assets/logos/*.{png,jpg,jpeg,svg,webp}', {
    eager: true,
    import: 'default'
  })

  // Convert imported modules to an array of logo URLs, sorted by filename
  const companies = Object.entries(logoModules)
    .map(([path, url]) => ({
      path,
      url,
      filename: path.split('/').pop()
    }))
    .sort((a, b) => a.filename.localeCompare(b.filename))
    .map(item => ({ url: item.url, name: item.filename.replace(/\.\w+$/, '') }))

  // Automatically load all images from src/assets/about-images/ folder
  // Just add your images to that folder - no need to update this code!
  // Supports: .jpg, .jpeg, .png, .webp, .gif
  const imageModules = import.meta.glob('../assets/about-images/*.{jpg,jpeg,png,webp,gif}', {
    eager: true,
    import: 'default'
  })

  // Convert imported modules to an array of image URLs, sorted by filename
  const aboutImages = Object.entries(imageModules)
    .map(([path, url]) => ({
      path,
      url,
      filename: path.split('/').pop()
    }))
    .sort((a, b) => a.filename.localeCompare(b.filename))
    .map(item => item.url)

  // Set revised against the LinkedIn record (2026-09-04). Three changes:
  //  - UX Research and User Testing were the same competency split in two —
  //    testing is a research method, not a peer discipline — which read as
  //    padding five skills out to eight. Merged.
  //  - UX Writing is gone: nothing in the role history evidences it, and the
  //    standard is that every skill listed resurfaces in a case study.
  //  - AI Product Design and Data-Heavy Interfaces added. The first is in
  //    Simon's own LinkedIn headline and is the Lena AI work; the second is a
  //    thread running through three employers (Zliide's brand dashboard and
  //    internal dashboard, the Lenus food diary, Adservice's self-service
  //    interface) that the old set never named.
  // Copy (Simon, 2026-12-02): plain words, each one says what the skill does
  // for a business, and fits 2 lines on the card.
  const skills = [
    {
      title: 'UX Design',
      description: 'I map how people move through a product and remove the steps that stall them, so more people finish.'
    },
    {
      title: 'UI Design',
      description: 'Clear hierarchy, calm type and consistent details make screens easy to read, so people trust the product.'
    },
    {
      title: 'Design Systems',
      description: 'Shared components and tokens keep screens consistent, so teams ship faster and spend less time fixing drift.'
    },
    {
      title: 'Prototyping',
      description: 'I test ideas as clickable prototypes before anything is built, so the team spends its effort on what works.'
    },
    {
      title: 'User Research & Testing',
      description: 'Interviews, usability tests and data show what people need, so decisions rest on evidence, not opinion.'
    },
    {
      title: 'AI Product Design',
      description: 'I design AI features that explain themselves and keep people in control, so they get trusted and used.'
    },
    {
      title: 'Data-Heavy Interfaces',
      description: 'Dense data turned into clear tables, charts and dashboards, so people find what matters and act on it quickly.'
    },
    {
      title: 'Frontend Development',
      description: 'I build my own designs, so what ships matches the design and handoff takes far less time.'
    }
  ]

  // How I work (Simon, 2026-12-02). DRAFT copy written from his skills and
  // role history, for Simon to edit in his own words.
  const process = [
    {
      icon: 'understand',
      title: 'Understand',
      description: 'I start with the people and the numbers: interviews, support tickets and data show where the product stalls.'
    },
    {
      icon: 'define',
      title: 'Define',
      description: 'I turn what I learn into one clear problem and a measure of success the team agrees on.'
    },
    {
      icon: 'explore',
      title: 'Explore and prototype',
      description: 'I sketch several directions and test the strongest as clickable prototypes with real users.'
    },
    {
      icon: 'build',
      title: 'Design and build',
      description: 'I design the final screens in the design system and build the front end myself, so it ships as designed.'
    },
    {
      icon: 'measure',
      title: 'Measure and improve',
      description: 'After launch I follow the data and feedback, and keep improving what matters most.'
    }
  ]

  return (
    <>
      {/* Intro — label, portrait and bio placed on the 10-column grid */}
      <section id="about-me" className={styles.section}>
        <div className={`${styles.container} ${styles.intro}`}>
          <Reveal immediate className={styles.introLabel}>
            <h1 className={styles.label}>About</h1>
          </Reveal>

          <Reveal immediate delay={120} className={styles.portrait}>
            <img
              src={AVATAR_SRC}
              onError={onAvatarError}
              alt="Simon Knudsen"
              className={styles.portraitImg}
            />
          </Reveal>

          <Reveal immediate delay={240} className={styles.bio}>
            {BIO.map((paragraph) => (
              <p key={paragraph} className={styles.bioText}>
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Experience — label on top, full-width accordion of roles */}
      <section id="experience" className={styles.section}>
        <div className={styles.container}>
          <ScrollAnimation>
            <h2 className={styles.label}>Experience</h2>
          </ScrollAnimation>

          <ScrollAnimation>
            <ul className={styles.roles}>
              {EXPERIENCE.map((job) => (
                <ExperienceRow
                  key={job.company + job.time}
                  job={job}
                  open={openRole === job.company}
                  onToggle={() => setOpenRole((current) => (current === job.company ? null : job.company))}
                />
              ))}
            </ul>
          </ScrollAnimation>
        </div>
      </section>

      {/* Skills — 4-up cards on the inverted surface */}
      <section id="skills" className={styles.section}>
        <div className={styles.container}>
          <ScrollAnimation>
            <h2 className={styles.label}>Skills</h2>
          </ScrollAnimation>
          <div className={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <SkillCard
                key={index}
                title={skill.title}
                description={skill.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How I work: the design process as a scroll-filled timeline */}
      <section id="process" className={styles.section}>
        <div className={styles.container}>
          <ScrollAnimation>
            <h2 className={`${styles.label} ${styles.labelCentered}`}>How I work</h2>
          </ScrollAnimation>
          <ProcessTimeline steps={process} />
        </div>
      </section>

      {/* Companies — the same quiet wordmark row as the front page */}
      <section id="companies" className={styles.section}>
        <div className={styles.container}>
          <ScrollAnimation>
            <h2 className={styles.label}>Companies I&apos;ve designed for</h2>
          </ScrollAnimation>
          <div className={styles.companies}>
            <LogoGrid logos={companies} columns={5} gap="4" />
          </div>
        </div>
      </section>

      {/* Pictures */}
      <section id="pictures" className={styles.section}>
        <div className={styles.container}>
          <ScrollAnimation>
            <h2 className={styles.label}>Pictures</h2>
          </ScrollAnimation>
          <div className={styles.pictures}>
            <ImageGrid images={aboutImages} columns={5} gap="2" aspectRatio="9/16" />
          </div>
        </div>
      </section>
    </>
  )
}

export default About
