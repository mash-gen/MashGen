import { useEffect, useRef } from 'react'

const NetworkAnimation = () => {
  const canvasRef = useRef(null)
  const nodesRef = useRef([])
  const animationFrameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let time = 0

    // Initialize nodes with smooth motion paths
    const initializeNodes = () => {
      const nodes = []
      const area = canvas.offsetWidth * canvas.offsetHeight
      const nodeCount = Math.max(20, Math.floor(area / 30000))
      
      // Random scattered positions for organic mesh feel
      for (let i = 0; i < nodeCount; i++) {
        const baseX = Math.random() * canvas.offsetWidth
        const baseY = Math.random() * canvas.offsetHeight
        
        nodes.push({
          baseX, // Original position
          baseY,
          x: baseX,
          y: baseY,
          offsetX: Math.random() * Math.PI * 2, // Phase offset for smooth waves
          offsetY: Math.random() * Math.PI * 2,
          speedX: 0.2 + Math.random() * 0.4, // Wave speed variation
          speedY: 0.2 + Math.random() * 0.4,
          radiusX: 40 + Math.random() * 60, // Larger wave amplitude
          radiusY: 40 + Math.random() * 60,
          radius: 3 // Slightly larger nodes
        })
      }
      
      nodesRef.current = nodes
    }

    // Update node positions with smooth sinusoidal motion
    const updateNodes = () => {
      time += 0.005 // Smooth time increment

      nodesRef.current.forEach(node => {
        // Smooth wave motion around base position
        node.x = node.baseX + Math.sin(time * node.speedX + node.offsetX) * node.radiusX
        node.y = node.baseY + Math.cos(time * node.speedY + node.offsetY) * node.radiusY
      })
    }

    // Draw everything
    const render = () => {
      // Clear canvas with gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
      gradient.addColorStop(0, '#020617')
      gradient.addColorStop(0.5, '#07182b')
      gradient.addColorStop(1, '#0f172a')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const nodes = nodesRef.current
      const maxDistance = 250

      // Draw connections
      ctx.shadowBlur = 0
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.6
            
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacity * 0.72})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
      
      // Draw nodes with glow
      nodes.forEach(node => {
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        
        // Glow effect
        ctx.shadowColor = '#22d3ee'
        ctx.shadowBlur = 10
        ctx.fillStyle = '#67e8f9'
        ctx.fill()
        
        // Border
        ctx.shadowBlur = 0
        ctx.strokeStyle = '#0891b2'
        ctx.lineWidth = 1
        ctx.stroke()
      })
    }

    // Animation loop
    const animate = () => {
      updateNodes()
      render()
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    // Handle resize
    const handleResize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initializeNodes()
    }
    
    // Initialize
    handleResize()
    window.addEventListener('resize', handleResize)
    animate()

    // Cleanup
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ 
        background: 'transparent',
        pointerEvents: 'none'
      }}
    />
  )
}

export default NetworkAnimation