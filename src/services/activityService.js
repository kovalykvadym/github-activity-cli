function transformEvents(events) {
	return events.map(normalizeEvent).filter(Boolean);
}

function capitalize(str) {
	return str.charAt(0).toUpperCase() + str.slice(1);
}

function handlePush(event) {
	const commits = event.payload?.commits?.length ?? 1;

	return {
		action: "push",
		repo: event.repo.name,
		message: `Pushed ${commits} commit${commits !== 1 ? "s" : ""}`,
	};
}

function handleWatch(event) {
	return {
		action: "star",
		repo: event.repo.name,
		message: "Starred repository",
	};
}

function handleIssues(event) {
	return {
		action: "issue",
		repo: event.repo.name,
		message: `${capitalize(event.payload.action)} an issue`,
	};
}

function handlePullRequest(event) {
	const action = event.payload.action;

	return {
		action: "pull_request",
		repo: event.repo.name,
		message: `${capitalize(action)} a pull request`,
	};
}

function handleFork(event) {
	return {
		action: "fork",
		repo: event.repo.name,
		message: "Forked repository",
	};
}

function normalizeEvent(event) {
	switch (event.type) {
		case "PushEvent":
			return handlePush(event);

		case "WatchEvent":
			return handleWatch(event);

		case "IssuesEvent":
			return handleIssues(event);

		case "PullRequestEvent":
			return handlePullRequest(event);

		case "ForkEvent":
			return handleFork(event);

		default:
			return null;
	}
}

module.exports = transformEvents;
