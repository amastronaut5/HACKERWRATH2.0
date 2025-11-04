import * as THREE from 'three';

// Bloom/Glow post-processing shader
export const createBloomEffect = (renderer, scene, camera) => {
  const renderPass = {
    render: () => renderer.render(scene, camera),
  };

  // Create a separate scene for bloom
  const bloomLayer = new THREE.Layers();
  bloomLayer.set(1);

  const materials = new Map();

  return {
    renderPass,
    bloomLayer,
    materials,
    addBloomObject: (obj) => {
      obj.layers.enable(1);
    },
    removeBloomObject: (obj) => {
      obj.layers.disable(1);
    },
  };
};

// Particle trail effect
export function createParticleTrail(position, color = 0x00d9ff, count = 20) {
  const particles = [];

  for (let i = 0; i < count; i++) {
    const particle = {
      position: position.clone(),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.2,
        (Math.random() - 0.5) * 0.2,
        (Math.random() - 0.5) * 0.2
      ),
      life: 1,
      maxLife: 1,
      size: Math.random() * 0.5 + 0.2,
    };
    particles.push(particle);
  }

  return {
    particles,
    update: function() {
      this.particles = this.particles.filter((p) => {
        p.life -= 0.02;
        p.position.add(p.velocity);
        p.velocity.multiplyScalar(0.95);
        return p.life > 0;
      });
    },
    getGeometry: function() {
      if (this.particles.length === 0) return null;

      const geometry = new THREE.BufferGeometry();
      const positions = [];
      const sizes = [];
      const colors = [];

      const colorObj = new THREE.Color(color);

      this.particles.forEach((p) => {
        positions.push(p.position.x, p.position.y, p.position.z);
        sizes.push(p.size * p.life);
        colors.push(colorObj.r, colorObj.g, colorObj.b);
      });

      geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
      geometry.setAttribute('size', new THREE.BufferAttribute(new Float32Array(sizes), 1));
      geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colors), 3));

      return geometry;
    },
  };
}

// Camera fly-through animation
export function createFlyThroughAnimation(nodes, duration = 15) {
  const waypoints = [];
  const times = [];

  // Create waypoints from cluster positions
  nodes.forEach((node, idx) => {
    waypoints.push(node.position.clone().multiplyScalar(1.5));
    times.push((idx / nodes.length) * duration);
  });

  // Add start and end points
  waypoints.unshift(new THREE.Vector3(0, 0, 40));
  times.unshift(0);

  waypoints.push(new THREE.Vector3(0, 0, 40));
  times.push(duration);

  return {
    waypoints,
    times,
    duration,
    currentTime: 0,
    isPlaying: false,
    start: function() {
      this.isPlaying = true;
      this.currentTime = 0;
    },
    stop: function() {
      this.isPlaying = false;
    },
    update: function(deltaTime) {
      if (!this.isPlaying) return null;

      this.currentTime += deltaTime;

      if (this.currentTime >= this.duration) {
        this.isPlaying = false;
        return null;
      }

      // Interpolate between waypoints
      const totalDistance = this.times[this.times.length - 1];
      const progress = this.currentTime / totalDistance;
      let segmentIdx = 0;

      for (let i = 0; i < this.times.length - 1; i++) {
        if (this.currentTime >= this.times[i] && this.currentTime <= this.times[i + 1]) {
          segmentIdx = i;
          break;
        }
      }

      const t0 = this.times[segmentIdx];
      const t1 = this.times[segmentIdx + 1];
      const segmentProgress = (this.currentTime - t0) / (t1 - t0);

      // Catmull-Rom interpolation for smooth path
      const p0 = this.waypoints[Math.max(0, segmentIdx - 1)];
      const p1 = this.waypoints[segmentIdx];
      const p2 = this.waypoints[segmentIdx + 1];
      const p3 = this.waypoints[Math.min(this.waypoints.length - 1, segmentIdx + 2)];

      const position = catmullRom(p0, p1, p2, p3, segmentProgress);

      return {
        position,
        progress,
      };
    },
  };
}

function catmullRom(p0, p1, p2, p3, t) {
  const v0 = (p2.clone().sub(p0)).multiplyScalar(0.5);
  const v1 = (p3.clone().sub(p1)).multiplyScalar(0.5);

  const t2 = t * t;
  const t3 = t2 * t;

  return p1.clone()
    .multiplyScalar(2 * t3 - 3 * t2 + 1)
    .add(v0.multiplyScalar(t3 - 2 * t2 + t))
    .add(p2.clone().multiplyScalar(-2 * t3 + 3 * t2))
    .add(v1.multiplyScalar(t3 - t2));
}

// Nebula/Cloud effect (procedural)
export function createNebula(scene, position = new THREE.Vector3(0, 0, -20)) {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const colors = [];
  const sizes = [];

  const colorPalette = [
    new THREE.Color(0x00d9ff),
    new THREE.Color(0x9d4edd),
    new THREE.Color(0xff006e),
  ];

  // Generate cloud of particles
  for (let i = 0; i < 500; i++) {
    const x = (Math.random() - 0.5) * 100;
    const y = (Math.random() - 0.5) * 100;
    const z = (Math.random() - 0.5) * 100;

    positions.push(position.x + x, position.y + y, position.z + z);

    const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors.push(color.r, color.g, color.b);

    sizes.push(Math.random() * 2 + 0.5);
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colors), 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(new Float32Array(sizes), 1));

  const material = new THREE.PointsMaterial({
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.3,
  });

  const nebula = new THREE.Points(geometry, material);
  scene.add(nebula);

  return nebula;
}

// Star field with twinkling effect
export function createTwinklingStarfield(scene, count = 2000) {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const sizes = [];
  const opacity = [];

  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * 400;
    const y = (Math.random() - 0.5) * 400;
    const z = (Math.random() - 0.5) * 400;

    positions.push(x, y, z);
    sizes.push(Math.random() * 2 + 0.5);
    opacity.push(Math.random());
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(new Float32Array(sizes), 1));
  geometry.setAttribute('opacity', new THREE.BufferAttribute(new Float32Array(opacity), 1));

  const material = new THREE.PointsMaterial({
    sizeAttenuation: true,
    color: 0xffffff,
    transparent: true,
  });

  const stars = new THREE.Points(geometry, material);
  scene.add(stars);

  return {
    mesh: stars,
    update: function(time) {
      const opacityAttr = this.mesh.geometry.attributes.opacity;
      const opacityArray = opacityAttr.array;

      for (let i = 0; i < opacityArray.length; i++) {
        opacityArray[i] = Math.sin(time * 0.5 + i * 0.1) * 0.5 + 0.5;
      }

      opacityAttr.needsUpdate = true;

      // Update material opacity
      const baseOpacity = Math.sin(time * 0.3) * 0.3 + 0.4;
      this.mesh.material.opacity = baseOpacity;
    },
  };
}