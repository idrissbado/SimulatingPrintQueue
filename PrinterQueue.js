/**
 * PrinterQueue: Simulates a printer job queue using FIFO
 */
const Queue = require('./Queue');

class PrintJob {
    constructor(name, pages) {
        this.name = name;
        this.pages = pages;
        this.timestamp = new Date();
    }
}

class PrinterQueue {
    constructor() {
        this.queue = new Queue();
        this.history = [];
    }
    addJob(name, pages) {
        const job = new PrintJob(name, pages);
        this.queue.enqueue(job);
        console.log(`Added job: ${name} (${pages} pages)`);
    }
    processJob() {
        if (this.queue.isEmpty()) {
            console.log('No jobs to process.');
            return;
        }
        const job = this.queue.dequeue();
        this.history.push(job);
        console.log(`Processing job: ${job.name} (${job.pages} pages)`);
    }
    printQueue() {
        const jobs = this.queue.toArray();
        if (jobs.length === 0) {
            console.log('Queue is empty.');
            return;
        }
        console.log('Current print queue:');
        jobs.forEach((job, i) => {
            console.log(`${i + 1}. ${job.name} (${job.pages} pages) - Added at ${job.timestamp.toLocaleTimeString()}`);
        });
    }
    printHistory() {
        if (this.history.length === 0) {
            console.log('No jobs have been processed yet.');
            return;
        }
        console.log('Processed jobs:');
        this.history.forEach((job, i) => {
            console.log(`${i + 1}. ${job.name} (${job.pages} pages) - Added at ${job.timestamp.toLocaleTimeString()}`);
        });
    }
}

module.exports = PrinterQueue;
