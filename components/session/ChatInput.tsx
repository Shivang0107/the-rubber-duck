interface ChatInputProps {
  input: string;
  loading: boolean;
  setInput: (value: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
}

export function ChatInput({ input, loading, setInput, handleSubmit, handleKeyDown }: ChatInputProps) {
  return (
    <div className="relative z-10 border-t border-slate-900 bg-black p-4 pb-6 md:p-6 md:pb-8">
      <div className="max-w-3xl mx-auto">
        
        <form onSubmit={handleSubmit} className="flex items-start gap-4">
          <span className="text-amber-500 pt-3">❯</span>
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="paste a problem or describe what you're stuck on..."
              spellCheck={false}
              className="w-full bg-transparent text-slate-200 placeholder-slate-600 py-3 outline-none resize-none overflow-y-auto block leading-relaxed"
              rows={1}
              style={{ height: input ? 'auto' : '48px' }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = '48px';
                target.style.height = `${Math.min(target.scrollHeight, 250)}px`;
              }}
            />
            
            {input.trim() && !loading && (
              <button
                type="submit"
                className="absolute right-0 bottom-3 text-slate-500 hover:text-amber-500 transition-colors"
                title="Send"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"/>
                </svg>
              </button>
            )}
          </div>
        </form>

        <div className="text-center mt-4 flex items-center justify-center gap-3 text-[10px] md:text-xs text-slate-700 tracking-widest lowercase">
          <span>enter to send</span>
          <span>·</span>
          <span>shift+enter for new line</span>
          <span>·</span>
          <span>the duck never gives the answer</span>
        </div>

      </div>
    </div>
  );
}
