import {
    streamText,
    convertToModelMessages,
    createUIMessageStreamResponse,
    toUIMessageStream,
    isStepCount,
} from "ai";
import { getWeather } from "./tools";

export const maxDuration = 30;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const result = streamText({
            model: "openai/gpt-5-mini", // Fast model handles tool calling efficiently for real-time interactions
            instructions: "You are a helpful assistant.",
            messages: await convertToModelMessages(messages),
            tools: { getWeather },
            stopWhen: isStepCount(5),
        });

        return createUIMessageStreamResponse({
            stream: toUIMessageStream({ stream: result.stream }),
        });
    } catch (error) {
        console.error("Chat API error:", error);

        return new Response(
            JSON.stringify({
                error: "Failed to process chat request",
                details: error instanceof Error ? error.message : "Unknown error",
            }),
            {
                status: 500,
                headers: { "Content-Type": "application/json" },
            },
        );
    }
}