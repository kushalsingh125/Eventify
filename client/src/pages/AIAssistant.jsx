import { useState } from 'react';
import api from '../utils/axios';

const AIAssistant = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    const text = message.trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setMessage('');
    setLoading(true);

    try {
      const { data } = await api.post('/ai/chat', { message: text });
      setMessages((prev) => [...prev, { role: 'ai', text: data.reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: error.response?.data?.message || 'AI se response nahi mila. Dobara try karo.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-2 text-3xl font-bold">Eventify AI Assistant</h1>
      <p className="mb-6 text-gray-600">
        Ask anything about the events.
      </p>

      <div className="mb-4 min-h-64 space-y-3 rounded-lg border p-4">
        {messages.length === 0 && (
          <p className="text-gray-500">
            Example: “Mujhe tech events ke liye suggest karo.”
          </p>
        )}

        {messages.map((item, index) => (
          <div
            key={index}
            className={`rounded-lg p-3 ${
              item.role === 'user'
                ? 'ml-8 bg-blue-100 text-right'
                : 'mr-8 bg-gray-100'
            }`}
          >
            <span className="font-semibold">
              {item.role === 'user' ? 'You' : 'AI'}:
            </span>{' '}
            {item.text}
          </div>
        ))}

        {loading && <p className="text-gray-500">AI soch raha hai...</p>}
      </div>

      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Apna message likho..."
          className="min-w-0 flex-1 rounded-lg border p-3"
        />
        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="rounded-lg bg-blue-600 px-5 py-3 text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default AIAssistant;