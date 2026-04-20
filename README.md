# GitHub Activity CLI

A simple command-line tool to fetch and display a GitHub user's recent activity using the GitHub API.

---

## 🚀 Features

- Fetches recent public events of a GitHub user
- Displays readable activity in terminal
- Supports major GitHub event types:
    - PushEvent
    - WatchEvent (stars)
    - IssuesEvent
    - PullRequestEvent
    - ForkEvent
- Built without external HTTP libraries (uses Node.js `https` module)
- Clean layered architecture (API → Service → Formatter → CLI)

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/kovalykvadym/github-activity-cli.git
cd github-activity-cli
```

Install dependencies (none required for now):

```bash
npm install
```

Make CLI globally available:

```bash
npm link
```

## 🧑‍💻 Usage

Run the CLI:

```bash
github-activity <username>
```

Example:

```bash
github-activity kamranahmedse
```

## 📤 Example Output

```text
- Pushed 3 commits kamranahmedse/developer-roadmap
- Starred repository kamranahmedse/diffity
- Opened an issue kamranahmedse/slim
- Closed a pull request kamranahmedse/project-x
```

## 🏗️ Project Structure

```text
github-activity-cli/
│
├── index.js
├── src/
│   ├── cli.js
│   ├── api/
│   │   └── githubClient.js
│   ├── services/
│   │   └── activityService.js
│   ├── formatters/
│   │   └── activityFormatter.js
```

## 🔧 Architecture

The project follows a layered architecture:

```text
GitHub API → githubClient
            ↓
        activityService (transform data)
            ↓
     activityFormatter (format output)
            ↓
          CLI output
```

## ⚠️ Limitations

- Uses only public GitHub events
- No authentication (rate-limited by GitHub API)
- May include duplicate or noisy events
- Does not cache results

## 🧠 Learning Goals

This project helps you practice:

- Node.js HTTP module (https)
- Working with REST APIs
- Stream handling in Node.js
- CLI application design
- Separation of concerns (architecture layering)
