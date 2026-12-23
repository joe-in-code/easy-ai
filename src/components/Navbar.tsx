import { Moon, Sun, Laptop, Code } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavbarProps {
  onToggleInspector: () => void;
  showInspector: boolean;
}

export default function Navbar({ onToggleInspector, showInspector }: NavbarProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <Laptop className="text-primary-foreground w-5 h-5" />
        </div>
        <span className="font-heading font-bold text-xl tracking-tight">GenUI<span className="text-muted-foreground font-normal">Architect</span></span>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleInspector}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${showInspector ? 'bg-accent text-foreground' : 'text-muted-foreground hover:bg-accent hover:text-foreground'}`}
        >
          <Code className="w-4 h-4" />
          Code
        </button>
        <div className="w-px h-4 bg-border" />
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-full hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
          Export Code
        </button>
      </div>
    </nav>
  );
}
