"use client";

import { motion } from "framer-motion";
import type { Solution } from "@/data/solutions";

const wrap = "h-full w-full";

function NetworkDiagram() {
  const nodes = [
    [40, 60], [140, 30], [230, 90], [90, 150], [200, 190], [300, 130], [60, 230],
  ];
  const edges = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 5], [3, 6], [1, 5]];
  return (
    <svg viewBox="0 0 320 260" className={wrap}>
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="rgba(64,224,255,0.35)" strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.5} fill={i % 3 === 0 ? "#40E0FF" : "#a3d6ff"} />
      ))}
    </svg>
  );
}

function NeuralDiagram() {
  const layers: [number, number[]][] = [
    [30, [60, 100, 140, 180]],
    [160, [50, 90, 130, 170, 210]],
    [290, [80, 130, 180]],
  ];
  return (
    <svg viewBox="0 0 320 260" className={wrap}>
      {(layers[0][1] as number[]).map((y0, i) =>
        (layers[1][1] as number[]).map((y1, j) => (
          <motion.line
            key={`${i}-${j}`}
            x1={layers[0][0] as number} y1={y0}
            x2={layers[1][0] as number} y2={y1}
            stroke="rgba(124,107,255,0.18)" strokeWidth="1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: (i + j) * 0.03 }}
          />
        ))
      )}
      {(layers[1][1] as number[]).map((y1, j) =>
        (layers[2][1] as number[]).map((y2, k) => (
          <motion.line
            key={`b-${j}-${k}`}
            x1={layers[1][0] as number} y1={y1}
            x2={layers[2][0] as number} y2={y2}
            stroke="rgba(64,224,255,0.18)" strokeWidth="1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: (j + k) * 0.04 }}
          />
        ))
      )}
      {layers.map(([x, ys]) =>
        (ys as number[]).map((y, i) => (
          <circle key={`${x}-${i}`} cx={x as number} cy={y} r={3} fill="#7C6BFF" />
        ))
      )}
    </svg>
  );
}

function InfrastructureDiagram() {
  const rows = [40, 100, 160, 220];
  return (
    <svg viewBox="0 0 320 260" className={wrap}>
      {rows.map((y, i) => (
        <motion.rect
          key={y}
          x={40} y={y - 16} width={240} height={28} rx={6}
          fill="rgba(255,255,255,0.02)" stroke="rgba(64,224,255,0.3)" strokeWidth="1"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 40 }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
        />
      ))}
      {rows.slice(0, -1).map((y, i) => (
        <line key={i} x1={160} y1={y + 14} x2={160} y2={rows[i + 1] - 14} stroke="rgba(64,224,255,0.25)" strokeWidth="1" />
      ))}
    </svg>
  );
}

function SecurityDiagram() {
  return (
    <svg viewBox="0 0 320 260" className={wrap}>
      {[100, 75, 50].map((r, i) => (
        <motion.circle
          key={r}
          cx={160} cy={130} r={r}
          fill="none" stroke="rgba(64,224,255,0.28)" strokeWidth="1"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: i * 0.15 }}
        />
      ))}
      <path d="M160 100 L184 112 V140 C184 158 172 170 160 176 C148 170 136 158 136 140 V112 Z"
        fill="rgba(124,107,255,0.12)" stroke="#7C6BFF" strokeWidth="1.5" />
      <circle cx={160} cy={130} r={3} fill="#40E0FF" />
    </svg>
  );
}

function StrategyDiagram() {
  const points = [[60, 200], [120, 140], [180, 165], [240, 90], [280, 60]];
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]} ${p[1]}`).join(" ");
  return (
    <svg viewBox="0 0 320 260" className={wrap}>
      <motion.path
        d={path} fill="none" stroke="#40E0FF" strokeWidth="1.5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill={i === points.length - 1 ? "#7C6BFF" : "#a3d6ff"} />
      ))}
    </svg>
  );
}

const map: Record<Solution["visual"], () => React.ReactElement> = {
  network: NetworkDiagram,
  neural: NeuralDiagram,
  infrastructure: InfrastructureDiagram,
  security: SecurityDiagram,
  strategy: StrategyDiagram,
};

export default function SolutionDiagram({ type }: { type: Solution["visual"] }) {
  const Diagram = map[type];
  return <Diagram />;
}
