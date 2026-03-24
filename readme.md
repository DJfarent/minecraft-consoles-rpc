
(Not tested yet)

This project is a small Node.js script that adds Discord Rich Presence to the Minecraft Console Edition project.

It runs alongside the game and updates your Discord status when the game is open.

How it works
Checks if Minecraft.Client.exe is running
Connects to Discord using RPC
Updates your status to show you're playing
Clears the status when the game closes


Usage

Install dependencies:
npm install

Run the script:
node rpc.js
Launch the game

Your Discord status should update automatically.

Minecraft Console project:
https://github.com/smartcmd/MinecraftConsoles

