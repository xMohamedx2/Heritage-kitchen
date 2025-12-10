# 🥘 Heritage Kitchen MVP: Global Cultural Recipe Sharing Platform

## 🌟 Project Overview
Heritage Kitchen is a modern, social media-style platform designed to connect diaspora communities, children of immigrants, and cultural enthusiasts through food and storytelling.

It shifts the paradigm from a static "recipe museum" to a global, interactive community where users can share cultural recipes, personal stories, cooking videos, and heritage traditions.

**Key Selling Proposition (KSP):** A mobile-first, premium social platform built for cultural authenticity and community engagement in the rapidly growing food-storytelling market.

## ✨ Core Features (MVP Status)
The current Minimum Viable Product (MVP) includes the foundational features necessary for a market-ready demo:

- **User Authentication**: Secure registration and login flow (JWT-based).
- **Infinite Scroll Feed**: A dynamic, vertical-scroll Home/Feed that auto-plays media, mirroring popular social apps.
- **Content Creation**: Users can upload media and create "Post Entities" which include a story, cultural context, ingredients, instructions, and tags.
- **User Profiles**: Dedicated profile pages displaying the user's bio, cultural background, and their post history.
- **Discovery**: Users can explore content using a text search and clickable tags.
- **Engagement**: Basic community features, including likes and comments.

## 💻 Technology Stack
The application is built for high performance, scalability, and modern deployment.

| Component | Technology | Rationale |
|-----------|------------|-----------|
| **Front-End** | **React (Vite) + TypeScript** | Ensures a responsive, mobile-first experience with Type safety. |
| **Back-End API** | **Node.js (Express)** | Robust and scalable API to manage content and user data. |
| **Database** | **MongoDB** | Flexible document storage for complex "Post Entities" and user relationships. |
| **Media Storage** | **External URL Linking (MVP)** | Lightweight handling of media files for the initial demo phase. |

## 🎨 Design & Aesthetic
The UI implements a "Premium social look" blending the aesthetics of Instagram and Bon Appétit.

- **Style**: Glassmorphism cards, gradient overlays, and smooth animations.
- **Typography**: Headings use _Playfair Display_, and body text uses _Inter_.
- **Color Palette Highlights**: 
  - Deep Burgundy (`#9B2226`)
  - Indigo Blue (`#005F73`)
  - Warm Gold (`#EE9B00`)

## 📈 Future Monetization Potential (Stretch Goals)
This platform is primed for future expansion and revenue generation:

- **Cookbook Feature**: Allowing users to "Save posts to personal cookbook".
- **AI Integration**: Future plans include AI transcription, translation, ingredient-to-recipe suggestions, and automatic cultural tagging.
- **Interactive Map View**: Allowing discovery by geographic location.
- **Sponsorships/Challenges**: Monthly cultural challenges provide a path for brand partnerships.

## 🛠 Installation & Setup

1. **Clone the Repository**
   ```bash
   git clone [your-repo-link]
   cd heritage-kitchen
   ```

2. **Back-End Setup**
   ```bash
   cd server
   npm install
   # Configure your .env file with PORT and MONGODB_URI
   npm run dev
   ```

3. **Front-End Setup**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

4. **Open the App**
   Visit `http://localhost:3000` (or the port shown in your terminal).