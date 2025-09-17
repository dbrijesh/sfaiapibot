# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

- `npm run dev` - Start development server on port 8080
- `npm run build` - Production build
- `npm run build:dev` - Development build
- `npm run lint` - Run ESLint linter
- `npm run preview` - Preview production build locally

## Project Architecture

This is a React application built with Vite and TypeScript, designed as a **Coach Bot Companion** - an AI-powered sales coaching interface with voice capabilities.

### Key Technologies
- **Frontend**: React 18 + TypeScript + Vite
- **UI Framework**: shadcn/ui components + Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables theming
- **State Management**: React Query (@tanstack/react-query) for server state
- **Routing**: React Router DOM
- **Voice**: ElevenLabs React SDK (@11labs/react) for text-to-speech
- **Forms**: React Hook Form with Zod validation

### Core Architecture Patterns

#### Component Organization
- **Pages**: Main application views in `src/pages/`
- **Components**: Reusable UI components in `src/components/`
- **UI Components**: shadcn/ui primitives in `src/components/ui/`
- **Services**: API integration in `src/services/`
- **Hooks**: Custom React hooks in `src/hooks/`
- **Utils**: Utility functions in `src/lib/`

#### Application Structure
The app uses a **single-page layout** with these main areas:
1. **Left Column**: Animated humanoid face avatar, interactive mode selection, voice controls
2. **Right Column**: Query interface, API key setup, response displays

#### Key Components
- `HumanoidFace`: Animated SVG avatar that responds to loading/speaking states
- `QueryInterface`: Text input for user queries to the AI coach
- `ResponseDisplay`: Renders structured coaching responses
- `InteractiveModes`: Pre-defined coaching scenarios (pitch analysis, roleplay, etc.)
- `TextToSpeech`: ElevenLabs integration for voice responses
- `ApiKeySetup`: Manages Salesforce API key configuration

#### API Integration
- Uses multiple fallback strategies for CORS handling: proxy → direct fetch → XMLHttpRequest
- Integrates with Azure API Management (Salesforce opportunity coaching endpoint)
- API key stored in localStorage with automatic configuration fallback
- Structured response parsing for coaching scenarios, scores, and recommendations

#### State Management
- Local component state for UI interactions
- React Query for API calls and caching
- localStorage for API key persistence
- Props drilling for shared state (loading, speaking, etc.)

#### Styling Approach
- Tailwind CSS with custom CSS variables defined in `src/index.css`
- Theme support via `next-themes` with dark/light modes
- Futuristic/neon design with gradient backgrounds and glow effects
- Responsive design with grid layouts and mobile-first approach

### Development Notes
- Path aliases configured: `@/` maps to `src/`
- TypeScript strict mode enabled
- ESLint configured with React hooks and TypeScript rules
- Unused variables rule disabled for development convenience
- Component tagging enabled in development mode via `lovable-tagger`