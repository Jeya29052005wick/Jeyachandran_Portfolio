import React, { useEffect, useRef } from 'react';

export default function ParticlesBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particlesArray = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Star Particle class (Very lightweight, no heavy mouse distance checks)
    class Star {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5; // Small elegant dots
        this.speed = Math.random() * 0.15 + 0.05; // Slow drifting
        this.opacity = Math.random() * 0.5 + 0.2;
        this.fadeSpeed = Math.random() * 0.005 + 0.002;
        this.fading = Math.random() > 0.5;
        this.color = Math.random() > 0.5 ? 'rgba(168, 85, 247,' : 'rgba(6, 182, 212,'; // Purple or Cyan
      }

      update() {
        this.y -= this.speed;
        if (this.y < 0) {
          this.y = canvas.height;
          this.x = Math.random() * canvas.width;
        }

        // Shimmer effect
        if (this.fading) {
          this.opacity -= this.fadeSpeed;
          if (this.opacity <= 0.1) this.fading = false;
        } else {
          this.opacity += this.fadeSpeed;
          if (this.opacity >= 0.7) this.fading = true;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `${this.color}${this.opacity})`;
        ctx.fill();
      }
    }

    const init = () => {
      particlesArray = [];
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 60);
      for (let i = 0; i < count; i++) {
        particlesArray.push(new Star());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 bg-[#080915] pointer-events-none"
    />
  );
}
