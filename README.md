# Page Pulse 🔍

A web tool that audits any URL and returns a detailed report covering HTTP status, response time, SEO metadata, accessibility metrics, and more.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/DevgeekSo/PagePulse.git
cd PagePulse

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in your browser
# → http://localhost:3000
```

### Production

```bash
npm start
```

The server runs on port `3000` by default. Set the `PORT` environment variable to change it:

```bash
PORT=8080 npm start
```

---

## 📡 API Contract

### `POST /api/audit`

Audits a given URL and returns a structured page report.

#### Request

```json
{
  "url": "https://example.com"
}
```

| Field | Type   | Required | Description                        |
|-------|--------|----------|------------------------------------|
| `url` | string | ✅       | A valid `http://` or `https://` URL |

#### Success Response (`200 OK`)

```json
{
  "success": true,
  "data": {
    "url": "https://example.com",
    "httpStatus": 200,
    "responseTime": 342,
    "title": "Example Domain",
    "metaDescription": null,
    "h1Count": 1,
    "h1Tags": ["Example Domain"],
    "totalImages": 0,
    "imagesMissingAlt": 0,
    "wordCount": 28,
    "auditedAt": "2025-01-15T10:30:00.000Z"
  }
}
```

| Field              | Type     | Description                                              |
|--------------------|----------|----------------------------------------------------------|
| `url`              | string   | The audited URL                                          |
| `httpStatus`       | number   | HTTP status code of the response                         |
| `responseTime`     | number   | Time to first byte in milliseconds                       |
| `title`            | string?  | Content of the `<title>` tag, or `null`                  |
| `metaDescription`  | string?  | Content of the meta description tag, or `null`           |
| `h1Count`          | number   | Number of `<h1>` elements on the page                    |
| `h1Tags`           | string[] | Text content of each `<h1>` element                      |
| `totalImages`      | number   | Total number of `<img>` elements                         |
| `imagesMissingAlt` | number   | Count of `<img>` elements missing or having empty `alt`  |
| `wordCount`        | number   | Approximate word count of visible text (excludes scripts/styles) |
| `auditedAt`        | string   | ISO 8601 timestamp of the audit                          |

#### Error Responses

| Status | Condition                  | Example Error Message                                      |
|--------|----------------------------|------------------------------------------------------------|
| `400`  | Invalid or missing URL     | `"Invalid URL format. Please provide a valid http or https URL."` |
| `422`  | Non-HTML content type      | `"The URL does not return an HTML page. Received content type: application/pdf"` |
| `502`  | Unreachable / DNS failure  | `"Could not reach the URL. Please check the address and try again."` |
| `504`  | Request timeout (>10s)     | `"The request timed out. The page took too long to respond."` |

---

## 🧪 Running Tests

```bash
npm test
```

Tests include:
- **Unit tests** for the HTML parsing logic (happy path + edge cases)
- **Integration tests** for the API endpoint (validation, error handling, real URL audit)

---

## 🏗️ Design Decisions

### 1. Cheerio over Puppeteer for HTML Parsing

**Decision:** Use Cheerio (a lightweight jQuery-like library) instead of Puppeteer (headless browser).

**Reasoning:** Cheerio parses raw HTML strings without launching a browser process. This makes audits complete in ~200-500ms instead of 2-5 seconds. It also drastically reduces memory usage and simplifies deployment (no Chrome binary needed). The trade-off is that JavaScript-rendered content won't be visible, but for a URL auditing tool focused on SEO metadata and HTML structure, the server-rendered HTML is exactly what we need — it's what search engine crawlers see too.

### 2. Separated Parsing Logic from HTTP Layer

**Decision:** The `parseHtml()` function is a pure function that takes an HTML string and returns a report. It lives in `src/services/auditor.js`, separate from the Express route.

**Reasoning:** This separation makes the core logic independently testable without mocking HTTP requests. Unit tests can pass raw HTML strings directly, making them fast, deterministic, and reliable. It also follows the Single Responsibility Principle — the route handles HTTP concerns, while the service handles business logic.

### 3. Comprehensive Error Classification

**Decision:** Map different failure modes to specific HTTP status codes (400, 422, 502, 504) with descriptive messages, rather than returning a generic 500 for all errors.

**Reasoning:** Different errors require different user actions. A 400 (bad input) tells the user to fix their URL. A 504 (timeout) suggests the target server is slow. A 422 (non-HTML) means the URL works but isn't a webpage. This granularity helps both the frontend display appropriate messages and any API consumers handle errors programmatically. It also prevents the tool from crashing on edge cases.

---

## 📁 Project Structure

```
page-pulse/
├── server.js                  # Express entry point
├── package.json
├── README.md
├── public/                    # Static frontend
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
├── src/
│   ├── routes/audit.js        # POST /api/audit route
│   ├── services/auditor.js    # Core auditing & parsing logic
│   └── utils/validateUrl.js   # URL validation utility
└── tests/
    ├── auditor.test.js        # Unit tests for parsing logic
    └── api.test.js            # Integration tests for API
```

---

## 📄 License

MIT

---

<p align="center">
  Built for <a href="https://digitalherosco.com">Digital Heroes Training Task</a>
</p>
