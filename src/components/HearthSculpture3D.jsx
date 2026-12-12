import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D Sculptural Copper Tandoor & Spice Orbit Scene.
 * Visitors can drag to rotate the 3D hearth sculpture in real time.
 */
export default function HearthSculpture3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 1.35, 6.4);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Studio warm + cool rim lighting
    scene.add(new THREE.AmbientLight(0xffe6cc, 0.42));

    const fireLight = new THREE.PointLight(0xff7b29, 26, 12);
    fireLight.position.set(0, 1.2, 0.2);
    scene.add(fireLight);

    const keyLight = new THREE.DirectionalLight(0xffd79b, 2.1);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x88b4ff, 0.75);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    // Basalt stone plinth
    const plinthGeo = new THREE.CylinderGeometry(1.75, 1.9, 0.34, 48);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x1a1615,
      roughness: 0.78,
      metalness: 0.15,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -1.15;
    root.add(plinth);

    // Sculpted Hammered Copper Tandoor Vessel (Lathe profile)
    const points = [
      new THREE.Vector2(0.01, -0.98),
      new THREE.Vector2(0.95, -0.98),
      new THREE.Vector2(1.24, -0.45),
      new THREE.Vector2(1.28, 0.12),
      new THREE.Vector2(1.06, 0.65),
      new THREE.Vector2(0.86, 0.92),
      new THREE.Vector2(0.98, 0.98),
      new THREE.Vector2(0.84, 1.02),
      new THREE.Vector2(0.76, 0.85),
    ];
    const vesselGeo = new THREE.LatheGeometry(points, 48);
    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xc96b38,
      metalness: 0.86,
      roughness: 0.28,
    });
    const vessel = new THREE.Mesh(vesselGeo, copperMat);
    root.add(vessel);

    // Brass decorative collar ring
    const collarGeo = new THREE.TorusGeometry(1.08, 0.035, 16, 64);
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xf2c166,
      metalness: 0.9,
      roughness: 0.2,
    });
    const collar = new THREE.Mesh(collarGeo, brassMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.62;
    root.add(collar);

    // Glowing ember core inside tandoor mouth
    const emberCoreGeo = new THREE.SphereGeometry(0.68, 24, 16);
    const emberCoreMat = new THREE.MeshBasicMaterial({
      color: 0xff6a1a,
      transparent: true,
      opacity: 0.88,
    });
    const emberCore = new THREE.Mesh(emberCoreGeo, emberCoreMat);
    emberCore.scale.set(1, 0.28, 1);
    emberCore.position.y = 0.78;
    root.add(emberCore);

    // 3 Inclined Brass Orbit Rings + Jewel Spice Nodes
    const orbitGroup = new THREE.Group();
    root.add(orbitGroup);

    const orbitConfigs = [
      { r: 1.95, tiltX: 0.42, tiltZ: 0.28, nodeColor: 0xff9f1c },
      { r: 2.25, tiltX: -0.52, tiltZ: -0.35, nodeColor: 0x70e098 },
      { r: 2.55, tiltX: 0.25, tiltZ: -0.62, nodeColor: 0xff6b9d },
    ];

    const orbitMeshes = orbitConfigs.map((cfg, idx) => {
      const holder = new THREE.Group();
      holder.rotation.set(cfg.tiltX, idx * 1.1, cfg.tiltZ);

      const tGeo = new THREE.TorusGeometry(cfg.r, 0.012, 12, 84);
      const tMat = new THREE.MeshStandardMaterial({
        color: 0xe6a84c,
        metalness: 0.85,
        roughness: 0.25,
        transparent: true,
        opacity: 0.5,
      });
      const ring = new THREE.Mesh(tGeo, tMat);
      ring.rotation.x = Math.PI / 2;
      holder.add(ring);

      const sGeo = new THREE.IcosahedronGeometry(0.14, 0);
      const sMat = new THREE.MeshStandardMaterial({
        color: cfg.nodeColor,
        emissive: cfg.nodeColor,
        emissiveIntensity: 0.45,
        metalness: 0.5,
        roughness: 0.2,
      });
      const gem = new THREE.Mesh(sGeo, sMat);
      gem.position.set(cfg.r, 0, 0);
      holder.add(gem);

      orbitGroup.add(holder);
      return { holder, gem, speed: 0.006 + idx * 0.0025, tGeo, tMat, sGeo, sMat };
    });

    // Rising 3D sparks from hearth mouth
    const sparkCount = 46;
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkVel = new Float32Array(sparkCount);
    for (let i = 0; i < sparkCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.6;
      sparkPos[i * 3] = Math.cos(a) * r;
      sparkPos[i * 3 + 1] = 0.8 + Math.random() * 1.9;
      sparkPos[i * 3 + 2] = Math.sin(a) * r;
      sparkVel[i] = 0.008 + Math.random() * 0.014;
    }
    const spGeo = new THREE.BufferGeometry();
    spGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const spMat = new THREE.PointsMaterial({
      color: 0xffb347,
      size: 0.075,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sparks = new THREE.Points(spGeo, spMat);
    root.add(sparks);

    // Interactive drag-to-orbit
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velY = 0.003;
    let velX = 0;

    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      container.style.cursor = 'grabbing';
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.005;
      root.rotation.y += velY;
      root.rotation.x = Math.max(-0.45, Math.min(0.45, root.rotation.x + velX));
    };
    const onUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };

    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let t = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;
      if (prefersReduced) {
        renderer.render(scene, camera);
        return;
      }

      t += 0.03;
      fireLight.intensity = 24 + Math.sin(t * 2.7) * 4 + Math.cos(t * 4.3) * 2.5;
      emberCoreMat.opacity = 0.78 + Math.sin(t * 3.1) * 0.14;

      if (!isDragging) {
        root.rotation.y += velY;
        velY = velY * 0.96 + 0.0032 * 0.04;
        root.rotation.x *= 0.96;
      }

      orbitMeshes.forEach((o) => {
        o.holder.rotation.y += o.speed;
        o.gem.rotation.x += 0.02;
        o.gem.rotation.y += 0.025;
      });

      const pos = spGeo.getAttribute('position');
      for (let i = 0; i < sparkCount; i++) {
        let y = pos.getY(i) + sparkVel[i];
        let x = pos.getX(i) + Math.sin(t * 0.5 + i) * 0.003;
        if (y > 2.7) {
          y = 0.82;
          const a = Math.random() * Math.PI * 2;
          const r = Math.random() * 0.55;
          x = Math.cos(a) * r;
          pos.setZ(i, Math.sin(a) * r);
        }
        pos.setXY(i, x, y);
      }
      pos.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      plinthGeo.dispose();
      plinthMat.dispose();
      vesselGeo.dispose();
      copperMat.dispose();
      collarGeo.dispose();
      brassMat.dispose();
      emberCoreGeo.dispose();
      emberCoreMat.dispose();
      orbitMeshes.forEach((o) => {
        o.tGeo.dispose();
        o.tMat.dispose();
        o.sGeo.dispose();
        o.sMat.dispose();
      });
      spGeo.dispose();
      spMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: '1.75rem',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 50% 45%, #2a170e 0%, #110b09 75%)',
        border: '1px solid rgba(230, 168, 76, 0.25)',
        boxShadow: '0 28px 70px rgba(0,0,0,0.55)',
      }}
    >
      <div
        ref={mountRef}
        aria-label="Interactive 3D copper tandoor hearth sculpture"
        style={{
          width: '100%',
          height: 'clamp(320px, 44vw, 440px)',
          cursor: 'grab',
          touchAction: 'pan-y',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '1.1rem',
          right: '1.1rem',
          bottom: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            padding: '0.4rem 0.85rem',
            borderRadius: '999px',
            background: 'rgba(12,9,8,0.72)',
            border: '1px solid rgba(230,168,76,0.32)',
            fontSize: '0.72rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#f2c777',
            backdropFilter: 'blur(8px)',
          }}
        >
          Interactive 3D · Copper Tandoor
        </span>
        <span
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(247,241,231,0.6)',
          }}
        >
          Drag to orbit
        </span>
      </div>
    </div>
  );
}
