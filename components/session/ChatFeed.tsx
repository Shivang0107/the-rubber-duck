import { RefObject } from 'react';
import { Message } from '@/lib/types';

interface ChatFeedProps {
  messages: Message[];
  loading: boolean;
  messagesEndRef: RefObject<HTMLDivElement | null>;
}

export function ChatFeed({ messages, loading, messagesEndRef }: ChatFeedProps) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-12 md:px-12 relative z-10">
      <div className="max-w-4xl mx-auto flex flex-col gap-12 pb-12">
        
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          
          return (
            <div 
              key={msg.id} 
              className={`flex gap-6 group/msg ${isUser ? '' : ''}`}
            >
              <div className={`w-12 shrink-0 pt-0.5 text-right font-medium tracking-wider uppercase text-xs ${isUser ? 'text-slate-600' : 'text-amber-500'}`}>
                {isUser ? 'you' : 'duck'}
              </div>
              
              <div className={`flex-1 whitespace-pre-wrap leading-relaxed ${isUser ? 'text-slate-400' : 'text-slate-200 pl-6 border-l border-slate-800'}`}>
                {msg.content}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-6 animate-pulse">
            <div className="w-12 shrink-0 pt-0.5 text-right font-medium tracking-wider uppercase text-xs text-amber-500">
              duck
            </div>
            <div className="flex-1 pl-6 border-l border-slate-800 text-slate-500 flex items-center h-6">
              <span className="h-4 w-2 bg-amber-500 inline-block animate-[pulse_1s_ease-in-out_infinite]" />
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} className="h-8" />
      </div>
    </div>
  );
}
