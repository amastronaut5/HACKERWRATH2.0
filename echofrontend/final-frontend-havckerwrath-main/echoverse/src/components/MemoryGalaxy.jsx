import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createFlyThroughAnimation, createTwinklingStarfield, createNebula } from './EnhancedVisualEffects';
import { FlyThroughButton } from './FlyThroughButton';

export function MemoryGalaxy({ clusters, onNodeClick, selectedClusterId }) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const nodesRef = useRef([]);
  const flyThroughRef = useRef(null);
  const starfieldRef = useRef(null);
  const isFlyingRef = useRef(false);
  const [isFlying, setIsFlying] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Safety check for container size
    if (width === 0 || height === 0) {
      console.warn('Container has invalid dimensions:', width, height);
      console.log('Container element:', container);
      console.log('Parent computed style:', window.getComputedStyle(container.parentElement));
      return;
    }

    let animationFrameId;
    let cleanup;

    try {
      // Scene setup
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0a0e27);
      
      // Add enhanced starfield with twinkling
      const starfield = createTwinklingStarfield(scene, 1500);
      starfieldRef.current = starfield;

      // Add nebula clouds
      createNebula(scene, new THREE.Vector3(0, 0, -30));
      createNebula(scene, new THREE.Vector3(-40, 20, -10));

      // Camera
      const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
      camera.position.z = 30;

      // Renderer
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(window.devicePixelRatio);
      container.appendChild(renderer.domElement);

      // Lighting
      const light = new THREE.PointLight(0xffffff, 1, 100);
      light.position.set(10, 10, 10);
      scene.add(light);

      const ambientLight = new THREE.AmbientLight(0x404040);
      scene.add(ambientLight);

      // Create cluster nodes
      const nodes = [];
      const colors = {
        '#00d9ff': new THREE.Color(0x00d9ff),
        '#9d4edd': new THREE.Color(0x9d4edd),
        '#ff006e': new THREE.Color(0xff006e),
        '#00f5ff': new THREE.Color(0x00f5ff),
        '#c44569': new THREE.Color(0xc44569),
      };

      clusters?.forEach((cluster, idx) => {
        const angle = (idx / clusters.length) * Math.PI * 2;
        const radius = 15 + (idx % 3) * 5;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const z = (Math.random() - 0.5) * 10;

        // Glowing sphere
        const geometry = new THREE.IcosahedronGeometry(1.5, 4);
        const color = colors[cluster.color] || colors['#00d9ff'];
        const material = new THREE.MeshPhongMaterial({
          color: color,
          emissive: color,
          emissiveIntensity: 0.5,
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, y, z);
        mesh.userData = { clusterId: cluster.id, clusterData: cluster };
        scene.add(mesh);

        // Glow effect via point light
        const pointLight = new THREE.PointLight(color, 2, 50);
        pointLight.position.copy(mesh.position);
        scene.add(pointLight);

        nodes.push({
          mesh,
          originalPosition: mesh.position.clone(),
          vx: (Math.random() - 0.5) * 0.02,
          vy: (Math.random() - 0.5) * 0.02,
          vz: (Math.random() - 0.5) * 0.02,
        });
      });

      nodesRef.current = nodes;
      sceneRef.current = scene;
      cameraRef.current = camera;
      rendererRef.current = renderer;

      // Raycaster for clicks
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      function onDocumentMouseClick(event) {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(nodes.map(n => n.mesh));

        if (intersects.length > 0) {
          const selectedMesh = intersects[0].object;
          onNodeClick?.(selectedMesh.userData.clusterData);
        }
      }

      renderer.domElement.addEventListener('click', onDocumentMouseClick);

      // Create fly-through animation
      if (nodes.length > 0) {
        flyThroughRef.current = createFlyThroughAnimation(
          nodes.map(n => ({ position: n.originalPosition })),
          20
        );
      }

      // Animation loop
      let lastTime = Date.now();
      let time = 0;

      function animate() {
        animationFrameId = requestAnimationFrame(animate);

        const now = Date.now();
        const deltaTime = (now - lastTime) / 1000;
        lastTime = now;
        time += deltaTime;

        // Update starfield twinkling
        if (starfieldRef.current) {
          starfieldRef.current.update(time);
        }

        // Handle fly-through animation
        if (flyThroughRef.current && isFlyingRef.current) {
          const flyResult = flyThroughRef.current.update(deltaTime);
          if (flyResult) {
            camera.position.copy(flyResult.position);
            camera.lookAt(0, 0, 0);
          } else {
            isFlyingRef.current = false;
          }
        }

        // Animate nodes
        nodes.forEach(node => {
          if (!isFlyingRef.current) {
            node.mesh.position.x += node.vx;
            node.mesh.position.y += node.vy;
            node.mesh.position.z += node.vz;

            // Bounce back to original position
            const dist = node.mesh.position.distanceTo(node.originalPosition);
            if (dist > 8) {
              node.vx *= -1;
              node.vy *= -1;
              node.vz *= -1;
            }
          }

          node.mesh.rotation.x += 0.001;
          node.mesh.rotation.y += 0.001;

          // Highlight selected node
          if (node.mesh.userData.clusterId === selectedClusterId) {
            node.mesh.scale.lerp(new THREE.Vector3(1.3, 1.3, 1.3), 0.1);
          } else {
            node.mesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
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
      console.error('Error initializing MemoryGalaxy:', err);
    }

    // Return cleanup
    return cleanup || (() => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    });
  }, [clusters, onNodeClick, selectedClusterId]);

  // Sync isFlying state to ref for use in animation loop
  useEffect(() => {
    isFlyingRef.current = isFlying;
  }, [isFlying]);

  const handleFlyStart = () => {
    setIsFlying(true);
    if (flyThroughRef.current) {
      flyThroughRef.current.start();
    }
  };

  const handleFlyStop = () => {
    setIsFlying(false);
    if (flyThroughRef.current) {
      flyThroughRef.current.stop();
    }
  };

  const handleFlyReset = () => {
    if (flyThroughRef.current) {
      flyThroughRef.current.currentTime = 0;
      flyThroughRef.current.start();
    }
  };

  return (
    <div className="w-full h-full relative">
      <div ref={containerRef} className="w-full h-full" />
      {clusters && clusters.length > 0 && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-50">
          <FlyThroughButton
            onStart={handleFlyStart}
            onStop={handleFlyStop}
            onReset={handleFlyReset}
            isRunning={isFlying}
            disabled={!clusters || clusters.length === 0}
          />
        </div>
      )}
    </div>
  );
}