
import { useState, useRef, useEffect } from 'react';
import api from '../utils/axios';
import {
    FaRobot,
    FaPaperPlane,
    FaUser,
    FaBolt,
    FaLightbulb,
    FaCalendarAlt,
    FaMicrochip,
    FaSpinner
} from 'react-icons/fa';

const AIAssistant = () => {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    const suggestions = [
        {
            icon: <FaMicrochip />,
            title: 'Tech Events',
            prompt: 'Mujhe upcoming tech events suggest karo.'
        },
        {
            icon: <FaCalendarAlt />,
            title: 'Weekend Plans',
            prompt: 'Weekend ke liye interesting events suggest karo.'
        },
        {
            icon: <FaLightbulb />,
            title: 'Event Ideas',
            prompt: 'Mujhe kuch unique event ideas batao.'
        }
    ];

    const sendMessage = async (e, customMessage) => {
        e?.preventDefault();

        const text = (customMessage || message).trim();
        if (!text || loading) return;

        setMessages((prev) => [...prev, { role: 'user', text }]);
        setMessage('');
        setLoading(true);

        try {
            const { data } = await api.post('/ai/chat', { message: text });

            setMessages((prev) => [
                ...prev,
                { role: 'ai', text: data.reply }
            ]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    role: 'ai',
                    text: error.response?.data?.message ||
                        'AI se response nahi mila. Dobara try karo.'
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#09090b] text-white pt-28 pb-10 px-4 sm:px-6">

            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="text-center mb-8">

                    <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-5">
                        <FaBolt />
                        Powered by AI
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
                        Meet Your <span className="text-orange-500">Event AI</span>
                    </h1>

                    <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
                        Your personal event discovery assistant. Ask questions,
                        explore experiences and find your next unforgettable event.
                    </p>

                </div>

                {/* Chat Container */}
                <div className="bg-[#141416] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

                    {/* Chat Header */}
                    <div className="flex items-center justify-between px-5 sm:px-7 py-5 border-b border-white/10 bg-[#19191c]">

                        <div className="flex items-center gap-3">

                            <div className="w-11 h-11 rounded-xl bg-orange-500 flex items-center justify-center text-xl shadow-lg shadow-orange-500/20">
                                <FaRobot />
                            </div>

                            <div>
                                <h2 className="font-bold text-white">
                                    Eventify Assistant
                                </h2>
                                <p className="text-xs text-green-400 flex items-center gap-2 mt-1">
                                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                    Ready to help
                                </p>
                            </div>

                        </div>

                        <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-2 rounded-lg">
                            <FaBolt className="text-orange-500" />
                            AI Powered
                        </div>

                    </div>

                    {/* Messages Area */}
                    <div className="h-[440px] sm:h-[500px] overflow-y-auto p-4 sm:p-7 space-y-6">

                        {/* Welcome Screen */}
                        {messages.length === 0 && (

                            <div className="min-h-full flex flex-col items-center justify-center text-center py-8">

                                <div className="w-20 h-20 rounded-3xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 text-4xl mb-6">
                                    <FaRobot />
                                </div>

                                <h3 className="text-2xl font-black mb-3">
                                    Hey! How can I help you?
                                </h3>

                                <p className="text-gray-400 text-sm max-w-md mb-9">
                                    Ask me about events, get recommendations
                                    or discover something exciting.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl">

                                    {suggestions.map((item, index) => (
                                        <button
                                            key={index}
                                            onClick={() => sendMessage(null, item.prompt)}
                                            className="text-left p-4 bg-[#1c1c20] border border-white/10 hover:border-orange-500/50 hover:bg-orange-500/5 rounded-2xl transition-all group"
                                        >
                                            <div className="text-orange-500 text-xl mb-3 group-hover:scale-110 transition">
                                                {item.icon}
                                            </div>

                                            <h4 className="font-bold text-sm mb-1">
                                                {item.title}
                                            </h4>

                                            <p className="text-gray-500 text-xs leading-relaxed">
                                                {item.prompt}
                                            </p>
                                        </button>
                                    ))}

                                </div>

                            </div>

                        )}

                        {/* Chat Messages */}
                        {messages.map((item, index) => (

                            <div
                                key={index}
                                className={`flex gap-3 sm:gap-4 ${
                                    item.role === 'user'
                                        ? 'flex-row-reverse'
                                        : 'flex-row'
                                }`}
                            >

                                <div className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center text-sm ${
                                    item.role === 'user'
                                        ? 'bg-white/10 text-white'
                                        : 'bg-orange-500 text-white'
                                }`}>
                                    {item.role === 'user'
                                        ? <FaUser />
                                        : <FaRobot />
                                    }
                                </div>

                                <div className={`max-w-[85%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                                    item.role === 'user'
                                        ? 'bg-orange-500 text-white rounded-tr-sm'
                                        : 'bg-[#222226] border border-white/5 text-gray-200 rounded-tl-sm'
                                }`}>
                                    <p>{item.text}</p>
                                </div>

                            </div>

                        ))}

                        {/* Typing Indicator */}
                        {loading && (
                            <div className="flex items-center gap-3">

                                <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center">
                                    <FaRobot />
                                </div>

                                <div className="bg-[#222226] border border-white/5 rounded-2xl rounded-tl-sm px-5 py-4 flex items-center gap-2">
                                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"></span>
                                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:150ms]"></span>
                                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:300ms]"></span>
                                    <span className="text-xs text-gray-400 ml-2">AI is thinking...</span>
                                </div>

                            </div>
                        )}

                        <div ref={messagesEndRef} />

                    </div>

                    {/* Input Area */}
                    <div className="p-4 sm:p-6 border-t border-white/10 bg-[#19191c]">

                        <form
                            onSubmit={sendMessage}
                            className="flex items-center gap-3 bg-[#252529] border border-white/10 focus-within:border-orange-500/60 rounded-2xl p-2 transition"
                        >

                            <input
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Ask anything about events..."
                                disabled={loading}
                                className="flex-1 min-w-0 bg-transparent outline-none text-white placeholder-gray-500 px-3 py-3 text-sm"
                            />

                            <button
                                type="submit"
                                disabled={loading || !message.trim()}
                                className="w-12 h-12 shrink-0 rounded-xl bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center text-lg transition disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                {loading
                                    ? <FaSpinner className="animate-spin" />
                                    : <FaPaperPlane />
                                }
                            </button>

                        </form>

                        <p className="text-center text-gray-600 text-[11px] mt-4">
                            Eventify AI can make mistakes. Verify important event details before booking.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default AIAssistant;
