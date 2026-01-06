# Simulating Print Queue (FIFO)

[![Node](https://img.shields.io/badge/Node-18%2B-43853d?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Queue](https://img.shields.io/badge/Data%20Structure-Queue-blue)](#)
[![Printer](https://img.shields.io/badge/Simulation-Printer%20Queue-green)](#)

## What You're Aiming For
Simulate a shared office printer queue using a FIFO queue. Add, process, and track print jobs in order.

---

## Features
- **FIFO Queue:** Print jobs processed in order received
- **Add Jobs:** Name and number of pages
- **Process Jobs:** One by one, in order
- **Print Queue:** See current jobs
- **Print History:** Track completed jobs
- **Timestamps:** See when jobs were added

## Usage
```bash
node demo.js
```

## Example Output
```
Added job: Alice (5 pages)
Added job: Bob (2 pages)
Added job: Charlie (10 pages)
Added job: Diana (3 pages)

--- Print Queue ---
Current print queue:
1. Alice (5 pages) - Added at 10:00:01 AM
2. Bob (2 pages) - Added at 10:00:02 AM
3. Charlie (10 pages) - Added at 10:00:03 AM
4. Diana (3 pages) - Added at 10:00:04 AM

--- Processing Jobs ---
Processing job: Alice (5 pages)
Processing job: Bob (2 pages)

--- Print Queue After Processing ---
Current print queue:
1. Charlie (10 pages) - Added at 10:00:03 AM
2. Diana (3 pages) - Added at 10:00:04 AM

--- Print History ---
Processed jobs:
1. Alice (5 pages) - Added at 10:00:01 AM
2. Bob (2 pages) - Added at 10:00:02 AM
```

## Files
- `Queue.js`: FIFO queue implementation
- `PrinterQueue.js`: Printer queue logic
- `demo.js`: Demo and test harness

---

*Run demo.js to simulate your office print queue!*