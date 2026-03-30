const OpenAI = require('openai');

// Initialize OpenAI with API Key (using env variable)
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock-key', // Fallback for safety if valid key is missing in dev
});

exports.generateReviewSummary = async (req, res) => {
    try {
        const { reviews } = req.body;

        if (!reviews || !Array.isArray(reviews) || reviews.length === 0) {
            return res.status(400).json({ msg: 'Please provide an array of reviews.' });
        }

        // Mock response if no API key is present or for testing to save credits
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'mock-key') {
            console.log('Using Mock AI Response for Summary');
            // Simulate delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            return res.json({
                summary: [
                    "High quality materials that meet industry standards.",
                    "Delivery times can be inconsistent in some regions.",
                    "Excellent customer support and verification process."
                ]
            });
        }

        const prompt = `Summarize the pros and cons in 3 bullet points based on these reviews:\n\n${reviews.join('\n')}`;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "gpt-3.5-turbo",
        });

        const summaryText = completion.choices[0].message.content;

        // Split by newlines and clean up to get an array
        const summaryPoints = summaryText
            .split('\n')
            .filter(line => line.trim().length > 0)
            .map(line => line.replace(/^- /, '').replace(/^\d+\. /, '')) // Remove bullets/numbers
            .slice(0, 3); // Ensure max 3 points

        res.json({ summary: summaryPoints });

    } catch (err) {
        console.error('AI Summary Error:', err.message);
        res.status(500).send('Server Error during AI generation');
    }
};

exports.estimateProject = async (req, res) => {
    try {
        const { description } = req.body;
        
        if (!description) {
            return res.status(400).json({ msg: 'Please provide a project description.' });
        }

        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'mock-key') {
            console.log('Using Mock AI Response for Project Estimator');
            await new Promise(resolve => setTimeout(resolve, 2000));
            return res.json({
                materials: [
                    { name: 'Portland Cement', quantity: '50 bags', estimatedPrice: '$500' },
                    { name: 'River Sand', quantity: '10 tons', estimatedPrice: '$300' },
                    { name: 'Rebar (12mm)', quantity: '100 pieces', estimatedPrice: '$800' }
                ],
                totalEstimatedCost: '$1,600 (Materials Only)',
                recommendedWorkers: ['Mason', 'Structural Engineer', 'General Laborer']
            });
        }

        const prompt = `Based on the following construction project description, provide a JSON response containing an estimated list of required materials with quantities and rough prices, a total estimated cost, and the types of workers needed. 
Description: "${description}"

Format the response STRICTLY as valid JSON with NO additional markdown or text:
{
  "materials": [ { "name": "string", "quantity": "string", "estimatedPrice": "string" } ],
  "totalEstimatedCost": "string",
  "recommendedWorkers": ["string", "string"]
}`;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "gpt-3.5-turbo",
            temperature: 0.2
        });

        let jsonString = completion.choices[0].message.content;
        // Clean markdown backticks if present
        jsonString = jsonString.replace(/^```json\s*/, '').replace(/\s*```$/, '').trim();
        
        const parsedData = JSON.parse(jsonString);
        res.json(parsedData);
    } catch (err) {
        console.error('AI Estimator Error:', err.message);
        res.status(500).json({ msg: 'Error generating AI estimation', error: err.message });
    }
};
