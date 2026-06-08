import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Projects</div>
          <h2>Check out our completed projects</h2>
        </div>
        <div className="proj-grid">
          {projects.map((p) => (
            <div className="proj" key={p.title}>
              <img src={p.img} alt={p.title} />
              <div className="tag">{p.tag}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <a className="link-arrow" href="#projects">Learn more &rarr;</a>
            </div>
          ))}
        </div>
        <div className="proj-foot">
          <a className="btn" href="#projects">See all projects <span className="btn-arrow">&rarr;</span></a>
        </div>
      </div>
    </section>
  )
}
