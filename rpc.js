const RPC = require("discord-rpc");

const psList = (...args) => import("ps-list").then(m => m.default(...args));

const clientId = "1485800025203408939";

const rpc = new RPC.Client({ transport: "ipc" });

let startTimestamp = null;
let rpcActive = false;

async function checkGame() {
    const processes = await psList();

    const gameRunning = processes.some(p =>
        p.name.toLowerCase().includes("minecraft.client")
    );

    if (gameRunning) {
        if (!rpcActive) {
            startTimestamp = new Date();
            rpcActive = true;
            console.log("Game detected");
        }

        let state = "In Game";
        let details = "Playing Minecraft Console Edition";

        rpc.setActivity({
            details: details,
            state: state,
            startTimestamp: startTimestamp,
            largeImageKey: "minecraft",
            largeImageText: "Legacy Console Edition",
            buttons: [
                {
                    label: "GitHub Repo",
                    url: "https://github.com/smartcmd/MinecraftConsoles"
                }
            ],
            instance: false,
        });

    } else {
        if (rpcActive) {
            console.log("Game closed");
        }

        rpcActive = false;
        startTimestamp = null;
        rpc.clearActivity();
    }
}

rpc.on("ready", () => {
    console.log("RPC connected");

    setInterval(checkGame, 5000);
});

rpc.login({ clientId }).catch(console.error);