import { ArrowRight, MessageSquare, Repeat } from 'lucide-react';
import { cn } from '../lib/utils';

interface SteeringAction {
  label: string;
  prompt: string;
  icon?: 'analyze' | 'generate' | 'modify';
}

interface SteeringPanelProps {
  actions: SteeringAction[];
  onAction: (prompt: string) => void;
  className?: string;
}

export default function SteeringPanel({ actions, onAction, className }: SteeringPanelProps) {
  const getIcon = (type?: string) => {
    switch (type) {
      case 'analyze': return <MessageSquare className="w-4 h-4" />;
      case 'modify': return <Repeat className="w-4 h-4" />;
      default: return <ArrowRight className="w-4 h-4" />;
    }
  };

  return (
    <div className={cn("flex flex-wrap gap-2 mt-6", className)}>
      {actions.map((action, i) => (
        <button
          key={i}
          onClick={() => onAction(action.prompt)}
          className="flex items-center gap-2 px-4 py-2 bg-secondary/50 text-secondary-foreground border border-border rounded-full text-sm font-medium hover:bg-secondary transition-all hover:scale-105 active:scale-95"
        >
          {getIcon(action.icon)}
          {action.label}
        </button>
      ))}
    </div>
  );
}
