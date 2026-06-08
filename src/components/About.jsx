import { useEffect, useRef } from 'react'
import { features } from '../data.js'

export default function About() {
  const videoRef = useRef(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const start = 10800 // 3 hours
    const end = 12000 // 3 hours 20 minutes

    const setStartAndPlay = () => {
      try {
        if (v.currentTime < start) v.currentTime = start
        v.play().catch(() => {})
      } catch (e) {}
    }

    const onLoaded = () => setStartAndPlay()
    const onTime = () => {
      if (v.currentTime >= end) {
        v.pause()
        v.currentTime = end
      }
    }

    v.addEventListener('loadedmetadata', onLoaded)
    v.addEventListener('timeupdate', onTime)

    if (v.readyState >= 2) setStartAndPlay()

    return () => {
      v.removeEventListener('loadedmetadata', onLoaded)
      v.removeEventListener('timeupdate', onTime)
    }
  }, [])

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div>
            <div className="eyebrow">About us</div>
            <h2>Your trusted partner for custom aquariums</h2>
            <p className="lead">With decades of experience, we deliver quality, sustainable aquatic environments.</p>
            <a className="link-arrow" href="#about">Learn more about us &rarr;</a>
          </div>
          <div className="about-img">
            <video
              ref={videoRef}
              src="/videoplayback.mp4"
              muted
              autoPlay
              playsInline
              preload="metadata"
              onContextMenu={(e) => e.preventDefault()}
            />
          </div>

          <div className="features">
            {features.map((f) => (
              <div className="feature" key={f.title}>
                <div className="feat-head">
                  <span className="feat-icon">{f.icon}</span>
                  <h3>{f.title}</h3>
                </div>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
