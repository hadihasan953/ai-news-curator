# 📰 AI News Curator

An automated news briefing system that fetches articles from multiple RSS feeds, summarizes them using AI, and sends them via email three times daily.

## ✨ Features

- 📡 Fetches news from multiple RSS sources (BBC, TechCrunch, The Verge, etc.)
- 🤖 AI-powered article summarization using Hugging Face
- 📧 Automated email delivery via Brevo API
- ⏰ Scheduled briefings 3 times daily (12 AM, 8 AM, 4 PM)
- 🛡️ Error handling for failed feeds and summarization

## 🛠️ Technologies Used

- **Node.js** - Runtime environment
- **RSS Parser** - Fetch and parse RSS feeds
- **Hugging Face API** - AI summarization
- **Brevo (SendinBlue)** - Email delivery
- **Node-Cron** - Task scheduling

## 📋 Prerequisites

- Node.js (v14 or higher)
- A Brevo account (free tier available)
- A Hugging Face account (free API access)

## 🚀 Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/ai-news-curator.git
cd ai-news-curator
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
# Hugging Face API
HF_API_KEY=your-huggingface-api-key

# Brevo Email Configuration
BREVO_API_KEY=your-brevo-api-key
EMAIL_USER=your-verified-sender@email.com
EMAIL_TO=recipient@email.com
```

## 🔑 Getting API Keys

### Hugging Face
1. Sign up at https://huggingface.co/
2. Go to Settings → Access Tokens
3. Create a new token and copy it

### Brevo
1. Sign up at https://www.brevo.com/
2. Go to Settings → SMTP & API
3. Generate an API key
4. Add and verify your sender email address

## 📧 Email Setup

1. Go to Brevo → Senders
2. Add your sender email (`EMAIL_USER`)
3. Verify the email by clicking the link sent to your inbox

## 🎯 Usage

### Development Mode (with auto-restart):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The app will automatically send news briefings at:
- **12:00 AM** (midnight)
- **8:00 AM**
- **4:00 PM**

## 📰 Adding RSS Sources

Edit `src/config/rssSources.js`:
```javascript
export const rssSources = [
    "https://feeds.bbci.co.uk/news/technology/rss.xml",
    "https://techcrunch.com/feed/",
    // Add more RSS feeds here
];
```

## 📂 Project Structure

```
ai-news-curator/
├── src/
│   ├── config/
│   │   └── rssSources.js      # RSS feed sources
│   ├── scheduler/
│   │   └── cron.js             # Cron job scheduler
│   ├── services/
│   │   ├── briefingService.js  # Build email content
│   │   ├── emailService.js     # Send emails
│   │   ├── openaiService.js    # AI summarization
│   │   └── rssService.js       # Fetch RSS feeds
│   └── index.js                # Entry point
├── .env                        # Environment variables (not in repo)
├── .gitignore
├── package.json
└── README.md
```

## 🔧 Customization

### Change Email Schedule
Edit `src/scheduler/cron.js`:
```javascript
// Current: 12 AM, 8 AM, 4 PM
cron.schedule("0 0,8,16 * * *", async () => { ... });

// Daily at 9 AM only:
cron.schedule("0 9 * * *", async () => { ... });
```

### Change Number of Articles per Source
Edit `src/services/rssService.js`:
```javascript
return feed.items.slice(0, 3) // Change 3 to desired number
```

## 🐛 Troubleshooting

**Email not sending?**
- Verify your sender email in Brevo
- Check that BREVO_API_KEY is correct
- Ensure EMAIL_USER matches your verified Brevo sender

**No summaries?**
- Verify HF_API_KEY is valid
- Check Hugging Face API status
- Original article content is used as fallback

**RSS feed errors?**
- Some feeds may be region-blocked or broken
- Remove problematic feeds from `rssSources.js`

## 📝 License

MIT

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

---

Made with ❤️ using Node.js and AI