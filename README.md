# hello-ai-engineering

A tiny repository with two "Hello World" scripts — one in Python and one in JavaScript — used as a starter exercise for AI engineering.

## Scripts

- `hello.py` — Python Hello World
- `hello.js` — JavaScript (Node.js) Hello World

## How to run

### Python

```bash
python3 hello.py
```

### JavaScript

```bash
node hello.js
```

## Personal flare

Instead of a plain "Hello, World!", each script detects the current time, greets you with "Good morning/afternoon/evening", and then introduces me with a short note about where I live and the work I do, and links to my personal website ([mingjerlee.com](https://www.mingjerlee.com/)), so the greeting feels personal rather than generic.

## Running on GitHub Codespaces

This repo includes a `.devcontainer/devcontainer.json` that preinstalls Python 3.12 and Node.js 20, so you can run both scripts in the cloud without installing anything locally.

### 1. Open a Codespace

From the repository page on GitHub:

1. Click the green **`< > Code`** button.
2. Select the **Codespaces** tab.
3. Click **Create codespace on main**.

Or open it directly with this URL:

```
https://codespaces.new/mingjerli/hello-ai-engineering
```

A browser-based VS Code launches and builds the dev container the first time (about a minute or two).

### 2. Run the scripts

Once the Codespace is ready, open a terminal (**Terminal → New Terminal**, or `` Ctrl+` ``) and run:

```bash
python3 hello.py
node hello.js
```

You should see the time-of-day greeting from each script. No setup is needed — Python and Node.js are already installed by the dev container.
