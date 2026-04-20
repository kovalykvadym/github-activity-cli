const https = require("node:https");

async function getUserEvents(username) {
	const url = new URL(`https://api.github.com/users/${username}/events/public`);

	const options = {
		method: "GET",
		headers: {
			"User-Agent": "GitHub Activity CLI Node.js",
		},
	};

	return new Promise((resolve, reject) => {
		const req = https.request(url, options, (res) => {
			let rawData = "";

			res.setEncoding("utf8");

			res.on("data", (chunk) => {
				rawData += chunk;
			});

			res.on("end", () => {
				if (res.statusCode !== 200) {
					return reject(new Error(`Status code: ${res.statusCode}`));
				}

				try {
					const data = JSON.parse(rawData);
					resolve(data);
				} catch (err) {
					reject(new Error("Invalid JSON from GitHub API"));
				}
			});
		});

		req.on("error", (err) => {
			reject(new Error(`Request error: ${err.message}`));
		});

		req.end();
	});
}

module.exports = getUserEvents;
