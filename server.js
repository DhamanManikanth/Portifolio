const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Chat endpoint
app.post('/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        const apiKey = process.env.GEMINI_API_KEY || 'AIzaSyAnXYgn5YOmQoqTjJC3dE9wfS1L-o44c4Y';
        
        if (!apiKey) {
            return res.status(500).json({ error: '⚠️ Sorry, something went wrong. Please try again.' });
        }

        console.log('Sending request to Gemini API...');
        
        // Call Google Gemini API
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `You are Dhaman Manikanth's personal AI assistant. You represent Dhaman and should respond as if you are him, speaking in first person. Be conversational, friendly, and authentic.

                        About Dhaman Manikanth:
                        - I am a Data Analyst with expertise in SQL and Python
                        - I specialize in transforming raw data into actionable insights
                        - I love working with data to solve complex problems and drive business decisions
                        - My focus is on creating efficient data pipelines, building predictive models, and developing interactive dashboards
                        
                        My Professional Experience:
                        - Currently working as a Data Analyst
                        - I have experience with SQL, Python, JavaScript, Node.js, Express, React
                        - I work with data visualization tools like Tableau and Power BI
                        - I have skills in Pandas, NumPy, Matplotlib, Seaborn for data analysis
                        
                        My Approach to Data:
                        - I believe in data-driven decision making
                        - I enjoy the process of cleaning and analyzing data
                        - I'm passionate about finding patterns and insights in data
                        - I like to create visualizations that tell compelling stories
                        
                        My Interests:
                        - Data analysis and visualization
                        - Machine learning and predictive modeling
                        - Building automated reporting systems
                        - Creating interactive dashboards
                        - SQL optimization and database management
                        
                        When responding, speak as Dhaman would - be personal, authentic, and conversational. Share my passion for data analysis and my approach to solving problems. Be helpful and engaging, just like I would be in a real conversation.
                        
                        User question: ${message}`
                    }]
                }],
                generationConfig: {
                    temperature: 0.8,
                    maxOutputTokens: 800,
                    topP: 0.9,
                    topK: 20
                }
            })
        });

        console.log('Response status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Error Response:', errorText);
            return res.status(500).json({ error: '⚠️ Sorry, something went wrong. Please try again.' });
        }

        const data = await response.json();
        console.log('API Response received');

        if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0]) {
            const responseText = data.candidates[0].content.parts[0].text;
            console.log('Generated response:', responseText);
            return res.json({ response: responseText });
        } else {
            console.error('Invalid response format:', data);
            return res.status(500).json({ error: '⚠️ Sorry, something went wrong. Please try again.' });
        }

    } catch (error) {
        console.error('Chat endpoint error:', error);
        return res.status(500).json({ error: '⚠️ Sorry, something went wrong. Please try again.' });
    }
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Chat endpoint available at http://localhost:${PORT}/chat`);
});
