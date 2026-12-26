export const SITE = {
	name: "喵喵 ap~!",
	url: "https://mc.esaps.net",
	serverAddress: "mc.esaps.net",
	authServer: "https://mc.esaps.net",
	yggdrasilRoot: "https://mc.esaps.net/api/yggdrasil",
	skinSiteEntry: "/app",
	skinSiteLogin: "/app/login",
	skinSiteRegister: "/app/register",
	skinSiteAccount: "/app/account",
	skinSiteWardrobe: "/app/account/wardrobe",
	terms: "/app/tos",
	privacy: "/app/privacy",
	library: "/textures/",
	libraryList: "/textures/",
	modpack: {
		cn: "https://esap.cc/meowap.in",
		intl: "https://esap.cc/meowap.out",
	},
	/** 二周目开启时间：2027-01-01 00:00 北京时间（CST, UTC+8）。 */
	roundTwoStart: Date.UTC(2026, 11, 31, 16, 0, 0),
} as const;
