# Quiz App

A simple React quiz application that lets users log in, choose between local or API questions, and track their score and progress.

## Features

- User login (email only)
- Select question source: Open Trivia DB API or local JSON
- Multiple choice questions
- Progress bar and timer for each question
- Score and results review after quiz
- Responsive, modern UI

## Project Structure

```
index.html
package.json
public/
  questions.json
src/
  App.jsx
  main.jsx
  styles.css
  api/
    opentdb.js
  components/
    Option.jsx
    ProgressBar.jsx
  context/
    QuizProvider.jsx
  pages/
    Login.jsx
    Quiz.jsx
    Results.jsx
    Score.jsx
```

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm

### Installation

```sh
npm install
```

### Running in Development

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```sh
npm run build
```

### Preview Production Build

```sh
npm run preview
```

## Customizing Questions

Edit [`public/questions.json`](public/questions.json) to add or modify local quiz questions.

## License

MIT