# RSS Feed Engine

A modular RSS aggregation backend built with Node.js and Express.

This project fetches RSS/XML feeds from multiple sources, parses and normalizes feed data, removes duplicate articles, caches responses, and exposes clean REST API endpoints for feed aggregation and previewing.

---

## Features

* Aggregate multiple RSS feeds
* Parse XML feeds into structured JSON
* Normalize inconsistent feed data
* Remove duplicate articles
* In-memory caching
* Feed category filtering
* Dynamic RSS feed previewing
* REST API architecture
* Modular backend structure
* Jest unit testing

---

## Tech Stack

* Node.js
* Express
* RSS Parser
* Jest

---

## Project Structure

rss-feed-engine/
│
├── src/
│   ├── cache/
│   ├── core/
│   ├── routes/
│   ├── sources/
│   ├── app.js
│   └── server.js
│
├── tests/
│
├── package.json
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/rss-feed-engine.git
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

---

## API Endpoints

### Get Aggregated Feeds

```http
GET /api/feeds
```

Example:

```http
GET /api/feeds?limit=10
```

### Filter By Category

```http
GET /api/feeds?category=tech
```

### Get Feed Sources

```http
GET /api/feeds/sources
```

### Preview Any RSS Feed

```http
POST /api/feeds/preview
```

Request Body:

```json
{
  "url": "https://techcrunch.com/feed/"
}
```

---

## Example Response

```json
{
  "success": true,
  "count": 10,
  "feeds": [
    {
      "title": "TechCrunch",
      "category": "tech"
    }
  ],
  "items": [
    {
      "title": "Example Article",
      "link": "https://example.com/article",
      "publishedAt": "2026-05-28T10:00:00Z"
    }
  ]
}
```

---

## Running Tests

```bash
npm test
```

---


## License

MIT
