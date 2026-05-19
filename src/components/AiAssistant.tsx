import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const suggestions = [
  "How do I apply for an ID?",
  "What services are included?",
  "How does SOS support work?",
  "Show e-learning courses",
  "What healthcare benefits do I get?",
  "Can my family join?",
  "Is the ID card secure?",
  "How fast is activation?",
];

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const assistantRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm your EvolveGit AI assistant. Ask me about ID cards, healthcare, e-learning, SOS support, wellness, or member services.",
    },
  ]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        assistantRef.current &&
        !assistantRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const getBotReply = (text: string) => {
    const input = text.toLowerCase();

    // ID CARD
    if (
      input.includes("id") ||
      input.includes("card") ||
      input.includes("apply")
    ) {
      return "You can apply for your EvolveGit ID online. The smart ID gives you access to education, healthcare, SOS support, wellness services, and member benefits through one secure card.";
    }

    // SERVICES
    if (
      input.includes("service") ||
      input.includes("benefit") ||
      input.includes("offer")
    ) {
      return "EvolveGit provides Education support, E-Learning, Healthcare access, Wellness programs, 24/7 SOS support, and a Smart ID with QR verification.";
    }

    // COURSES
    if (
      input.includes("course") ||
      input.includes("learning") ||
      input.includes("education")
    ) {
      return "Members get free access to e-learning courses including Web Development, AI Basics, Cybersecurity, Business Skills, and career certifications.";
    }

    // HEALTHCARE
    if (
      input.includes("health") ||
      input.includes("clinic") ||
      input.includes("medical")
    ) {
      return "Your EvolveGit ID provides access to partner clinics, discounted consultations, wellness programs, mental health support, and preventive screenings.";
    }

    // SOS
    if (
      input.includes("sos") ||
      input.includes("emergency") ||
      input.includes("help")
    ) {
      return "EvolveGit SOS support is available 24/7 for medical emergencies, safety support, and counseling assistance. Members can trigger SOS instantly through the platform.";
    }

    // SECURITY
    if (
      input.includes("secure") ||
      input.includes("security") ||
      input.includes("safe")
    ) {
      return "The EvolveGit Smart ID uses bank-grade encryption, QR verification, and secure biometric backup to protect every member.";
    }

    // FAMILY
    if (
      input.includes("family") ||
      input.includes("parent") ||
      input.includes("children")
    ) {
      return "Yes! EvolveGit offers family plans so you can connect loved ones under one membership account.";
    }

    // ACTIVATION
    if (
      input.includes("activate") ||
      input.includes("activation") ||
      input.includes("how fast")
    ) {
      return "Most EvolveGit IDs are activated within minutes after successful registration.";
    }

    // QR
    if (input.includes("qr") || input.includes("verify")) {
      return "Each EvolveGit ID includes a unique QR code for instant verification at clinics, campuses, and partner locations.";
    }

    return "I can help with EvolveGit services like ID cards, e-learning, healthcare, wellness, SOS support, family plans, and member benefits.";
  };

  const handleSend = (text?: string) => {
    const finalMessage = text || message;

    if (!finalMessage.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      text: finalMessage,
    };

    const botMessage: ChatMessage = {
      role: "assistant",
      text: getBotReply(finalMessage),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setMessage("");
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-2xl"
      >
        {open ? <X size={20} /> : <Sparkles size={20} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={assistantRef}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 flex h-137.5 w-92.5 max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="bg-blue-600 px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-white/20 p-2">
                  <Sparkles size={16} />
                </div>

                <div>
                  <h2 className="text-sm font-semibold">
                    EvolveGit AI Assistant
                  </h2>

                  <div className="flex items-center gap-2 text-xs text-white/80">
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    Online 24/7
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-blue-600 text-white"
                        : "rounded-bl-sm bg-white text-gray-800 shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Suggestions */}
              <div className="flex flex-wrap gap-2 pt-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-700 transition hover:border-blue-500 hover:text-blue-600"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2 border-t bg-white p-3"
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about EvolveGit services..."
                className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm outline-none transition focus:border-blue-500"
              />

              <button
                type="submit"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:scale-105"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
