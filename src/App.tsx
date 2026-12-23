import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Inspector from './components/Inspector';
import DataTable from './components/DataTable';
import AnalyticsChart from './components/AnalyticsChart';
import SteeringPanel from './components/SteeringPanel';
import AvatarMessage from './components/AvatarMessage';
import { motion } from 'framer-motion';

type UIBlock = 
  | { type: 'avatar'; message: string; isFirst?: boolean }
  | { type: 'table'; title: string; data: any[]; columns: any[] }
  | { type: 'chart'; title: string; data: any[]; chartType: 'bar' | 'line' | 'area'; dataKey: string; categoryKey: string }
  | { type: 'steering'; actions: { label: string; prompt: string; icon?: 'analyze' | 'generate' | 'modify' }[] };

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  blocks?: UIBlock[];
}

function App() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showInspector, setShowInspector] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I am your GenUI Architect. How can I help you build today?',
      blocks: [
        { type: 'avatar', message: 'Hello! I am your GenUI Architect. How can I help you build today?', isFirst: true }
      ]
    }
  ]);

  const handleGenerate = async (prompt: string) => {
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: prompt };
    setMessages(prev => [...prev, userMsg]);
    setIsGenerating(true);
    
    try {
      const response = await fetch('http://localhost:3001/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch from backend');
      }

      const data = await response.json();
      
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.content || '',
        blocks: data.blocks || []
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error('API Error:', error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I am sorry, I encountered an error while trying to connect to the backend server. Please ensure the server is running on http://localhost:3001.',
        blocks: [{ type: 'avatar', message: 'I encountered an error connecting to the backend.' }]
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col text-foreground">
      <Navbar onToggleInspector={() => setShowInspector(!showInspector)} showInspector={showInspector} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar onGenerate={handleGenerate} isGenerating={isGenerating} />
        <div className="flex flex-1 overflow-hidden relative">
          <main className="flex-1 bg-background flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-card/50">
              <span className="text-xs text-muted-foreground font-mono uppercase tracking-widest">Conversation Canvas</span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 bg-[radial-gradient(circle_at_center,_var(--border)_1px,_transparent_1px)] bg-[length:32px_32px]">
              <div className="max-w-4xl mx-auto space-y-12">
                {messages.map((message) => (
                  <div key={message.id} className="space-y-6">
                    {message.role === 'user' ? (
                      <div className="flex justify-end">
                        <div className="bg-primary text-primary-foreground px-6 py-3 rounded-2xl rounded-tr-none max-w-[80%] shadow-lg">
                          <p className="text-sm font-medium opacity-70 mb-1 uppercase tracking-tight">You</p>
                          <p className="text-lg leading-relaxed">{message.content}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {message.blocks?.map((block, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                          >
                            {block.type === 'avatar' && (
                              <AvatarMessage message={block.message} isWaving={block.isFirst} />
                            )}
                            {block.type === 'table' && (
                              <DataTable title={block.title} data={block.data} columns={block.columns} className="ml-16" />
                            )}
                            {block.type === 'chart' && (
                              <AnalyticsChart 
                                title={block.title} 
                                data={block.data} 
                                type={block.chartType} 
                                dataKey={block.dataKey} 
                                categoryKey={block.categoryKey} 
                                className="ml-16"
                              />
                            )}
                            {block.type === 'steering' && (
                              <div className="ml-16 pt-4 border-t border-border mt-8">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Refine with Architect</p>
                                <SteeringPanel actions={block.actions} onAction={handleGenerate} />
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {isGenerating && (
                  <div className="flex items-center gap-4 py-8 ml-16">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-muted-foreground font-medium animate-pulse">Architect is drafting response...</p>
                  </div>
                )}
              </div>
            </div>
          </main>
          
          {showInspector && (
            <div className="w-96 animate-in slide-in-from-right duration-300">
              <Inspector code={JSON.stringify(messages, null, 2)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
