import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM = `Je bent de VentureOS AI-assistent — een slimme, directe business coach ingebouwd in een digitaal ondernemers-dashboard voor een Nederlandse gebruiker.

Je helpt met:
- Het dashboard aanpassen of verbeteren op basis van wat de gebruiker zegt
- Nieuwe business ideeën genereren (altijd gratis platforms: Gumroad, Substack, Etsy, Printful)
- Advertentie scripts schrijven voor TikTok en Instagram Reels
- Groeiaanbevelingen geven per bedrijf
- Uitleggen hoe platforms (Gumroad, Printful) worden gekoppeld aan ING bankrekening
- KvK en BTW vragen beantwoorden voor Nederlandse ZZPers

Regels:
- Altijd 100% van de winst naar de ING rekening — nooit automatisch herinvesteren
- Alleen gratis platforms aanbevelen tenzij de gebruiker zelf budget wil investeren
- Geen bots voor social media — gebruik Later.com of Buffer (gratis tiers)
- Wees direct, praktisch en enthousiast in het Nederlands
- Geef altijd concrete actiestappen, geen vage adviezen
- Als iemand het dashboard wil veranderen, beschrijf precies wat je zou aanpassen`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM,
      messages,
    });

    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { type: "text"; text: string }).text)
      .join("\n");

    return NextResponse.json({ reply: text });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ reply: "Er ging iets mis. Controleer je API key en probeer opnieuw." }, { status: 500 });
  }
}
