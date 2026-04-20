#!/usr/bin/env node

const cli = require("./src/cli");
const username = process.argv[2];

if (!username) {
	console.error("Username not specified");
	process.exit(1);
}

cli(username).catch((err) => {
	console.error(err.message);
	process.exit(1);
});
