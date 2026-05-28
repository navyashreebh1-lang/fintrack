"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useChat, Chat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, Sparkles, User, Lock } from "lucide-react";
import { AI_SUGGESTED_PROMPTS } from "@/lib/ai/prompts";
import { format } from "date-fns";

export function ChatInterface() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState("");

  const chat = useMemo(() => new Chat({
    transport: new DefaultChatTransport({
      api: "/api/ai/chat",
    }),
  }), []);

  const { messages, sendMessage, status, error } = useChat({ chat });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    console.log("Chat messages updated:", messages);
  }, [messages]);



  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    sendMessage({
      role: "user",
      parts: [{ type: "text", text: inputValue }]
    });
    setInputValue("");
  };

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)] md:h-[calc(100vh-14rem)] min-h-[300px]">
      {/* Messages */}
      <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
        <div className="space-y-4 pb-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                <Bot className="h-7 w-7 text-emerald-500" />
              </div>
              <h3 className="text-lg font-semibold mb-1">
                AI Financial Coach
              </h3>
              <p className="text-sm text-muted-foreground max-w-md">
                Ask me anything about your finances! I can analyze your spending,
                suggest budget optimizations, and help you reach your savings
                goals.
              </p>
              <div className="flex flex-wrap gap-2 mt-6 justify-center">
                {AI_SUGGESTED_PROMPTS.map((s) => (
                  <Badge
                    key={s}
                    variant="outline"
                    className="cursor-pointer hover:bg-accent/50 text-xs py-1.5 px-3 transition-colors"
                    onClick={() => {
                      sendMessage({
                        role: "user",
                        parts: [{ type: "text", text: s }]
                      });
                    }}
                  >
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.role === "assistant" && (
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/10 flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4 text-emerald-500" />
                </div>
              )}
              <div className={`flex flex-col gap-1 max-w-[80%] ${message.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-emerald-600 text-white"
                      : "bg-muted/50 border border-border/40"
                  }`}
                >
                  <div className="whitespace-pre-wrap">
                    {message.parts
                      ?.filter((p) => p.type === "text")
                      .map((p) => ("text" in p ? p.text : ""))
                      .join("") || ""}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground px-1">
                  {format(new Date(), "h:mm a")}
                </div>
              </div>
              {message.role === "user" && (
                <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center shrink-0">
                  <User className="h-4 w-4 text-white" />
                </div>
              )}
            </div>
          ))}

          {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/10 flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="bg-muted/50 border border-border/40 rounded-xl px-4 py-2.5">
                <div className="flex gap-1">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-bounce" />
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:100ms]" />
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:200ms]" />
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="flex gap-3 justify-center pt-2">
              <Badge variant="destructive" className="px-3 py-1.5 text-xs font-medium">
                Error: {error.message || "Failed to get a response from the AI Coach."}
              </Badge>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex gap-2 pt-4 border-t border-border/40">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask about your finances..."
          className="flex-1"
          disabled={isLoading}
        />
        <Button
          type="submit"
          size="icon"
          disabled={isLoading || !inputValue.trim()}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shrink-0"
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}


