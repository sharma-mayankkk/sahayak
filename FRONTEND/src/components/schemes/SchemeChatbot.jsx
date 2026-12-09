import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
    Bot,
    X,
    Send,
    Sparkles,
    ExternalLink,
    LoaderCircle,
    MessageCircle,
} from "lucide-react";

import api from "../../services/api";

function SchemeChatbot({ schemeId, schemeName }) {
    const [isOpen, setIsOpen] = useState(false);
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        setMessages([]);
        setQuestion("");
        setIsOpen(false);
    }, [schemeId]);

    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({
                behavior: "smooth",
            });
        }
    }, [messages, loading, isOpen]);

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => inputRef.current?.focus(), 250);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const handleSend = async (event) => {
        event.preventDefault();

        const trimmedQuestion = question.trim();

        if (!trimmedQuestion || loading || !schemeId) return;

        const history = messages
            .filter((message) =>
                ["user", "assistant"].includes(message.role)
            )
            .slice(-10)
            .map(({ role, content }) => ({ role, content }));

        setMessages((previous) => [
            ...previous,
            { role: "user", content: trimmedQuestion },
        ]);

        setQuestion("");
        setLoading(true);

        try {
            const response = await api.post("/ai/ask", {
                schemeId,
                question: trimmedQuestion,
                history,
            });

            const result = response.data?.data;

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content:
                        result?.answer ||
                        "Sorry, I couldn't generate an answer.",
                    sources: Array.isArray(result?.sources)
                        ? result.sources
                        : [],
                },
            ]);
        } catch (error) {
            console.error("Scheme AI error:", error);

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content:
                        error.response?.data?.message ||
                        "I'm unable to answer right now. Please try again.",
                    sources: [],
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return createPortal(
        <>
            {/* CHAT PANEL */}
            {isOpen && (
                <div className="sahayak-chat-panel fixed bottom-24 right-6 z-[9999] flex h-[min(620px,calc(100dvh-120px))] w-[min(410px,calc(100vw-32px))] flex-col overflow-hidden rounded-[22px] border border-[#DED8CA] bg-white shadow-[0_20px_70px_rgba(48,72,53,0.20)] max-sm:right-4">

                    {/* HEADER */}
                    <div className="relative overflow-hidden bg-[#304835] px-5 py-5 text-white">
                        <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full border border-white/10" />
                        <div className="absolute -right-2 -top-6 h-24 w-24 rounded-full border border-white/10" />

                        <div className="relative flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                                    <Sparkles size={22} />
                                </div>

                                <div>
                                    <h3 className="font-body text-base font-bold !text-white">
                                        SAHAYAK AI
                                    </h3>

                                    <div className="mt-1 flex items-center gap-2">
                                        <span className="h-2 w-2 rounded-full bg-[#A8D6A4]" />
                                        <p className="text-xs text-white/75">
                                            Your scheme assistant
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close chat"
                                className="rounded-xl p-2 text-white transition duration-200 hover:rotate-90 hover:bg-white/15"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    {/* SCHEME INFO */}
                    <div className="border-b border-[#E8E3D9] bg-[#FAF9F6] px-5 py-3">
                        <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#B96F52]">
                            Discussing scheme
                        </p>

                        <p className="mt-1 line-clamp-1 text-sm font-semibold text-[#304835]">
                            {schemeName}
                        </p>
                    </div>

                    {/* MESSAGES */}
                    <div
                        className="flex-1 space-y-5 overflow-y-auto bg-[#FCFCFA] p-5"
                        aria-live="polite"
                    >
                        {/* WELCOME MESSAGE */}
                        <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E7E9DC] text-[#405C43]">
                                <Bot size={19} />
                            </div>

                            <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-[#E8E3D9] bg-white px-4 py-3 shadow-sm">
                                <p className="text-sm leading-7 text-[#514F47]">
                                    Hi! I'm SAHAYAK AI.
                                </p>

                                <p className="mt-1 text-sm leading-7 text-[#514F47]">
                                    Have questions about this scheme? I can help you understand
                                    its eligibility, benefits, required documents and application
                                    process.
                                </p>
                            </div>
                        </div>

                        {/* CONVERSATION */}
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex items-start gap-3 ${
                                    message.role === "user" ? "justify-end" : ""
                                }`}
                            >
                                {message.role === "assistant" && (
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E7E9DC] text-[#405C43]">
                                        <Bot size={19} />
                                    </div>
                                )}

                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
                                        message.role === "user"
                                            ? "rounded-tr-sm bg-[#405C43] text-white"
                                            : "rounded-tl-sm border border-[#E8E3D9] bg-white text-[#514F47]"
                                    }`}
                                >
                                    <p className="whitespace-pre-wrap break-words text-sm leading-7">
                                        {message.content}
                                    </p>

                                    {message.sources?.length > 0 && (
                                        <div className="mt-4 border-t border-[#E8E3D9] pt-3">
                                            <p className="mb-3 text-xs font-bold text-[#304835]">
                                                References
                                            </p>

                                            <div className="space-y-3">
                                                {message.sources.map((source, sourceIndex) => (
                                                    <a
                                                        key={`${source.url}-${sourceIndex}`}
                                                        href={source.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-start gap-2 text-xs leading-5 text-[#405C43] underline decoration-[#405C43]/30 underline-offset-2 hover:decoration-[#405C43]"
                                                    >
                                                        <ExternalLink
                                                            size={13}
                                                            className="mt-1 shrink-0"
                                                        />

                                                        <span className="break-all">
                                                            {source.title || "View source"}
                                                        </span>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* LOADING */}
                        {loading && (
                            <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E7E9DC] text-[#405C43]">
                                    <Bot size={19} />
                                </div>

                                <div className="flex items-center gap-3 rounded-2xl rounded-tl-sm border border-[#E8E3D9] bg-white px-4 py-3 shadow-sm">
                                    <LoaderCircle
                                        size={16}
                                        className="animate-spin text-[#405C43]"
                                    />
                                    <span className="text-xs text-[#777267]">
                                        Thinking...
                                    </span>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* INPUT */}
                    <form
                        onSubmit={handleSend}
                        className="border-t border-[#E8E3D9] bg-white p-4"
                    >
                        <div className="sahayak-chat-input-wrap flex items-center gap-2 rounded-full border border-[#DED8CA] bg-white px-3 py-1.5 transition-colors">
                            <input
                                ref={inputRef}
                                type="text"
                                value={question}
                                onChange={(event) => setQuestion(event.target.value)}
                                placeholder="Ask anything about this scheme..."
                                maxLength={1000}
                                disabled={loading}
                                className="sahayak-chat-input-field min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm text-[#393831] placeholder:text-[#999387] disabled:opacity-60"
                            />

                            <button
                                type="submit"
                                disabled={!question.trim() || loading || !schemeId}
                                aria-label="Send message"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#405C43] text-white transition duration-200 hover:scale-105 hover:bg-[#304835] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <Send size={17} />
                            </button>
                        </div>

                        <p className="mt-3 text-center text-[10px] text-[#999387]">
                            AI responses may contain inaccuracies. Verify important details with official sources.
                        </p>
                    </form>
                </div>
            )}

            {/* FLOATING CHATBOT */}
            <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3 max-sm:bottom-5 max-sm:right-5">

                {/* GREETING */}
                {!isOpen && (
                    <button
                        type="button"
                        onClick={() => setIsOpen(true)}
                        className="sahayak-chat-greeting rounded-full border border-[#DED8CA] bg-white px-3 py-1.5 text-[11px] font-medium text-[#304835] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                        Hey buddy! Need help?
                    </button>
                )}

                {/* CHAT BUTTON */}
                <button
                    type="button"
                    onClick={() => setIsOpen((previous) => !previous)}
                    aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
                    aria-expanded={isOpen}
                    className="sahayak-chat-launcher flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-[#405C43] text-white shadow-[0_8px_28px_rgba(48,72,53,0.30)] transition duration-300 hover:scale-110 hover:bg-[#304835] active:scale-95"
                >
                    {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
                </button>
            </div>
        </>,
        document.body
    );
}

export default SchemeChatbot;