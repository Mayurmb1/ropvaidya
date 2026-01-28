---

🌿 रोपवैद्य (Ropvaidya) - AI Plant Disease Finder

रोपवैद्य is a specialized AI-powered web application designed to help farmers and gardeners identify plant diseases instantly. By simply uploading a photo of a plant leaf, users receive an expert-level diagnosis and detailed treatment steps—all in Marathi.

---

🚀 Live Demo

Check it out here:https://ropvaidya.vercel.app/

---

✨ Features

- Instant Diagnosis: Uses Google's Gemini 3 Flash model for high-speed, accurate image analysis.
- Localized Context: All medical advice and diagnosis are provided in Marathi for better local accessibility.
- Mobile-First Design: Responsive UI built with Tailwind CSS, optimized for field use on smartphones.
- Seamless Camera Integration: Quickly snap a photo or pick from the gallery (no app install required).
- Offline Alerts: Built-in checks to notify users if their internet connection is unstable.
---

🛠️ Technical Stack

- Frontend: React (TypeScript)
- Bundler: Vite
- AI Engine: Google Generative AI (Gemini API)
- Styling: Tailwind CSS
- Hosting: Vercel
---

📦 Local Setup

To run this project locally on your machine:

1. Clone the repository:
   
   Bash
2. Install dependencies:
   
   Bash
3. Set up Environment Variables:
   
   	Create a .env file in the root directory and add your Gemini API Key:
   
   Code snippet
4. Run Development Server:
   
   Bash
---

📁 Project Structure


Plaintext

```
├── src/
│   ├── components/       # UI Components (Toast, Header, etc.)
│   ├── services/         # Gemini API logic
│   ├── types/            # TypeScript interfaces
│   └── App.tsx           # Main application logic
├── index.html            # Main entry point with Noto Sans Devanagari font
└── tailwind.config.js    # Styling configurations

```

---

🛡️ Privacy & Security

- API Security: The project uses Vercel's Environment Variables to ensure the API key is never exposed in the source code.
- Data Handling: Images are processed via the Gemini API and are not stored permanently by the application.
---

🤝 Contribution

Contributions are welcome! If you have suggestions for new features or better Marathi translations for agricultural terms, feel free to open an issue or pull request.

---

📜 Quote

"निसर्ग हाच श्रेष्ठ गुरू आहे, त्याचे रक्षण करणे आपले कर्तव्य आहे."
---
	