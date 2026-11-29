const ACTIVITY_STATUS_CONFIG = {
	upcoming: {
		className: "bg-orange-500",
	},
	ongoing: {
		className: "bg-emerald-500",
	},
	completed: {
		className: "bg-rose-500",
	},
	unknown: {
		className: "bg-gray-500",
	},
} as const;

type ActivityStatusKey = keyof typeof ACTIVITY_STATUS_CONFIG;

export const getActivityStatusConfig = (status?: string | null) => {
	if (status && Object.hasOwn(ACTIVITY_STATUS_CONFIG, status)) {
		return ACTIVITY_STATUS_CONFIG[status as ActivityStatusKey];
	}

	return ACTIVITY_STATUS_CONFIG["unknown"];
};
