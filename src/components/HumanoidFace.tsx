import { useEffect, useState } from 'react';

interface HumanoidFaceProps {
  isActive: boolean;
  isLoading: boolean;
  isSpeaking: boolean;
}

const HumanoidFace = ({ isActive, isLoading, isSpeaking }: HumanoidFaceProps) => {
  const [animationClass, setAnimationClass] = useState('');

  useEffect(() => {
    if (isSpeaking) {
      setAnimationClass('animate-pulse');
    } else if (isLoading) {
      setAnimationClass('animate-slow-bounce');
    } else if (isActive) {
      setAnimationClass('animate-pulse');
    } else {
      setAnimationClass('');
    }
  }, [isSpeaking, isLoading, isActive]);

  return (
    <div className="relative flex items-center justify-center">
      <div className="relative">
        {/* Avatar Image */}
        <img 
          src="/src/assets/humanoid-face.png"
          alt="AI Assistant Avatar"
          className={`w-48 h-48 object-cover rounded-full transition-all duration-300 ${animationClass} ${
            isSpeaking || isActive ? 'drop-shadow-2xl' : 'drop-shadow-lg'
          }`}
        />
        
        {/* Voice waves when speaking */}
        {isSpeaking && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute w-52 h-52 border-2 border-primary/40 rounded-full animate-ping"></div>
            <div className="absolute w-56 h-56 border border-primary/30 rounded-full animate-ping" style={{ animationDelay: '0.3s' }}></div>
            <div className="absolute w-60 h-60 border border-primary/20 rounded-full animate-ping" style={{ animationDelay: '0.6s' }}></div>
          </div>
        )}

        {/* Loading spinner overlay */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-52 h-52 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
          </div>
        )}

        {/* Glow effect overlay */}
        <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
          isSpeaking 
            ? 'bg-primary/20 shadow-lg shadow-primary/50' 
            : isActive 
              ? 'bg-primary/10 shadow-md shadow-primary/30'
              : isLoading
                ? 'bg-accent/10 shadow-md shadow-accent/30'
                : ''
        }`}></div>
      </div>

      {/* Status indicator */}
      <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
        <div className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
          isSpeaking 
            ? 'bg-primary/20 text-primary border border-primary/50' 
            : isLoading 
              ? 'bg-accent/20 text-accent border border-accent/50' 
              : isActive 
                ? 'bg-primary/10 text-primary border border-primary/30'
                : 'bg-secondary/50 text-muted-foreground border border-border/50'
        }`}>
          {isSpeaking ? 'Speaking...' : isLoading ? 'Thinking...' : isActive ? 'Active' : 'Ready'}
        </div>
      </div>
    </div>
  );
};

export default HumanoidFace;