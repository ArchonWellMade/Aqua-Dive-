import { useRef } from 'react'
import { testimonials } from '../data.js'

export default function Testimonials() {
  const trackRef = useRef(null)
  const scrollBy = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 686, behavior: 'smooth' })
  }

  return (
    <section className="testi" style={{ background: '#fafbfc' }}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Testimonials</div>
          <h2>What others say about our work</h2>
        </div>
        <div className="testi-track" ref={trackRef}>
          {testimonials.map((t) => (
            <div className="tcard" key={t.name}>
              <img src={t.img} alt="" />
              <div className="quote">
                <p>&ldquo;{t.quote}&rdquo;</p>
                <div className="who">
                  <img src={t.avatar} alt={t.name} />
                  <span>{t.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="testi-nav">
          <button className="tnav" onClick={() => scrollBy(-1)} aria-label="Previous">&larr;</button>
          <button className="tnav" onClick={() => scrollBy(1)} aria-label="Next">&rarr;</button>
        </div>
      </div>
    </section>
  )
}
