import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function LocationGlobe({ locations, onNodeClick, selectedLocationId }) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const globeRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Safety check for container size
    if (width === 0 || height === 0) {
      console.warn('Container has invalid dimensions:', width, height);
      return;
    }

    let animationFrameId;
    let cleanup;

    try {
      // Scene setup
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0a0e27);

      // Add starfield
      const starGeometry = new THREE.BufferGeometry();
      const starMaterial = new THREE.PointsMaterial({ color: 0x888888, size: 0.5 });
      const starVertices = [];
      for (let i = 0; i < 500; i++) {
        const x = (Math.random() - 0.5) * 300;
        const y = (Math.random() - 0.5) * 300;
        const z = (Math.random() - 0.5) * 300;
        starVertices.push(x, y, z);
      }
      starGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(starVertices), 3));
      const stars = new THREE.Points(starGeometry, starMaterial);
      scene.add(stars);

      // Camera
      const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
      camera.position.z = 25;

      // Renderer
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(window.devicePixelRatio);
      container.appendChild(renderer.domElement);

      // Lighting
      const light = new THREE.PointLight(0xffffff, 1.5, 100);
      light.position.set(20, 20, 20);
      scene.add(light);

      const ambientLight = new THREE.AmbientLight(0x404040);
      scene.add(ambientLight);

      // Create globe
      const globeGeometry = new THREE.IcosahedronGeometry(10, 4);
      const globeMaterial = new THREE.MeshPhongMaterial({
        color: 0x1a5f7a,
        emissive: 0x0d2d3a,
        wireframe: false,
        opacity: 0.9,
        transparent: true,
      });

      const globe = new THREE.Mesh(globeGeometry, globeMaterial);
      scene.add(globe);
      globeRef.current = globe;

      // Add grid lines
      const gridGeometry = new THREE.IcosahedronGeometry(10.1, 4);
      const gridMaterial = new THREE.MeshPhongMaterial({
        color: 0x00d9ff,
        emissive: 0x00d9ff,
        emissiveIntensity: 0.2,
        wireframe: true,
      });
      const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
      scene.add(gridMesh);

      // Create location markers
      const markers = [];
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      locations?.forEach((location) => {
        // Convert lat/lng to 3D position on sphere
        const phi = (90 - location.lat) * Math.PI / 180;
        const theta = (location.lng + 180) * Math.PI / 180;

        const x = 10 * Math.sin(phi) * Math.cos(theta);
        const y = 10 * Math.cos(phi);
        const z = 10 * Math.sin(phi) * Math.sin(theta);

        // Marker sphere
        const markerGeometry = new THREE.SphereGeometry(0.3, 16, 16);
        const markerMaterial = new THREE.MeshPhongMaterial({
          color: 0xff006e,
          emissive: 0xff006e,
          emissiveIntensity: 0.8,
        });

        const marker = new THREE.Mesh(markerGeometry, markerMaterial);
        marker.position.set(x, y, z);
        marker.userData = { locationId: location.id, locationData: location };
        scene.add(marker);

        // Glow light
        const markerLight = new THREE.PointLight(0xff006e, 1, 20);
        markerLight.position.copy(marker.position);
        scene.add(markerLight);

        // Particles around marker
        const particleCount = 20;
        const particleGeometry = new THREE.BufferGeometry();
        const positions = [];

        for (let i = 0; i < particleCount; i++) {
          const angle = (i / particleCount) * Math.PI * 2;
          const radius = 2;
          positions.push(
            x + Math.cos(angle) * radius,
            y + (Math.random() - 0.5) * 1,
            z + Math.sin(angle) * radius
          );
        }

        particleGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
        const particleMaterial = new THREE.PointsMaterial({
          color: 0x00d9ff,
          size: 0.2,
          transparent: true,
          opacity: 0.6,
        });
        const particles = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particles);

        markers.push({
          mesh: marker,
          particles,
          x,
          y,
          z,
          angle: 0,
        });
      });

      markersRef.current = markers;
      sceneRef.current = scene;

      // Mouse interaction
      function onDocumentMouseClick(event) {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(markers.map(m => m.mesh));

        if (intersects.length > 0) {
          const selectedMesh = intersects[0].object;
          onNodeClick?.(selectedMesh.userData.locationData);
        }
      }

      renderer.domElement.addEventListener('click', onDocumentMouseClick);

      // Animation loop
      function animate() {
        animationFrameId = requestAnimationFrame(animate);

        // Rotate globe
        globe.rotation.x += 0.0001;
        globe.rotation.y += 0.0003;
        gridMesh.rotation.copy(globe.rotation);

        // Animate markers
        markers.forEach(marker => {
          marker.angle += 0.02;
          const particlePositions = marker.particles.geometry.attributes.position.array;

          for (let i = 0; i < particlePositions.length; i += 3) {
            const idx = i / 3;
            const angle = (idx / (particlePositions.length / 3)) * Math.PI * 2 + marker.angle;
            const radius = 2.5;

            particlePositions[i] = marker.x + Math.cos(angle) * radius;
            particlePositions[i + 1] = marker.y + Math.sin(marker.angle * 0.5);
            particlePositions[i + 2] = marker.z + Math.sin(angle) * radius;
          }
          marker.particles.geometry.attributes.position.needsUpdate = true;

          // Highlight selected marker
          if (marker.mesh.userData.locationId === selectedLocationId) {
            marker.mesh.scale.lerp(new THREE.Vector3(1.5, 1.5, 1.5), 0.1);
          } else {
            marker.mesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
          }
        });

        renderer.render(scene, camera);
      }

      animate();

      // Handle resize
      const handleResize = () => {
        const w = containerRef.current?.clientWidth || window.innerWidth;
        const h = containerRef.current?.clientHeight || window.innerHeight;

        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('resize', handleResize);

      // Cleanup function
      cleanup = () => {
        window.removeEventListener('resize', handleResize);
        renderer.domElement.removeEventListener('click', onDocumentMouseClick);
        cancelAnimationFrame(animationFrameId);
        renderer.dispose();
        containerRef.current?.removeChild(renderer.domElement);
      };

    } catch (err) {
      console.error('Error initializing LocationGlobe:', err);
    }

    // Return cleanup
    return cleanup || (() => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    });
  }, [locations, onNodeClick, selectedLocationId]);

  return <div ref={containerRef} className="w-full h-full" />;
}