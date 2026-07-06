import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const DURATION = 3.5

const ringSizes = [350, 550, 750, 950]

function ScanAnimation() {
  const clipRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const cardStepRef = useRef<HTMLDivElement>(null)
  const cardWrapRef = useRef<HTMLDivElement>(null)
  const mainRef = useRef<HTMLImageElement>(null)
  const ringRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ]

  useEffect(() => {
    function scaleStage() {
      if (!clipRef.current || !stageRef.current) return
      const ratio = clipRef.current.offsetWidth / 1080
      stageRef.current.style.transform = `scale(${ratio})`
    }
    scaleStage()
    window.addEventListener('resize', scaleStage)

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 })

    function doSquash(el: Element | null, t: number) {
      tl.to(el, { scaleX: 1.12, scaleY: 0.86, duration: 0.08 }, t)
      tl.to(
        el,
        { scaleX: 1, scaleY: 1, duration: 0.22, ease: 'elastic.out(1, 0.5)' },
        t + 0.08,
      )
    }
    function doShake(el: Element | null, t: number, a = 22) {
      tl.to(el, { x: a, duration: 0.045 }, t)
      tl.to(el, { x: -a * 0.73, duration: 0.045 }, t + 0.045)
      tl.to(el, { x: a * 0.45, duration: 0.045 }, t + 0.09)
      tl.to(el, { x: 0, duration: 0.04 }, t + 0.135)
    }

    tl.set(cardStepRef.current, { opacity: 1 }, 0)
    tl.set(cardWrapRef.current, { opacity: 0, y: -600, scale: 1.1 }, 0)
    tl.set(
      mainRef.current,
      { opacity: 0, x: 900, y: 260, rotation: 14, scale: 0.9 },
      0,
    )
    tl.set(
      ringRefs.map((r) => r.current),
      { opacity: 0, scale: 0.1 },
      0,
    )

    tl.to(
      glowRef.current,
      {
        opacity: 1,
        duration: 0.6,
        backgroundImage:
          'radial-gradient(circle,rgba(11,59,131,0.20) 0%,transparent 70%)',
      },
      0,
    )

    tl.to(
      cardWrapRef.current,
      { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'expo.out' },
      0.1,
    )
    doSquash(cardWrapRef.current, 0.55)
    doShake(cardWrapRef.current, 0.6, 14)
    tl.to(
      cardWrapRef.current,
      { y: -14, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: 2 },
      0.6,
    )

    tl.to(
      mainRef.current,
      {
        opacity: 1,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 0.72,
        ease: 'expo.out',
      },
      0.7,
    )

    tl.to(mainRef.current, { x: 16, y: -10, duration: 0.12, ease: 'sine.inOut' }, 1.34)
    tl.to(mainRef.current, { x: 0, y: 0, duration: 0.09, ease: 'sine.inOut' }, 1.46)

    tl.to(mainRef.current, { y: 22, scale: 0.97, duration: 0.08, ease: 'power2.out' }, 1.55)
    tl.to(mainRef.current, { y: 0, scale: 1, duration: 0.22, ease: 'back.out(2)' }, 1.63)

    tl.to(
      flashRef.current,
      { opacity: 0.45, backgroundColor: '#e8f8ff', duration: 0.06 },
      1.55,
    )
    tl.to(flashRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' }, 1.61)

    tl.to(
      glowRef.current,
      {
        opacity: 0.9,
        backgroundImage:
          'radial-gradient(circle,rgba(11,59,131,0.55) 0%,transparent 65%)',
        duration: 0.12,
      },
      1.55,
    )
    tl.to(glowRef.current, { opacity: 0.2, duration: 0.55 }, 1.67)

    ringRefs.forEach((ring, i) => {
      const t = 1.6 + i * 0.22
      tl.set(ring.current, { opacity: 0, scale: 0.1 }, t - 0.01)
      tl.to(ring.current, { scale: 1, opacity: 0.6, duration: 0.35, ease: 'power2.out' }, t)
      tl.to(ring.current, { opacity: 0, scale: 1.4, duration: 0.55, ease: 'power2.in' }, t + 0.35)
    })

    tl.to(mainRef.current, { y: -70, x: 60, scale: 1.04, duration: 0.18, ease: 'power2.out' }, 1.86)
    tl.to(
      mainRef.current,
      { opacity: 0, y: -600, x: 300, rotation: -8, scale: 0.85, duration: 0.36, ease: 'power2.in' },
      2.04,
    )

    tl.to(stageRef.current, { duration: 0.001 }, DURATION - 0.001)

    return () => {
      window.removeEventListener('resize', scaleStage)
      tl.kill()
    }
  }, [])

  return (
    <div
      ref={clipRef}
      className="relative w-full max-w-[340px] mx-auto aspect-[9/16] overflow-hidden"
    >
      <div
        ref={stageRef}
        style={{
          width: 1080,
          height: 1920,
          transformOrigin: 'top left',
          position: 'relative',
        }}
      >
        <div
          ref={glowRef}
          style={{
            position: 'absolute',
            width: 900,
            height: 900,
            borderRadius: '50%',
            pointerEvents: 'none',
            zIndex: 3,
            opacity: 0,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-55%)',
          }}
        />

        <div
          ref={flashRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 999,
            opacity: 0,
            background: '#fff',
            pointerEvents: 'none',
          }}
        />

        <div ref={cardStepRef} style={{ position: 'absolute', inset: 0, opacity: 0 }}>
          <div
            ref={cardWrapRef}
            style={{
              position: 'absolute',
              left: '50%',
              top: 180,
              transform: 'translateX(-50%)',
              width: 860,
              height: 900,
              overflow: 'visible',
            }}
          >
            <img
              src={`${import.meta.env.BASE_URL}carte-rideli.png`}
              alt="Plaque Rideli avec QR code et NFC"
              draggable={false}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center center',
                filter: 'drop-shadow(0 32px 80px rgba(0,0,0,0.22))',
              }}
            />
          </div>
        </div>

        <img
          ref={mainRef}
          src={`${import.meta.env.BASE_URL}main-telephone.png`}
          alt="Main scannant la plaque avec un téléphone"
          draggable={false}
          style={{
            position: 'absolute',
            left: '50%',
            top: 490,
            transform: 'translate(-50%,-50%)',
            width: 680,
            height: 'auto',
            opacity: 0,
            zIndex: 20,
            filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.35))',
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 540,
            top: 630,
            width: 0,
            height: 0,
            zIndex: 18,
            pointerEvents: 'none',
          }}
        >
          {ringRefs.map((ring, i) => {
            const size = ringSizes[i]
            return (
              <div
                key={size}
                ref={ring}
                style={{
                  position: 'absolute',
                  borderRadius: '50%',
                  border: '4px solid #0B3B83',
                  opacity: 0,
                  transform: 'translate(-50%,-50%)',
                  width: size,
                  height: size,
                  left: 0,
                  top: 0,
                }}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ScanAnimation
