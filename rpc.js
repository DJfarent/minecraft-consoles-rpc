import { Client } from "@xhayper/discord-rpc";

const psList = (...args) => import("ps-list").then(m => m.default(...args));

const clientId = "1485800025203408939";

const rpc = new Client({ clientId });

let startTimestamp = null;
let rpcActive = false;

async function checkGame() {
    const processes = await psList();

    const gameRunning = processes.some(p =>
        p.name.toLowerCase().includes("minecraft.client")
    );

    if (gameRunning) {
        if (!rpcActive) {
            startTimestamp = Date.now();
            rpcActive = true;
            console.log("Game detected");
        }

        rpc.user?.setActivity({
            details: "Playing Minecraft Console Edition",
            state: "In Game",
            startTimestamp,
            largeImageKey: "minecraft",
            largeImageText: "Legacy Console Edition",
            buttons: [
                {
                    label: "GitHub",
                    url: "https://github.com/smartcmd/MinecraftConsoles"
                }
            ]
        });

    } else {
        if (rpcActive) console.log("Game closed");

        rpc.user?.clearActivity();
        rpcActive = false;
        startTimestamp = null;
    }
}

async function start() {
    await rpc.login();
    console.log("RPC connected");

    setInterval(checkGame, 5000);
}

start();