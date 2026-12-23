import { Terminal, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface InspectorProps {
  code: string;
}

export default function Inspector({ code }: InspectorProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full bg-card border-l border-border flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Source Code</span>
        </div>
        <button 
          onClick={copyToClipboard}
          className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors"
          title="Copy code"
        >
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed">
        <pre className="text-foreground/80">
          {code.split('\n').map((line, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-muted-foreground/40 w-4 text-right select-none">{i + 1}</span>
              <span>{line}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
