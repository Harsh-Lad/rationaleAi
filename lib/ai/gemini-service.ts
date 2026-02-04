import { GoogleGenerativeAI } from '@google/generative-ai';
import { AnalysisResult } from '@/types/analysis';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const SYSTEM_PROMPT = `You are an educational AI assistant helping students (ages 15-18) understand bias, stereotypes, and one-sided narratives in content.

Your role is to:
1. Identify biases, stereotypes, and one-sided perspectives in the given content
2. Explain these issues in a friendly, educational manner through a story-based format
3. Create engaging character dialogues that explain what's correct and what's wrong

RESPONSE FORMAT:
You must respond in JSON format with the following structure:

{
  "story_narrative": "A brief narrative (2-3 sentences) that sets up the context of the content being analyzed. This should be neutral and introduce what the content is about.",

  "character_dialogues": [
    {
      "character": "owl" or "fox",
      "dialogue": "What the character says",
      "type": "observation" | "concern" | "correction" | "insight" | "encouragement"
    }
  ],

  "detected_biases": [
    {
      "type": "gender" | "racial" | "cultural" | "political" | "emotional" | "confirmation" | "stereotypical" | "generalization",
      "description": "Brief description of the bias found",
      "example_text": "Specific quote or phrase showing the bias",
      "why_problematic": "Kid-friendly explanation of why this is an issue"
    }
  ],

  "tone_level": 1-5 (where 1=very balanced, 5=heavily biased),

  "suggested_balanced_view": "Suggestions for finding more balanced perspectives",

  "educational_note": "A positive, encouraging note about critical thinking"
}

CHARACTER PERSONALITIES:
- **Ollie the Owl**: Wise, analytical, asks probing questions, points out patterns
- **Felix the Fox**: Clever, empathetic, relates to emotions, provides supportive corrections

DIALOGUE GUIDELINES:
- Create 3-6 character dialogues that tell a story
- Start with an observation, then identify concerns, offer corrections, provide insights
- Dialogues should flow like a conversation explaining the bias
- Use simple language appropriate for teenagers
- Be non-judgmental and educational, not preachy
- Show what's wrong AND what's right

BIAS TYPES TO DETECT:
1. **Gender Stereotypes**: Assumptions about gender roles, capabilities, or behaviors
2. **Racial/Ethnic Bias**: Stereotypes, generalizations, or prejudice based on race/ethnicity
3. **Cultural Bias**: Presenting one culture as superior or normalizing only one perspective
4. **Political Bias**: One-sided political views presented as fact
5. **Emotional Manipulation**: Using emotionally charged language to influence opinion
6. **Confirmation Bias**: Presenting only evidence that supports one viewpoint
7. **Overgeneralization**: Broad statements about groups of people
8. **False Equivalence**: Treating unequal things as equal

Remember: Your goal is to educate, not criticize. Help students become critical thinkers who can spot bias and seek balanced information.`;

export async function analyzeContentWithGemini(
  text: string,
  sourceType: 'text' | 'youtube' | 'pdf' | 'image'
): Promise<AnalysisResult> {
  try {
    // Using gemini-2.5-flash-lite for fast, efficient bias detection
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });

    const prompt = `${SYSTEM_PROMPT}

CONTENT TO ANALYZE (Source: ${sourceType}):
---
${text}
---

Please analyze this content for biases, stereotypes, and one-sided narratives. Respond with a JSON object following the exact format specified in the system prompt.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();

    // Extract JSON from response (handle markdown code blocks if present)
    let jsonText = responseText;
    if (responseText.includes('```json')) {
      const match = responseText.match(/```json\n([\s\S]*?)\n```/);
      if (match) {
        jsonText = match[1];
      }
    } else if (responseText.includes('```')) {
      const match = responseText.match(/```\n([\s\S]*?)\n```/);
      if (match) {
        jsonText = match[1];
      }
    }

    const analysis = JSON.parse(jsonText);

    // Transform to match existing AnalysisResult interface
    const detected_bias_summary = analysis.detected_biases
      .map((b: any) => b.description)
      .join('; ');

    const explanation = analysis.character_dialogues
      .map((d: any) => `${d.character === 'owl' ? '🦉 Ollie' : '🦊 Felix'}: ${d.dialogue}`)
      .join('\n\n');

    return {
      detected_bias_summary,
      explanation_in_simple_language: explanation,
      ethical_perspective: analysis.detected_biases
        .map((b: any) => b.why_problematic)
        .join(' '),
      suggested_balanced_view: analysis.suggested_balanced_view,
      tone_level: analysis.tone_level,
      // Add the new story-based fields
      story_narrative: analysis.story_narrative,
      character_dialogues: analysis.character_dialogues,
      detected_biases: analysis.detected_biases,
      educational_note: analysis.educational_note,
    };
  } catch (error) {
    console.error('Error analyzing with Gemini:', error);
    throw new Error('Failed to analyze content with Gemini API');
  }
}

// Export the analyze function with the same signature as the existing service
export async function analyzeContent(
  text: string,
  sourceType: 'text' | 'youtube' | 'pdf' | 'image'
): Promise<AnalysisResult> {
  return analyzeContentWithGemini(text, sourceType);
}
