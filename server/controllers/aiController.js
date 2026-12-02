const { GoogleGenAI } = require('@google/genai');
const Event = require('../models/Event');
console.log('Gemini API key loaded:', Boolean(process.env.GEMINI_API_KEY));
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

exports.chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // Database se available events lao
    const events = await Event.find({ availableSeats: { $gt: 0 } })
      .select('title category description date location ticketPrice availableSeats')
      .lean();

    const eventData = events.map((event) => ({
      id: event._id.toString(),
      title: event.title,
      category: event.category,
      description: event.description,
      date: event.date,
      location: event.location,
      ticketPrice: event.ticketPrice,
      availableSeats: event.availableSeats,
    }));

    const prompt = `
You are Eventify's AI event assistant.
Recommend events only from the database list below.
Do not invent event names, dates, locations, prices, or seat availability.
If no event matches, say that no matching event is currently listed.
If the user asks something unrelated to events, answer helpfully but briefly.
Use the user's language where possible.

Events currently available in Eventify:
${JSON.stringify(eventData, null, 2)}

User's question: ${message}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error('Gemini error:', error.message);
    res.status(500).json({ message: 'AI assistant could not respond' });
  }
};