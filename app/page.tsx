import styles from "./page.module.css";
import SideNav from "./components/SideNav";
import YCProof from "./components/YCProof";

type Course = { code: string; name: string };
type CourseSection = { label: string; courses: Course[] };
type CourseEntry =
  | { dept: string; courses: Course[]; sections?: never }
  | { dept: string; courses?: never; sections: CourseSection[] };

const coursework: CourseEntry[] = [
  {
    dept: "Mathematics & Statistics",
    courses: [
      { code: "Math 55A/B", name: "Studies in Algebra & Analysis" },
      { code: "STAT 210", name: "Graduate Probability" },
      { code: "STAT 220", name: "Bayesian Inference" },
      { code: "STAT 236", name: "Sparse Inference, Network & Text Analysis" },
      { code: "STAT 242", name: "Time Series" },
      { code: "STAT 139", name: "Linear Models" },
      { code: "STAT 288", name: "AI and Earth Observations for Sustainable Development" },
      { code: "STAT 110", name: "Introduction to Probability" },
      { code: "STAT 111", name: "Statistical Inference" },
    ],
  },
  {
    dept: "Computer Science",
    courses: [
      { code: "COMPSCI 1210", name: "Theoretical Computer Science" },
      { code: "COMPSCI 136", name: "Economics and Computation" },
      { code: "COMPSCI 37", name: "Incentives in the Wild" },
      { code: "COMPSCI 2430", name: "Advanced Computer Networks" },
      { code: "COMPSCI 2881R", name: "AI Alignment and Safety" },
      { code: "COMPSCI 181", name: "Machine Learning" },
      { code: "COMPSCI 124", name: "Algorithms and Data Structures" },
      { code: "COMPSCI 1261", name: "Privacy, Fairness & Validity" },
      { code: "COMPSCI 61", name: "Systems Programming" },
      { code: "COMPSCI 91R", name: "Supervised Reading and Research" },
    ],
  },
  {
    dept: "Economics & Entrepreneurship",
    courses: [
      { code: "ECON 10A", name: "Principles of Economics: Microeconomics" },
      { code: "ECON 10B", name: "Principles of Economics: Macroeconomics" },
      { code: "ECON 1011A", name: "Intermediate Microeconomics: Advanced" },
      { code: "ECON 1021", name: "Using Markets to Solve Social Problems" },
      { code: "ENG-SCI 139", name: "Innovation in Science and Engineering" },
    ],
  },
  {
    dept: "Physics",
    courses: [
      { code: "PHYSICS 143A", name: "Quantum Mechanics I" },
      { code: "PHYSICS 151", name: "Mechanics" },
      { code: "USQIS", name: "Fermilab's Quantum Information Science Summer School" },
      { code: "Qubit by Qubit", name: "Introduction to Quantum Computing" },
    ],
  },
  {
    dept: "Social Sciences",
    courses: [
      { code: "SOCIOL 1136", name: "Work and Culture" },
      { code: "WOMGEN 1225", name: "Visions of Feminism in the 21st Century" },
      { code: "WOMGEN 1410", name: "The Politics of Personal Writing" },
      { code: "EXPOS 20", name: "Expository Writing: Gender & Mental Health" },
      { code: "GENED 1033", name: "Conflict Resolution in a Divided World" },
      { code: "GENED 1159", name: "American Capitalism" },
    ],
  },
];

const skills = {
  computational: ["Python", "C++", "R", "PyTorch", "TensorFlow", "SQL", "Inspect", "Pandas", "scikit-learn", "Next.js", "Flask", "Supabase", "Qiskit"],
  applied: [
    "LLM finetuning",
    "economic modeling",
    "mechanism design",
    "algorithmic game theory",
    "statistical inference",
    "multi-agent systems",
    "differential privacy",
    "algorithmic fairness",
    "market simulation",
    "risk assessment",
  ],
};

const awards = [
  { year: '2024',                         name: 'Honor Medal for Outstanding Results in International Olympiads',  org: 'Institute of Atomic Physics' },
  { year: '2022',                         name: 'Silver Medal · Best Female Contestant',                          org: 'European Physics Olympiad' },
  { year: '2022',                         name: 'Finalist, Biomedical Engineering Category',                      org: 'Regeneron ISEF' },
  { year: '2022',                         name: 'Honor Medal for Outstanding Results in International Olympiads',  org: 'Institute of Atomic Physics' },
  { year: '2022',                         name: '"Florea Uliu" Award for Top Results in National Olympiads',      org: 'Romanian Physics Society' },
  { year: '2021',                         name: 'Gold Medal · Third Place · Best Female Contestant',              org: 'European Physics Olympiad' },
  { year: '2021',                         name: 'Gold Medal',                                                     org: 'Nordic-Baltic Physics Olympiad' },
  { year: '2021',                         name: 'Gold Medal',                                                     org: 'International Zhautykov Olympiad in Physics' },
  { year: '2021',                         name: 'Honorable Mention',                                              org: 'Asian Physics Olympiad' },
  { year: '2021',                         name: 'First Place',                                                    org: 'Romanian Science and Engineering Fair' },
  { year: '2017, 2018, 2019, 2021, 2022', name: 'Gold Medal · First Place (2021)',                               org: 'Romanian National Physics Olympiad' },
  { year: '2019',                         name: 'Gold Medal',                                                     org: 'Romanian National Mathematics Olympiad' },
  { year: '2017',                         name: 'Member of the Romanian National Team',                           org: 'Junior Balkan Mathematical Olympiad' },
];

function SkillRow({ items }: { items: string[] }) {
  return (
    <div className={styles.skillList}>
      {items.map((s, i) => (
        <span key={s}>
          <span className={styles.skill}>{s}</span>
          {i < items.length - 1 && <span className={styles.skillDot} />}
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className={styles.content}>

        {/* About */}
        <section id="about" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>About</span>
            <div className={styles.sectionRule} />
          </div>
          <div className={styles.prose}>
            <p>
              I grew up in Romania competing in physics and mathematics olympiads.
              I was the first female participant in history to rank top three at
              the European Physics Olympiad. At Harvard I am studying CS, Statistics, and
              Economics, with a concurrent master&apos;s in Statistics.
            </p>
            <p>
              Most of my work now lives at the intersection of markets and AI. Right now I am
              researching what happens when AI agents start acting strategically: negotiating,
              colluding, learning to exploit the rules they operate under. More
              broadly, I am drawn to questions at the intersection of fairness and system design:
              differential privacy, algorithmic fairness, and what it means to build systems that benefit everyone.
            </p>
            <p>
              Recently, I cofounded Telos (now Robocurve), a startup in physical automation forecasting.
              Our team was accepted into Y Combinator&apos;s Summer 2026 batch. I stepped
              down and chose to finish my Harvard degree. I graduate
              in December 2026, and what comes next is already underway.
            </p>
          </div>
        </section>

        {/* Awards */}
        <section id="awards" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Awards &amp; Honours</span>
            <div className={styles.sectionRule} />
          </div>

          {/* Featured: the citation is worth reading in full, so it sits above
              the table rather than being squeezed into a row */}
          <div className={styles.awardFeature}>
            <h3 className={styles.awardFeatureTitle}>
              <span>Intellectual Contribution Award</span>
              <span className={styles.awardFeatureOrg}>Cabot House, Harvard College, May 2026</span>
            </h3>
            <p className={styles.awardFeatureCitation}>
              Recognizes individuals who, through critical questioning, dialogue, and
              capacity to integrate knowledge across boundaries, enliven the intellectual
              atmosphere of the House. The award recognizes that a commitment to truth and
              knowledge as ends in themselves embodies the essence of a liberal education
              and a responsible citizen.
            </p>
          </div>

          <div className={styles.awardsList}>
            {awards.map((a, i) => (
              <div key={i} className={styles.awardRow}>
                <div className={styles.awardLeft}>
                  <span className={styles.awardName}>{a.name}</span>
                  <span className={styles.awardOrg}><span className={styles.awardSep}>· </span>{a.org}</span>
                </div>
                <span className={styles.awardYear}>{a.year}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Activities */}
        <section id="activities" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Activities</span>
            <div className={styles.sectionRule} />
          </div>
          <div className={styles.researchList}>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>2026</span>
                <span className={styles.researchOrg}>Co-founder &amp; COO</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}>Telos (now <a href="https://robocurve.org" target="_blank" rel="noopener noreferrer">Robocurve ↗</a>)<YCProof /></h3>
                <p className={styles.researchDesc}>Co-founded a startup in physical automation forecasting. Our team was accepted into Y Combinator&apos;s Summer 2026 batch. I stepped down and chose to finish my Harvard degree. I learned more about building a company there than anywhere else.</p>
              </div>
            </div>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>Sep 2026 – present</span>
                <span className={styles.researchOrg}>SEAS Teaching Fellow</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}>CS 1210: Theoretical Computer Science</h3>
                <p className={styles.researchDesc}>Teaching a weekly section for Harvard&apos;s introduction to theoretical computer science, covering automata, computability, and complexity. Holding office hours, grading, and developing and test-solving problem sets and exams. Completed the <a href="/seas-inclusive-pedagogy-training.png" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', borderBottom: '1px solid var(--border)' }}>SEAS Inclusive Pedagogy Training ↗</a>.</p>
              </div>
            </div>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>Sep 2026 – present</span>
                <span className={styles.researchOrg}>SAVE Fellow</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}><a href="https://www.ethics.harvard.edu/Fellowship-in-Values-Engagement" target="_blank" rel="noopener noreferrer">Edmond &amp; Lily Safra Center for Ethics ↗</a></h3>
                <p className={styles.researchDesc}>Cabot House&apos;s Student Ambassador in Values Engagement. Paired with the Center&apos;s resident FiVE Fellow (Fellowship in Values Engagement) to host weekly Dining Hall Dialogues and FiVE dinners, open discussions about questions that matter, and to keep the undergraduate perspective central to the Center&apos;s work in the Houses.</p>
              </div>
            </div>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>Sep 2025 – present</span>
                <span className={styles.researchOrg}>AGI Strategy Reading Group</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}><a href="https://haist.ai" target="_blank" rel="noopener noreferrer">Harvard AI Safety Student Team ↗</a></h3>
                <p className={styles.researchDesc}>Engaging with technical and governance literature on long-range AGI strategy and transformative AI risk.</p>
              </div>
            </div>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>Sep 2025 – present</span>
                <span className={styles.researchOrg}>Harvard Statistics Department</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}>Committee on Equity, Diversity, Inclusion, and Belonging</h3>
                <p className={styles.researchDesc}>Representing undergraduate students on the department&apos;s community-building committee. Contributed to initiatives including Stat Nights, the undergraduate colloquium series, and a directed reading program. Advocated for regular undergraduate Town Halls and surveys to surface student feedback directly to faculty.</p>
              </div>
            </div>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>Jun 2025 – Feb 2026</span>
                <span className={styles.researchOrg}>Director of Programming</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}><a href="https://www.wecodeconference.com" target="_blank" rel="noopener noreferrer">Harvard WECode ↗</a></h3>
                <p className={styles.researchDesc}>Leading programming for the world&apos;s largest student-run undergraduate tech conference, organized by undergraduate women at Harvard. Responsible for speaker curation, session design, and the intellectual direction of the conference.</p>
              </div>
            </div>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>Jan 2023 – May 2024</span>
                <span className={styles.researchOrg}>President</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}><a href="https://www.scholarsoffinance.org" target="_blank" rel="noopener noreferrer">Scholars of Finance, Harvard Chapter ↗</a></h3>
                <p className={styles.researchDesc}>Founded and scaled the Harvard chapter: recruited members, built a mentorship program pairing experienced students with newer ones, ran speaker sessions with industry leaders, and served as primary liaison to the national organization.</p>
              </div>
            </div>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>Jan 2023 – May 2024</span>
                <span className={styles.researchOrg}>Academic Coordinator</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}><a href="https://harvardquantum.com" target="_blank" rel="noopener noreferrer">Harvard Quantum Computing Association ↗</a></h3>
                <p className={styles.researchDesc}>Organized weekly talks with CEOs and researchers in quantum computing. Led a Qiskit reading group and developed peer-led study groups.</p>
              </div>
            </div>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>Jan – May 2023</span>
                <span className={styles.researchOrg}>Academic Chair</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}>Woodbridge International Society</h3>
                <p className={styles.researchDesc}>Academic leadership within Harvard&apos;s international student society, organizing intellectual programming and fostering cross-cultural exchange.</p>
              </div>
            </div>

            <div className={styles.researchItem}>
              <div className={styles.researchMeta}>
                <span className={styles.researchYear}>2023 – 2024</span>
                <span className={styles.researchOrg}>Member</span>
              </div>
              <div className={styles.researchBody}>
                <h3 className={styles.researchTitle}>Harvard Financial Analysts Club</h3>
                <h3 className={styles.researchTitle}>Women in Computer Science</h3>
                <h3 className={styles.researchTitle}>Harvard Ventures</h3>
                <h3 className={styles.researchTitle}>Prod Days Program</h3>
              </div>
            </div>

          </div>
        </section>

        {/* Coursework */}
        <section id="coursework" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Coursework</span>
            <div className={styles.sectionRule} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {Array.from({ length: Math.ceil(coursework.length / 2) }, (_, i) => (
              <div key={i} className={styles.deptPair}>
                {coursework.slice(i * 2, i * 2 + 2).map((dept) => (
                  <div key={dept.dept}>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-faint)', marginBottom: '8px' }}>{dept.dept}</p>
                    <div className={styles.coursesGrid}>
                      {dept.courses!.map((c) => (
                        <div key={c.code + c.name} className={styles.courseRow}>
                          <span className={styles.courseCode}>{c.code}</span>
                          <span className={styles.courseName}>{c.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Skills</span>
            <div className={styles.sectionRule} />
          </div>
          <div className={styles.skillsGrid}>
            <div className={styles.skillGroup}>
              <p className={styles.skillGroupLabel}>Computational</p>
              <SkillRow items={skills.computational} />
            </div>
            <div className={styles.skillGroup}>
              <p className={styles.skillGroupLabel}>Applied</p>
              <SkillRow items={skills.applied} />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Contact</span>
            <div className={styles.sectionRule} />
          </div>
          <div className={styles.contactBlock}>
            <p className={styles.contactNote}>
              Open to research collaborations, conversations about AI safety and
              automation timelines, and meeting people working on hard problems.
            </p>
            <p className={styles.contactLine}>
              <a href="mailto:cristiana_murgoci@college.harvard.edu" style={{ color: 'var(--accent)' }}>
                cristiana_murgoci@college.harvard.edu
              </a>
            </p>
            <p className={styles.contactLine}>
              <a href="https://github.com/cristiana-murgoci" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                GitHub
              </a>
            </p>
            <p className={styles.contactLine}>
              <a href="https://linkedin.com/in/cristiana-murgoci" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                LinkedIn
              </a>
            </p>
          </div>
        </section>

        <footer className={styles.footer}>
          <p>Cristiana Murgoci · {new Date().getFullYear()}</p>
        </footer>

      </div>

      <SideNav />
    </>
  );
}
