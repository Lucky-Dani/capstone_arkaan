const { app, BrowserWindow } = require('electron');
const RED = require('node-red');
const http = require('http');
const express = require('express');
const path = require('path');

let server;
let expressApp;
let win;

function startNodeRed() {
  const userDir = path.join(__dirname, ".node-red");

  const settings = {
    httpAdminRoot: "/red",      
    httpNodeRoot: "/",         
    userDir: userDir,

    flowFile: "flows.json",    

    functionGlobalContext: {
      crypto: require("crypto")
    }
  };

  expressApp = express();
  server = http.createServer(expressApp);
  RED.init(server, settings);

  expressApp.use(settings.httpAdminRoot, RED.httpAdmin);
  expressApp.use(settings.httpNodeRoot, RED.httpNode);

  server.listen(1880, () => {
    console.log("Node-RED jalan di http://localhost:1880");
  });

  RED.start().catch(err => {
    console.error("ERROR START NODE-RED:", err);
  });
}

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true
  });

  win.loadURL("http://localhost:1880/dashboard/tank-monitoring");

  win.maximize();
}

app.whenReady().then(() => {
  startNodeRed();

  setTimeout(createWindow, 4000);
});