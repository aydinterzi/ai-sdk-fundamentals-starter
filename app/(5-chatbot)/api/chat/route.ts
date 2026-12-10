import {
    streamText,
    convertToModelMessages,
    createUIMessageStreamResponse,
    toUIMessageStream,
} from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
    const body = await req.json();

    const result = streamText({
        model: "openai/gpt-5-mini",
        messages: await convertToModelMessages(body.messages),
    });

    return createUIMessageStreamResponse({
        stream: toUIMessageStream({
            stream: result.stream,
        }),
    });
}