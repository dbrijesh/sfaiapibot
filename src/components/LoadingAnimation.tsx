import { Loader2, Zap } from 'lucide-react';

const LoadingAnimation = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
      {/* Main loading spinner */}
      <div className="relative mb-6">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-accent rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '1.5s'}}></div>
        <div className="absolute inset-2 flex items-center justify-center">
          <Zap className="w-6 h-6 text-primary animate-pulse" />
        </div>
      </div>

      {/* Loading text with typing animation */}
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-neon">Processing Your Request</h3>
        <div className="flex items-center justify-center space-x-1">
          <span className="text-muted-foreground">Consulting AI Sales Coach</span>
          <div className="flex space-x-1">
            <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
            <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
            <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
          </div>
        </div>
      </div>

      {/* Progress indicators */}
      <div className="mt-8 w-64 space-y-3">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Analyzing opportunity data...</span>
          <span>⚡</span>
        </div>
        <div className="w-full bg-secondary/30 rounded-full h-1">
          <div className="bg-gradient-to-r from-primary to-accent h-1 rounded-full animate-pulse" style={{width: '85%'}}></div>
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-ping" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-accent/40 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-primary/25 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-accent/30 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
      </div>
    </div>
  );
};

export default LoadingAnimation;