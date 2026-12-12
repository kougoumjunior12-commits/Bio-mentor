import { useId, useMemo, useRef, useState } from 'react';
import { Download, Sparkles, Layers } from 'lucide-react';
import {
  DIAGRAM_PALETTE,
  wrapSvgLabel,
  type BiologyDiagramSpec,
  type DiagramColorRole,
  type DiagramLayout,
  type DiagramNode,
} from '../utils/diagrams';

interface BiologyDiagramViewProps {
  diagram: BiologyDiagramSpec;
}

interface PositionedNode {
  node: DiagramNode;
  x: number; // center x
  y: number; // center y
  w: number;
  h: number;
}

const LAYOUT_LABELS: Record<DiagramLayout, string> = {
  pathway: 'Voie & mécanisme',
  cycle: 'Cycle biologique',
  structure: 'Architecture cellulaire',
  comparison: 'Tableau comparatif',
};

const ALL_COLORS: DiagramColorRole[] = [
  'emerald',
  'sky',
  'amber',
  'rose',
  'violet',
  'slate',
];

function sanitizeIdPart(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_');
}

function getComparisonHeaders(title: string): [string, string] {
  const vsMatch = title.split(/\s+vs\s+/i);
  if (vsMatch.length >= 2) {
    const leftPart = vsMatch[0].includes(':')
      ? vsMatch[0].split(':').slice(1).join(':').trim()
      : vsMatch[0].trim();
    const rightPart = vsMatch
      .slice(1)
      .join(' / ')
      .replace(/\s*\([^)]*\)\s*$/, '')
      .trim();
    if (leftPart && rightPart) {
      return [leftPart.slice(0, 36), rightPart.slice(0, 38)];
    }
  }
  const slashMatch = title.split(/\s*\/\s*/);
  if (slashMatch.length === 2) {
    return [slashMatch[0].slice(-30).trim(), slashMatch[1].slice(0, 30).trim()];
  }
  return ['Voie / Modèle A', 'Voie / Modèle B'];
}

function computePathwayLayout(nodes: DiagramNode[]): {
  width: number;
  height: number;
  boxes: PositionedNode[];
} {
  const width = 940;
  const cols = nodes.length <= 4 ? 2 : 3;
  const cardW = cols === 2 ? 320 : 228;
  const cardH = 96;
  const gapX = cols === 2 ? 120 : 88;
  const gapY = 82;
  const topPad = 36;
  const bottomPad = 36;

  const rows: DiagramNode[][] = [];
  for (let i = 0; i < nodes.length; i += cols) {
    rows.push(nodes.slice(i, i + cols));
  }

  const boxes: PositionedNode[] = [];
  rows.forEach((row, rowIndex) => {
    const rowWidth = row.length * cardW + Math.max(0, row.length - 1) * gapX;
    const startX = (width - rowWidth) / 2 + cardW / 2;
    const cy = topPad + cardH / 2 + rowIndex * (cardH + gapY);
    row.forEach((node, colIndex) => {
      boxes.push({
        node,
        x: startX + colIndex * (cardW + gapX),
        y: cy,
        w: cardW,
        h: cardH,
      });
    });
  });

  const height = topPad + rows.length * cardH + Math.max(0, rows.length - 1) * gapY + bottomPad;
  return { width, height, boxes };
}

function computeCycleLayout(nodes: DiagramNode[]): {
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  boxes: PositionedNode[];
} {
  const width = 920;
  const height = 520;
  const centerX = 460;
  const centerY = 260;
  const rx = 315;
  const ry = 172;
  const cardW = 212;
  const cardH = 88;

  const boxes: PositionedNode[] = nodes.map((node, index) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / nodes.length;
    return {
      node,
      x: centerX + rx * Math.cos(angle),
      y: centerY + ry * Math.sin(angle),
      w: cardW,
      h: cardH,
    };
  });

  return { width, height, centerX, centerY, boxes };
}

function computeComparisonLayout(nodes: DiagramNode[]): {
  width: number;
  height: number;
  leftBoxes: PositionedNode[];
  rightBoxes: PositionedNode[];
} {
  const width = 920;
  const cardW = 344;
  const cardH = 98;
  const gapY = 22;
  const topOffset = 82;
  const bottomPad = 34;

  const hasExplicitGroups = nodes.some(
    (n) => n.group === 'left' || n.group === 'right'
  );
  const leftNodes = hasExplicitGroups
    ? nodes.filter((n) => n.group !== 'right')
    : nodes.slice(0, Math.ceil(nodes.length / 2));
  const rightNodes = hasExplicitGroups
    ? nodes.filter((n) => n.group === 'right')
    : nodes.slice(Math.ceil(nodes.length / 2));

  const leftBoxes: PositionedNode[] = leftNodes.map((node, idx) => ({
    node,
    x: 40 + cardW / 2,
    y: topOffset + cardH / 2 + idx * (cardH + gapY),
    w: cardW,
    h: cardH,
  }));

  const rightBoxes: PositionedNode[] = rightNodes.map((node, idx) => ({
    node,
    x: width - 40 - cardW / 2,
    y: topOffset + cardH / 2 + idx * (cardH + gapY),
    w: cardW,
    h: cardH,
  }));

  const maxRows = Math.max(leftBoxes.length, rightBoxes.length, 1);
  const height = topOffset + maxRows * cardH + Math.max(0, maxRows - 1) * gapY + bottomPad;

  return { width, height, leftBoxes, rightBoxes };
}

function computeStructureLayout(nodes: DiagramNode[]): {
  width: number;
  height: number;
  cardBoxes: PositionedNode[];
  anchors: Record<string, { x: number; y: number }>;
} {
  const width = 920;
  const cardW = 436;
  const cardH = 82;
  const gapY = 16;
  const topPad = 28;
  const bottomPad = 28;
  const height = Math.max(
    460,
    topPad + nodes.length * cardH + Math.max(0, nodes.length - 1) * gapY + bottomPad
  );

  const cardBoxes: PositionedNode[] = nodes.map((node, idx) => ({
    node,
    x: 460 + cardW / 2,
    y: topPad + cardH / 2 + idx * (cardH + gapY),
    w: cardW,
    h: cardH,
  }));

  // Anchor coordinates inside the left compartment illustration (x in 30..390)
  const anchors: Record<string, { x: number; y: number }> = {};
  let calloutIdx = 0;
  nodes.forEach((node, idx) => {
    const role = node.group ?? (idx === 0 ? 'outer' : idx === 1 ? 'middle' : idx === 2 ? 'inner' : 'callout');
    if (role === 'outer') {
      anchors[node.id] = { x: 356, y: 84 };
    } else if (role === 'middle') {
      anchors[node.id] = { x: 320, y: 175 };
    } else if (role === 'inner') {
      anchors[node.id] = { x: 268, y: 252 };
    } else {
      const yPos = 330 + calloutIdx * 52;
      anchors[node.id] = { x: 280, y: Math.min(height - 56, yPos) };
      calloutIdx += 1;
    }
  });

  return { width, height, cardBoxes, anchors };
}

export function BiologyDiagramView({ diagram }: BiologyDiagramViewProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const reactId = sanitizeIdPart(useId());
  const markerPrefix = `bm_${sanitizeIdPart(diagram.id)}_${reactId}`;

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    () => diagram.nodes[0]?.id ?? ''
  );

  const activeNode =
    diagram.nodes.find((n) => n.id === selectedNodeId) ?? diagram.nodes[0];

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgRef.current);
    const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${source}`], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = diagram.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48);
    link.href = url;
    link.download = `schema-${slug || 'biomentor'}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderedSvg = useMemo(() => {
    const renderNodeCard = (box: PositionedNode, index: number) => {
      const { node, x, y, w, h } = box;
      const palette = DIAGRAM_PALETTE[node.color];
      const isSelected = activeNode?.id === node.id;
      const left = x - w / 2;
      const top = y - h / 2;
      const maxTitleChars = w >= 340 ? 34 : w >= 290 ? 29 : 22;
      const maxSubChars = w >= 340 ? 40 : w >= 290 ? 34 : 25;
      const titleLines = wrapSvgLabel(node.label, maxTitleChars, 2);
      const subLines = node.sublabel ? wrapSvgLabel(node.sublabel, maxSubChars, 2) : [];

      const titleStartY = top + (subLines.length > 0 ? 27 : 36);

      return (
        <g
          key={node.id}
          role="button"
          tabIndex={0}
          aria-label={`${index + 1}. ${node.label}`}
          onClick={() => setSelectedNodeId(node.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedNodeId(node.id);
            }
          }}
          style={{ cursor: 'pointer', outline: 'none' }}
        >
          {isSelected && (
            <rect
              x={left - 4}
              y={top - 4}
              width={w + 8}
              height={h + 8}
              rx={16}
              fill="none"
              stroke={palette.accent}
              strokeWidth={2.5}
              strokeDasharray="5 3"
              opacity={0.85}
            />
          )}
          <rect
            x={left}
            y={top}
            width={w}
            height={h}
            rx={12}
            fill={palette.fill}
            stroke={palette.stroke}
            strokeWidth={isSelected ? 2.6 : 1.7}
          />
          <rect
            x={left}
            y={top}
            width={7}
            height={h}
            rx={4}
            fill={palette.stroke}
          />
          <circle
            cx={left + 23}
            cy={top + 22}
            r={10}
            fill={palette.stroke}
          />
          <text
            x={left + 23}
            y={top + 26}
            textAnchor="middle"
            fontSize={11}
            fontWeight={700}
            fill="#ffffff"
          >
            {index + 1}
          </text>

          <text
            x={left + 40}
            y={titleStartY}
            fontSize={12.5}
            fontWeight={700}
            fill={palette.text}
          >
            {titleLines.map((line, lineIdx) => (
              <tspan key={lineIdx} x={left + 40} dy={lineIdx === 0 ? 0 : 15}>
                {line}
              </tspan>
            ))}
          </text>

          {subLines.length > 0 && (
            <text
              x={left + 40}
              y={titleStartY + titleLines.length * 15 + 4}
              fontSize={10.5}
              fontWeight={500}
              fill={palette.subtext}
            >
              {subLines.map((line, lineIdx) => (
                <tspan key={lineIdx} x={left + 40} dy={lineIdx === 0 ? 0 : 13}>
                  {line}
                </tspan>
              ))}
            </text>
          )}
        </g>
      );
    };

    const renderConnectionArrow = (
      from: PositionedNode,
      to: PositionedNode,
      label: string | undefined,
      style: 'solid' | 'dashed' | undefined,
      idx: number
    ) => {
      const palette = DIAGRAM_PALETTE[from.node.color];
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const sameRow = Math.abs(dy) < 28;

      let x1 = from.x;
      let y1 = from.y;
      let x2 = to.x;
      let y2 = to.y;
      let pathD = '';
      let midX = (from.x + to.x) / 2;
      let midY = (from.y + to.y) / 2;

      if (sameRow || Math.abs(dx) > 260) {
        const dir = dx >= 0 ? 1 : -1;
        x1 = from.x + dir * (from.w / 2);
        y1 = from.y;
        x2 = to.x - dir * (to.w / 2 + 5);
        y2 = to.y;
        if (sameRow) {
          pathD = `M ${x1} ${y1} L ${x2} ${y2}`;
          midX = (x1 + x2) / 2;
          midY = y1 - 14;
        } else {
          const cOffsetX = Math.max(40, Math.abs(x2 - x1) * 0.45);
          pathD = `M ${x1} ${y1} C ${x1 + dir * cOffsetX} ${y1}, ${x2 - dir * cOffsetX} ${y2}, ${x2} ${y2}`;
          midX = (x1 + x2) / 2;
          midY = (y1 + y2) / 2;
        }
      } else {
        const verticalDir = dy >= 0 ? 1 : -1;
        x1 = from.x;
        y1 = from.y + verticalDir * (from.h / 2);
        x2 = to.x;
        y2 = to.y - verticalDir * (to.h / 2 + 4);
        const cOffset = Math.max(36, Math.abs(y2 - y1) * 0.45);
        pathD = `M ${x1} ${y1} C ${x1} ${y1 + verticalDir * cOffset}, ${x2} ${y2 - verticalDir * cOffset}, ${x2} ${y2}`;
        midX = (x1 + x2) / 2;
        midY = (y1 + y2) / 2;
      }

      const clippedLabel = label ? wrapSvgLabel(label, 18, 1)[0] : '';
      const pillW = Math.max(64, Math.min(138, clippedLabel.length * 6.3 + 16));

      return (
        <g key={`${from.node.id}-${to.node.id}-${idx}`}>
          <path
            d={pathD}
            fill="none"
            stroke={palette.stroke}
            strokeWidth={2.2}
            strokeDasharray={style === 'dashed' ? '6 4' : undefined}
            markerEnd={`url(#${markerPrefix}-${from.node.color})`}
          />
          {clippedLabel && (
            <g>
              <rect
                x={midX - pillW / 2}
                y={midY - 10}
                width={pillW}
                height={20}
                rx={6}
                fill="#ffffff"
                stroke={palette.stroke}
                strokeWidth={1.1}
              />
              <text
                x={midX}
                y={midY + 3.5}
                textAnchor="middle"
                fontSize={10}
                fontWeight={600}
                fill={palette.text}
              >
                {clippedLabel}
              </text>
            </g>
          )}
        </g>
      );
    };

    if (diagram.layout === 'pathway') {
      const { width, height, boxes } = computePathwayLayout(diagram.nodes);
      const boxMap = new Map(boxes.map((b) => [b.node.id, b]));
      return (
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Schéma en couleur : ${diagram.title}`}
          className="w-full h-auto block select-none"
        >
          <defs>
            {ALL_COLORS.map((c) => (
              <marker
                key={c}
                id={`${markerPrefix}-${c}`}
                viewBox="0 0 10 10"
                refX={8}
                refY={5}
                markerWidth={6}
                markerHeight={6}
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={DIAGRAM_PALETTE[c].stroke} />
              </marker>
            ))}
          </defs>
          <rect x={0} y={0} width={width} height={height} rx={14} fill="#f8fafc" />
          {diagram.connections.map((conn, idx) => {
            const from = boxMap.get(conn.fromId);
            const to = boxMap.get(conn.toId);
            if (!from || !to) return null;
            return renderConnectionArrow(from, to, conn.label, conn.style, idx);
          })}
          {boxes.map((box, idx) => renderNodeCard(box, idx))}
        </svg>
      );
    }

    if (diagram.layout === 'cycle') {
      const { width, height, centerX, centerY, boxes } = computeCycleLayout(
        diagram.nodes
      );
      const boxMap = new Map(boxes.map((b) => [b.node.id, b]));
      const centerLines = wrapSvgLabel(diagram.title, 20, 3);

      return (
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Schéma cyclique en couleur : ${diagram.title}`}
          className="w-full h-auto block select-none"
        >
          <defs>
            {ALL_COLORS.map((c) => (
              <marker
                key={c}
                id={`${markerPrefix}-${c}`}
                viewBox="0 0 10 10"
                refX={8}
                refY={5}
                markerWidth={6}
                markerHeight={6}
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={DIAGRAM_PALETTE[c].stroke} />
              </marker>
            ))}
          </defs>
          <rect x={0} y={0} width={width} height={height} rx={14} fill="#f8fafc" />

          <ellipse
            cx={centerX}
            cy={centerY}
            rx={285}
            ry={152}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth={2}
            strokeDasharray="6 6"
          />

          <circle
            cx={centerX}
            cy={centerY}
            r={78}
            fill="#f0fdfa"
            stroke="#0f766e"
            strokeWidth={2.4}
          />
          <text
            x={centerX}
            y={centerY - (centerLines.length - 1) * 7}
            textAnchor="middle"
            fontSize={12}
            fontWeight={700}
            fill="#134e4a"
          >
            {centerLines.map((line, idx) => (
              <tspan key={idx} x={centerX} dy={idx === 0 ? 0 : 16}>
                {line}
              </tspan>
            ))}
          </text>

          {diagram.connections.map((conn, idx) => {
            const from = boxMap.get(conn.fromId);
            const to = boxMap.get(conn.toId);
            if (!from || !to) return null;
            const palette = DIAGRAM_PALETTE[from.node.color];
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len;
            const uy = dy / len;
            const dBorder = Math.min(
              Math.abs(ux) > 0.01 ? 106 / Math.abs(ux) : 999,
              Math.abs(uy) > 0.01 ? 44 / Math.abs(uy) : 999
            );
            const sx = from.x + ux * dBorder;
            const sy = from.y + uy * dBorder;
            const ex = to.x - ux * (dBorder + 6);
            const ey = to.y - uy * (dBorder + 6);
            const midX = (sx + ex) / 2;
            const midY = (sy + ey) / 2;
            // Push curve outward away from cycle center, keeping chords well clear of central medallion
            const ox = midX - centerX;
            const oy = midY - centerY;
            const olen = Math.hypot(ox, oy) || 1;
            const uxOut = olen > 1 ? ox / olen : 0;
            const uyOut = olen > 1 ? oy / olen : -1;
            const pushDist = olen < 115 ? (104 - olen) * 2 + 28 : 42;
            const ctrlX = midX + uxOut * pushDist;
            const ctrlY = midY + uyOut * pushDist;
            const labelPos = {
              x: (sx + 2 * ctrlX + ex) / 4,
              y: (sy + 2 * ctrlY + ey) / 4,
            };
            const clippedLabel = conn.label ? wrapSvgLabel(conn.label, 18, 1)[0] : '';
            const pillW = Math.max(66, Math.min(140, clippedLabel.length * 6.3 + 16));

            return (
              <g key={`${conn.fromId}-${conn.toId}-${idx}`}>
                <path
                  d={`M ${sx} ${sy} Q ${ctrlX} ${ctrlY} ${ex} ${ey}`}
                  fill="none"
                  stroke={palette.stroke}
                  strokeWidth={2.4}
                  strokeDasharray={conn.style === 'dashed' ? '6 4' : undefined}
                  markerEnd={`url(#${markerPrefix}-${from.node.color})`}
                />
                {clippedLabel && (
                  <g>
                    <rect
                      x={labelPos.x - pillW / 2}
                      y={labelPos.y - 10}
                      width={pillW}
                      height={20}
                      rx={6}
                      fill="#ffffff"
                      stroke={palette.stroke}
                      strokeWidth={1.1}
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y + 3.5}
                      textAnchor="middle"
                      fontSize={10}
                      fontWeight={600}
                      fill={palette.text}
                    >
                      {clippedLabel}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {boxes.map((box, idx) => renderNodeCard(box, idx))}
        </svg>
      );
    }

    if (diagram.layout === 'comparison') {
      const { width, height, leftBoxes, rightBoxes } = computeComparisonLayout(
        diagram.nodes
      );
      const [leftHeader, rightHeader] = getComparisonHeaders(diagram.title);
      const allBoxes = [...leftBoxes, ...rightBoxes];
      const boxMap = new Map(allBoxes.map((b) => [b.node.id, b]));
      const leftColor = DIAGRAM_PALETTE[leftBoxes[0]?.node.color ?? 'sky'];
      const rightColor = DIAGRAM_PALETTE[rightBoxes[0]?.node.color ?? 'emerald'];

      return (
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Schéma comparatif en couleur : ${diagram.title}`}
          className="w-full h-auto block select-none"
        >
          <defs>
            {ALL_COLORS.map((c) => (
              <marker
                key={c}
                id={`${markerPrefix}-${c}`}
                viewBox="0 0 10 10"
                refX={8}
                refY={5}
                markerWidth={6}
                markerHeight={6}
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={DIAGRAM_PALETTE[c].stroke} />
              </marker>
            ))}
          </defs>
          <rect x={0} y={0} width={width} height={height} rx={14} fill="#f8fafc" />

          {/* Left column container */}
          <rect
            x={24}
            y={20}
            width={376}
            height={height - 36}
            rx={14}
            fill="#ffffff"
            stroke={leftColor.stroke}
            strokeWidth={1.5}
            opacity={0.95}
          />
          <rect
            x={24}
            y={20}
            width={376}
            height={42}
            rx={12}
            fill={leftColor.badgeBg}
          />
          <text
            x={212}
            y={46}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={700}
            fill={leftColor.text}
          >
            {leftHeader}
          </text>

          {/* Right column container */}
          <rect
            x={520}
            y={20}
            width={376}
            height={height - 36}
            rx={14}
            fill="#ffffff"
            stroke={rightColor.stroke}
            strokeWidth={1.5}
            opacity={0.95}
          />
          <rect
            x={520}
            y={20}
            width={376}
            height={42}
            rx={12}
            fill={rightColor.badgeBg}
          />
          <text
            x={708}
            y={46}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={700}
            fill={rightColor.text}
          >
            {rightHeader}
          </text>

          {/* Center vertical divider */}
          <line
            x1={460}
            y1={28}
            x2={460}
            y2={height - 24}
            stroke="#cbd5e1"
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />

          {diagram.connections.map((conn, idx) => {
            const from = boxMap.get(conn.fromId);
            const to = boxMap.get(conn.toId);
            if (!from || !to) return null;
            return renderConnectionArrow(from, to, conn.label, conn.style, idx);
          })}

          {allBoxes.map((box, idx) => renderNodeCard(box, idx))}
        </svg>
      );
    }

    // 'structure' layout: Left cross-section organelle/compartment + Right linked cards
    const { width, height, cardBoxes, anchors } = computeStructureLayout(
      diagram.nodes
    );
    const outerNode =
      diagram.nodes.find((n) => n.group === 'outer') ?? diagram.nodes[0];
    const middleNode =
      diagram.nodes.find((n) => n.group === 'middle') ?? diagram.nodes[1];
    const innerNode =
      diagram.nodes.find((n) => n.group === 'inner') ?? diagram.nodes[2];
    const calloutNodes = diagram.nodes.filter(
      (n) =>
        n.id !== outerNode?.id &&
        n.id !== middleNode?.id &&
        n.id !== innerNode?.id
    );

    const outerPal = DIAGRAM_PALETTE[outerNode?.color ?? 'emerald'];
    const middlePal = DIAGRAM_PALETTE[middleNode?.color ?? 'sky'];
    const innerPal = DIAGRAM_PALETTE[innerNode?.color ?? 'amber'];

    return (
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Schéma structural en couleur : ${diagram.title}`}
        className="w-full h-auto block select-none"
      >
        <defs>
          {ALL_COLORS.map((c) => (
            <marker
              key={c}
              id={`${markerPrefix}-${c}`}
              viewBox="0 0 10 10"
              refX={8}
              refY={5}
              markerWidth={6}
              markerHeight={6}
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DIAGRAM_PALETTE[c].stroke} />
            </marker>
          ))}
        </defs>
        <rect x={0} y={0} width={width} height={height} rx={14} fill="#f8fafc" />

        {/* Cross-section container on left */}
        <rect
          x={24}
          y={24}
          width={392}
          height={height - 48}
          rx={16}
          fill="#ffffff"
          stroke="#e2e8f0"
          strokeWidth={1.5}
        />

        {/* Outer compartment */}
        {outerNode && (
          <g
            onClick={() => setSelectedNodeId(outerNode.id)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x={48}
              y={52}
              width={344}
              height={Math.min(310, height - 110)}
              rx={52}
              fill={outerPal.fill}
              stroke={outerPal.stroke}
              strokeWidth={activeNode?.id === outerNode.id ? 4 : 3}
            />
            <rect
              x={60}
              y={64}
              width={320}
              height={Math.min(286, height - 134)}
              rx={44}
              fill="none"
              stroke={outerPal.accent}
              strokeWidth={1.5}
              strokeDasharray="6 4"
            />
            <text
              x={220}
              y={86}
              textAnchor="middle"
              fontSize={11}
              fontWeight={700}
              fill={outerPal.text}
            >
              {wrapSvgLabel(outerNode.label, 34, 1)[0]}
            </text>
          </g>
        )}

        {/* Middle compartment */}
        {middleNode && (
          <g
            onClick={() => setSelectedNodeId(middleNode.id)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x={82}
              y={104}
              width={276}
              height={Math.min(210, height - 190)}
              rx={32}
              fill={middlePal.fill}
              stroke={middlePal.stroke}
              strokeWidth={activeNode?.id === middleNode.id ? 3.2 : 2}
            />
            <text
              x={220}
              y={128}
              textAnchor="middle"
              fontSize={11}
              fontWeight={700}
              fill={middlePal.text}
            >
              {wrapSvgLabel(middleNode.label, 30, 1)[0]}
            </text>
          </g>
        )}

        {/* Inner functional core / stacks */}
        {innerNode && (
          <g
            onClick={() => setSelectedNodeId(innerNode.id)}
            style={{ cursor: 'pointer' }}
          >
            <ellipse
              cx={218}
              cy={220}
              rx={98}
              ry={58}
              fill={innerPal.fill}
              stroke={innerPal.stroke}
              strokeWidth={activeNode?.id === innerNode.id ? 3.2 : 2.2}
            />
            <rect x={156} y={196} width={124} height={11} rx={5} fill={innerPal.badgeBg} stroke={innerPal.stroke} strokeWidth={1.2} />
            <rect x={156} y={214} width={124} height={11} rx={5} fill={innerPal.badgeBg} stroke={innerPal.stroke} strokeWidth={1.2} />
            <rect x={156} y={232} width={124} height={11} rx={5} fill={innerPal.badgeBg} stroke={innerPal.stroke} strokeWidth={1.2} />
            <text
              x={218}
              y={264}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={700}
              fill={innerPal.text}
            >
              {wrapSvgLabel(innerNode.label, 24, 1)[0]}
            </text>
          </g>
        )}

        {/* Callout badges near bottom of cross-section */}
        {calloutNodes.map((cn, cIdx) => {
          const pal = DIAGRAM_PALETTE[cn.color];
          const cy = Math.min(height - 56, 330 + cIdx * 52);
          return (
            <g
              key={cn.id}
              onClick={() => setSelectedNodeId(cn.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={62}
                y={cy - 18}
                width={254}
                height={36}
                rx={10}
                fill={pal.badgeBg}
                stroke={pal.stroke}
                strokeWidth={activeNode?.id === cn.id ? 2.6 : 1.5}
              />
              <text
                x={189}
                y={cy + 4}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={700}
                fill={pal.text}
              >
                {wrapSvgLabel(cn.label, 30, 1)[0]}
              </text>
            </g>
          );
        })}

        {/* Leader lines from cross-section compartments to right cards */}
        {cardBoxes.map((box) => {
          const anchor = anchors[box.node.id];
          if (!anchor) return null;
          const pal = DIAGRAM_PALETTE[box.node.color];
          const targetX = box.x - box.w / 2;
          const targetY = box.y;
          const isSelected = activeNode?.id === box.node.id;
          return (
            <g key={`leader-${box.node.id}`}>
              <path
                d={`M ${anchor.x} ${anchor.y} C ${anchor.x + 42} ${anchor.y}, ${targetX - 42} ${targetY}, ${targetX} ${targetY}`}
                fill="none"
                stroke={pal.stroke}
                strokeWidth={isSelected ? 2.6 : 1.6}
                strokeDasharray={isSelected ? undefined : '4 3'}
              />
              <circle
                cx={anchor.x}
                cy={anchor.y}
                r={5}
                fill={pal.stroke}
                stroke="#ffffff"
                strokeWidth={1.5}
              />
            </g>
          );
        })}

        {cardBoxes.map((box, idx) => renderNodeCard(box, idx))}
      </svg>
    );
  }, [activeNode?.id, diagram, markerPrefix]);

  return (
    <div
      data-testid={`diagram-card-${diagram.id}`}
      className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-semibold ${
                diagram.isAiGenerated
                  ? 'border-violet-300 bg-violet-50 text-violet-900'
                  : 'border-teal-300 bg-teal-50 text-teal-900'
              }`}
            >
              {diagram.isAiGenerated ? (
                <Sparkles className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Layers className="h-3 w-3" aria-hidden="true" />
              )}
              <span>
                {diagram.isAiGenerated ? 'Schéma généré par IA' : 'Schéma en couleur'}
              </span>
            </span>
            <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-medium text-slate-700">
              {LAYOUT_LABELS[diagram.layout]}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
            {diagram.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">{diagram.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleDownloadSvg}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
          <span>Télécharger SVG</span>
        </button>
      </div>

      {/* Colored SVG Canvas */}
      <div className="p-3 sm:p-5 bg-white">
        <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
          {renderedSvg}
        </div>
      </div>

      {/* Color Legend + Interactive Element Inspector */}
      <div className="px-5 pb-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2" aria-label="Légende des couleurs">
          {diagram.legend.map((item) => {
            const pal = DIAGRAM_PALETTE[item.color];
            return (
              <div
                key={`${item.color}-${item.label}`}
                className="inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: pal.fill,
                  borderColor: pal.stroke,
                  color: pal.text,
                }}
              >
                <span
                  className="h-2.5 w-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: pal.stroke }}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* Clickable step selector + active detail panel */}
        {activeNode && (
          <div
            data-testid={`diagram-inspector-${diagram.id}`}
            className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-3"
          >
            <div className="flex flex-wrap gap-1.5">
              {diagram.nodes.map((node, idx) => {
                const pal = DIAGRAM_PALETTE[node.color];
                const isSelected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={isSelected}
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected ? 'ring-2 ring-offset-1 ring-slate-400' : 'opacity-85 hover:opacity-100'
                    }`}
                    style={{
                      backgroundColor: isSelected ? pal.badgeBg : '#ffffff',
                      borderColor: pal.stroke,
                      color: pal.text,
                    }}
                  >
                    {idx + 1}. {node.label}
                  </button>
                );
              })}
            </div>

            <div
              className="rounded-lg border-l-4 bg-white p-3.5 border border-slate-200"
              style={{ borderLeftColor: DIAGRAM_PALETTE[activeNode.color].stroke }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">
                  {activeNode.label}
                </h4>
                {activeNode.sublabel && (
                  <span
                    className="text-xs font-semibold"
                    style={{ color: DIAGRAM_PALETTE[activeNode.color].accent }}
                  >
                    {activeNode.sublabel}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mt-1">
                {activeNode.description}
              </p>
            </div>
          </div>
        )}

        <div className="rounded-lg border border-teal-200 bg-teal-50/70 px-4 py-3 text-xs sm:text-sm text-teal-950">
          <span className="font-bold">À retenir : </span>
          <span>{diagram.takeaway}</span>
        </div>
      </div>
    </div>
  );
}
