# Movie Game

An interactive React web application that combines movie trivia with streaming availability search. Built with modern web technologies and multiple API integrations.

## Features

- **Guess the Movie**: A game where users search for movies and receive clues (director, genre, actors, plot) to guess the correct title from multiple options
- **Streaming Availability**: Search where movies and TV shows are available to stream across different platforms
- **Dual API Support**: Integrates both OMDB API and MovieOfTheNight API with normalized data adapters for consistent user experience

## Tech Stack

- **Frontend**: React 19, React Router
- **Styling**: Tailwind CSS 4
- **Build Tool**: Vite
- **APIs**: OMDB, MovieOfTheNight, Streaming Availability

## Architecture

- Context API for state management (ApiContext, GameContext)
- Service layer with API adapters for data normalization
- Component-based architecture with reusable UI elements
- Caching system for API responses to optimize performance

## Key Highlights

- Clean separation of concerns with dedicated services for API calls
- Adapter pattern implementation for handling multiple data sources
- Responsive design with custom gradient themes
- Real-time search and filtering capabilities
