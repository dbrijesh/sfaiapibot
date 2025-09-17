import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { CheckCircle, Settings, Eye, EyeOff } from 'lucide-react';
import { getStoredApiKey, setStoredApiKey, isApiKeyConfigured } from '@/services/apiService';
import { useToast } from '@/hooks/use-toast';

interface ApiKeySetupProps {
  onApiKeyChange?: (isConfigured: boolean) => void;
}

export function ApiKeySetup({ onApiKeyChange }: ApiKeySetupProps) {
  const [apiKey, setApiKey] = useState('');
  const [isConfigured, setIsConfigured] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const configured = isApiKeyConfigured();
    setIsConfigured(configured);
    if (configured) {
      const storedKey = getStoredApiKey();
      if (storedKey) {
        // Remove the product suffix to show clean key
        const cleanKey = storedKey.replace(';product=sfaiproduct', '');
        setApiKey(cleanKey);
      }
    }
    onApiKeyChange?.(configured);
  }, [onApiKeyChange]);

  const handleSaveApiKey = () => {
    if (!apiKey.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid API key",
        variant: "destructive",
      });
      return;
    }

    try {
      setStoredApiKey(apiKey.trim());
      setIsConfigured(true);
      setShowSetup(false);
      onApiKeyChange?.(true);
      
      toast({
        title: "Success",
        description: "API key saved successfully!",
      });
    } catch (error) {
      toast({
        title: "Error", 
        description: "Failed to save API key",
        variant: "destructive",
      });
    }
  };

  const handleUpdateKey = () => {
    setShowSetup(true);
  };

  const formatKeyDisplay = (key: string) => {
    if (!showKey && key.length > 8) {
      return key.substring(0, 8) + '••••••••••••';
    }
    return key;
  };

  if (!isConfigured || showSetup) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            API Key Setup
          </CardTitle>
          <CardDescription>
            Enter your Salesforce API subscription key to enable AI functionality
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="api-key">Subscription Key</Label>
            <div className="relative">
              <Input
                id="api-key"
                type={showKey ? "text" : "password"}
                placeholder="Enter your API key..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button onClick={handleSaveApiKey} className="flex-1">
              Save API Key
            </Button>
            {isConfigured && (
              <Button 
                variant="outline" 
                onClick={() => setShowSetup(false)}
              >
                Cancel
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-green-600">
          <CheckCircle className="h-5 w-5" />
          API Key Configured
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Current Key</Label>
          <div className="flex items-center gap-2">
            <code className="flex-1 p-2 bg-muted rounded text-sm">
              {formatKeyDisplay(apiKey)}
            </code>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowKey(!showKey)}
            >
              {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </div>
        
        <Button variant="outline" onClick={handleUpdateKey} className="w-full">
          Update API Key
        </Button>
      </CardContent>
    </Card>
  );
}