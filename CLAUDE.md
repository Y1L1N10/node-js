# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Node.js learning project for JavaScript fundamentals. Modular structure with focused examples for each concept.

## Commands

```bash
# Run all examples
npm start

# Development mode with auto-reload
npm run dev

# Individual modules
npm run arrays      # Array operations
npm run objects     # Object operations  
npm run functions   # Function examples
npm run classes     # Class examples
npm run file-demo   # File operations
npm run dom         # DOM manipulation (opens in browser)
```

## Project Structure

```
src/
├── index.js              # Main entry point
├── file-operations.mjs   # File system operations
└── examples/
    ├── arrays.js        # Array methods and operations
    ├── objects.js       # Object manipulation
    ├── functions.js     # Function patterns
    ├── classes.js       # ES6 classes and inheritance
    ├── dom.js           # DOM manipulation examples
    └── dom.html         # HTML page for DOM demonstrations
```

## Module Details

- **arrays.js** - Array operations (concat, slice, sort, forEach, map, filter, reduce)
- **objects.js** - Object destructuring, spread operator, dynamic properties
- **functions.js** - Function declarations, arrow functions, default parameters, currying
- **classes.js** - ES6 classes, inheritance, static methods
- **file-operations.mjs** - ES modules, async file reading, JSON handling
- **dom.js** - DOM manipulation (element selection, content modification, events)

## Development Guidelines

- Use ES module syntax (configured via "type": "module")
- Add new examples to appropriate module files
- Maintain Chinese comments for learning purposes
- Test with npm run scripts before committing
- No runtime dependencies - use built-in Node.js modules only