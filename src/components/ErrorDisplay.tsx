import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw, ExternalLink } from 'lucide-react';

interface ErrorDisplayProps {
  error: {
    error: string;
    message: string;
    technical_details?: string;
  };
  onRetry: () => void;
}

const ErrorDisplay = ({ error, onRetry }: ErrorDisplayProps) => {
  const isCorsError = error.error === 'CORS_ERROR';

  return (
    <Card className="glass-card p-6 border-destructive/50">
      <div className="flex items-start space-x-4">
        <div className="p-3 rounded-full bg-destructive/20">
          <AlertTriangle className="w-6 h-6 text-destructive" />
        </div>
        
        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-destructive mb-2">
              {isCorsError ? 'API Configuration Issue' : 'API Request Failed'}
            </h3>
            <p className="text-foreground">{error.message}</p>
          </div>

          {error.technical_details && (
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Technical Details:</h4>
              <p className="text-sm text-foreground">{error.technical_details}</p>
            </div>
          )}

          {isCorsError && (
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
              <h4 className="text-sm font-medium text-accent mb-2">Solution:</h4>
              <p className="text-sm text-foreground mb-3">
                The API administrator needs to configure CORS policy in Azure API Management to allow requests from: <code className="bg-muted px-1 rounded">{window.location.origin}</code>
              </p>
              <Button
                variant="outline"
                size="sm"
                className="border-accent/50 text-accent hover:bg-accent/10"
                onClick={() => window.open('https://learn.microsoft.com/en-us/azure/api-management/cors-policy', '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Azure CORS Documentation
              </Button>
            </div>
          )}

          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={onRetry}
              className="border-primary/50 text-primary hover:bg-primary/10"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry Request
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ErrorDisplay;