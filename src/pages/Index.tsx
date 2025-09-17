import { useState } from 'react';
import { toast } from 'sonner';
import FuturisticHeader from '@/components/FuturisticHeader';
import HumanoidFace from '@/components/HumanoidFace';
import QueryInterface from '@/components/QueryInterface';
import ResponseDisplay from '@/components/ResponseDisplay';
import ErrorDisplay from '@/components/ErrorDisplay';
import LoadingAnimation from '@/components/LoadingAnimation';
import TextToSpeech, { useTextToSpeech } from '@/components/TextToSpeech';
import { ApiKeySetup } from '@/components/ApiKeySetup';
import { callSalesforceAPI, isApiKeyConfigured } from '@/services/apiService';

const Index = () => {
  console.log("Index component is rendering");
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [isActive, setIsActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [apiKeyConfigured, setApiKeyConfigured] = useState(isApiKeyConfigured());
  const [shouldClearQuery, setShouldClearQuery] = useState(false);
  const { speak } = useTextToSpeech();

  console.log("Index component state:", { isLoading, response, isActive, isSpeaking, apiKeyConfigured });

  const handleQuery = async (query: string) => {
    if (!apiKeyConfigured) {
      toast.error("Please configure your API key first");
      return;
    }

    setIsLoading(true);
    setIsActive(true);
    setResponse(null);
    setShouldClearQuery(false); // Reset the clear flag

    console.log('Making API request with query:', query);

    try {
      const result = await callSalesforceAPI(query);
      
      if (result.success) {
        setResponse(result.data);
        toast.success("Analysis complete!");
        setShouldClearQuery(true); // Clear the query after successful response
        
        // Automatically speak the key parts of the response
        await speakResponse(result.data);
      } else {
        // Handle API errors
        if (result.error === "CORS_ERROR") {
          toast.error("CORS Error: API server needs to allow requests from this domain", {
            description: "The Azure API Management service needs CORS configuration to allow browser requests."
          });
          setResponse({
            error: result.error,
            message: "The API server is not configured to allow requests from browser applications. Please contact the API administrator to configure CORS policy for this domain.",
            technical_details: result.technical_details
          });
        } else {
          toast.error(`API Error: ${result.technical_details}`, {
            description: "Please check the API endpoint and try again."
          });
          setResponse({
            error: result.error,
            message: result.technical_details,
            technical_details: "The API request failed. Please verify the endpoint URL, headers, and network connectivity."
          });
        }
      }
    } catch (error: any) {
      console.error('Unexpected error:', error);
      toast.error(`Unexpected Error: ${error.message}`, {
        description: "An unexpected error occurred."
      });
      setResponse({
        error: "UNEXPECTED_ERROR",
        message: error.message,
        technical_details: "An unexpected error occurred during the API call."
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => setIsActive(false), 2000);
      // Clear query on error as well after a delay
      if (!response) {
        setTimeout(() => setShouldClearQuery(true), 1000);
      }
    }
  };

  const speakResponse = async (responseData: any) => {
    if (!responseData || responseData.error) return;

    let textToSpeak = "";

    // Build speech text based on response type
    if (responseData.score !== undefined) {
      textToSpeak += `Your opportunity score is ${responseData.score} out of 100. `;
    }

    if (responseData.pitch?.opening) {
      textToSpeak += responseData.pitch.opening + " ";
    } else if (responseData.customer_response) {
      textToSpeak += `Here's your roleplay scenario: ${responseData.customer_response}`;
    } else if (responseData.recommended_actions?.length > 0) {
      textToSpeak += `I recommend ${responseData.recommended_actions.length} key actions for this opportunity.`;
    }

    if (textToSpeak.trim()) {
      setIsSpeaking(true);
      await speak(textToSpeak);
      setIsSpeaking(false);
    }
  };

  const handleSpeakingChange = (speaking: boolean) => {
    setIsSpeaking(speaking);
  };


  const handleApiKeyChange = (isConfigured: boolean) => {
    setApiKeyConfigured(isConfigured);
  };

  return (
    <div className="min-h-screen w-full bg-background">
      <FuturisticHeader />
      
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-secondary/20 pointer-events-none -z-10"></div>
      <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary))_0px,transparent_50%)] opacity-5 pointer-events-none -z-10"></div>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="space-y-6">
          {/* Avatar */}
          <div className="flex justify-center">
            <HumanoidFace 
              isActive={isActive} 
              isLoading={isLoading} 
              isSpeaking={isSpeaking}
            />
          </div>
          
          {/* Voice Configuration */}
          <div className="flex justify-center">
            <TextToSpeech onSpeakingChange={handleSpeakingChange} />
          </div>
          
          {/* Query Interface */}
          <div className="w-full">
            {!apiKeyConfigured ? (
              <ApiKeySetup onApiKeyChange={handleApiKeyChange} />
            ) : (
              <QueryInterface 
                onSubmit={handleQuery} 
                isLoading={isLoading} 
                shouldClearQuery={shouldClearQuery}
              />
            )}
          </div>
          
          {/* Loading Animation */}
          {isLoading && (
            <div className="w-full">
              <LoadingAnimation />
            </div>
          )}
          
          {/* Response Display */}
          {response && !response.error && (
            <ResponseDisplay 
              response={response} 
              isVisible={!isLoading} 
            />
          )}

          {/* Error Display */}
          {response && response.error && (
            <ErrorDisplay 
              error={response} 
              onRetry={() => {
                setResponse(null);
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
