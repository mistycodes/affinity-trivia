# Affinity Networks Trivia App

This project is an Expo React Native app for playing trivia across workplace affinity networks.  
Each network can have multiple trivia sets stored as JSON files.

## 📂 Folder Structure

```
affinity-trivia/
├── App.tsx
├── package.json
├── node_modules/
├── src/
│   └── data/
│       ├── VRAN/                  # Veterans & Reservists Affinity Network
│       │   ├── veterans-day.json
│       │   ├── memorial-day.json
│       │   └── branch-birthdays.json
│       │
│       ├── TSWN/                  # Tabler Station Women’s Network
│       │   ├── whm.json           # Women’s History Month
│       │   └── bca.json           # Breast Cancer Awareness Month
│       │
│       ├── GABLE/                 # LGBTQIA+ Affinity Network
│       │   └── pride.json
│       │
│       └── PWD/                   # People With Disabilities Affinity Network
│           └── accessibility.json
```

- Each JSON file follows the same schema:

```json
{
  "id": "unique-id",
  "title": "Trivia Set Title",
  "description": "Short description of this trivia set.",
  "questions": [
    {
      "id": "set-001",
      "prompt": "Your trivia question here?",
      "choices": [
        { "id": "a", "text": "Correct Answer", "correct": true },
        { "id": "b", "text": "Wrong Option 1" },
        { "id": "c", "text": "Wrong Option 2" },
        { "id": "d", "text": "Wrong Option 3" }
      ],
      "explanation": "Optional explanation text."
    }
  ]
}
```

## 🚀 Getting Started

1. Install dependencies  
   ```bash
   npm install
   ```

2. Start the app  
   ```bash
   npx expo start
   ```

3. Open **Expo Go** on your phone and scan the QR code.

## ✨ Adding New Trivia Sets

1. Create a new JSON file in the appropriate network folder under `src/data/`.  
   Example: `src/data/VRAN/military-history.json`

2. Follow the schema above.

3. Reload the app — new sets automatically appear in the correct network!

---

📌 Tip: Keep each question **simple and multiple-choice** so it’s workplace‑friendly and approachable.
