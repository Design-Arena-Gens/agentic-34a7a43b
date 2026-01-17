'use client';

import { useEffect, useMemo, useState } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';

type Agent = {
  id: string;
  role: string;
  status: 'online' | 'executing' | 'syncing';
  capsule: string;
  vector: string;
};

type StreamEvent = {
  id: string;
  channel: string;
  body: string;
  ts: string;
};

const agents: Agent[] = [
  {
    id: 'LYRA-07',
    role: 'Creative Director',
    status: 'executing',
    capsule: 'Narrative arc mapping',
    vector: '5c12:df78:ab10'
  },
  {
    id: 'ORION-22',
    role: 'Systems Synthesist',
    status: 'syncing',
    capsule: 'Agent mesh orchestration',
    vector: 'aa42:19bc:7713'
  },
  {
    id: 'ZEKE-03',
    role: 'Edge Runtime',
    status: 'online',
    capsule: 'Reactive runtime scaffolding',
    vector: '4f1d:33ea:997c'
  }
];

const baseEvents: StreamEvent[] = [
  {
    id: 'evt-101',
    channel: 'CONDUCTOR',
    body: 'bootstrap mesh --agents=3 --mode=performance',
    ts: '00:00:05'
  },
  {
    id: 'evt-102',
    channel: 'LYRA-07',
    body: 'draft storyline.v2 && emit cue:SPECTRAL_RISE',
    ts: '00:00:08'
  },
  {
    id: 'evt-103',
    channel: 'ORION-22',
    body: 'allocate bandwidth:34% -> ZEKE-03',
    ts: '00:00:12'
  },
  {
    id: 'evt-104',
    channel: 'ZEKE-03',
    body: 'render-live cli://stage --fx=nebula --bpm=126',
    ts: '00:00:16'
  }
];

const colorByStatus: Record<Agent['status'], string> = {
  executing: '#6ee7ff',
  online: '#a3ff95',
  syncing: '#ffd166'
};

function useStreamingEvents(seed: StreamEvent[]) {
  const [events, setEvents] = useState(seed);

  useEffect(() => {
    const extra: StreamEvent[] = [
      {
        id: crypto.randomUUID(),
        channel: 'CONDUCTOR',
        body: 'sustain tempo --lockstep',
        ts: '00:00:20'
      },
      {
        id: crypto.randomUUID(),
        channel: 'LYRA-07',
        body: 'inject emotion:luminal --intensity=0.82',
        ts: '00:00:24'
      },
      {
        id: crypto.randomUUID(),
        channel: 'ORION-22',
        body: 'sync timeline --checkpoint GRID[14]',
        ts: '00:00:27'
      },
      {
        id: crypto.randomUUID(),
        channel: 'ZEKE-03',
        body: 'pulse lightfield --amplitude=++',
        ts: '00:00:31'
      }
    ];

    let idx = 0;
    const interval = window.setInterval(() => {
      setEvents((prev) => {
        if (idx >= extra.length) {
          window.clearInterval(interval);
          return prev;
        }

        return [...prev.slice(-8), extra[idx++]];
      });
    }, 1500);

    return () => window.clearInterval(interval);
  }, []);

  return events;
}

function useCursorPulse() {
  const opacity = useMotionValue(1);

  useEffect(() => {
    const controls = animate(opacity, 0.1, {
      repeat: Infinity,
      repeatType: 'reverse',
      ease: 'easeInOut',
      duration: 0.7
    });

    return () => controls.stop();
  }, [opacity]);

  return opacity;
}

function AgentStatus({ agent }: { agent: Agent }) {
  return (
    <div className="agent-card">
      <div className="agent-id">{agent.id}</div>
      <div className="agent-role">{agent.role}</div>
      <div className="agent-meta">
        <span className="agent-label">Capsule</span>
        <span>{agent.capsule}</span>
      </div>
      <div className="agent-meta">
        <span className="agent-label">Vector</span>
        <span>{agent.vector}</span>
      </div>
      <div className="agent-status">
        <span
          className="agent-dot"
          style={{ backgroundColor: colorByStatus[agent.status] }}
        />
        {agent.status}
      </div>
    </div>
  );
}

function StreamFrame({ event }: { event: StreamEvent }) {
  return (
    <motion.div
      layout
      className="stream-frame"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.28 }}
    >
      <span className="stream-ts">{event.ts}</span>
      <span className="stream-channel">{event.channel}</span>
      <span className="stream-body">{event.body}</span>
    </motion.div>
  );
}

export default function CLIStage() {
  const events = useStreamingEvents(baseEvents);
  const cursorOpacity = useCursorPulse();
  const horizon = useMemo(
    () => [
      { label: 'Mesh Boot', value: '00:00:00' },
      { label: 'Command Sync', value: '00:00:15' },
      { label: 'Live Render', value: '00:00:30' },
      { label: 'Encore Loop', value: '00:00:45' }
    ],
    []
  );

  return (
    <div className="stage">
      <div className="grid">
        <section className="panel primary">
          <header className="panel-header">
            <span className="identifier">cli://promenade</span>
            <span className="status-chip">LIVE</span>
          </header>

          <div className="terminal">
            <div className="terminal-header">
              <span className="token">CONDUCTOR</span>
              <span className="divider">∙</span>
              <span className="token quiet">SESSION#481</span>
              <span className="divider">∙</span>
              <span className="token quiet">MODE: PERFORMANCE</span>
            </div>
            <motion.div
              layout
              className="terminal-stream"
              initial={false}
            >
              {events.map((event) => (
                <StreamFrame key={event.id} event={event} />
              ))}
              <motion.span
                className="terminal-cursor"
                style={{ opacity: cursorOpacity }}
              >
                ▌
              </motion.span>
            </motion.div>
          </div>
        </section>

        <section className="panel secondary">
          <header className="panel-header">
            <span className="identifier">agents</span>
            <span className="status-chip ghost">synchronized</span>
          </header>
          <div className="agents-grid">
            {agents.map((agent) => (
              <AgentStatus key={agent.id} agent={agent} />
            ))}
          </div>
        </section>

        <section className="panel footer">
          <header className="panel-header">
            <span className="identifier">horizon timeline</span>
            <span className="status-chip ghost">autonomous</span>
          </header>
          <div className="timeline">
            {horizon.map((node) => (
              <div key={node.label} className="timeline-node">
                <span className="timeline-pip" />
                <span className="timeline-label">{node.label}</span>
                <span className="timeline-value">{node.value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
