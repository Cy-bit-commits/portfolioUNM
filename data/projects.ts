export type Project = {
  id: string;
  title: string;
  year: string;
  vibeBadge: string;
  summary: string;
  details: string;
  image: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    id: "pharmacy-ez",
    title: "Pharmacy EZ",
    year: "2024",
    vibeBadge: "Experiment",
    summary: "Online medicine ordering app.",
    details:
      "Built as a fast storefront prototype with React, Vite, and Tailwind CSS to browse medicines and place orders.",
    image: "/projects/pharmacy-ez.png",
    stack: ["React.js", "Vite", "Tailwind CSS"],
    liveUrl: "https://pharmacy-ez-xoxi.vercel.app/",
    repoUrl: "https://github.com/Cy-bit-commits/LearnABM",
  },
  {
    id: "qr-scanner",
    title: "QrScanner",
    year: "2020",
    vibeBadge: "Experiment",
    summary: "Browser-based QR code scanner.",
    details:
      "Early browser-based QR scanning utility designed for quick code reading without installing a native app.",
    image: "/projects/qr-scanner.png",
    stack: ["React.js", "Vite", "Tailwind CSS"],
    liveUrl: "https://cy-bit-commits.github.io/QrScanner/",
    repoUrl: "https://github.com/Cy-bit-commits/QrScanner",
  },
  {
    id: "weather-app",
    title: "Weather App",
    year: "2025",
    vibeBadge: "Archive",
    summary: "Live weather and conditions.",
    details:
      "Pulls live weather conditions from an external API and presents key forecast info in a clean interface.",
    image: "/projects/weather-app.png",
    stack: ["React.js", "Vite", "Tailwind CSS"],
    liveUrl: "https://cy-bit-commits.github.io/WeatherApp/",
    repoUrl: "https://github.com/Cy-bit-commits/WeatherApp",
  },
  {
    id: "cookie-click",
    title: "Cookie Click",
    year: "2024",
    vibeBadge: "Experiment",
    summary: "A simple cookie clicker game.",
    details:
      "Interactive clicker mini-game built with vanilla HTML, CSS, and JavaScript to practice state and DOM updates.",
    image: "/projects/cookie-click.png",
    stack: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://cy-bit-commits.github.io/CookieClick/",
    repoUrl: "https://github.com/Cy-bit-commits/CookieClick",
  },
  {
    id: "pang-ginoo",
    title: "PangGinoo",
    year: "2024",
    vibeBadge: "Experiment",
    summary: "Daily Bible verse generator.",
    details:
      "Fetches and displays scripture passages dynamically from the Bible API with a simple reading layout.",
    image: "/projects/pang-ginoo.png",
    stack: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://cy-bit-commits.github.io/PangGinooo/",
    repoUrl: "https://github.com/Cy-bit-commits/PangGinooo",
  },
  {
    id: "pagkain",
    title: "Pagkain",
    year: "2024",
    vibeBadge: "Experiment",
    summary: "Recipe finder with API search.",
    details:
      "Lets users search dishes and view recipe results fetched from an external food/recipe API.",
    image: "/projects/pagkain.png",
    stack: ["React.js", "Vite", "Tailwind CSS"],
    liveUrl: "https://cy-bit-commits.github.io/pagkain/",
    repoUrl: "https://github.com/Cy-bit-commits/pagkain",
  },
  {
    id: "calculator",
    title: "Calculator",
    year: "2024",
    vibeBadge: "Experiment",
    summary: "Simple browser calculator.",
    details:
      "Handles basic arithmetic operations with clean button controls and keyboard-friendly input logic.",
    image: "/projects/calculator.png",
    stack: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://cy-bit-commits.github.io/Calcualtor/",
    repoUrl: "https://github.com/Cy-bit-commits/Calcualtor",
  },
];