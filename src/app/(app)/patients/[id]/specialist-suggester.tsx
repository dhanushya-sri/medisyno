'use client';

import { useState } from 'react';
import {
  smartSpecialistRecommendations,
  SmartSpecialistRecommendationsOutput,
} from '@/ai/flows/smart-specialist-recommendations';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Lightbulb } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function SpecialistSuggester({ initialDescription }: { initialDescription: string }) {
  const [description, setDescription] = useState(initialDescription);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSuggest = async () => {
    setLoading(true);
    setError(null);
    setSuggestions([]);
    try {
      const result: SmartSpecialistRecommendationsOutput = await smartSpecialistRecommendations({ patientDescription: description });
      setSuggestions(result.suggestedSpecialists);
    } catch (e) {
      setError('Failed to get suggestions. Please try again.');
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="text-amber-500" />
          Smart AI Specialist Suggestions
        </CardTitle>
        <CardDescription>
          Based on the patient's medical history and available specialists, get AI-powered recommendations.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the patient's condition and history..."
          rows={6}
        />
        {suggestions.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2">Suggested Specialists:</h4>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((spec, index) => (
                <Badge key={index} variant="secondary" className="text-base py-1 px-3 bg-accent/50 text-accent-foreground">
                  {spec}
                </Badge>
              ))}
            </div>
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleSuggest} disabled={loading || !description}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Get Suggestions
        </Button>
      </CardFooter>
    </Card>
  );
}
