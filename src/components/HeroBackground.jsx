import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check prefers reduced motion or mobile/touch device (skip heavy WebGL on mobile for 60fps scroll)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isMobile) return;

    let width = container.clientWidth;
    let height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 30;

    // Renderer
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn("WebGL not supported or context error", e);
      return;
    }

    // Geometry Group
    const shapesGroup = new THREE.Group();
    scene.add(shapesGroup);

    // Floating 3D Wireframe Geometries
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });

    const lavenderMaterial = new THREE.MeshBasicMaterial({
      color: 0xc4b5fd,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });

    // 1. Icosahedron
    const icosahedronGeo = new THREE.IcosahedronGeometry(7, 1);
    const icosahedron = new THREE.Mesh(icosahedronGeo, wireframeMaterial);
    icosahedron.position.set(16, 5, -5);
    shapesGroup.add(icosahedron);

    // 2. Torus
    const torusGeo = new THREE.TorusGeometry(6, 1.8, 12, 36);
    const torus = new THREE.Mesh(torusGeo, glowMaterial);
    torus.position.set(-16, -6, -2);
    shapesGroup.add(torus);

    // 3. Octahedron
    const octahedronGeo = new THREE.OctahedronGeometry(4, 0);
    const octahedron = new THREE.Mesh(octahedronGeo, lavenderMaterial);
    octahedron.position.set(-14, 12, -8);
    shapesGroup.add(octahedron);

    // 4. Smaller Torus Knot in distance
    const knotGeo = new THREE.TorusKnotGeometry(3, 0.8, 64, 8);
    const knot = new THREE.Mesh(knotGeo, wireframeMaterial);
    knot.position.set(18, -12, -10);
    shapesGroup.add(knot);

    // Purple Particle Cloud
    const particleCount = window.innerWidth < 768 ? 120 : 350;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 80;
      positions[i + 1] = (Math.random() - 0.5) * 60;
      positions[i + 2] = (Math.random() - 0.5) * 50;
      scales[i / 3] = Math.random() * 2 + 1;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle texture
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, 'rgba(196, 181, 253, 1)');
      gradient.addColorStop(0.4, 'rgba(167, 139, 250, 0.6)');
      gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(16, 16, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 1.2,
      map: particleTexture,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Mouse Interaction
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Window Resize
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop - pause when scrolled offscreen for 60fps scrolling
    let animationFrameId;
    let isInView = true;
    const clock = new THREE.Clock();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isInView) return;
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerping
      currentMouseX += (targetMouseX - currentMouseX) * 0.04;
      currentMouseY += (targetMouseY - currentMouseY) * 0.04;

      if (!prefersReducedMotion) {
        // Rotate shapes
        icosahedron.rotation.x = elapsedTime * 0.15;
        icosahedron.rotation.y = elapsedTime * 0.2;

        torus.rotation.x = elapsedTime * 0.1;
        torus.rotation.y = elapsedTime * 0.15;

        octahedron.rotation.y = elapsedTime * 0.25;
        octahedron.rotation.z = elapsedTime * 0.12;

        knot.rotation.x = elapsedTime * 0.18;
        knot.rotation.y = elapsedTime * 0.22;

        // Subtle drift in particles
        particles.rotation.y = elapsedTime * 0.02;
        particles.rotation.x = elapsedTime * 0.01;

        // Responsive camera tilt
        shapesGroup.rotation.y = currentMouseX * 0.25;
        shapesGroup.rotation.x = -currentMouseY * 0.25;
        shapesGroup.position.x = currentMouseX * 2;
        shapesGroup.position.y = currentMouseY * 2;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      particleGeometry.dispose();
      particleMaterial.dispose();
      wireframeMaterial.dispose();
      glowMaterial.dispose();
      lavenderMaterial.dispose();
      icosahedronGeo.dispose();
      torusGeo.dispose();
      octahedronGeo.dispose();
      knotGeo.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
