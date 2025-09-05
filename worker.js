// Web Worker for executing JavaScript code and returning simple output
let consoleOutput = [];

// Override console methods to capture output
const originalConsole = {
    log: console.log,
    error: console.error,
    warn: console.warn,
    info: console.info
};

console.log = (...args) => {
    consoleOutput.push(args.map(arg => String(arg)).join(' '));
    originalConsole.log(...args);
};

console.error = (...args) => {
    consoleOutput.push(args.map(arg => String(arg)).join(' '));
    originalConsole.error(...args);
};

console.warn = (...args) => {
    consoleOutput.push(args.map(arg => String(arg)).join(' '));
    originalConsole.warn(...args);
};

console.info = (...args) => {
    consoleOutput.push(args.map(arg => String(arg)).join(' '));
    originalConsole.info(...args);
};

// Listen for messages from main thread
self.addEventListener('message', function(e) {
    const code = e.data.code || e.data;
    
    // Reset console output for this execution
    consoleOutput = [];
    
    try {
        // Execute the code
        const result = eval(code);
        
        // Return simple output - just the result or console output
        let output;
        if (result !== undefined) {
            output = String(result);
        } else if (consoleOutput.length > 0) {
            output = consoleOutput.join('\n');
        } else {
            output = 'undefined';
        }
        
        // Send back simple string/number output
        self.postMessage({
            type: 'result',
            data: output
        });
    } catch (error) {
        // Send back error as string
        self.postMessage({
            type: 'error',
            data: error.message
        });
    }
});