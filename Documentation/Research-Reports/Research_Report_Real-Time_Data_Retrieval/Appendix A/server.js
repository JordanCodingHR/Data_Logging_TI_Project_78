const express = require('express');
const { WebSocketServer } = require('ws');
const pidusage = require('pidusage');
const fs = require('fs');
const EventEmitter = require('events');

const app = express();
const dataEmitter = new EventEmitter();
const PORT = 3000;
const WS_PORT = 3001;

let currentData = { id: 0, content: "", timestamp: 0 };
let clientsCount = 0;

let lastCpuUsage = process.cpuUsage();
let lastTime = Date.now();

// Generate 200 character string
const generatePayload = (id) => {
    const base = `ID:${id}_`;
    return base + "X".repeat(200 - base.length);
};

app.get('/stats', (req, res) => {
    const currentCpuUsage = process.cpuUsage(lastCpuUsage);
    const currentTime = Date.now();
    
    const timeDiffMs = currentTime - lastTime || 1; // Avoid division by zero
    const cpuTotal = (currentCpuUsage.user + currentCpuUsage.system) / 1000; 
    const cpuPercent = (cpuTotal / timeDiffMs) * 100;

    lastCpuUsage = process.cpuUsage();
    lastTime = currentTime;

    const mem = process.memoryUsage();

    res.json({
        cpu: cpuPercent.toFixed(2),
        memRss: (mem.rss / 1024 / 1024).toFixed(2),
        memHeap: (mem.heapUsed / 1024 / 1024).toFixed(2),
        memExternal: (mem.external / 1024 / 1024).toFixed(2)
    });
});

// Update data based on interval
app.post('/start-experiment', express.json(), (req, res) => {
    const { interval } = req.body;
    let id = 0;
    if (global.dataInterval) clearInterval(global.dataInterval);
    
    global.dataInterval = setInterval(() => {
        id++;
        currentData = { 
            id, 
            content: generatePayload(id), 
            timestamp: Date.now() 
        };
        // Trigger the broadcast!
        dataEmitter.emit('newData', currentData);
    }, interval);
    res.sendStatus(200);
});

// POLLING ENDPOINT
app.get('/poll', (req, res) => {
    res.json(currentData);
});

// SSE ENDPOINT
app.get('/sse', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    
    const onData = (data) => {
        res.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    dataEmitter.on('newData', onData);
    req.on('close', () => dataEmitter.removeListener('newData', onData));
});

// WEBSOCKET SERVER
const wss = new WebSocketServer({ port: WS_PORT });
wss.on('connection', (ws) => {
    const onData = (data) => {
        if (ws.readyState === 1) ws.send(JSON.stringify(data));
    };

    dataEmitter.on('newData', onData);
    ws.on('close', () => dataEmitter.removeListener('newData', onData));
});

app.get('/stats', (req, res) => {
    const currentCpuUsage = process.cpuUsage();
    const currentTime = Date.now();
    const cpuDiff = process.cpuUsage(lastCpuUsage);
    const timeDiffMs = currentTime - lastTime;
    lastCpuUsage = currentCpuUsage;
    lastTime = currentTime;
    const cpuPercent =
        ((cpuDiff.user + cpuDiff.system) / 1000) / timeDiffMs * 100;
    const mem = process.memoryUsage();
    res.json({
        cpu: cpuPercent.toFixed(2),
        memRss: (mem.rss / 1024 / 1024).toFixed(2),
        memHeap: (mem.heapUsed / 1024 / 1024).toFixed(2),
        memExternal: (mem.external / 1024 / 1024).toFixed(2)
    });
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));