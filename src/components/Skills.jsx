const SKILLS = [
  { name: 'React & Next.js', desc: 'Dashboards and responsive web apps' },
  { name: 'React Native & AppSheet', desc: 'Mobile apps on Google Play and the App Store' },
  { name: 'Node.js & NestJS', desc: 'REST APIs and system integrations' },
  { name: 'Python & Django', desc: 'Web applications and data pipelines' },
  { name: 'Laravel & Spring Boot', desc: 'PHP and Java backend systems' },
  { name: 'MySQL, PostgreSQL & MongoDB', desc: 'Database design and query optimisation' },
  { name: 'Google Cloud & Docker', desc: 'Cloud Run, Cloud SQL, Kubernetes and CI/CD' },
  { name: 'Hyperledger Fabric', desc: 'Blockchain anchoring for tamper-evident records' },
]

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <p className="eyebrow">capabilities</p>
        <h2 className="section-heading">What I build with</h2>
        <p className="section-sub">A toolkit spanning the full stack — web, mobile, APIs, cloud and blockchain.</p>

        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <h3>{skill.name}</h3>
              <p>{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
