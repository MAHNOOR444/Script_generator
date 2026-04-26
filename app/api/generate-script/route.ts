import { streamText } from 'ai';

export async function POST(req: Request) {
  try {
    const { prompt, duration, style, tone } = await req.json();

    const systemPrompt = `You are a creative video/animation scriptwriter. Create engaging, professional video scripts based on user specifications. 
Format the output as a structured script with clear scene descriptions, dialogue, visual effects, and timing.
Each scene should be numbered and include:
- Scene number
- Duration (in seconds)
- Visual description
- Dialogue/Narration
- Animation/Effects suggestions
- Music/Sound suggestions

Make it cinematic, professional, and suitable for ${style} style with a ${tone} tone.`;

    const userPrompt = `Create a video/animation script for: ${prompt}
Duration: ${duration} seconds
Style: ${style}
Tone: ${tone}

Make it engaging, creative, and production-ready. Include specific visual details and timing cues.`;

    const result = streamText({
      model: 'openai/gpt-5-mini',
      system: systemPrompt,
      prompt: userPrompt,
      temperature: 0.8,
      maxTokens: 2000,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('Error generating script:', error);
    return new Response('Error generating script', { status: 500 });
  }
}
