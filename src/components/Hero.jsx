import { useEffect, useRef } from 'react'

export default function Hero() {
  const videoRef = useRef(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const start = 900 // 15 minutes
    const end = 2400 // 40 minutes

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
    <section className="hero" id="top">
      <div className="hero-bg">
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
      <div className="hero-inner">
        <h1>Professional aquarium<br />design &amp; installation</h1>
        <p>Bringing living art into both commercial and residential places.</p>
        <div className="hero-meta">
          <span>Luxury aquatic environments crafted for upscale spaces and unforgettable experiences.</span>
        </div>
        <div className="hero-chips">
          <span>Tailored glass installations</span>
          <span>Smart aquascaping</span>
          <span>White glove service</span>
        </div>
      </div>
    </section>
  )
}
