## Problem Description

Implement a function with the following interface:

```typescript
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

**Given:**
- `collection_1`: sorted from min to max (ascending)
- `collection_2`: sorted from max to min (descending)
- `collection_3`: sorted from min to max (ascending)

**Returns:**
- A sorted array in ascending order containing all elements from the three collections

**Constraints:**
- No sort function is allowed

## Algorithm

The implementation uses a **three-way merge algorithm**:

1. Initialize three pointers:
   - `i` for `collection_1` (starts at 0)
   - `j` for `collection_2` (starts at the last index, since it's descending)
   - `k` for `collection_3` (starts at 0)

2. In each iteration:
   - Compare the current elements from all three arrays
   - Pick the smallest value and add it to the result
   - Move the corresponding pointer forward

3. Continue until all elements are processed

**Time Complexity:** O(n + m + p) where n, m, p are the lengths of the three arrays  
**Space Complexity:** O(n + m + p) for the result array

## Project Structure

```
primo-pre-test-25122025/
├── src/
│   ├── merge.ts          # Main merge function implementation
│   ├── merge.test.ts     # Unit tests
│   └── index.ts          # Export entry point
├── dist/                 # Compiled JavaScript output (generated)
├── coverage/             # Test coverage reports (generated)
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── jest.config.js        # Jest test configuration
└── README.md            # This file
```

## Setup Instructions

### Prerequisites

- **Node.js** (version 16 or higher recommended)
- **npm** (comes with Node.js)

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd primo-pre-test-25122025
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## How to Run

### Build the Project

Compile TypeScript to JavaScript:

```bash
npm run build
```

This will generate compiled files in the `dist/` directory.

### Run Unit Tests

Execute all tests:

```bash
npm test
```

Run tests in watch mode (auto-rerun on file changes):

```bash
npm run test:watch
```

Generate test coverage report:

```bash
npm run test:coverage
```

The coverage report will be generated in the `coverage/` directory. Open `coverage/index.html` in a browser to view detailed coverage.

### Use the Function

After building, you can import and use the function in your code:

```typescript
import { merge } from './dist/index';

const collection_1 = [1, 3, 5, 7];
const collection_2 = [8, 6, 4, 2];
const collection_3 = [0, 9, 10];

const result = merge(collection_1, collection_2, collection_3);
console.log(result); // [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

## Example Usage

```typescript
// Example 1: Basic merge
merge([1, 3, 5], [6, 4, 2], [0, 7]);
// Result: [0, 1, 2, 3, 4, 5, 6, 7]

// Example 2: With duplicates
merge([1, 2, 3], [3, 2, 1], [2, 3, 4]);
// Result: [1, 1, 2, 2, 2, 3, 3, 3, 4]

// Example 3: With negative numbers
merge([-5, -2, 0], [3, 1, -1], [-3, 2]);
// Result: [-5, -3, -2, -1, 0, 1, 2, 3]

// Example 4: Empty arrays
merge([], [], []);
// Result: []
```

## Test Coverage

The project includes comprehensive unit tests covering:

- ✅ Basic merge of three non-empty arrays
- ✅ Empty arrays (all empty or individual arrays empty)
- ✅ Arrays with duplicate values
- ✅ Arrays with negative numbers
- ✅ Single element arrays
- ✅ Large arrays
- ✅ Arrays with identical values

## Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run build` | Compile TypeScript to JavaScript |
| `npm test` | Run all unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |

## Technologies Used

- **TypeScript** 5.3.3 - Type-safe JavaScript
- **Jest** 29.7.0 - Testing framework
- **ts-jest** 29.1.1 - TypeScript preprocessor for Jest

