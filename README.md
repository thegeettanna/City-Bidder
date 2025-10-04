# City Tycoon - Strategic City Acquisition Game

A modern web-based strategy game where players compete to acquire cities across an imaginary country through auctions and strategic chance card play.

## 🎮 Game Overview

City Tycoon is a strategic board game where 2-8 players compete to build the highest net worth by acquiring cities through auctions. Each player has a unique profile with special bonuses, and the game features dynamic city values that change based on chance card events.

## ✨ Features

### 🗺️ Interactive Map
- 48 randomly generated cities across an imaginary country
- Each city has unique characteristics (water access, R&D resources, agricultural land, etc.)
- Visual indicators for city ownership, auction status, and characteristics
- Click to select and view city details

### 👥 Player Profiles
- **Industrialist**: Bonus for water access, transportation hubs, and energy resources
- **Politician**: Bonus for cultural heritage and transportation hubs
- **Tech Guru**: Bonus for R&D resources and tech infrastructure
- **Sadguru**: Bonus for cultural heritage and agricultural land
- **Medical Expert**: Bonus for R&D resources and tech infrastructure
- **Farmer**: Bonus for agricultural land and water access

### 💰 Auction System
- Real-time bidding on 2-4 cities per round
- 30-second timer for each auction phase
- Visual bid tracking and highest bidder display
- Strategic bidding with limited funds

### 🎴 Chance Cards
- 18 different chance cards with various effects
- Positive events (flood control, tax rebates, tech boom)
- Negative events (flood damage, disease outbreak, economic recession)
- Neutral events (market volatility, government investment)
- Cards affect city values and player money

### 📊 Game Mechanics
- Starting money: $100M per player
- 5 random chance cards per player
- Net worth calculation: Money + City Values
- Dynamic city value changes based on events
- Win condition: Highest net worth when all cities are owned

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd city-tycoon-game
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎯 How to Play

### Setup
1. Add 2-8 players to the game
2. Each player selects a unique profile
3. Click "Start Game" to begin

### Gameplay
1. **Auction Phase**: Players take turns bidding on available cities
2. **Chance Cards Phase**: Players can play their chance cards for strategic effects
3. **Calculation Phase**: City values are updated and net worth is calculated
4. **Next Round**: New cities become available for auction

### Winning
The player with the highest net worth when all cities are owned or maximum rounds are reached wins the game!

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: Custom React hooks

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Map.tsx         # Interactive map component
│   ├── PlayerPanel.tsx # Player rankings and info
│   ├── AuctionPanel.tsx # Auction interface
│   ├── ChanceCardPanel.tsx # Chance card interface
│   ├── GameSetup.tsx   # Game setup screen
│   └── GameBoard.tsx   # Main game interface
├── data/               # Game data and configuration
│   └── gameData.ts     # Cities, profiles, chance cards
├── hooks/              # Custom React hooks
│   └── useGameState.ts # Game state management
├── types/              # TypeScript type definitions
│   └── game.ts         # Game type definitions
├── App.tsx             # Main app component
├── main.tsx           # App entry point
└── index.css          # Global styles
```

## 🎨 Game Design

### City Characteristics
- **Water Access**: Good for industries and farming
- **R&D Resources**: Research and development facilities
- **Agricultural Land**: Fertile soil for farming
- **Mineral Deposits**: Rich in natural resources
- **Transportation Hub**: Major transportation connections
- **Cultural Heritage**: Historical and cultural significance
- **Energy Resources**: Abundant energy sources
- **Tech Infrastructure**: Advanced technological infrastructure

### Chance Card Types
- **Positive**: Increase city values or give money
- **Negative**: Decrease city values or cause damage
- **Neutral**: Random effects or global changes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🎉 Acknowledgments

- Inspired by classic board games like Monopoly and Settlers of Catan
- Built with modern web technologies for optimal performance
- Designed for both casual and competitive play

---

**Have fun building your city empire!** 🏙️
