module.exports = {

    flowFile: 'flows.json',
    flowFilePretty: true,

    uiPort: process.env.PORT || 1880,

    httpAdminRoot: false,

    httpNodeRoot: "/",

    httpStatic: 'C:\\Users\\Asus\\.node-red\\public',

    httpNodeAuth: {
        user: "admin",
        pass: "$2b$08$zZWtXTja0fB1pzD4sHCMyOCMYz2Z6dNbM6tl8sJogENOMcxWV9DN."
    },

    diagnostics: {
        enabled: false,
        ui: false,
    },

    runtimeState: {
        enabled: false,
        ui: false,
    },

    logging: {
        console: {
            level: "warn",
            metrics: false,
            audit: false
        }
    },

    exportGlobalContextKeys: false,

    editorTheme: {
        projects: {
            enabled: false
        }
    },

    functionExternalModules: true,

    functionGlobalContext: {
        crypto: require('crypto'),
        jwt: require('jsonwebtoken'),
        os: require('os')
    },

    mqttReconnectTime: 15000,
    serialReconnectTime: 15000,
};