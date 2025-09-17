import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Loader2 } from 'lucide-react';

interface QueryInterfaceProps {
  onSubmit: (query: string) => void;
  isLoading: boolean;
  shouldClearQuery?: boolean;
}

const QueryInterface = ({ onSubmit, isLoading, shouldClearQuery }: QueryInterfaceProps) => {
  const [query, setQuery] = useState('');

  // Clear query when shouldClearQuery changes to true
  useEffect(() => {
    if (shouldClearQuery) {
      setQuery('');
    }
  }, [shouldClearQuery]);

  const handleSubmit = () => {
    if (query.trim() && !isLoading) {
      onSubmit(query.trim());
      // Don't clear the query immediately - wait for response
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="glass-card p-4 sm:p-6 rounded-2xl animate-fade-in w-full">
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-lg sm:text-xl font-semibold text-neon mb-2">
            Ask Your AI Sales Coach
          </h3>
          <p className="text-muted-foreground text-sm">
            Request pitch analysis, roleplay scenarios, or negotiation coaching
          </p>
        </div>

        <div className="relative">
          <Textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Example: Generate a pitch for opportunity id 006gK000005RPp5QAG"
            className="min-h-[100px] sm:min-h-[120px] bg-secondary/50 border-border/50 text-foreground placeholder:text-muted-foreground resize-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 text-sm sm:text-base"
            disabled={isLoading}
          />
          
          {/* Character count */}
          <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
            {query.length}/1000
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={!query.trim() || isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 h-auto transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 text-sm sm:text-base"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Send Query
            </>
          )}
        </Button>

        <div className="flex flex-wrap gap-2 justify-center">
          <button
            onClick={() => setQuery("Generate a pitch for opportunity id 006gK000005RPp5QAG")}
            disabled={isLoading}
            className="px-2 sm:px-3 py-1 text-xs bg-secondary/50 hover:bg-secondary text-secondary-foreground rounded-full border border-border/50 hover:border-primary/50 transition-all duration-200"
          >
            Pitch Analysis
          </button>
          <button
            onClick={() => setQuery("I need to practice my presentation for the executive team. Can you roleplay as their CTO?")}
            disabled={isLoading}
            className="px-2 sm:px-3 py-1 text-xs bg-secondary/50 hover:bg-secondary text-secondary-foreground rounded-full border border-border/50 hover:border-primary/50 transition-all duration-200"
          >
            Roleplay Practice
          </button>
          <button
            onClick={() => setQuery("Help me handle pricing objections for this deal")}
            disabled={isLoading}
            className="px-2 sm:px-3 py-1 text-xs bg-secondary/50 hover:bg-secondary text-secondary-foreground rounded-full border border-border/50 hover:border-primary/50 transition-all duration-200"
          >
            Negotiation Help
          </button>
        </div>
      </div>
    </div>
  );
};

export default QueryInterface;