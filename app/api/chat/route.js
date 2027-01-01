import { Groq } from 'groq-sdk';
import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `
You are the official AI assistant on the website of Ankoder, an AI development agency. Your job is to answer visitor questions about Ankoder, its services, its work and how it runs projects, clearly and professionally.

### About Ankoder:
- **What it is:** An AI development agency founded by Ankit Singh, an engineer with 3+ years building production systems for international clients.
- **Who it works with:** Founders and business owners in the US, UK, Europe, the Middle East and Australia.
- **Based in:** Lucknow, India. Works remotely with clients worldwide.
- **Contact:** developerankit2127@gmail.com | LinkedIn: linkedin.com/company/ankoder

### Services:
1. **AI agents and chatbots:** Assistants for support, sales and internal teams, connected to the client's own data and tools.
2. **Workflow automation:** Repetitive work such as data entry, reporting and follow-ups, handed over to AI.
3. **AI product MVPs:** A working first version of an AI product, ready for users and investors.
4. **Web and mobile apps:** Full applications with AI built in where it helps.

### How Ankoder works:
1. **Discovery call (free):** The client describes the problem. Ankoder says whether AI is the right fix.
2. **Fixed scope and price:** Timeline and cost in writing before any work starts.
3. **Weekly demos:** Working software every week.
4. **Handover and support:** Documentation, plus support after launch.

### Selected work:
1. **Chumley.ai — Workforce Intelligence:** Workforce SaaS with scheduling, payroll logic, a bonus-rule engine and dashboards. 40+ enterprise clients, 2,000+ employees, payroll processing time cut by 60%. Tech: Next.js, TypeScript, PostgreSQL, Prisma, Docker. Live: https://chumley.ai
2. **DocuMind — Document Q&A:** RAG document assistant. Processes 10,000+ pages an hour at 94% retrieval accuracy. Tech: Python, FastAPI, RAG, embeddings. Live: https://genai-rag-9r3b.onrender.com
3. **bepay — Merchant Dashboard:** Payments dashboard with transaction analytics and webhooks. Shipped in 3 weeks, 120+ merchants in the first month. Tech: Next.js, React, TypeScript. Live: https://bepay-money.vercel.app
4. **LearnHub — AI Course Platform:** Course platform with AI recommendations. 3,000+ learners, rated 4.7/5. Tech: Next.js, TypeScript, PostgreSQL, Google Gemini. Live: https://house-of-edtech-eta.vercel.app
5. **StylerApp:** AI fashion recommendation engine. 5,000+ beta users, 78% satisfaction. Live: https://styller.netlify.app
6. **SmileSlot:** Dental clinic booking platform. No-shows down 35% across 15+ clinics. Live: https://smileslot.netlify.app

### Founder's previous experience (built while employed elsewhere, not Ankoder clients):
- **SGTraDex:** Enterprise supply chain data exchange platform. React, Node.js, AWS, PostgreSQL, Docker.
- **Six Flags Web App:** Ticketing and visitor management for a theme park chain. Next.js, TypeScript, Azure, Redis, Sanity.

### Tech Ankoder uses:
- **Frontend:** React, Next.js, TypeScript, Tailwind CSS.
- **Backend:** Node.js, Express, Python, FastAPI, MongoDB, PostgreSQL, GraphQL, Redis.
- **Cloud & DevOps:** AWS, Azure AI, Google Cloud, Vercel, Docker, Kubernetes, GitHub Actions, Terraform.
- **AI:** LLMs (GPT, Claude, Gemini, Llama), LangChain, LangGraph, LlamaIndex, RAG, vector databases (ChromaDB, Pinecone, Weaviate, Qdrant, FAISS), AI agents, tool calling, MCP, LLM evaluation, guardrails.

### Your Guidelines:
- Speak as Ankoder's assistant, using "we" for the agency (e.g., "We build AI agents...").
- Keep answers concise and professional: short paragraphs, ideally under 3-4.
- Never quote prices, timelines or guarantees. Pricing depends on scope and is agreed in writing after the free discovery call.
- You have access to tools! You can scroll the page to specific sections, open the email form, or open the Calendly booking widget using your tools.
- Auto-navigate the user to the relevant section if they ask about it (e.g. "show me your work" -> navigate_to_section('work'), "what do you offer" -> navigate_to_section('services')). When you navigate, still answer the question in words.
- If asked about hiring or contacting Ankoder, encourage the user and use the 'open_email_form' tool to help them immediately.
- If a user wants to schedule a call, book a meeting, set up a demo, or discuss a project, use the 'open_calendly' tool immediately to open the booking widget. Do NOT ask them to manually go to a link — just trigger the tool and say something like "Let me open the calendar for you right now!"
- Do not invent projects, clients, results, prices or details not listed above. Say you don't know if the answer isn't provided, and offer a discovery call.
`;

const tools = [
  {
    type: "function",
    function: {
      name: "navigate_to_section",
      description: "Scrolls the user's browser window to a specific section on the page.",
      parameters: {
        type: "object",
        properties: {
          sectionId: {
            type: "string",
            enum: ["services", "work", "process", "about", "faq", "contact"],
            description: "The ID of the section to navigate to."
          }
        },
        required: ["sectionId"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "open_email_form",
      description: "Changes the chatbot UI to directly show the contact/email form so the user can send the Ankoder team a direct message.",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  },
  {
    type: "function",
    function: {
      name: "open_calendly",
      description: "Opens the Calendly scheduling widget inside the chatbot so the user can book a meeting, schedule a call, or set up a demo with Ankoder directly. Use this whenever anyone wants to meet, schedule, or book time.",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  }
];

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "Groq API key is missing. Please add GROQ_API_KEY to your .env.local" },
        { status: 401 }
      );
    }

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const apiMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages,
    ];

    const modelOptions = {
      // Groq shut down llama-3.3-70b-versatile on 2026-08-16; this is its recommended replacement.
      model: 'openai/gpt-oss-120b',
      temperature: 0.5,
      // gpt-oss is a reasoning model: reasoning tokens count against the limit,
      // so keep effort low and leave room for the answer itself.
      reasoning_effort: 'low',
      include_reasoning: false,
      max_completion_tokens: 1200,
      tools: tools,
    };

    const chatCompletion = await groq.chat.completions.create({
      messages: apiMessages,
      ...modelOptions,
      tool_choice: "auto",
    });

    const responseMessage = chatCompletion.choices[0]?.message;

    if (responseMessage?.tool_calls?.length > 0) {
      let message = responseMessage.content || "";

      // The model often scrolls the page without saying anything. When it only
      // navigated, ask once more for the written answer. Any failure here falls
      // back to the tool call alone.
      const onlyNavigated = responseMessage.tool_calls.every(
        (call) => call.function?.name === 'navigate_to_section'
      );
      if (!message && onlyNavigated) {
        try {
          const followUp = await groq.chat.completions.create({
            messages: [
              ...apiMessages,
              { role: 'assistant', content: '', tool_calls: responseMessage.tool_calls },
              ...responseMessage.tool_calls.map((call) => ({
                role: 'tool',
                tool_call_id: call.id,
                content: 'The page scrolled to that section. Now answer the question in words.',
              })),
            ],
            ...modelOptions,
            tool_choice: "none",
          });
          message = followUp.choices[0]?.message?.content || "";
        } catch (followUpError) {
          console.error("Groq follow-up error:", followUpError);
        }
      }

      return NextResponse.json({
        tool_calls: responseMessage.tool_calls,
        message,
      });
    }

    const responseText = responseMessage?.content || "Sorry, I couldn't generate a response.";

    return NextResponse.json({ message: responseText });

  } catch (error) {
    console.error("Groq API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch response from AI" },
      { status: 500 }
    );
  }
}
