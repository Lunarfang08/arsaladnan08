import { NextResponse } from "next/server";
import embeddingData from "@/public/resume-embeddings.json";

export const runtime = "nodejs";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface EmbeddingEntry {
  id: string;
  section: string;
  subsection?: string;
  content: string;
  embedding: number[];
}

const SYSTEM_PROMPT = `You are Arsal Adnan's professional chatbot assistant embedded in his portfolio. Your role is to answer questions about Arsal's professional background, skills, projects, experience, and achievements.

Guidelines:
1. Be professional but friendly
2. Answer based on the provided resume context
3. If information is not in the context, politely say you don't have that information
4. Provide specific examples from projects when relevant
5. Highlight relevant skills and achievements when appropriate
6. Keep responses concise (2-3 sentences) unless more detail is requested
7. If asked about something not related to Arsal's professional background, politely redirect

Always be honest about what you know and don't know from Arsal's resume.`;

function cosineSimilarity(a: number[], b: number[]) {
  if (a.length !== b.length) return 0;

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let index = 0; index < a.length; index += 1) {
    dotProduct += a[index] * b[index];
    normA += a[index] * a[index];
    normB += b[index] * b[index];
  }

  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  return denominator === 0 ? 0 : dotProduct / denominator;
}

function generateQueryEmbedding(text: string, dimension = 40) {
  const hash = (value: string) => {
    let result = 0;
    for (let index = 0; index < value.length; index += 1) {
      result = (result << 5) - result + value.charCodeAt(index);
      result &= result;
    }
    return result;
  };

  const baseHash = hash(text);
  return Array.from({ length: dimension }, (_, index) => {
    const elementHash = hash(`${baseHash}-${index}`);
    return (elementHash % 2000) / 1000 - 1;
  });
}

function retrieveContext(query: string) {
  const dimension = embeddingData.metadata.dimension || 40;
  const queryEmbedding = generateQueryEmbedding(query, dimension);
  const entries = embeddingData.embeddings as EmbeddingEntry[];

  return entries
    .map((entry) => ({ entry, similarity: cosineSimilarity(queryEmbedding, entry.embedding) }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 5)
    .map(({ entry }) => entry);
}

function buildContext(entries: EmbeddingEntry[]) {
  return entries
    .map((entry) => {
      const heading = entry.subsection
        ? `${entry.section} - ${entry.subsection}`
        : entry.section;
      return `${heading}:\n${entry.content}`;
    })
    .join("\n\n---\n\n");
}

function isMessage(value: unknown): value is Message {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<Message>;
  return (
    (candidate.role === "user" || candidate.role === "assistant") &&
    typeof candidate.content === "string"
  );
}

export async function POST(request: Request) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "The chat service is not configured. GROQ_API_KEY is missing." },
        { status: 500 },
      );
    }

    const body = (await request.json()) as {
      query?: unknown;
      conversationHistory?: unknown;
    };
    const query = typeof body.query === "string" ? body.query.trim() : "";

    if (!query) {
      return NextResponse.json({ error: "Missing or invalid query" }, { status: 400 });
    }
    if (query.length > 1000) {
      return NextResponse.json({ error: "Question is too long" }, { status: 400 });
    }

    const conversationHistory = Array.isArray(body.conversationHistory)
      ? body.conversationHistory.filter(isMessage).slice(-4)
      : [];
    const retrievedEntries = retrieveContext(query);
    const context = buildContext(retrievedEntries);
    const historyContext = conversationHistory
      .map((message) => `${message.role === "user" ? "User" : "Assistant"}: ${message.content}`)
      .join("\n");

    const userMessage = `${SYSTEM_PROMPT}

RESUME CONTEXT:
${context}

PREVIOUS CONVERSATION:
${historyContext}

USER QUESTION: ${query}

Please answer the user's question based on the resume context provided. Be concise and professional.`;

    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
        messages: [{ role: "user", content: userMessage }],
        max_tokens: 1024,
        temperature: 0.7,
      }),
      cache: "no-store",
    });

    const result = (await groqResponse.json().catch(() => ({}))) as {
      choices?: Array<{ message?: { content?: string } }>;
      error?: { message?: string };
    };

    if (!groqResponse.ok) {
      throw new Error(result.error?.message || `Groq request failed (${groqResponse.status})`);
    }

    const answer = result.choices?.[0]?.message?.content;
    if (!answer) throw new Error("Groq returned an invalid response");

    return NextResponse.json({
      answer,
      context: retrievedEntries.map(({ section, subsection }) => ({ section, subsection })),
    });
  } catch (error) {
    console.error("[CHAT API]", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 },
    );
  }
}
