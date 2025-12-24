
import React, { useState, useMemo } from 'react';
import { OSINT_DATA } from './constants';
import { OsintNode } from './types';
import TreeItem from './components/TreeItem';
import ChatAssistant from './components/ChatAssistant';
import { geminiService } from './services/geminiService';
import { SearchIcon, BotIcon, ExternalLinkIcon, ChevronRight } from './components/Icons';

const App: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<OsintNode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toolSummary, setToolSummary] = useState<string | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  const filteredNodes = useMemo(() => {
    if (!searchQuery.trim()) return OSINT_DATA;
    
    const filter = (nodes: OsintNode[]): OsintNode[] => {
      return nodes
        .map(node => ({
          ...node,
          children: node.children ? filter(node.children) : undefined
        }))
        .filter(node => 
          node.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          (node.children && node.children.length > 0)
        );
    };
    
    return filter(OSINT_DATA);
  }, [searchQuery]);

  const handleNodeSelect = async (node: OsintNode) => {
    setSelectedNode(node);
    if (node.url) {
      setIsGeneratingSummary(true);
      setToolSummary(null);
      const summary = await geminiService.summarizeTool(node.name, node.url);
      setToolSummary(summary || null);
      setIsGeneratingSummary(false);
    } else {
      setToolSummary(null);
    }
  };

  const contextString = selectedNode ? `Selected: ${selectedNode.name}` : "Browsing root categories";

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden">
      {/* Sidebar Explorer */}
      <aside className="w-80 border-r border-gray-900 flex flex-col shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="font-bold text-xl">S</span>
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight">SINTEL</h1>
              <p className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase">OSINT Framework</p>
            </div>
          </div>

          <div className="relative mb-6">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Filter resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-6 space-y-1">
          {filteredNodes.map((node) => (
            <TreeItem
              key={node.id}
              node={node}
              level={0}
              onSelect={handleNodeSelect}
              selectedId={selectedNode?.id}
            />
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-gray-900 flex items-center justify-between px-8 bg-gray-950/50 backdrop-blur-md">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Framework</span>
            <span className="text-gray-600">/</span>
            <span className="text-white font-medium">{selectedNode?.name || "Dashboard"}</span>
          </div>
          
          <div className="flex gap-4">
            <button className="text-xs font-mono px-3 py-1.5 rounded-full border border-gray-800 hover:border-gray-700 transition-colors">
              VER: 2.5.0
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {!selectedNode ? (
            <div className="max-w-4xl mx-auto py-12">
              <div className="mb-12 text-center">
                <h2 className="text-4xl font-bold mb-4 tracking-tight">Open Source Intelligence <span className="text-indigo-500">Enhanced</span>.</h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  Navigate the complexity of modern OSINT investigations with a structured framework and real-time AI assistance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Tree Explorer', desc: 'Browse categorized tools and resources for digital footprints.', icon: '🌳' },
                  { title: 'Gemini Assistant', desc: 'Get investigation workflows and tool summaries in seconds.', icon: '🤖' },
                  { title: 'Workflow Advice', desc: 'Logic-driven guidance for complex investigations.', icon: '📈' },
                  { title: 'Deep Links', desc: 'Direct access to verified intelligence platforms.', icon: '🔗' },
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-gray-900 border border-gray-800 rounded-2xl hover:border-gray-700 transition-all group">
                    <span className="text-3xl mb-4 block">{item.icon}</span>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-indigo-400 transition-colors">{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-4xl">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold mb-2">{selectedNode.name}</h2>
                  <p className="text-gray-400">
                    Category: {selectedNode.id.split('-')[0].toUpperCase()} RESOURCE
                  </p>
                </div>
                {selectedNode.url && (
                  <a
                    href={selectedNode.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-600/20"
                  >
                    Launch Resource <ExternalLinkIcon />
                  </a>
                )}
              </div>

              <div className="grid gap-8">
                {selectedNode.url && (
                  <section className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <BotIcon className="w-5 h-5 text-indigo-400" />
                      <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-400">AI Tool Summary</h3>
                    </div>
                    {isGeneratingSummary ? (
                      <div className="space-y-3 animate-pulse">
                        <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-800 rounded w-1/2"></div>
                      </div>
                    ) : (
                      <p className="text-gray-300 leading-relaxed italic">
                        "{toolSummary || "Click a specific tool in the sidebar to generate an AI summary."}"
                      </p>
                    )}
                  </section>
                )}

                {selectedNode.children && selectedNode.children.length > 0 && (
                  <section>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Sub-Categories & Tools</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedNode.children.map(child => (
                        <div
                          key={child.id}
                          onClick={() => handleNodeSelect(child)}
                          className="p-4 bg-gray-900 border border-gray-800 rounded-xl hover:bg-gray-800 cursor-pointer transition-colors group flex items-center justify-between"
                        >
                          <div>
                            <span className="font-medium">{child.name}</span>
                            <div className="text-[10px] text-gray-500 font-mono mt-1">ID: {child.id}</div>
                          </div>
                          <ChevronRight className="text-gray-700 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* AI Assistant Panel */}
      <aside className="w-96 hidden xl:flex shrink-0">
        <ChatAssistant context={contextString} />
      </aside>
    </div>
  );
};

export default App;
