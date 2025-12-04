import { useRef, useEffect, useState } from 'react'
import { Box } from '@mantine/core'
import styles from './AnimatedBackground.module.css'

interface Particle {
    x: number
    y: number
    vx: number
    vy: number
    radius: number
    opacity: number
}

export function AnimatedBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
    const particlesRef = useRef<Particle[]>([])
    const animationFrameRef = useRef<number | undefined>(undefined)

    useEffect(() => {
        const updateDimensions = () => {
            setDimensions({
                width: window.innerWidth,
                height: window.innerHeight,
            })
        }

        updateDimensions()
        window.addEventListener('resize', updateDimensions)
        return () => window.removeEventListener('resize', updateDimensions)
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas || dimensions.width === 0) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        canvas.width = dimensions.width
        canvas.height = dimensions.height

        // Initialize particles
        const particleCount = Math.floor((dimensions.width * dimensions.height) / 15000)
        particlesRef.current = Array.from({ length: particleCount }, () => ({
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 1,
            opacity: Math.random() * 0.5 + 0.2,
        }))

        const animate = () => {
            ctx.clearRect(0, 0, dimensions.width, dimensions.height)

            particlesRef.current.forEach((particle, i) => {
                // Update position
                particle.x += particle.vx
                particle.y += particle.vy

                // Wrap around edges
                if (particle.x < 0) particle.x = dimensions.width
                if (particle.x > dimensions.width) particle.x = 0
                if (particle.y < 0) particle.y = dimensions.height
                if (particle.y > dimensions.height) particle.y = 0

                // Draw particle
                ctx.beginPath()
                ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(139, 92, 246, ${particle.opacity})`
                ctx.fill()

                // Draw connections
                particlesRef.current.slice(i + 1).forEach((other) => {
                    const dx = particle.x - other.x
                    const dy = particle.y - other.y
                    const distance = Math.sqrt(dx * dx + dy * dy)

                    if (distance < 150) {
                        ctx.beginPath()
                        ctx.moveTo(particle.x, particle.y)
                        ctx.lineTo(other.x, other.y)
                        ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - distance / 150)})`
                        ctx.lineWidth = 0.5
                        ctx.stroke()
                    }
                })
            })

            animationFrameRef.current = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
        }
    }, [dimensions])

    return (
        <Box className={styles.container}>
            <canvas ref={canvasRef} className={styles.canvas} />
            <div className={styles.gradientOverlay} />
        </Box>
    )
}
