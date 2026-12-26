import { useEffect, useRef } from "react";

const PHI = (1 + Math.sqrt(5)) / 2;
const INV_PHI = 1 / PHI;

function normalize([x, y, z]) {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function cross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function buildDodecahedronGeometry() {
  const rawVertices = [];

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        rawVertices.push([sx, sy, sz]);
      }
    }
  }
  for (const sy of [-INV_PHI, INV_PHI]) {
    for (const sz of [-PHI, PHI]) {
      rawVertices.push([0, sy, sz]);
    }
  }
  for (const sx of [-INV_PHI, INV_PHI]) {
    for (const sy of [-PHI, PHI]) {
      rawVertices.push([sx, sy, 0]);
    }
  }
  for (const sx of [-PHI, PHI]) {
    for (const sz of [-INV_PHI, INV_PHI]) {
      rawVertices.push([sx, 0, sz]);
    }
  }

  // Normaliza vértices na esfera unitária
  const vertices = rawVertices.map(normalize);

  // 12 normais duais do icosaedro geram exatamente as 12 faces pentagonais
  const rawNormals = [];
  for (const sy of [-PHI, PHI]) {
    for (const sz of [-1, 1]) {
      rawNormals.push([0, sy, sz]);
    }
  }
  for (const sx of [-1, 1]) {
    for (const sz of [-PHI, PHI]) {
      rawNormals.push([sx, 0, sz]);
    }
  }
  for (const sx of [-PHI, PHI]) {
    for (const sy of [-1, 1]) {
      rawNormals.push([sx, sy, 0]);
    }
  }

  const faces = rawNormals.map((rawN) => {
    const n = normalize(rawN);
    const ranked = vertices
      .map((v, idx) => ({ idx, d: dot(v, n) }))
      .sort((a, b) => b.d - a.d)
      .slice(0, 5);

    // Base ortonormal no plano da face para ordenar os 5 vértices em sentido anti-horário
    const refAxis = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const u = normalize(cross(refAxis, n));
    const vAxis = normalize(cross(n, u));

    const indices = ranked
      .map(({ idx }) => {
        const p = vertices[idx];
        return { idx, angle: Math.atan2(dot(p, vAxis), dot(p, u)) };
      })
      .sort((a, b) => a.angle - b.angle)
      .map((item) => item.idx);

    return { indices, normal: n };
  });

  return { vertices, faces };
}

const DODECAHEDRON = buildDodecahedronGeometry();

// Direções de luz inspiradas na referência visual (public/glass.jpeg)
const KEY_LIGHT = normalize([-0.48, -0.62, 0.62]);
const RIM_LIGHT = normalize([0.56, 0.44, 0.7]);
const INITIAL_ROTATION = { rx: 0.44, ry: -0.36, rz: 0.16 };

function rotatePoint([x, y, z], cosX, sinX, cosY, sinY, cosZ, sinZ) {
  // Rotação X
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;
  // Rotação Y
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;
  // Rotação Z
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;
  return [x3, y3, z2];
}

function drawPolygonPath(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i += 1) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
}

function renderDodecahedron(ctx, size, rotation, hoverFactor) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.415;
  const cameraDist = 3.9;

  const cosX = Math.cos(rotation.rx);
  const sinX = Math.sin(rotation.rx);
  const cosY = Math.cos(rotation.ry);
  const sinY = Math.sin(rotation.ry);
  const cosZ = Math.cos(rotation.rz);
  const sinZ = Math.sin(rotation.rz);

  const projected = DODECAHEDRON.vertices.map((vertex) => {
    const [x, y, z] = rotatePoint(vertex, cosX, sinX, cosY, sinY, cosZ, sinZ);
    const scale = cameraDist / (cameraDist - z);
    return [cx + x * radius * scale, cy + y * radius * scale, z];
  });

  const backFaces = [];
  const frontFaces = [];

  for (const face of DODECAHEDRON.faces) {
    const normal = rotatePoint(face.normal, cosX, sinX, cosY, sinY, cosZ, sinZ);
    const pts = face.indices.map((idx) => projected[idx]);

    let avgZ = 0;
    let avgX = 0;
    let avgY = 0;
    for (let i = 0; i < pts.length; i += 1) {
      avgX += pts[i][0];
      avgY += pts[i][1];
      avgZ += pts[i][2];
    }
    avgX /= pts.length;
    avgY /= pts.length;
    avgZ /= pts.length;

    const item = { pts, normal, avgX, avgY, avgZ };
    if (normal[2] < 0) {
      backFaces.push(item);
    } else {
      frontFaces.push(item);
    }
  }

  backFaces.sort((a, b) => a.avgZ - b.avgZ);
  frontFaces.sort((a, b) => a.avgZ - b.avgZ);

  ctx.clearRect(0, 0, size, size);

  // 1. Faces traseiras — vidro fumê translúcido de fundo
  for (const face of backFaces) {
    drawPolygonPath(ctx, face.pts);
    const depthShade = Math.max(0, 1 + face.normal[2]);
    ctx.fillStyle = `rgba(22, 16, 34, ${(0.58 + depthShade * 0.16).toFixed(3)})`;
    ctx.fill();

    ctx.strokeStyle = `rgba(15, 15, 20, ${(0.22 + hoverFactor * 0.04).toFixed(3)})`;
    ctx.lineWidth = 0.75;
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  // 2. Esfera roxa interna luminosa (suspensa no centro do dodecaedro)
  const sphereRadius = radius * 0.67;

  // Aura difusa interna que atravessa as facetas translúcidas
  const glowRadius = radius * (0.96 + hoverFactor * 0.05);
  const auraGrad = ctx.createRadialGradient(
    cx - sphereRadius * 0.12,
    cy - sphereRadius * 0.12,
    sphereRadius * 0.1,
    cx,
    cy,
    glowRadius
  );
  auraGrad.addColorStop(0, `rgba(242, 92, 255, ${(0.62 + hoverFactor * 0.12).toFixed(3)})`);
  auraGrad.addColorStop(0.45, `rgba(196, 0, 255, ${(0.44 + hoverFactor * 0.1).toFixed(3)})`);
  auraGrad.addColorStop(0.78, `rgba(110, 0, 224, ${(0.18 + hoverFactor * 0.06).toFixed(3)})`);
  auraGrad.addColorStop(1, "rgba(46, 0, 79, 0)");

  ctx.beginPath();
  ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
  ctx.fillStyle = auraGrad;
  ctx.fill();

  // Corpo 3D da esfera roxa interna
  const sphereGrad = ctx.createRadialGradient(
    cx - sphereRadius * 0.28,
    cy - sphereRadius * 0.28,
    sphereRadius * 0.08,
    cx,
    cy,
    sphereRadius
  );
  sphereGrad.addColorStop(0, "#ffb8ff");
  sphereGrad.addColorStop(0.26, "#ea38ff");
  sphereGrad.addColorStop(0.58, "#a600f0");
  sphereGrad.addColorStop(0.86, "#5500a8");
  sphereGrad.addColorStop(1, "rgba(32, 0, 68, 0.92)");

  ctx.beginPath();
  ctx.arc(cx, cy, sphereRadius, 0, Math.PI * 2);
  ctx.fillStyle = sphereGrad;
  ctx.fill();

  // Reflexo especular suave na esfera interna
  const specGrad = ctx.createRadialGradient(
    cx - sphereRadius * 0.34,
    cy - sphereRadius * 0.34,
    0,
    cx - sphereRadius * 0.34,
    cy - sphereRadius * 0.34,
    sphereRadius * 0.44
  );
  specGrad.addColorStop(0, "rgba(255, 240, 255, 0.65)");
  specGrad.addColorStop(1, "rgba(255, 190, 255, 0)");

  ctx.beginPath();
  ctx.arc(cx, cy, sphereRadius, 0, Math.PI * 2);
  ctx.fillStyle = specGrad;
  ctx.fill();

  // 3. Faces frontais — cristal fumê semitranslúcido com efeito Fresnel
  for (const face of frontFaces) {
    const nz = Math.max(0, Math.min(1, face.normal[2]));
    const fresnel = Math.pow(1 - nz, 1.45);
    const keyDot = Math.max(0, dot(face.normal, KEY_LIGHT));
    const rimDot = Math.max(0, dot(face.normal, RIM_LIGHT));

    drawPolygonPath(ctx, face.pts);

    // Gradiente de vidro fumê: mais opaco nas bordas inclinadas, translúcido no centro
    const grad = ctx.createLinearGradient(
      face.pts[0][0],
      face.pts[0][1],
      face.avgX + (face.avgX - cx) * 0.65,
      face.avgY + (face.avgY - cy) * 0.65
    );

    const glassLight = Math.round(52 + keyDot * 72 + rimDot * 20);
    const glassDark = Math.round(14 + keyDot * 22);
    const edgeAlpha = 0.24 + fresnel * 0.56;
    const centerAlpha = 0.08 + fresnel * 0.34;

    grad.addColorStop(
      0,
      `rgba(${glassLight}, ${Math.round(glassLight * 0.94)}, ${Math.min(255, glassLight + 16)}, ${edgeAlpha.toFixed(3)})`
    );
    grad.addColorStop(
      0.52,
      `rgba(${Math.round(92 + nz * 96)}, ${Math.round(28 + nz * 26)}, ${Math.round(138 + nz * 95)}, ${(centerAlpha + nz * 0.14).toFixed(3)})`
    );
    grad.addColorStop(
      1,
      `rgba(${glassDark}, ${Math.round(glassDark * 0.85)}, ${glassDark + 12}, ${(edgeAlpha + 0.08).toFixed(3)})`
    );

    ctx.fillStyle = grad;
    ctx.fill();

    // Brilho sutil refratado nas facetas mais voltadas para a câmera
    if (nz > 0.38) {
      const sheenAlpha = (nz - 0.38) * (0.2 + hoverFactor * 0.09);
      ctx.fillStyle = `rgba(235, 115, 255, ${sheenAlpha.toFixed(3)})`;
      ctx.fill();
    }

    // Arestas facetadas em preto suave/apagado para contorno discreto
    const strokeAlpha = Math.min(0.38, 0.28 + nz * 0.07 + hoverFactor * 0.03);
    ctx.strokeStyle = `rgba(15, 15, 20, ${strokeAlpha.toFixed(3)})`;
    ctx.lineWidth = nz > 0.45 ? 1.1 : 0.95;
    ctx.lineJoin = "round";
    ctx.stroke();
  }
}

/**
 * Dodecaedro 3D semitranslúcido com esfera roxa interna em rotação contínua e suave.
 * Inspirado visualmente em public/glass.jpeg, respeitando prefers-reduced-motion.
 */
export default function DodecahedronOrb({
  size = 58,
  hovered = false,
  reducedMotion = false,
  className = "",
}) {
  const canvasRef = useRef(null);
  const hoveredRef = useRef(hovered);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mediaQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const shouldReduce = Boolean(reducedMotion || mediaQuery?.matches);

    const rotation = { ...INITIAL_ROTATION };
    let hoverFactor = hoveredRef.current ? 1 : 0;

    // Desenho imediato do quadro inicial
    renderDodecahedron(ctx, size, rotation, hoverFactor);

    if (shouldReduce) {
      return undefined;
    }

    let rafId = null;
    let lastTime = performance.now();

    const step = (now) => {
      if (document.hidden) {
        lastTime = now;
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetHover = hoveredRef.current ? 1 : 0;
      hoverFactor += (targetHover - hoverFactor) * Math.min(1, dt * 8);

      const speedBoost = 1 + hoverFactor * 0.42;
      rotation.ry += 0.34 * speedBoost * dt;
      rotation.rx += 0.19 * speedBoost * dt;
      rotation.rz += 0.08 * speedBoost * dt;

      renderDodecahedron(ctx, size, rotation, hoverFactor);
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [size, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`dodecahedron-orb ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
