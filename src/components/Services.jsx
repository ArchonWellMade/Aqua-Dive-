import { services } from '../data.js'

export default function Services() {
  return (
    <section id="services" style={{ background: '#fafbfc' }}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Services</div>
          <h2>Services for your aquarium</h2>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <div className="svc" key={s.title}>
              <img src={s.img} alt={s.title} />
              <div className="svc-card">
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <span className="svc-go">&rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
