# Web Worker Code Executor

A simple web application that executes JavaScript code in a **sandboxed iframe** with a **dynamically loaded web worker**.

## Features

- ✅ **Sandboxed Execution** - Code runs in an iframe with `sandbox="allow-scripts"` (no same-origin access)
- ✅ **Dynamic Worker Loading** - Web worker is created from blob URL (no external file dependencies)
- ✅ **Cross-Origin Safe** - Handles worker loading as discussed in [this StackOverflow thread](https://stackoverflow.com/questions/21913673/execute-web-worker-from-different-origin)
- ✅ **Simple Output** - Returns strings/numbers/console output
- ✅ **Error Handling** - Catches and displays errors safely
- ✅ **No Dependencies** - Pure HTML/JS implementation

## Architecture

```
Parent Window → postMessage → Sandboxed Iframe → Blob Worker → Execute Code → Return String → Iframe → postMessage → Parent
```

### Security Features

- **Sandboxed iframe** without `allow-same-origin` - prevents access to parent's origin
- **Dynamic worker creation** - worker code embedded as blob URL, no external file loading
- **Isolated execution** - code runs completely isolated from main application context

## Quick Start

1. **Start the server:**
   ```bash
   npm start
   ```

2. **Open your browser:**
   ```
   http://localhost:3000
   ```

3. **Enter JavaScript code and click "Execute"**

## Example Code

```javascript
// Simple return value
return 2 + 2;

// Console output
console.log('Hello from sandboxed worker!');

// Variables and operations
let arr = [1, 2, 3, 4, 5];
return arr.reduce((a, b) => a + b, 0);

// Error handling
throw new Error('This error will be caught and displayed');
```

## Files

- `index.html` - Main UI for code input and results
- `worker-iframe.html` - Sandboxed iframe that creates and manages the blob worker
- `server.js` - Simple HTTP server
- `worker.js` - *(Not used anymore - worker code is now embedded in iframe)*

## How It Works

1. User enters JavaScript code in the main UI
2. Code is sent via `postMessage` to a sandboxed iframe
3. Iframe creates a web worker from a blob URL containing the worker code
4. Worker executes the code in complete isolation
5. Results are returned as simple strings back through the message chain
6. Output is displayed in the main UI

The sandboxed iframe has no access to the same origin, providing strong isolation while still allowing the necessary postMessage communication for code execution.