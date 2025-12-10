import React, { useState } from 'react';
import { AI_TOOLS } from '../constants';
import { generateAIResponse } from '../services/geminiService';
import { AITool } from '../types';
import { Loader2, Send, X, Bot, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const AIDashboard: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<AITool | null>(null);
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleToolClick = (tool: AITool) => {
    setSelectedTool(tool);
    setResponse('');
    setInput('');
  };

  const handleClose = () => {
    setSelectedTool(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTool || !input.trim()) return;

    setLoading(true);
    const result = await generateAIResponse(selectedTool.id, input);
    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="p-4 md:p-8 animate-fadeIn">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-deepNavy mb-2 flex items-center justify-center gap-2">
          <Sparkles className="w-8 h-8 text-yellow-500" />
          AI اسمارٹ ٹولز
        </h2>
        <p className="text-gray-600">جدید ٹیکنالوجی کے ذریعے بزرگوں کی خدمت اور رہنمائی</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {AI_TOOLS.map((tool) => (
          <button
            key={tool.id}
            onClick={() => handleToolClick(tool)}
            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center group"
          >
            <div className="w-14 h-14 bg-softBlue/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-softBlue group-hover:text-white transition-colors text-softBlue">
             {/* Using a simple icon placeholder logic since we are passing strings. In a real app we'd map these strings to Lucide components */}
             <Bot size={28} />
            </div>
            <h3 className="text-xl font-bold text-deepNavy mb-2">{tool.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{tool.description}</p>
          </button>
        ))}
      </div>

      {/* Modal Overlay */}
      {selectedTool && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-scaleIn">
            
            {/* Modal Header */}
            <div className="p-4 bg-deepNavy text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                <h3 className="text-xl font-bold">{selectedTool.title}</h3>
              </div>
              <button onClick={handleClose} className="hover:bg-white/10 p-1 rounded-full transition">
                <X size={24} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
              {!response ? (
                <div className="flex flex-col h-full">
                  <div className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-100">
                    <p className="text-deepNavy text-sm md:text-base">{selectedTool.description}</p>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="mt-auto">
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {selectedTool.inputLabel}
                    </label>
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={selectedTool.placeholder}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-softBlue focus:border-transparent outline-none resize-none h-32 text-lg"
                      dir="rtl"
                    />
                    <button
                      type="submit"
                      disabled={loading || !input.trim()}
                      className="w-full mt-4 bg-deepNavy text-white py-3 rounded-xl font-bold hover:bg-opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin" />
                          پراسیس ہو رہا ہے...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          جواب حاصل کریں
                        </>
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="prose prose-lg max-w-none urdu-text">
                  <ReactMarkdown>{response}</ReactMarkdown>
                  <button 
                    onClick={() => setResponse('')}
                    className="mt-6 text-softBlue hover:underline text-sm font-bold block w-full text-center"
                  >
                    نیا سوال پوچھیں
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};