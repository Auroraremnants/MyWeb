'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  color: string
  life: number
  maxLife: number
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const colors = [
      'rgba(44, 43, 78, 0.8)',
      'rgba(26, 24, 40, 0.9)',
      'rgba(45, 43, 78, 0.6)',
      'rgba(201, 168, 76, 0.4)',  // rare gold fleck
      'rgba(192, 57, 43, 0.3)',   // rare vermillion
    ]

    const particles: Particle[] = []

    function createParticle(): Particle {
      const isGold = Math.random() < 0.05
      const isRed = Math.random() < 0.03
      return {
        x: Math.random() * canvas!.width,
        y: canvas!.height + 20,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.5 + 0.2),
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: isGold ? colors[3] : isRed ? colors[4] : colors[Math.floor(Math.random() * 3)],
        life: 0,
        maxLife: Math.random() * 300 + 200,
      }
    }

    for (let i = 0; i < 50; i++) {
      const p = createParticle()
      p.y = Math.random() * canvas.height
      p.life = Math.random() * p.maxLife
      particles.push(p)
    }

    let animId: number
    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height)

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life++

        const lifeRatio = p.life / p.maxLife
        const alpha = lifeRatio < 0.1
          ? lifeRatio * 10 * p.opacity
          : lifeRatio > 0.8
            ? (1 - lifeRatio) * 5 * p.opacity
            : p.opacity

        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx!.fillStyle = p.color.replace(/[\d.]+\)$/, `${alpha})`)
        ctx!.fill()

        if (p.life >= p.maxLife || p.y < -20) {
          particles[i] = createParticle()
        }
      }

      animId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  )
}
