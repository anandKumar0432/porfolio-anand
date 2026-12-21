import {
  Braces,
  Code2,
  Container,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Layers,
  Server,
  Terminal,
  Zap,
} from 'lucide-react';

interface StackIconProps {
  iconKey: string;
  className?: string;
}

export function StackIcon({ iconKey, className = 'w-6 h-6' }: StackIconProps) {
  switch (iconKey.toLowerCase()) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2.5" fill="currentColor" />
          <path d="M7.5 11.2h4.2M9.6 11.2V17" stroke="#0D0D0D" strokeWidth="1.8" strokeLinecap="square" />
          <path d="M16.8 11.9c-.4-.5-1-.7-1.7-.7-1 0-1.6.5-1.6 1.2 0 .8.7 1.1 1.7 1.4 1.2.3 1.9.8 1.9 1.7 0 1-.8 1.6-2 1.6-.9 0-1.6-.3-2.1-.9" stroke="#0D0D0D" strokeWidth="1.7" strokeLinecap="square" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2.5" fill="currentColor" />
          <path d="M10.8 11v4.4c0 1.1-.6 1.6-1.6 1.6-.6 0-1-.2-1.4-.6" stroke="#0D0D0D" strokeWidth="1.8" strokeLinecap="square" />
          <path d="M16.9 11.9c-.4-.5-1-.7-1.6-.7-1 0-1.5.5-1.5 1.2 0 .8.6 1.1 1.6 1.4 1.1.3 1.8.8 1.8 1.7 0 1-.8 1.6-1.9 1.6-.9 0-1.6-.3-2.1-.9" stroke="#0D0D0D" strokeWidth="1.7" strokeLinecap="square" />
        </svg>
      );
    case 'cpp':
      return <Cpu className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'nodejs':
      return <Server className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'express':
      return <Braces className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'postgresql':
      return <Database className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.8c3.6 3.5 5.4 6.9 5.4 10.1 0 3.7-2.2 6.3-5.4 7.7-3.2-1.4-5.4-4-5.4-7.7 0-3.2 1.8-6.6 5.4-10.1Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 8v13.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 16V8l9.2 11.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'fastapi':
      return <Gauge className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'redis':
      return <Layers className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'docker':
      return <Container className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'prisma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M11.6 3.5 4.8 16.3a1 1 0 0 0 .4 1.3l5.9 3.1a1 1 0 0 0 1.4-.7l6.6-10.3a1 1 0 0 0-.1-1.2l-5.8-5.1a1 1 0 0 0-1.6.1Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M11.8 4v16.3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'tailwind':
      return <Zap className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'python':
      return <Terminal className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} strokeWidth={1.7} aria-hidden="true" />;
    default:
      return <Code2 className={className} strokeWidth={1.7} aria-hidden="true" />;
  }
}
