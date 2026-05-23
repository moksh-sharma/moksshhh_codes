/**
 * Professional Matter.js Particle System
 * Creates an elegant interactive particle animation with physics simulation
 */

'use strict';

// Initialize Matter.js plugins
Matter.use('matter-attractors');
Matter.use('matter-wrap');

/**
 * Configuration object for the particle system
 * All visual and behavioral parameters are centralized here
 */
const CONFIG = {
  // Visual theme configuration
  theme: {
    colors: {
      primary: ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'],
      accent: '#ffffff',
      background: 'transparent',
      trail: '#6366f1'
    },
    opacity: {
      particle: 0.8,
      trail: 0.6,
      ripple: 0.3
    }
  },

  // Particle system settings
  particles: {
    count: 60,
    maxSpeed: 6,
    trailLength: 12,
    lifetime: 800,
    respawnRate: 0.015,
    size: { min: 3, max: 8 }
  },

  // Physics and interaction settings
  physics: {
    attractorCount: 2,
    attractorStrength: 1.5e-6,
    mouseInfluence: 0.6,
    damping: 0.008
  },

  // Animation settings
  animation: {
    orbitSpeed: 0.002,
    pulseSpeed: 0.03,
    smoothness: 0.1
  },

  // Performance settings
  performance: {
    targetFPS: 60,
    maxParticles: 100,
    cleanupInterval: 1000
  }
};

// Global variables
const canvas = document.querySelector('#wrapper-canvas');
const dimensions = {
  width: window.innerWidth,
  height: window.innerHeight
};

/**
 * ParticleSystem Class
 * Manages the entire Matter.js particle simulation
 */
class ParticleSystem {
  constructor() {
    this.engine = null;
    this.render = null;
    this.runner = null;
    this.world = null;
    this.mouse = null;

    // Animation state
    this.time = 0;
    this.particles = [];
    this.attractors = [];
    this.trails = new Map();
    this.mouseEffects = {
      trail: [],
      ripples: []
    };

    this.init();
  }

  /**
   * Initialize the Matter.js engine and renderer
   */
  init() {
    // Create Matter.js engine
    this.engine = Matter.Engine.create();
    this.engine.world.gravity.scale = 0;
    this.engine.timing.timeScale = 1;

    // Create renderer
    this.render = Matter.Render.create({
      element: canvas,
      engine: this.engine,
      options: {
        width: dimensions.width,
        height: dimensions.height,
        wireframes: false,
        background: CONFIG.theme.colors.background,
        showDebug: false,
        showStats: false,
        pixelRatio: window.devicePixelRatio || 1
      }
    });

    // Create runner
    this.runner = Matter.Runner.create();
    this.world = this.engine.world;

    // Setup mouse interaction
    this.mouse = Matter.Mouse.create(this.render.canvas);

    // Initialize components
    this.createAttractors();
    this.createInitialParticles();
    this.bindEvents();

    // Start the simulation
    this.start();
  }

  /**
   * Create attractor bodies that influence particles
   */
  createAttractors() {
    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;
    const radius = Math.min(dimensions.width, dimensions.height) * 0.25;

    for (let i = 0; i < CONFIG.physics.attractorCount; i++) {
      const angle = (i / CONFIG.physics.attractorCount) * Math.PI * 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      const attractor = Matter.Bodies.circle(x, y, 8, {
        isStatic: true,
        render: {
          fillStyle: CONFIG.theme.colors.accent,
          strokeStyle: CONFIG.theme.colors.primary[i % CONFIG.theme.colors.primary.length],
          lineWidth: 2
        },
        plugin: {
          attractors: [(bodyA, bodyB) => {
            const dx = bodyA.position.x - bodyB.position.x;
            const dy = bodyA.position.y - bodyB.position.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const strength = CONFIG.physics.attractorStrength;

            return {
              x: (dx * strength) / (distance + 1),
              y: (dy * strength) / (distance + 1)
            };
          }]
        }
      });

      // Store original position for orbital motion
      attractor.originalPosition = { x, y };
      attractor.phase = i * Math.PI;

      this.attractors.push(attractor);
      Matter.World.add(this.world, attractor);
    }
  }

  /**
   * Create a single particle with random properties
   */
  createParticle(x = null, y = null) {
    // Random position if not specified
    if (x === null) x = Math.random() * dimensions.width;
    if (y === null) y = Math.random() * dimensions.height;

    const size = CONFIG.particles.size.min +
      Math.random() * (CONFIG.particles.size.max - CONFIG.particles.size.min);
    const colorIndex = Math.floor(Math.random() * CONFIG.theme.colors.primary.length);

    const particle = Matter.Bodies.circle(x, y, size, {
      render: {
        fillStyle: CONFIG.theme.colors.primary[colorIndex],
        strokeStyle: CONFIG.theme.colors.accent,
        lineWidth: 1
      },
      frictionAir: CONFIG.physics.damping,
      density: 0.001
    });

    // Add metadata
    particle.birthTime = this.time;
    particle.colorIndex = colorIndex;
    particle.maxAge = CONFIG.particles.lifetime + Math.random() * 200;

    // Initialize trail
    this.trails.set(particle.id, []);

    return particle;
  }

  /**
   * Generate initial set of particles
   */
  createInitialParticles() {
    for (let i = 0; i < CONFIG.particles.count; i++) {
      const particle = this.createParticle();
      this.particles.push(particle);
      Matter.World.add(this.world, particle);
    }
  }

  /**
   * Bind event handlers for animation and interaction
   */
  bindEvents() {
    // Before update - handle attractors and mouse interaction
    Matter.Events.on(this.engine, 'beforeUpdate', () => {
      this.time += 1;
      this.updateAttractors();
      this.handleMouseInteraction();
    });

    // After update - handle particles and cleanup
    Matter.Events.on(this.engine, 'afterUpdate', () => {
      this.updateParticles();
      this.manageParticleLifecycle();
      this.updateEffects();
    });

    // Custom rendering for trails and effects
    Matter.Events.on(this.render, 'afterRender', () => {
      this.renderCustomEffects();
    });
  }

  /**
   * Update attractor positions with smooth orbital motion
   */
  updateAttractors() {
    this.attractors.forEach((attractor, index) => {
      const orbit = {
        speed: CONFIG.animation.orbitSpeed * (1 + index * 0.3),
        radius: 30 + Math.sin(this.time * 0.01 + attractor.phase) * 15
      };

      const newX = attractor.originalPosition.x +
        Math.cos(this.time * orbit.speed + attractor.phase) * orbit.radius;
      const newY = attractor.originalPosition.y +
        Math.sin(this.time * orbit.speed + attractor.phase) * orbit.radius;

      Matter.Body.setPosition(attractor, { x: newX, y: newY });
    });
  }

  /**
   * Handle mouse interaction effects
   */
  handleMouseInteraction() {
    if (!this.mouse.position.x || !this.mouse.position.y) return;

    const mousePos = this.mouse.position;

    // Update mouse trail
    this.mouseEffects.trail.push({
      x: mousePos.x,
      y: mousePos.y,
      time: this.time
    });

    if (this.mouseEffects.trail.length > 15) {
      this.mouseEffects.trail.shift();
    }

    // Apply mouse influence to nearby particles
    this.particles.forEach(particle => {
      if (!particle.position) return;

      const dx = mousePos.x - particle.position.x;
      const dy = mousePos.y - particle.position.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 150) {
        const force = CONFIG.physics.mouseInfluence / (distance + 1);
        Matter.Body.applyForce(particle, particle.position, {
          x: dx * force * 0.00005,
          y: dy * force * 0.00005
        });
      }
    });
  }

  /**
   * Update particle trails and properties
   */
  updateParticles() {
    this.particles.forEach(particle => {
      if (!particle.position) return;

      // Update trail
      const trail = this.trails.get(particle.id) || [];
      trail.push({
        x: particle.position.x,
        y: particle.position.y,
        time: this.time
      });

      if (trail.length > CONFIG.particles.trailLength) {
        trail.shift();
      }

      this.trails.set(particle.id, trail);

      // Update particle opacity based on age
      const age = this.time - particle.birthTime;
      const ageRatio = age / particle.maxAge;
      const opacity = Math.max(0.3, CONFIG.theme.opacity.particle * (1 - ageRatio));

      // Apply opacity to particle color
      const baseColor = CONFIG.theme.colors.primary[particle.colorIndex];
      particle.render.fillStyle = this.addOpacityToColor(baseColor, opacity);
    });
  }

  /**
   * Manage particle spawning and removal
   */
  manageParticleLifecycle() {
    // Remove old or out-of-bounds particles
    this.particles = this.particles.filter(particle => {
      const age = this.time - particle.birthTime;
      const isExpired = age > particle.maxAge;
      const isOutOfBounds =
        particle.position.x < -50 || particle.position.x > dimensions.width + 50 ||
        particle.position.y < -50 || particle.position.y > dimensions.height + 50;

      if (isExpired || isOutOfBounds) {
        this.trails.delete(particle.id);
        Matter.World.remove(this.world, particle);
        return false;
      }
      return true;
    });

    // Spawn new particles
    if (Math.random() < CONFIG.particles.respawnRate &&
      this.particles.length < CONFIG.performance.maxParticles) {
      const edge = Math.floor(Math.random() * 4);
      let x, y;

      switch (edge) {
        case 0: x = -10; y = Math.random() * dimensions.height; break;
        case 1: x = dimensions.width + 10; y = Math.random() * dimensions.height; break;
        case 2: x = Math.random() * dimensions.width; y = -10; break;
        case 3: x = Math.random() * dimensions.width; y = dimensions.height + 10; break;
      }

      const newParticle = this.createParticle(x, y);
      this.particles.push(newParticle);
      Matter.World.add(this.world, newParticle);
    }
  }

  /**
   * Update visual effects
   */
  updateEffects() {
    // Update mouse ripples (simplified)
    this.mouseEffects.ripples = this.mouseEffects.ripples.filter(ripple => {
      ripple.radius += 2;
      ripple.opacity = 1 - (ripple.radius / ripple.maxRadius);
      return ripple.radius < ripple.maxRadius;
    });
  }

  /**
   * Render custom visual effects
   */
  renderCustomEffects() {
    const ctx = this.render.canvas.getContext('2d');

    // Draw particle trails
    this.renderTrails(ctx);

    // Draw mouse trail
    this.renderMouseTrail(ctx);
  }

  /**
   * Render particle trails
   */
  renderTrails(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    this.trails.forEach(trail => {
      if (trail.length < 2) return;

      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);

      for (let i = 1; i < trail.length; i++) {
        const alpha = (i / trail.length) * CONFIG.theme.opacity.trail;
        ctx.globalAlpha = alpha;
        ctx.lineTo(trail[i].x, trail[i].y);
      }

      ctx.strokeStyle = CONFIG.theme.colors.trail;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    ctx.restore();
  }

  /**
   * Render mouse trail effect
   */
  renderMouseTrail(ctx) {
    if (this.mouseEffects.trail.length < 2) return;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(this.mouseEffects.trail[0].x, this.mouseEffects.trail[0].y);

    for (let i = 1; i < this.mouseEffects.trail.length; i++) {
      const alpha = (i / this.mouseEffects.trail.length) * 0.4;
      ctx.globalAlpha = alpha;
      ctx.lineTo(this.mouseEffects.trail[i].x, this.mouseEffects.trail[i].y);
    }

    ctx.strokeStyle = CONFIG.theme.colors.accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  /**
   * Utility function to add opacity to hex color
   */
  addOpacityToColor(hexColor, opacity) {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  /**
   * Start the particle system
   */
  start() {
    Matter.Runner.run(this.runner, this.engine);
    Matter.Render.run(this.render);
  }

  /**
   * Stop the particle system
   */
  stop() {
    Matter.Render.stop(this.render);
    Matter.Runner.stop(this.runner);
  }

  /**
   * Resize the system when window dimensions change
   */
  resize(newWidth, newHeight) {
    dimensions.width = newWidth;
    dimensions.height = newHeight;

    this.render.options.width = newWidth;
    this.render.options.height = newHeight;
    this.render.canvas.width = newWidth;
    this.render.canvas.height = newHeight;

    // Update attractor positions
    const centerX = newWidth / 2;
    const centerY = newHeight / 2;
    const radius = Math.min(newWidth, newHeight) * 0.25;

    this.attractors.forEach((attractor, index) => {
      const angle = (index / this.attractors.length) * Math.PI * 2;
      attractor.originalPosition = {
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius
      };
    });
  }
}

/**
 * Utility Functions
 */

/**
 * Debounce function for performance optimization
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func.apply(this, args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Handle window resize events
 */
function handleResize() {
  const newWidth = window.innerWidth;
  const newHeight = window.innerHeight;

  if (particleSystem) {
    particleSystem.resize(newWidth, newHeight);
  }
}

// Initialize the particle system
let particleSystem;

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    particleSystem = new ParticleSystem();
  });
} else {
  particleSystem = new ParticleSystem();
}

// Handle window resize
window.addEventListener('resize', debounce(handleResize, 250));

// Expose API for external control (optional)
window.ParticleSystemAPI = {
  stop: () => particleSystem?.stop(),
  start: () => particleSystem?.start(),
  updateConfig: (newConfig) => Object.assign(CONFIG, newConfig)
};




