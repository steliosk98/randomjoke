# RandomJoke
<div align="center">

**[🌐 Live Website](https://steliosk98.github.io/randomjoke/)**

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-success?style=for-the-badge&logo=github)](https://steliosk98.github.io/randomjoke/)

</div>
A minimalist, static random joke generator built with vanilla HTML, CSS, and JavaScript and powered by the public JokeAPI.

This project was originally implemented as a WordPress plugin, but has been simplified and rebuilt as a lightweight GitHub Pages site with zero backend dependencies.

## ✨ Features

- 🎭 Random jokes fetched from JokeAPI
- 🏷️ Category-based joke filtering
- ⚡ Fast, static, client-side only
- 📱 Responsive, mobile-friendly layout
- 🎨 Clean, dark, minimalist design
- 🚫 No frameworks, no build tools, no dependencies

## 🧠 How It Works

The site makes client-side `fetch()` requests to:

```
https://v2.jokeapi.dev
```

Jokes are retrieved dynamically based on the selected category and rendered directly in the browser.

Because everything runs client-side, the site can be hosted anywhere — including GitHub Pages.

## 📁 Project Structure

```
/
├── index.html   # Main markup
├── style.css    # Styling
├── script.js    # Joke fetching logic
└── README.md
```


## 🌍 API Notes

- Powered by [JokeAPI](https://jokeapi.dev/)
- English jokes by default
- Category filtering supported
- Optional `safe-mode` can be enabled in `script.js`

## 🔒 Privacy

This site:
- Uses no cookies
- Stores no personal data
- Makes requests only to JokeAPI

## 🛠️ Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages
