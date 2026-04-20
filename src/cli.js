const getUserEvents = require("./api/githubClient");
const transformEvents = require("./services/activityService");
const formatEvents = require("./formatters/activityFormatter");

async function run(username) {
	try {
		const events = await getUserEvents(username);

		const processed = transformEvents(events);

		const output = formatEvents(processed);

		console.log(output);
	} catch (err) {
		console.error("CLI Error:", err.message);
		process.exit(1);
	}
}

module.exports = run;
