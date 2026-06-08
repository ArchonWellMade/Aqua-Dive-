import { reasons } from '../data.js'

export default function WhyChooseUs() {
  return (
    <section className="why">
      <div className="why-grid">
        <div className="why-img">
          <img src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1400&q=80" alt="Aquarium construction" />
        </div>
        <div className="why-panel">
          <div className="eyebrow">Why choose us?</div>
          {reasons.map((r) => (
            <div className="why-item" key={r.title}>
              <div className="why-head">
                <span className="ico">{r.icon}</span>
                <h3>{r.title}</h3>
              </div>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
