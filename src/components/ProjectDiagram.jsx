'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  Handle,
  Position,
  ReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { subscribeTheme } from '../lib/theme.js';

function ArchNode({ data }) {
  return (
    <div className={data.accent ? 'work-node is-accent' : 'work-node'}>
      <Handle type="target" position={Position.Left} id="left" />
      <Handle type="target" position={Position.Top} id="top" />
      <span className="work-node__dot" aria-hidden="true" />
      <div className="work-node__copy">
        <p className="work-node__title">{data.label}</p>
        <p className="work-node__meta">{data.meta}</p>
      </div>
      <Handle type="source" position={Position.Right} id="right" />
      <Handle type="source" position={Position.Bottom} id="bottom" />
    </div>
  );
}

const nodeTypes = { arch: ArchNode };

const DIAGRAMS = {
  chunkd: {
    nodes: [
      {
        id: 'client',
        type: 'arch',
        position: { x: 24, y: 88 },
        data: { label: 'Client', meta: 'REACT / R3F' },
      },
      {
        id: 'api',
        type: 'arch',
        position: { x: 260, y: 88 },
        data: { label: 'API layer', meta: 'NODE / EXPRESS' },
      },
      {
        id: 'mongo',
        type: 'arch',
        position: { x: 496, y: 88 },
        data: { label: 'MongoDB', meta: 'BUILDS / USERS', accent: true },
      },
      {
        id: 'auth',
        type: 'arch',
        position: { x: 260, y: 236 },
        data: { label: 'Auth', meta: 'JWT' },
      },
      {
        id: 'forum',
        type: 'arch',
        position: { x: 496, y: 236 },
        data: { label: 'Forum', meta: 'POSTS / FRIENDS' },
      },
    ],
    edges: [
      {
        id: 'c-a',
        source: 'client',
        target: 'api',
        sourceHandle: 'right',
        targetHandle: 'left',
        label: 'HTTPS',
      },
      {
        id: 'a-m',
        source: 'api',
        target: 'mongo',
        sourceHandle: 'right',
        targetHandle: 'left',
        label: 'CRUD',
      },
      {
        id: 'a-j',
        source: 'api',
        target: 'auth',
        sourceHandle: 'bottom',
        targetHandle: 'top',
        label: 'VERIFY',
      },
      {
        id: 'a-f',
        source: 'api',
        target: 'forum',
        sourceHandle: 'bottom',
        targetHandle: 'left',
        label: 'WRITE',
      },
    ],
  },
  ecommerce: {
    nodes: [
      {
        id: 'client',
        type: 'arch',
        position: { x: 24, y: 88 },
        data: { label: 'Client', meta: 'REACT' },
      },
      {
        id: 'api',
        type: 'arch',
        position: { x: 260, y: 88 },
        data: { label: 'API layer', meta: 'NODE / EXPRESS' },
      },
      {
        id: 'pg',
        type: 'arch',
        position: { x: 496, y: 88 },
        data: { label: 'Postgres', meta: 'ORDERS / CART', accent: true },
      },
      {
        id: 'stripe',
        type: 'arch',
        position: { x: 496, y: 236 },
        data: { label: 'Stripe', meta: 'CHECKOUT' },
      },
      {
        id: 'oauth',
        type: 'arch',
        position: { x: 260, y: 236 },
        data: { label: 'Google', meta: 'OAUTH' },
      },
    ],
    edges: [
      {
        id: 'c-a',
        source: 'client',
        target: 'api',
        sourceHandle: 'right',
        targetHandle: 'left',
        label: 'HTTPS',
      },
      {
        id: 'a-p',
        source: 'api',
        target: 'pg',
        sourceHandle: 'right',
        targetHandle: 'left',
        label: 'SQL',
      },
      {
        id: 'a-s',
        source: 'api',
        target: 'stripe',
        sourceHandle: 'bottom',
        targetHandle: 'left',
        label: 'PAY',
      },
      {
        id: 'a-g',
        source: 'api',
        target: 'oauth',
        sourceHandle: 'bottom',
        targetHandle: 'top',
        label: 'AUTH',
      },
    ],
  },
};

const defaultEdgeOptions = {
  type: 'smoothstep',
  animated: false,
  style: { strokeWidth: 1 },
  labelStyle: {
    fontSize: 10,
    fontFamily: 'JetBrains Mono, ui-monospace, monospace',
    letterSpacing: '0.12em',
    fontWeight: 500,
  },
  labelBgPadding: [5, 3],
};

/**
 * Pannable architecture canvas. Page scroll stays on the wheel;
 * drag pans the figure.
 * @param {{ diagram: 'chunkd' | 'ecommerce' }} props
 */
export default function ProjectDiagram({ diagram }) {
  const spec = DIAGRAMS[diagram] ?? DIAGRAMS.chunkd;
  const nodes = useMemo(() => spec.nodes, [spec]);
  const edges = useMemo(() => spec.edges, [spec]);
  const [light, setLight] = useState(false);

  useEffect(() => subscribeTheme(setLight), []);

  return (
    <ReactFlowProvider>
      <div className="work-flow">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          fitView
          fitViewOptions={{ padding: 0.28 }}
          minZoom={0.7}
          maxZoom={1.4}
          panOnDrag
          panOnScroll={false}
          zoomOnScroll={false}
          zoomOnPinch
          zoomOnDoubleClick={false}
          preventScrolling={false}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            color={
              light ? 'rgba(22, 22, 26, 0.34)' : 'rgba(237, 237, 234, 0.14)'
            }
            gap={18}
            size={1.25}
          />
        </ReactFlow>
        <p className="work-flow__hint">Drag to pan</p>
      </div>
    </ReactFlowProvider>
  );
}
