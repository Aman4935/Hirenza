import React, { useEffect, useRef, useState } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export default function Guide({ mode, meter }) {
  const mount = useRef(null),
    state = useRef(mode);
  const [flat, setFlat] = useState(false);
  state.current = mode;
  useEffect(() => {
    const host = mount.current;
    let renderer;
    try {
      renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setFlat(true);
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    host.append(renderer.domElement);
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(36, 1, 0.1, 30);
    camera.position.z = 7;
    const head = new T.Group();
    scene.add(head);
    function mesh(geo, color, x, y, z, group = head, glow = false) {
      const mat = glow
        ? new T.MeshBasicMaterial({ color })
        : new T.MeshStandardMaterial({
            color,
            roughness: 0.26,
            metalness: 0.18,
          });
      const obj = new T.Mesh(geo, mat);
      group.add(obj);
      obj.position.set(x, y, z);
      return obj;
    }
    const box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 6, r);
    mesh(box(2.35, 1.74, 1.48, 0.64), 0xf3f5ff, 0, 0, 0);
    mesh(box(2.02, 1.32, 0.52, 0.26), 0x181435, 0, 0, 0.58);
    const eyes = [];
    for (const side of [-1, 1]) {
      mesh(box(0.36, 0.8, 0.73, 0.17), 0x7554fb, side * 1.15, 0, 0);
      mesh(new T.SphereGeometry(0.14, 24, 20), 0xa9ffdc, side * 1.31, 0, 0);
      eyes.push(
        mesh(
          box(0.16, 0.39, 0.09, 0.045),
          0x88fadb,
          side * 0.4,
          0.07,
          0.86,
          head,
          true,
        ),
      );
    }
    const mouth = mesh(
      new T.TorusGeometry(0.15, 0.026, 10, 36, Math.PI),
      0xc2fff2,
      0,
      -0.15,
      0.87,
      head,
      true,
    );
    mouth.rotation.z = Math.PI;
    mesh(new T.CylinderGeometry(0.034, 0.05, 0.45), 0x514394, 0, 1, 0);
    mesh(new T.SphereGeometry(0.14), 0x845bff, 0, 1.26, 0);
    const ring = mesh(
      new T.TorusGeometry(1.67, 0.025, 12, 100),
      0xc5baff,
      0,
      -0.78,
      0,
      scene,
    );
    ring.rotation.set(1.24, 0.15, -0.2);
    const stars = Array.from({ length: 9 }, (_, i) =>
      mesh(
        new T.OctahedronGeometry(0.055 + (i % 3) * 0.025),
        i % 2 ? 0x947afa : 0x65e7d1,
        0,
        0,
        0,
        scene,
      ),
    );
    scene.add(new T.HemisphereLight(0xffffff, 0x9682ff, 2));
    for (const [x, y, z, c] of [
      [3, 4, 4, 0xffffff],
      [-3, 1, 1, 0xa7deff],
      [-1, 3, -3, 0xf4c4ff],
    ]) {
      const light = new T.DirectionalLight(c, 2.1);
      light.position.set(x, y, z);
      scene.add(light);
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame;
    function draw(ms) {
      const t = reduce.matches ? 0 : ms / 1000;
      head.position.y = Math.sin(t * 1.8) * 0.105;
      head.rotation.set(
        0.06 * Math.cos(t * 2),
        -0.24 + 0.19 * Math.sin(t),
        state.current === "Listening" ? 0.15 : 0.055 * Math.sin(t * 1.5),
      );
      eyes.forEach((e) => (e.scale.y = t % 4 > 3.85 ? 0.12 : 1));
      mouth.scale.y =
        state.current === "Speaking"
          ? 0.15 + 1.55 * (meter?.current || 0)
          : 0.68;
      mouth.scale.x =
        state.current === "Speaking" ? 1 - 0.22 * (meter?.current || 0) : 1;
      stars.forEach((s, i) => {
        const a = i * 2.4 + t * 0.28;
        s.position.set(
          1.85 * Math.cos(a),
          1.65 * Math.sin(a),
          -0.6 + Math.sin(i),
        );
        s.rotation.y = t + i;
      });
      renderer.render(scene, camera);
      if (!reduce.matches) frame = requestAnimationFrame(draw);
    }
    function resize() {
      cancelAnimationFrame(frame);
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.position.z = 7 / Math.min(1, w / h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      draw(performance.now());
    }
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    reduce.addEventListener("change", resize);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", resize);
      cancelAnimationFrame(frame);
      scene.traverse((o) => {
        if (o.isMesh) {
          o.material.dispose();
          o.geometry.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return (
    <div className="stage">
      <div ref={mount} className="space" aria-hidden="true">
        {flat && <div className="face">●‿●</div>}
      </div>
      <span className="status">
        <i /> {mode || "Ready to practice"}
      </span>
    </div>
  );
}
