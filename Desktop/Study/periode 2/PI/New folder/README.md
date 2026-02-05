# Skincare Chatbot

A beautiful AI-powered skincare product recommendation chatbot built with NestJS, React, and Google Gemini AI.

## Features

- 🎨 Premium glassmorphism UI design
- 🤖 AI-powered product recommendations
- 💜 Beautiful purple/pink gradient theme
- 📱 Fully responsive design
- ⚡ Fast and smooth animations

## Tech Stack

**Frontend:**
- React + Vite
- Tailwind CSS v3
- TypeScript
- Lucide React (icons)

**Backend:**
- NestJS
- Google Gemini AI
- TypeScript
- Class Validator

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Salem-ops220/PI.git
cd PI
```

2. Install backend dependencies:
```bash
cd skincare-chatbot-backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../skincare-chatbot-frontend
npm install
```

4. Configure environment variables:

Create a `.env` file in the backend directory:
```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

### Running the Application

1. Start the backend server:
```bash
cd skincare-chatbot-backend
npm run start:dev
```

2. Start the frontend dev server:
```bash
cd skincare-chatbot-frontend
npm run dev
```

3. Open your browser to `http://localhost:5173`

## Usage

1. Enter a skincare query like "moisturizer for dry skin"
2. Click "Get Recommendations"
3. View beautiful product cards with detailed information

## Project Structure

```
.
├── skincare-chatbot-backend/    # NestJS backend
│   ├── src/
│   │   ├── shopping/            # Shopping feature module
│   │   ├── common/types/        # Shared TypeScript types
│   │   └── main.ts
│   └── package.json
│
└── skincare-chatbot-frontend/   # React frontend
    ├── src/
    │   ├── components/          # React components
    │   ├── services/            # API services
    │   ├── types/               # TypeScript types
    │   └── App.tsx
    └── package.json
```

## API Endpoints

### POST /shopping

Get product recommendations based on a query.

**Request:**
```json
{
  "query": "moisturizer for dry skin"
}
```

**Response:**
```json
{
  "query": "moisturizer for dry skin",
  "recommendations": [
    {
      "id": "1",
      "name": "Product Name",
      "brand": "Brand",
      "price": 29.99,
      "description": "Description",
      "keyIngredients": ["Ingredient1"],
      "skinTypes": ["Dry"],
      "benefits": ["Benefit1"],
      "imageUrl": "url",
      "rating": 4.5
    }
  ],
  "reasoning": "Why these products were recommended"
}
```

## Screenshots

*(Add screenshots here)*

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Author

Salem - [GitHub](https://github.com/Salem-ops220)

## Acknowledgments

- Google Gemini AI for product recommendations
- Tailwind CSS for the beautiful styling
- NestJS and React communities
