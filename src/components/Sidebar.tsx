import { Sparkles, Send, History, Settings } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
}

export default function Sidebar({ onGenerate, isGenerating }: SidebarProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate(prompt);
      setPrompt('');
    }
  };

  return (
    <aside className="w-80 border-r border-border bg-card flex flex-col h-[calc(100vh-73px)]">
      <div className="p-4 flex-1 overflow-y-auto space-y-6">
        <div>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            AI Assistant
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the component you want to build..."
                className="w-full h-32 bg-background border border-border rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                disabled={!prompt.trim() || isGenerating}
                className="absolute bottom-3 right-3 p-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
            <History className="w-3 h-3" />
            Recent Generations
          </h3>
          <div className="space-y-2">
            {['Login Form with Glassmorphism', 'Hero Section with Gradient', 'Feature Grid Card'].map((item, i) => (
              <button key={i} className="w-full text-left p-2 text-sm rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors truncate">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-border">
        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-full p-2">
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>
    </aside>
  );
}
