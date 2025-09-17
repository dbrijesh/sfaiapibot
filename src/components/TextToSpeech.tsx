import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Volume2, VolumeX, Settings } from 'lucide-react';
import { toast } from 'sonner';

interface TextToSpeechProps {
  onSpeakingChange: (isSpeaking: boolean) => void;
}

const TextToSpeech = ({ onSpeakingChange }: TextToSpeechProps) => {
  const [apiKey, setApiKey] = useState('');
  const [isConfigured, setIsConfigured] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  const handleConfigureAPI = () => {
    if (!apiKey.trim()) {
      toast.error("Please enter your ElevenLabs API key");
      return;
    }
    
    // Store API key (in production, this should be handled securely)
    localStorage.setItem('elevenlabs_api_key', apiKey);
    setIsConfigured(true);
    setShowConfig(false);
    toast.success("ElevenLabs API configured successfully!");
  };

  const speakText = useCallback(async (text: string) => {
    if (!text || !isConfigured) return;

    const storedApiKey = localStorage.getItem('elevenlabs_api_key');
    if (!storedApiKey) {
      toast.error("Please configure your ElevenLabs API key first");
      return;
    }

    try {
      setIsSpeaking(true);
      onSpeakingChange(true);

      // Using ElevenLabs Text-to-Speech API
      const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM', {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': storedApiKey
        },
        body: JSON.stringify({
          text: text,
          model_id: 'eleven_monolingual_v1',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.5
          }
        })
      });

      if (!response.ok) {
        throw new Error(`ElevenLabs API error: ${response.status}`);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      
      audio.onended = () => {
        setIsSpeaking(false);
        onSpeakingChange(false);
        URL.revokeObjectURL(audioUrl);
      };

      audio.onerror = () => {
        setIsSpeaking(false);
        onSpeakingChange(false);
        URL.revokeObjectURL(audioUrl);
        toast.error("Error playing audio");
      };

      await audio.play();
      
    } catch (error) {
      console.error('Text-to-speech error:', error);
      setIsSpeaking(false);
      onSpeakingChange(false);
      toast.error("Failed to generate speech. Please check your API key.");
    }
  }, [isConfigured, onSpeakingChange]);

  const stopSpeaking = () => {
    // Stop any currently playing audio
    const audios = document.querySelectorAll('audio');
    audios.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
    setIsSpeaking(false);
    onSpeakingChange(false);
  };

  // Check if API key is already configured
  useState(() => {
    const storedKey = localStorage.getItem('elevenlabs_api_key');
    if (storedKey) {
      setIsConfigured(true);
    }
  });

  return (
    <div className="flex items-center space-x-2">
      {!isConfigured && (
        <Button
          onClick={() => setShowConfig(!showConfig)}
          variant="outline"
          size="sm"
          className="border-primary/50 text-primary hover:bg-primary/10"
        >
          <Settings className="w-4 h-4 mr-2" />
          Setup Voice
        </Button>
      )}

      {showConfig && (
        <div className="flex items-center space-x-2 animate-fade-in">
          <Input
            type="password"
            placeholder="Enter ElevenLabs API Key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-64 bg-secondary/50 border-border/50"
          />
          <Button onClick={handleConfigureAPI} size="sm">
            Save
          </Button>
        </div>
      )}

      {isConfigured && (
        <Button
          onClick={stopSpeaking}
          disabled={!isSpeaking}
          variant="outline"
          size="sm"
          className={`border-primary/50 ${isSpeaking ? 'text-accent' : 'text-primary'} hover:bg-primary/10`}
        >
          {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </Button>
      )}
    </div>
  );
};

export default TextToSpeech;

// Export the speak function for use in other components
export const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = useCallback(async (text: string) => {
    const storedApiKey = localStorage.getItem('elevenlabs_api_key');
    if (!storedApiKey) {
      toast.error("Please configure your ElevenLabs API key first");
      return;
    }

    try {
      setIsSpeaking(true);

      const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM', {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': storedApiKey
        },
        body: JSON.stringify({
          text: text,
          model_id: 'eleven_monolingual_v1',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.5
          }
        })
      });

      if (!response.ok) {
        throw new Error(`ElevenLabs API error: ${response.status}`);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      
      audio.onended = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(audioUrl);
      };

      audio.onerror = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(audioUrl);
        toast.error("Error playing audio");
      };

      await audio.play();
      
    } catch (error) {
      console.error('Text-to-speech error:', error);
      setIsSpeaking(false);
      toast.error("Failed to generate speech. Please check your API key.");
    }
  }, []);

  return { speak, isSpeaking };
};