# Dhaman Manikanth - Portfolio Website

A modern, responsive portfolio website with an AI-powered chatbot assistant.

## Features

- **Modern Dark Theme**: Navy/black background with light text and subtle animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Skills Section**: Clickable skill tags with hover effects
- **Experience Timeline**: Professional experience with visual timeline
- **AI Chatbot**: Intelligent assistant powered by OpenAI API
- **Smooth Animations**: Entrance animations and hover effects

## Sections

1. **Header**: Name, role, and social media links
2. **About**: Professional summary and career focus
3. **Skills**: Interactive skill tags (SQL, Python, JavaScript, etc.)
4. **Experience**: Timeline of professional roles and achievements
5. **Chat with Me**: AI-powered chatbot for interactive Q&A

## Setup Instructions

### 1. Clone or Download
```bash
git clone <repository-url>
cd portfolio-website
```

### 2. Install Dependencies (Optional)
```bash
npm install
```

### 3. Set up API Key for Chatbot

The chatbot is configured to use Google's Gemini API with a pre-configured API key. The API key is already set up in the code:

**Current Configuration:**
- **API Provider**: Google Gemini Pro
- **API Key**: Pre-configured in the code
- **AI-Powered**: Generates dynamic responses based on your data
- **No Fallback**: Pure AI responses using Google Gemini

#### Option A: Use Default API Key (Recommended)
The chatbot will work immediately with the pre-configured Google API key.

#### Option B: Use Your Own Google API Key
If you want to use your own Google API key, open browser console and run:
```javascript
localStorage.setItem('google_api_key', 'your_google_api_key_here');
```

#### Option C: Direct API Key Setup
Edit `script.js` and replace the API key in the `getAPIKey()` method.

### 4. Run the Website

#### Using npm scripts:
```bash
npm start
# or
npm run dev
```

#### Using any static server:
```bash
# Python
python -m http.server 3000

# Node.js
npx http-server . -p 3000

# PHP
php -S localhost:3000
```

#### Direct file opening:
Simply open `index.html` in your browser (chatbot will use fallback responses).

## Customization

### Personal Information
Edit the following in `index.html`:
- Name and role in the header section
- About section content
- Skills in the skills section
- Experience timeline
- Social media links

### Styling
Modify `styles.css` to:
- Change color scheme
- Adjust layout and spacing
- Customize animations
- Modify responsive breakpoints

### Chatbot
Edit `script.js` to:
- Update the system prompt for the AI assistant
- Modify fallback responses
- Add new conversation features

## API Key Setup

1. **Get OpenAI API Key**:
   - Visit [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create an account or sign in
   - Generate a new API key

2. **Set the API Key**:
   - **Method 1**: Create `.env` file with `OPENAI_API_KEY=your_key`
   - **Method 2**: Use browser console: `localStorage.setItem('openai_api_key', 'your_key')`
   - **Method 3**: Edit the `getAPIKey()` function in `script.js`

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Grid and Flexbox
- **JavaScript ES6+**: Interactive functionality
- **Font Awesome**: Icons
- **Google Gemini API**: AI chatbot functionality

## Features in Detail

### Dark Theme
- Gradient background with navy/black tones
- Glass-morphism effects with backdrop blur
- Subtle shadows and borders
- Smooth color transitions

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Adaptive typography
- Touch-friendly interactions

### AI Chatbot
- Context-aware responses
- Conversation history
- Typing indicators
- Fallback responses when API is unavailable
- Professional tone matching the portfolio

### Animations
- Smooth scroll behavior
- Hover effects on interactive elements
- Entrance animations for sections
- Loading states for chatbot

## Troubleshooting

### Chatbot not responding
1. Check if Google API key is set correctly
2. Verify internet connection
3. Check browser console for errors
4. Ensure Google API key has sufficient quota
5. The chatbot uses pure AI responses - no fallback system

### Styling issues
1. Clear browser cache
2. Check CSS file is loaded
3. Verify file paths are correct

### Mobile display issues
1. Check viewport meta tag
2. Test responsive breakpoints
3. Verify touch interactions

## License

MIT License - feel free to use this template for your own portfolio!

## Support

For issues or questions, please check the browser console for error messages and ensure all files are properly loaded.
