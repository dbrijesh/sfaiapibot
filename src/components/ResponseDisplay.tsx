import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle, 
  Clock, 
  User,
  MessageSquare,
  DollarSign,
  AlertTriangle,
  Copy,
  Sparkles
} from 'lucide-react';
import { toast } from 'sonner';

interface ResponseData {
  score?: number;
  strengths?: string[];
  weaknesses?: string[];
  recommended_actions?: Array<{
    action: string;
    why: string;
    priority: string;
    owner: string;
    due_days: number;
  }>;
  pitch?: {
    opening: string;
    value_proposition: string;
    solution_fit: string;
    objection_handling: string;
    closing: string;
  };
  mode?: string;
  customer_persona?: string;
  customer_response?: string;
  key_concerns?: string[];
  questions_to_expect?: string[];
  coaching_tip?: string;
  likely_objections?: string[];
  negotiation_context?: string;
}

interface ResponseDisplayProps {
  response: ResponseData | null;
  isVisible: boolean;
}

const ResponseDisplay = ({ response, isVisible }: ResponseDisplayProps) => {
  const [displayedResponse, setDisplayedResponse] = useState<ResponseData | null>(null);

  useEffect(() => {
    if (response && isVisible) {
      // Animate the response display
      setTimeout(() => setDisplayedResponse(response), 300);
    }
  }, [response, isVisible]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-accent text-accent-foreground';
      case 'low': return 'bg-muted text-muted-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  if (!isVisible || !displayedResponse) return null;

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Score Display */}
      {displayedResponse.score !== undefined && (
        <Card className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-full bg-primary/20">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neon">Opportunity Score</h3>
                <p className="text-sm text-muted-foreground">Overall assessment</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold gradient-text">
                {displayedResponse.score}/100
              </div>
              <div className="text-sm text-muted-foreground">
                {displayedResponse.score >= 80 ? 'Excellent' : 
                 displayedResponse.score >= 60 ? 'Good' : 
                 displayedResponse.score >= 40 ? 'Fair' : 'Needs Attention'}
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Strengths and Weaknesses */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {displayedResponse.strengths && (
          <Card className="glass-card p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-full bg-primary/20">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-neon">Strengths</h3>
            </div>
            <div className="space-y-3">
              {displayedResponse.strengths.map((strength, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground">{strength}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {displayedResponse.weaknesses && (
          <Card className="glass-card p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-full bg-destructive/20">
                <TrendingDown className="w-5 h-5 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-destructive">Weaknesses</h3>
            </div>
            <div className="space-y-3">
              {displayedResponse.weaknesses.map((weakness, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground">{weakness}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Recommended Actions */}
      {displayedResponse.recommended_actions && (
        <Card className="glass-card p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 rounded-full bg-accent/20">
              <Target className="w-5 h-5 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-neon">Recommended Actions</h3>
          </div>
          <div className="space-y-4">
            {displayedResponse.recommended_actions.map((action, index) => (
              <div key={index} className="border border-border/50 rounded-lg p-4 hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground mb-1">{action.action}</h4>
                    <p className="text-sm text-muted-foreground">{action.why}</p>
                  </div>
                  <Badge className={getPriorityColor(action.priority)}>
                    {action.priority}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{action.owner}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{action.due_days} days</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Pitch Display */}
      {displayedResponse.pitch && (
        <Card className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-full bg-primary/20">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-neon">Sales Pitch</h3>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(Object.values(displayedResponse.pitch!).join('\n\n'))}
              className="border-primary/50 text-primary hover:bg-primary/10"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy All
            </Button>
          </div>
          
          <div className="space-y-4">
            {Object.entries(displayedResponse.pitch).map(([key, value]) => (
              <div key={key} className="border border-border/30 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-accent capitalize">
                    {key.replace('_', ' ')}
                  </h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(value)}
                    className="h-auto p-1 text-muted-foreground hover:text-primary"
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
                <p className="text-sm text-foreground leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Roleplay Response */}
      {(displayedResponse.customer_persona || displayedResponse.mode) && (
        <Card className="glass-card p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 rounded-full bg-accent/20">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-neon">Roleplay Scenario</h3>
          </div>

          {displayedResponse.customer_persona && (
            <div className="mb-4">
              <Badge className="bg-primary/20 text-primary border-primary/30">
                {displayedResponse.customer_persona}
              </Badge>
            </div>
          )}

          {displayedResponse.customer_response && (
            <div className="bg-secondary/30 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-accent mb-2">Customer Response:</h4>
              <p className="text-sm italic text-foreground">"{displayedResponse.customer_response}"</p>
            </div>
          )}

          {displayedResponse.key_concerns && (
            <div className="mb-4">
              <h4 className="font-medium text-accent mb-3">Key Concerns to Address:</h4>
              <div className="space-y-2">
                {displayedResponse.key_concerns.map((concern, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-foreground">{concern}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {displayedResponse.coaching_tip && (
            <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
              <h4 className="font-medium text-primary mb-2">💡 Coaching Tip:</h4>
              <p className="text-sm text-foreground">{displayedResponse.coaching_tip}</p>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

export default ResponseDisplay;