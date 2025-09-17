import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import { Badge } from '@/components/ui/badge';
import { Zap, Bot, Activity } from 'lucide-react';

const FuturisticHeader = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="relative h-16 sm:h-20 border-b border-border/50 bg-background/80 backdrop-blur-sm">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary/20 rounded-full animate-pulse"></div>
        <div className="absolute top-6 right-20 w-2 h-2 bg-accent/40 rounded-full animate-ping"></div>
        <div className="absolute bottom-4 left-1/3 w-1 h-1 bg-primary/60 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative flex items-center justify-between h-full px-4 sm:px-6">
        {/* Left Section */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="relative">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center">
                <Bot className="w-4 h-4 sm:w-6 sm:h-6 text-background" />
              </div>
              <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-primary rounded-full animate-pulse"></div>
            </div>
            
            <div>
              <h1 className="text-lg sm:text-xl font-bold gradient-text">
                AI Sales Coach
              </h1>
              <div className="flex items-center space-x-1 sm:space-x-2">
                <Badge className="bg-primary/20 text-primary text-xs flex items-center space-x-1">
                  <Activity className="w-2 h-2 sm:w-3 sm:h-3" />
                  <span className="hidden sm:inline">Active</span>
                  <span className="sm:hidden">On</span>
                </Badge>
                <span className="hidden sm:inline text-xs text-muted-foreground">
                  Neural Network v2.1
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Section - Status */}
        <div className="hidden lg:flex items-center space-x-6">
          <div className="glass-card px-4 py-2 rounded-full">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="text-sm text-foreground">System Online</span>
              </div>
              <div className="w-px h-4 bg-border"></div>
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-sm text-foreground">98.7% Uptime</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="hidden md:block text-right">
            <div className="text-sm font-medium text-foreground">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-xs text-muted-foreground">
              {currentTime.toLocaleDateString()}
            </div>
          </div>
          
          <div className="hidden md:block w-px h-8 bg-border"></div>
          
          <ThemeToggle />
          
          <div className="glass-card p-1 sm:p-2 rounded-full">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-background">AI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
    </header>
  );
};

export default FuturisticHeader;