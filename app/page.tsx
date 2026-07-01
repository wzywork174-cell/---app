"use client"

import { useState, useRef, useEffect } from "react"

interface Message {
  role: "user" | "assistant"
  content: string
}

const WELCOME_MESSAGE: Message = {
  role: "assistant",
  content:
    "你好！我是张雪峰。先说清楚啊，我说的都是根据公开信息推断的，不是本人观点。\n\n你是来问志愿填报的吧？先告诉我四件事：**多少分、哪个省、家里做什么的、想去哪个城市？**\n\n不把这些搞明白就给建议，那是扯淡。来吧，说说你的情况。",
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || loading) return

    const userMsg: Message = { role: "user", content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      })

      const data = await res.json()

      if (data.error) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: `出错了：${data.error}` },
        ])
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }])
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "网络出问题了，你刷新页面再试试。" },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const resetChat = () => {
    setMessages([WELCOME_MESSAGE])
    inputRef.current?.focus()
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <span className="header-avatar">🎓</span>
          <div>
            <h1 className="header-title">张雪峰 · 志愿填报助手</h1>
            <p className="header-sub">基于公开言论推断 · 仅供参考</p>
          </div>
        </div>
        <button className="header-reset" onClick={resetChat} title="重新开始">
          重新聊
        </button>
      </header>

      {/* Messages */}
      <main className="chat">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`message ${msg.role === "user" ? "message-user" : "message-ai"}`}
          >
            {msg.role === "assistant" && (
              <span className="avatar">🎓</span>
            )}
            <div className="bubble">
              {msg.content.split("\n").map((line, j) => (
                <p key={j}>{line || " "}</p>
              ))}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message message-ai">
            <span className="avatar">🎓</span>
            <div className="bubble typing">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </main>

      {/* Input */}
      <footer className="input-bar">
        <textarea
          ref={inputRef}
          className="input-field"
          placeholder="说说你的情况：分数、省份、想学什么..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={loading}
        />
        <button
          className={`send-btn ${input.trim() && !loading ? "active" : ""}`}
          onClick={sendMessage}
          disabled={!input.trim() || loading}
        >
          {loading ? "..." : "发送"}
        </button>
      </footer>
    </div>
  )
}
