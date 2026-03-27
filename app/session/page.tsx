'use client'

import React, { useState, useRef, useEffect } from 'react';
import { Message } from '@/lib/types';
import { SessionHeader } from '@/components/session/SessionHeader';
import { ChatFeed } from '@/components/session/ChatFeed';
import { ChatInput } from '@/components/session/ChatInput';

const INITIAL_MSG = "Paste the problem statement, or describe the DSA problem you're stuck on.\nLet's break it down.";

export default function SessionPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'duck-intro',
      role: 'model',
      content: INITIAL_MSG
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input.trim() };
    const chatHistory = [...messages, userMsg];
    
    setMessages(chatHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/duck', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: chatHistory }),
      });

      if (!res.ok) {
        throw new Error('Failed to communicate with the Duck. Check your API key.');
      }

      const data = await res.json();
      
      setMessages(prev => [
        ...prev, 
        { id: (Date.now() + 1).toString(), role: 'model', content: data.reply }
      ]);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Something went wrong.';
      setMessages(prev => [
        ...prev, 
        { id: (Date.now() + 1).toString(), role: 'model', content: "Error: " + errorMessage }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  const handleReset = () => {
    setMessages([{ id: 'duck-intro', role: 'model', content: INITIAL_MSG }]);
  };

  return (
    <div className="flex flex-col h-screen bg-black font-mono text-slate-200 relative overflow-hidden text-[15px]">
      
      {/* Background Vignette */}
      <div className="fixed inset-0 pointer-events-none z-0 shadow-[inset_0_0_150px_rgba(30,58,138,0.15)] bg-transparent" />
      
      <SessionHeader 
        messageCount={messages.filter(m => m.id !== 'duck-intro').length} 
        onReset={handleReset} 
      />

      <ChatFeed 
        messages={messages} 
        loading={loading} 
        messagesEndRef={messagesEndRef} 
      />

      <ChatInput 
        input={input} 
        loading={loading} 
        setInput={setInput} 
        handleSubmit={handleSubmit} 
        handleKeyDown={handleKeyDown} 
      />
      
    </div>
  );
}
