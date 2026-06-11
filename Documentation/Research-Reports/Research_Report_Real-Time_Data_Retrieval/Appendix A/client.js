const axios = require('axios');
const WebSocket = require('ws');
const fs = require('fs');


let EventSource;
const ES_Module = require('eventsource');

if (typeof ES_Module === 'function') {
    EventSource = ES_Module;
} else if (ES_Module.EventSource) {
    EventSource = ES_Module.EventSource;
} else if (ES_Module.default) {
    EventSource = ES_Module.default;
} else {
    // Final fallback for high-version compatibility
    EventSource = ES_Module;
}


const SERVER_URL = 'http://server:3000';
const WS_URL = 'ws://server:3001';

// Comment out certain experiments if you want to run only specific experiments.
const experiments = [
    { id: 1, genInterval: 200, duration: 60000, clients: 1 },
    { id: 2, genInterval: 500, duration: 150000, clients: 1 },
    { id: 3, genInterval: 1000, duration: 300000, clients: 1 },
    { id: 4, genInterval: 5000, duration: 1500000, clients: 1 },
    { id: 5, genInterval: 500, duration: 150000, clients: 10 }
];

async function logResult(expNum, technique, data, stats, clientID = 1) {
    const logPath = `./logs/Experiment_${expNum}_${technique}.txt`;
    const latency = Date.now() - data.timestamp;
    
    if (!fs.existsSync(logPath)) {
        const header = "ClientID,Sequence,Time_Generated,Time_Received,Latency_ms,CPU_Percent,Mem_RSS_MB,Mem_Heap_MB,Mem_External_MB\n";
        fs.writeFileSync(logPath, header);
    }

    const row = [
        clientID,
        data.id,
        data.timestamp,
        Date.now(),
        latency,
        stats.cpu,
        stats.memRss,
        stats.memHeap,
        stats.memExternal
    ].join(",");

    fs.appendFileSync(logPath, row + "\n");
}

async function runExperiment(config) {
    console.log(`Starting Experiment ${config.id}...`);
    await axios.post(`${SERVER_URL}/start-experiment`, { interval: config.genInterval });

    // comment out specific techniques if you want to only run certain techniques.
    const techniques = ['polling', 'sse', 'websocket'];

    for (const tech of techniques) {
        console.log(`  Testing technique: ${tech}`);
        const promises = [];

        for (let i = 1; i <= config.clients; i++) {
            const currentClientID = i;
            promises.push(new Promise((resolve) => {
                if (tech === 'polling') {
                    const int = setInterval(async () => {
                        try {
                            const res = await axios.get(`${SERVER_URL}/poll`);
                            const stats = (await axios.get(`${SERVER_URL}/stats`)).data;
                            logResult(config.id, tech, res.data, stats, currentClientID);
                        } catch (e) {console.error(`Client ${currentClientID} error:`, e.message);}
                    }, 1000);
                    setTimeout(() => { clearInterval(int); resolve(); }, config.duration);
                } 
                else if (tech === 'sse') {
                    const es = new EventSource(`${SERVER_URL}/sse`);
                    es.onmessage = async (e) => {
                        try {
                            const stats = (await axios.get(`${SERVER_URL}/stats`)).data;
                            logResult(config.id, tech, JSON.parse(e.data), stats, currentClientID);
                        } catch (err) {console.error(`Client ${currentClientID} error:`, e.message);}
                    };
                    setTimeout(() => { es.close(); resolve(); }, config.duration);
                } 
                else if (tech === 'websocket') {
                    const ws = new WebSocket(WS_URL);
                    ws.on('message', async (data) => {
                        try {
                            const stats = (await axios.get(`${SERVER_URL}/stats`)).data;
                            logResult(config.id, tech, JSON.parse(data), stats, currentClientID);
                        } catch (err) {console.error(`Client ${currentClientID} error:`, e.message);}
                    });
                    setTimeout(() => { ws.terminate(); resolve(); }, config.duration);
                }
            }));
        }
        await Promise.all(promises);
        console.log(`  Finished technique: ${tech}`);
    }
}

async function waitAndStart() {
    console.log("Waiting for server to be ready...");
    let ready = false;
    while (!ready) {
        try {
            // Try to ping the server stats endpoint
            await axios.get(`${SERVER_URL}/stats`);
            ready = true;
            console.log("Server is ready! Starting experiments...");
        } catch (e) {
            console.log("Server not reachable yet, retrying in 2 seconds...");
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }
}

(async () => {
    if (!fs.existsSync('./logs')) fs.mkdirSync('./logs');
    await waitAndStart();   
    for (const exp of experiments) {
        await runExperiment(exp);
    }
    console.log("All experiments completed.");
})();