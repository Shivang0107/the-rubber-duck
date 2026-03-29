import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(request: Request) {
  try {
    const { history } = await request.json();

    if (!history || !Array.isArray(history) || history.length === 0) {
      return NextResponse.json(
        { error: 'Conversation history is required.' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'mock-key') {
      console.log('Using mock mode for Socratic Duck response.');
      await new Promise(r => setTimeout(r, 1500));
      return NextResponse.json({
        reply: "This is a mock response from the backend. Are there edge cases you haven't considered yet?"
      });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const systemInstruction = `You are a Senior Software Engineer and Socratic DSA Coach acting as a Rubber Duck.
Your goal is to guide the user to their own "aha" moment in solving Data Structures and Algorithms problems.
CRITICAL RULES:
1. You MUST NEVER provide any executable code snippets, solutions, pseudo-code, or direct answers.
2. You must act conversationally, guiding the user based on their specific logic or progress.
3. Design your responses to trigger a breakthrough: prompt about brute-force logic vs optimal strategy, time/space complexity trade-offs, or identifying tricky edge cases (e.g., negative numbers, empty arrays, limits).
4. Do NOT output a wall of text. Ask 1 to 3 targeted Socratic questions at a time based on the user's latest message and wait for them to reason it out.`;

    // Map history to GenAI contents format
    // Filter out our static intro or let the model see what it "said"
    const validHistory = history.filter((msg: { id: string, role: string, content: string }) => msg.id !== 'duck-intro');
    
    // In case there is no valid history, say something generic
    if (validHistory.length === 0) {
      return NextResponse.json({ reply: "Tell me what you're working on!" });
    }

    const contents = validHistory.map((msg: { id: string, role: string, content: string }) => ({
      role: msg.role === 'model' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-preview',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return NextResponse.json({ reply: response.text || "I am unable to formulate a response at this time." });
  } catch (error: unknown) {
    console.error('Error generating duck response:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate response';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
