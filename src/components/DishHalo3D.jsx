import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lightweight 3D Three.js orbital halo behind the centred dish plate.
 * Uses unlit MeshBasicMaterial (no expensive per-pixel PBR light shaders on mobile)
 * and caps pixel ratio on mobile for locked 60fps alongside DOM transitions.
 */
export default function DishHalo3D({ accentColor = '#FFD166', pointerRef }) {
  const containerRef = useRef(null);
  const targetColorRef = useRef(new THREE.Color(accentColor));
  const spinBoostRef = useRef(0);

  useEffect(() => {
    targetColorRef.current.set(accentColor);
    spinBoostRef.current = 0.045;
  }, [accentColor]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isMobile = window.innerWidth < 768;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 9.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const haloGroup = new THREE.Group();
    scene.add(haloGroup);

    const ringMat = new THREE.MeshBasicMaterial({
      color: targetColorRef.current.clone(),
      transparent: true,
      opacity: 0.44,
    });
    const outerRingGeo = new THREE.TorusGeometry(3.0, 0.022, 8, isMobile ? 56 : 90);
    const outerRing = new THREE.Mesh(outerRingGeo, ringMat);
    outerRing.rotation.set(0.55, -0.35, 0);
    haloGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(2.42, 0.015, 8, isMobile ? 48 : 80);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.25,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.set(-0.7, 0.5, 0.2);
    haloGroup.add(innerRing);

    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: targetColorRef.current.clone(),
      transparent: true,
      opacity: 0.85,
    });
    const nodes = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / 6) * Math.PI * 2;
      m.position.set(Math.cos(angle) * 3.0, Math.sin(angle) * 3.0, 0);
      outerRing.add(m);
      nodes.push(m);
    }

    const pCount = isMobile ? 22 : 52;
    const positions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 2.0 + Math.random() * 2.3;
      const a = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = Math.sin(a) * r;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: targetColorRef.current.clone(),
      size: 0.085,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dust = new THREE.Points(pGeo, pMat);
    haloGroup.add(dust);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.75));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const target = targetColorRef.current;
      ringMat.color.lerp(target, 0.08);
      nodeMat.color.lerp(target, 0.08);
      pMat.color.lerp(target, 0.08);

      spinBoostRef.current *= 0.92;
      const speed = 0.0028 + spinBoostRef.current;
      outerRing.rotation.z += speed;
      innerRing.rotation.z -= speed * 1.3;
      dust.rotation.z += 0.0012;

      nodes.forEach((n) => {
        n.rotation.x += 0.014;
        n.rotation.y += 0.018;
      });

      const px = pointerRef?.current?.x ?? 0;
      const py = pointerRef?.current?.y ?? 0;
      haloGroup.rotation.y += (px * 0.22 - haloGroup.rotation.y) * 0.08;
      haloGroup.rotation.x += (py * 0.16 - haloGroup.rotation.x) * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      ringMat.dispose();
      innerRingMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: '-8%',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  );
}
