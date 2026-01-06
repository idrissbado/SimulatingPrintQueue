// Demo for Printer Queue Simulation
const PrinterQueue = require('./PrinterQueue');

const pq = new PrinterQueue();

// Add jobs
pq.addJob('Alice', 5);
pq.addJob('Bob', 2);
pq.addJob('Charlie', 10);
pq.addJob('Diana', 3);

console.log('\n--- Print Queue ---');
pq.printQueue();

// Process jobs
console.log('\n--- Processing Jobs ---');
pq.processJob();
pq.processJob();

console.log('\n--- Print Queue After Processing ---');
pq.printQueue();

console.log('\n--- Print History ---');
pq.printHistory();
