import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { cn } from '../lib/utils';

interface AvatarMessageProps {
  message: string;
  isWaving?: boolean;
  className?: string;
}

export default function AvatarMessage({ message, isWaving, className }: AvatarMessageProps) {
  return (
    <div className={cn("flex gap-4 items-start p-6 rounded-2xl bg-card border border-border shadow-sm", className)}>
      <div className="relative">
        <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden">
          <User className="w-6 h-6 text-primary" />
        </div>
        {isWaving && (
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, 20, 0, 20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
            className="absolute -top-1 -right-1 text-xl"
          >
            👋
          </motion.div>
        )}
      </div>
      <div className="flex-1 space-y-1">
        <p className="text-lg text-foreground leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  );
}
