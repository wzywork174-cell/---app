import { NextRequest, NextResponse } from "next/server"
import { SYSTEM_PROMPT } from "@/lib/prompt"

const DEEPSEEK_API_URL = "https://api.deepseek.com/chat/completions"
const MODEL = "deepseek-chat"

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.DEEPSEEK_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "API Key 未配置" }, { status: 500 })
    }

    const body = await req.json()
    const messages = body.messages || []

    // Prepend system prompt
    const fullMessages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages,
    ]

    const response = await fetch(DEEPSEEK_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: fullMessages,
        temperature: 0.8,
        max_tokens: 2000,
        stream: false,
      }),
    })

    if (!response.ok) {
      const errText = await response.text()
      console.error("DeepSeek API error:", response.status, errText)
      return NextResponse.json(
        { error: `API调用失败: ${response.status}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    const reply = data.choices?.[0]?.message?.content || "（没想好怎么回，你再问一遍）"

    return NextResponse.json({ reply })
  } catch (error: any) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "服务器错误，请稍后再试" }, { status: 500 })
  }
}
