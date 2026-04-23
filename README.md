# Task Cats 🐱

A warm, encouraging mobile app designed to help people with time blindness build better task estimation skills.

## What Is Task Cats?

If you struggle to estimate how long tasks will take, or you often forget to stop what you're doing, **Task Cats** is here to help. This app creates a supportive, non-judgmental space to:

- **Track different types of tasks** - Exercise, work, study, hobbies, anything
- **Build time awareness** - See patterns in how long your tasks actually take
- **Get encouraged** - Celebrate every start and stop, with cute cats cheering you on
- **Remember to stop** - Gentle reminders so you don't hyperfocus and forget to end your timer
- **View your stats** - See median, min, and max times for each task (because you did it, not because you have to be "productive")

## Perfect For

- People with ADHD or time blindness
- Anyone who loses track of time easily
- People learning to estimate tasks better
- Anyone who needs a warm, supportive companion while working

## Features

- 🐱 **Cute cat celebrations** - Get a random cat photo and encouragement when you finish a task
- ⏱️ **Simple timer** - Start and stop tasks, with reminders to stop
- 📊 **Your statistics** - See median, min, max times (no judgment, just data)
- 💾 **Cloud sync** - All your data synced to Supabase
- 🔐 **Private** - Only you can see your tasks and stats
- 🌙 **Cozy design** - Warm colors and encouraging language throughout

## Features

- 🔐 Email/password + Social (Google/Apple) authentication via Supabase
- ⏱️ Start and stop timers for different task types
- 📊 View statistics (median, min, max times) for each task
- 💾 All data synced to Supabase backend
- 📱 Works on iOS and Android

## Prerequisites

- Node.js (v18+)
- Expo CLI (`npm install -g expo-cli`)
- Supabase account (free at https://supabase.com)
- iOS Simulator or Android Emulator (or use Expo Go app)

## Getting Started

### Prerequisites

- Node.js (v20 or higher)
- A Supabase account (free at https://supabase.com)
- An Android or iOS device, or a simulator

### Installation

**1. Clone or download this project**

**2. Create a Supabase project:**
- Go to https://supabase.com
- Create a new project
- Go to **Settings** → **API**
- Copy your **Project URL** and **Anonymous Key**

**3. Set up the app:**
```bash
cd task-timer-app
npm install
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:
```
EXPO_PUBLIC_SUPABASE_URL=your-project-url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

**4. Create database tables:**
- In Supabase: **SQL Editor** → **New Query**
- Copy the entire `schema.sql` file
- Paste and click **Run**

**5. Run the app:**
```bash
npx expo start
```

Then scan the QR code with:
- **Expo Go app** (easiest - download from App Store/Play Store)
- **iOS Simulator** (press `i`)
- **Android Emulator** (press `a`)

## Project Structure

```
src/
├── screens/           # Full-screen views
├── services/          # Database & API services
├── hooks/             # Custom React hooks
├── types/             # TypeScript types
└── utils/             # Utilities (statistics, formatting)
```

## How It Works

1. **Create an account** - Sign up with email and password
2. **Create task types** - Add the tasks you want to track (no limit)
3. **Start a timer** - Tap a task and hit Start
4. **Work on your task** - Do your thing (app will gently remind you to stop)
5. **Stop when done** - Hit Stop and celebrate with a cat! 🐱
6. **See your patterns** - View median, min, and max times for each task
7. **Repeat** - Keep tracking and building awareness over time

The app celebrates *every* completion, regardless of how long it took. The goal is awareness, not performance.

## Database Schema

- **task_types** - Custom task categories
- **task_sessions** - Individual timer sessions with start/end times

All data is secured with Row-Level Security (RLS) - users only see their own data.

## Troubleshooting

**"Failed to fetch" error when signing up?**
- Make sure your `.env` file has the correct Supabase credentials
- Check that you copied the *entire* URL and key (sometimes they get cut off)

**Database tables don't exist?**
- Run the SQL from `schema.sql` in your Supabase SQL Editor
- Make sure the query executed without errors

**App won't load in Expo Go?**
- Try restarting: `npx expo start --clear`
- Make sure your phone is on the same WiFi as your computer

**Need help?**
- Check the Supabase docs: https://supabase.com/docs
- Expo documentation: https://docs.expo.dev

## What's Next?

Task Cats is fully functional and ready to use! Here are some ideas for future enhancements:

- Weekly/monthly statistics summaries
- Export your data as CSV
- Task categories and tags
- Reminders and notifications
- Dark mode
- Multiple timers at once

## Building for Production

When you're ready to release on the App Store or Google Play, see the Expo documentation on [building apps with EAS](https://docs.expo.dev/build/introduction/).

## Privacy

All your data is stored in your Supabase database with row-level security enabled. Only you can access your own tasks and statistics. No data is sold or shared.

## License

This project is open source and available for personal use.
