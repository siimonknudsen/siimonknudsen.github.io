import { useId, useState } from 'react'
import ScrollAnimation from '../components/animations/ScrollAnimation'
import { Reveal } from '../components/motion'
import LogoGrid from '../components/grids/LogoGrid'
import ImageGrid from '../components/grids/ImageGrid'
import SkillCard from '../components/cards/SkillCard'
import LogoTile from '../components/LogoTile'
import adserviceLogo from '../assets/logos/ad-service.png'
import { LenusMark, BeefitLogo, ZliideLogo } from '../components/home/WorkedAtLogos'
import { AVATAR_SRC, onAvatarError } from '../lib/avatar'
import skill1 from '../assets/skills/skill-1.webp'
import skill2 from '../assets/skills/skill-2.webp'
import skill3 from '../assets/skills/skill-3.webp'
import skill4 from '../assets/skills/skill-4.webp'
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
    // Key projects: plain one-line explanations, facts from the LinkedIn
    // highlights only (Simon, 2026-12-02).
    projects: [
      ['Coach Onboarding Portal', 'the sign-up flow every new coach goes through, in every country.'],
      ['Lena AI', 'an AI assistant that helps coaches do their best work in less time.'],
      ['Lenus Care', 'medical GLP-1 treatment that clients get alongside their coaching, all in the app.'],
      ['Food Diary Overview', 'shows coaches what each client eats: calories, macros, recipes and ingredients.'],
      ['Courses & Training Plans', 'lets coaches add articles, visuals and text to a training plan.'],
      ['Design system', 'the shared building blocks the whole product is designed with.'],
    ],
  },
  {
    time: 'Aug 2024 — Jan 2025',
    company: 'Beefit',
    tile: { Logo: BeefitLogo, scale: 1.35, bg: '#063ef9' },
    role: 'Product Designer',
    industry: 'Health & fitness software',
    about: 'Beefit made branded mobile apps for fitness coaches. Lenus later acquired it.',
    // My responsibilities: Simon's LinkedIn text, verbatim (git 5a95f8a).
    intro:
      'I designed and built fully customized, branded mobile apps for coaches, owning each one end to end from user research and UX through UI design and launch. Every app was shaped around the coach’s brand, content, and the way they actually work with clients, so they had something genuinely their own rather than an off-the-shelf product.',
    // Key projects: plain one-line explanations, facts from the LinkedIn
    // highlights only (Simon, 2026-12-02).
    projects: [
      ['Coaching apps', 'custom, branded mobile apps for individual fitness coaches and their clients.'],
      ['Coach websites', 'websites for coaches, designed and built in WordPress.'],
      ['Platform design', 'interface work across the wider platform before Lenus acquired Beefit.'],
    ],
  },
  {
    time: 'May 2023 — Feb 2024',
    company: 'Zliide',
    tile: { Logo: ZliideLogo, scale: 1.35, bg: '#0018ec' },
    role: 'Product Designer',
    industry: 'Fashion technology',
    about: 'Zliide made software for physical fashion stores.',
    // My responsibilities: Simon's LinkedIn text, verbatim (git 5a95f8a).
    intro:
      'I designed across Zliide’s platform to improve the physical fashion retail experience, working on everything from the customer-facing app to the internal tools that stores and brands rely on. I owned this work end to end, from user research through UI design and developer handoff.',
    // Key projects: plain one-line explanations, facts from the LinkedIn
    // highlights only (Simon, 2026-12-02).
    projects: [
      ['In-store ordering app', 'lets shoppers order an item that\'s out of stock, right there in the store.'],
      ['Zliide.com', 'the company\'s own website.'],
      ['Store performance dashboard', 'shows fashion brands and store staff how their stores are doing.'],
      ['Internal dashboard', 'gives Zliide\'s own team an overview of the business and product.'],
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
    // Key projects: plain one-line explanations, facts from the LinkedIn
    // highlights only (Simon, 2026-12-02).
    projects: [
      ['Sydhavnsbølgen website', 'for a community radio station in Aarhus where DJs and podcasters host their own shows.'],
      ['Zliide staff app', 'an iPad app for store staff.'],
    ],
  },
  {
    time: 'Jul 2021 — Apr 2023',
    company: 'Adservice',
    tile: { maskSrc: adserviceLogo, scale: 1.6, bg: '#133361' },
    role: 'Product Designer',
    industry: 'Affiliate marketing',
    about: 'Adservice was an affiliate marketing platform that connected advertisers with publishers.',
    // My responsibilities: Simon's LinkedIn text, verbatim (git 5a95f8a).
    intro:
      'I designed across Adservice’s affiliate marketing platform, working on everything from public-facing websites to self-service tools and campaign work for major European telecom brands. I covered the full process, from user research and UX through UI design and front-end implementation.',
    // Key projects: plain one-line explanations, facts from the LinkedIn
    // highlights only (Simon, 2026-12-02).
    projects: [
      ['Adservice.com and LeadPlatform', 'the company website and its lead generation product site.'],
      ['Self-service tool', 'lets advertisers set up and run affiliate campaigns themselves.'],
      ['Contest and comparison sites', 'game-based contest sites for telecom campaigns, and price comparison sites for publishers.'],
      ['Campaign material', 'campaign sites and marketing material for European telecom and media brands.'],
    ],
  },
]

// The four card backgrounds, cycled across the eight skills the way the Figma
// grid alternates them.
const SKILL_BACKGROUNDS = [skill1, skill4, skill2, skill3, skill4, skill2, skill3, skill1]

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
                      <span className={styles.roleProjectName}>{name}:</span> {what}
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
    .map(item => item.url)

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
  // Copy still names methods and tools rather than asserting outcomes.
  const skills = [
    {
      title: 'UX Design',
      description: 'User flows, information architecture and journey mapping — the structure before anything is drawn.'
    },
    {
      title: 'UI Design',
      description: 'Layout, type, colour and interaction states, built in Figma as components, not one-off screens.'
    },
    {
      title: 'Design Systems',
      description: 'Tokens, components and usage rules, kept in sync with the code that actually implements them.'
    },
    {
      title: 'Prototyping',
      description: 'Clickable and coded prototypes for testing flows and interaction detail before engineering commits.'
    },
    {
      title: 'User Research & Testing',
      description: 'Interviews, usability sessions and behavioural data behind each decision.'
    },
    {
      title: 'AI Product Design',
      description: 'Designing assistants and AI features into an existing product, where the output is probabilistic.'
    },
    {
      title: 'Data-Heavy Interfaces',
      description: 'Dashboards and reporting tools that make dense operational data quick to read and act on.'
    },
    {
      title: 'Frontend Development',
      description: 'React, CSS and design tokens. I implement my own work, so the detail survives to production.'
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
                image={SKILL_BACKGROUNDS[index % SKILL_BACKGROUNDS.length]}
              />
            ))}
          </div>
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
