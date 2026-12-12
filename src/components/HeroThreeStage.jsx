import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Subtle 3D Three.js atmospheric layer for the Hero:
 * floating golden ember motes + slow tilted hairline brass rings in 3D depth.
 */
export default function HeroThreeStage() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 11;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle hairline 3D orbital rings
    const ringGeo1 = new THREE.TorusGeometry(4.6, 0.012, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xe6a84c,
      transparent: true,
      opacity: 0.16,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(1.15, 0.35, 0);
    ring1.position.set(2.2, 0.4, -2);
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.2, 0.01, 12, 80);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0.12,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(0.85, -0.5, 0.4);
    ring2.position.set(2.2, 0.4, -1.5);
    group.add(ring2);

    // Rising warm ember motes
    const count = window.innerWidth < 768 ? 48 : 88;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      speeds[i] = 0.004 + Math.random() * 0.01;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xffc86b,
      size: 0.095,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(pGeo, pMat);
    group.add(points);

    let targetRx = 0;
    let targetRy = 0;
    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      targetRy = (e.clientX / window.innerWidth - 0.5) * 0.18;
      targetRx = (e.clientY / window.innerHeight - 0.5) * 0.12;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      },
      { threshold: [0, 0.25] }
    );
    observer.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let t = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;
      t += 0.008;

      ring1.rotation.z += 0.0014;
      ring2.rotation.z -= 0.0019;
      group.rotation.y += (targetRy - group.rotation.y) * 0.04;
      group.rotation.x += (targetRx - group.rotation.x) * 0.04;

      const posAttr = pGeo.getAttribute('position');
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i) + speeds[i];
        let x = posAttr.getX(i) + Math.sin(t + i) * 0.0025;
        if (y > 6.5) {
          y = -6.5;
          x = (Math.random() - 0.5) * 18;
        }
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
