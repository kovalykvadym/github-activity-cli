function formatEvents(activities) {
	return activities.map(formatSingleActivity).join("\n");
}

function formatSingleActivity(activity) {
	return `- ${activity.message} ${activity.repo}`;
}

module.exports = formatEvents;
