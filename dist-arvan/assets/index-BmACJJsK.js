import { n as require_client, r as require_react, t as require_jsx_runtime } from "./react-vendor-B-MBCY57.js";
import { $ as Vector2, A as MathUtils, B as Points, C as HemisphereLight, D as Line, E as LatheGeometry, F as OctahedronGeometry, G as SRGBColorSpace, H as Raycaster, I as PerspectiveCamera, J as Shape, K as Scene, L as Plane, M as MeshBasicMaterial, N as MeshStandardMaterial, O as LineBasicMaterial, P as Object3D, Q as TubeGeometry, R as PlaneGeometry, S as Group, T as InstancedMesh, U as RepeatWrapping, V as RGBAFormat, W as RingGeometry, X as SphereGeometry, Y as ShapeGeometry, Z as TorusGeometry, _ as DirectionalLight, a as BoxGeometry, b as Float32BufferAttribute, c as CanvasTexture, d as CircleGeometry, et as Vector3, f as ClampToEdgeWrapping, g as DataTexture, h as CylinderGeometry, i as WebGLRenderer, j as Mesh, k as LinearFilter, l as CapsuleGeometry, m as ConeGeometry, n as RoomEnvironment, o as BufferAttribute, p as Color, q as ShaderMaterial, r as PMREMGenerator, s as BufferGeometry, t as mergeGeometries, u as CatmullRomCurve3, v as Euler, w as IcosahedronGeometry, x as FogExp2, y as ExtrudeGeometry, z as PointLight } from "./three-vendor-CglCCyHF.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/game/config.ts
var import_react = require_react();
var import_client = require_client();
var CONFIG = {
	GAME_TITLE: "جزیره بقا",
	GAME_URL: "https://survival-island.example.com",
	VIEWPORT_ASPECT_W: 540,
	VIEWPORT_ASPECT_H: 960,
	RENDER: {
		MAX_PIXEL_RATIO: 1.5,
		SHADOW_MAP_SIZE: 1024,
		SHADOW_FRUSTUM_HALF: 24,
		FOG_DENSITY: .0029
	},
	CAMERA: {
		FOV_DEG: 42,
		PITCH_DEG: 44,
		DISTANCE: 27,
		FOLLOW_DAMP: 7.5,
		LOOK_HEIGHT: 1,
		TITLE_ORBIT_SPEED: .1,
		TITLE_DISTANCE: 76
	},
	WORLD: {
		TERRAIN_SIZE: 232,
		TERRAIN_SEGMENTS: 204,
		ISLAND_RX: 94,
		ISLAND_RZ: 80,
		MIN_WADE_HEIGHT: -.46,
		MIN_SWIM_HEIGHT: -2.2,
		MAX_CLIMB_SLOPE: 1.35,
		SPAWN_X: 0,
		SPAWN_Z: 6.5,
		SPAWN_CLEAR_RADIUS: 5.2,
		MIN_PROP_SPACING: 1.62
	},
	DAY_NIGHT: {
		CYCLE_DURATION_SEC: 72,
		DAWN_START: .16,
		DAY_START: .27,
		DUSK_START: .62,
		NIGHT_START: .8
	},
	WEATHER: {
		MIN_DURATION_SEC: 24,
		MAX_DURATION_SEC: 42,
		RAIN_SPEED_SCALE: .85,
		STORM_SPEED_SCALE: .74,
		FOG_SPEED_SCALE: .9,
		RAIN_REGROW_MULT: 1.85,
		STORM_REGROW_MULT: 2.3,
		RAIN_FISHING_SPEED_MULT: 1.55,
		STORM_FISHING_SPEED_MULT: 1.85
	},
	ISLAND: {
		CENTER: {
			CX: 0,
			CZ: 5,
			KNOLL_CX: -13.5,
			KNOLL_CZ: -5.5
		},
		RUINS: {
			CX: -48,
			CZ: -29,
			RADIUS: 14,
			ALTAR_R: 2.3
		},
		VOLCANO: {
			CX: 50,
			CZ: -31,
			BASE_RADIUS: 27,
			CRATER_RADIUS: 4.8,
			CALDERA_COLLIDER_R: 4.8
		},
		MUSHROOM: {
			CX: -48,
			CZ: 29,
			RADIUS: 17
		},
		SHIPWRECK: {
			CX: 46,
			CZ: 31,
			HULL_CX: 40.5,
			HULL_CZ: 36.5,
			HULL_COLLIDER_R: 2.9,
			HEADLAND_CX: 58,
			HEADLAND_CZ: 19,
			LIGHTHOUSE_CX: 58.5,
			LIGHTHOUSE_CZ: 18.5
		},
		SPRING: {
			CX: 0,
			CZ: -47,
			POOL_RADIUS: 5.4,
			COLLIDER_R: 4.2
		},
		CAMPFIRE: {
			CX: 3.4,
			CZ: 4.4,
			COLLIDER_R: 1.05,
			AURA_RADIUS: 4.3
		},
		AIRPLANE_WRECK: {
			CX: -21,
			CZ: 19,
			COLLIDER_R: 3.1
		}
	},
	PROPS: {
		PALM_COUNT: 150,
		JUNGLE_TREE_COUNT: 260,
		PINE_TREE_COUNT: 125,
		BANANA_TREE_COUNT: 52,
		BANYAN_TREE_COUNT: 38,
		WILLOW_TREE_COUNT: 26,
		BAOBAB_TREE_COUNT: 16,
		BAMBOO_COUNT: 28,
		MANGROVE_COUNT: 22,
		MAPLE_TREE_COUNT: 24,
		ROCK_COUNT: 38,
		BUSH_COUNT: 130,
		SHELL_COUNT: 56,
		GRASS_TUFT_COUNT: 5400,
		CLOVER_PATCH_COUNT: 1850,
		PLUME_GRASS_COUNT: 920,
		FLOWER_COUNT: 1750,
		HIBISCUS_FLOWER_COUNT: 880,
		BELLFLOWER_COUNT: 740,
		SPORE_BLOOM_COUNT: 280,
		LOTUS_COUNT: 32,
		MONSTERA_COUNT: 160,
		AGAVE_COUNT: 110,
		ORCHID_COUNT: 180,
		NIGHT_BLOOM_COUNT: 130,
		FERN_TUFT_COUNT: 1280,
		REED_COUNT: 240,
		PEBBLE_COUNT: 420,
		DRIFTWOOD_COUNT: 32,
		STARFISH_PROP_COUNT: 44,
		CRYSTAL_COUNT: 26,
		GIANT_MUSHROOM_COUNT: 16,
		SEA_STACK_COUNT: 16,
		PALM_COLLIDER_RADIUS: .54,
		JUNGLE_COLLIDER_RADIUS: .68,
		PINE_COLLIDER_RADIUS: .62,
		BANANA_COLLIDER_RADIUS: .52,
		BANYAN_COLLIDER_RADIUS: .78,
		WILLOW_COLLIDER_RADIUS: .62,
		BAOBAB_COLLIDER_RADIUS: .96,
		BAMBOO_COLLIDER_RADIUS: .6,
		MANGROVE_COLLIDER_RADIUS: .76,
		MAPLE_COLLIDER_RADIUS: .7,
		ROCK_COLLIDER_RADIUS: .9,
		BUSH_COLLIDER_RADIUS: .6,
		MUSHROOM_COLLIDER_RADIUS: .88,
		CRYSTAL_COLLIDER_RADIUS: .62
	},
	PLAYER: {
		RADIUS: .52,
		MOVE_SPEED: 8.6,
		MAX_ENERGY: 100,
		MAX_HUNGER: 100,
		MAX_LEVEL: 10,
		LEVEL_XP_THRESHOLDS: [
			0,
			35,
			85,
			155,
			245,
			360,
			500,
			670,
			870,
			1100
		],
		BACKPACK_CAPACITY: 12,
		UPGRADED_BACKPACK_CAPACITY: 20,
		TURN_DAMP: 14,
		WALK_CYCLE_SPEED: 13.5
	},
	SURVIVAL: {
		HARVEST_RANGE_TREE: 2.65,
		HARVEST_RANGE_BANANA: 2.55,
		HARVEST_RANGE_BUSH: 2.25,
		HARVEST_RANGE_SHELL: 2.15,
		HARVEST_RANGE_FISHING: 4.8,
		HARVEST_RANGE_HUNT: 2.85,
		HARVEST_RANGE_COMBAT: 3.35,
		HARVEST_RANGE_BOW: 10.5,
		MELEE_STRIKE_COOLDOWN_SEC: .36,
		HAMMER_AOE_RANGE: 4,
		HAMMER_STUN_SEC: 4.8,
		HARVEST_RANGE_BUILD: 2.55,
		HARVEST_RANGE_LANDMARK: 4.8,
		HARVEST_RANGE_SECRET: 2.5,
		HARVEST_RANGE_MYSTERY: 2.4,
		HARVEST_RANGE_WRECK: 3.6,
		HARVEST_RANGE_BONE: 2.6,
		HARVEST_RANGE_TEMPLE: 4.5,
		HARVEST_DURATION_TREE: .85,
		HARVEST_DURATION_BANANA: 1,
		HARVEST_DURATION_BUSH: .45,
		HARVEST_DURATION_SHELL: .35,
		HARVEST_DURATION_FISHING: 1.05,
		HARVEST_DURATION_HUNT: .85,
		COOK_DURATION_SEC: 1,
		BUILD_DURATION_SEC: 2,
		REGROW_TREE_SEC: 16,
		REGROW_BANANA_SEC: 12,
		REGROW_BUSH_SEC: 9,
		REGROW_SHELL_SEC: 14,
		REGROW_FISHING_SEC: 5,
		RESPAWN_HUNT_SEC: 22,
		LANDMARK_COOLDOWN_SEC: 24,
		LANDMARK_SPECIAL_COOLDOWN_SEC: 14,
		WALK_ENERGY_DRAIN_PER_SEC: .85,
		SWIM_ENERGY_DRAIN_PER_SEC: 2.4,
		NIGHT_COLD_DRAIN_PER_SEC: 1.05,
		VENOM_DRAIN_PER_SEC: 2.8,
		SWIM_SPEED_SCALE: .75,
		HARVEST_ENERGY_COST_TREE: 3.2,
		HARVEST_ENERGY_COST_BANANA: 2.2,
		HARVEST_ENERGY_COST_FISHING: 2.2,
		HARVEST_ENERGY_COST_HUNT: 3.2,
		HARVEST_ENERGY_COST_BUSH: .8,
		BERRY_ENERGY_RESTORE: 14,
		BANANA_ENERGY_RESTORE: 20,
		COOKED_FISH_ENERGY_RESTORE: 40,
		ROASTED_BANANA_ENERGY_RESTORE: 48,
		COOKED_MEAT_ENERGY_RESTORE: 56,
		HUNGER_PASSIVE_DRAIN_PER_SEC: .42,
		HUNGER_MOVE_DRAIN_PER_SEC: .48,
		HUNGER_SWIM_DRAIN_PER_SEC: .85,
		HUNGER_HARVEST_COST: 1,
		HUNGER_LOW_THRESHOLD: 25,
		STARVATION_ENERGY_DRAIN_PER_SEC: 2.2,
		BERRY_HUNGER_RESTORE: 16,
		BANANA_HUNGER_RESTORE: 24,
		COOKED_FISH_HUNGER_RESTORE: 44,
		ROASTED_BANANA_HUNGER_RESTORE: 50,
		COOKED_MEAT_HUNGER_RESTORE: 65,
		CAMPFIRE_ENERGY_REGEN_PER_SEC: 9.5,
		EXHAUSTED_SPEED_SCALE: .68,
		SPEAR_CRAFT_WOOD_COST: 2,
		FIRE_IGNITE_WOOD_COST: 2,
		FIRE_FUEL_WOOD_COST: 2,
		MAX_FIRE_LEVEL: 10,
		XP_PER_SKILL_POINT: 28,
		WEAPON_UPGRADE_WOOD_COST: 4,
		MAX_WEAPON_LEVEL: 5,
		WEAPON_XP_PER_LEVEL: [
			0,
			30,
			75,
			135,
			220
		],
		SECRETS_COUNT: 5,
		MYSTERY_SPOTS_COUNT: 7,
		VICTORY_MIN_LEVEL: 7,
		BOAT_MIN_FIRE_LEVEL: 7,
		BUILD_COSTS: {
			shelter: 9,
			rack: 11,
			pier: 13,
			boat: 28
		},
		WORLD_EVENTS: {
			MIN_INTERVAL_SEC: 42,
			MAX_INTERVAL_SEC: 68,
			WARNING_SEC: 5,
			LOW_TIDE_DURATION_SEC: 15,
			TSUNAMI_DURATION_SEC: 13,
			VOLCANO_DURATION_SEC: 14,
			METEOR_DURATION_SEC: 15,
			FISH_FRENZY_DURATION_SEC: 15,
			AUTUMN_DURATION_SEC: 15,
			WINTER_DURATION_SEC: 15,
			EARTHQUAKE_DURATION_SEC: 13,
			LIGHTNING_STORM_DURATION_SEC: 13,
			CYCLONE_DURATION_SEC: 14,
			BLOOD_MOON_DURATION_SEC: 18,
			SOLAR_FLARE_DURATION_SEC: 14,
			LOW_TIDE_OFFSET: -.62,
			TSUNAMI_OFFSET: 2.15
		}
	},
	WORKSHOP_RECIPES: [
		{
			id: "antidote",
			nameFa: "پادزهر زهر مار",
			costFa: "۲ توت + ۲ سکه (یا ۵ سکه)",
			effectFa: "+۱ پادزهر فوری برای خنثی‌سازی سم"
		},
		{
			id: "elixir",
			nameFa: "معجون چابکی استوایی",
			costFa: "۱ موز + ۲ توت",
			effectFa: "۲۴ ثانیه سرعت بیشتر و بازیابی انرژی"
		},
		{
			id: "shell_armor",
			nameFa: "طلسم دفاعی صدف",
			costFa: "۳ صدف",
			effectFa: "کاهش ۵۰٪ آسیب ۲ ضربه بعدی"
		},
		{
			id: "golden_bait",
			nameFa: "طعمه طلایی ماهی‌گیری",
			costFa: "۱ ماهی + ۱ توت",
			effectFa: "۳ صید تضمینی ۱۰۰٪ + ماهی اضافه"
		},
		{
			id: "ward_torch",
			nameFa: "مشعل محافظ کمپ",
			costFa: "۲ چوب + ۲ سکه",
			effectFa: "۳۸ ثانیه دفع شکارچیان شب و مارها"
		},
		{
			id: "supply_pack",
			nameFa: "بسته انرژی کمپ",
			costFa: "۱۰ سکه",
			effectFa: "+۴۵ انرژی فوری برای کاوش"
		},
		{
			id: "xp_tome",
			nameFa: "تومار تجربه سلاح",
			costFa: "۱۲ سکه",
			effectFa: "+۲۴ تجربه شخصیت و +۱۵ تجربه سلاح"
		}
	],
	WEAPON_SPECS: [
		{
			id: "axe",
			nameFa: "تبر جنگل",
			descFa: "قطع سریع درختان، ضربه دوتایی (س۲) و موج شوک چوب‌بری (س۳+)",
			unlockFireLevel: 1
		},
		{
			id: "spear",
			nameFa: "نیزه شکار",
			descFa: "شکار جانوران بزرگ و صید ماهی با نیزه (س۳ صید چندتایی، س۴ آتشین)",
			unlockFireLevel: 1
		},
		{
			id: "bow",
			nameFa: "کمان صیاد",
			descFa: "شکار از راه دور با تیر (س۳ دوتیر هم‌زمان، س۴+ تیر آتشین)",
			unlockFireLevel: 3
		},
		{
			id: "hammer",
			nameFa: "چکش توفان",
			descFa: "ضربه موجی، ساخت‌وساز سریع و صاعقه توفان روی دشمنان (س۳+)",
			unlockFireLevel: 4
		}
	],
	SKILL_TREE: [
		{
			id: "lumberjack",
			name: "تبر تیزتر",
			desc: "سرعت قطع درخت، چیدن موز و بوته (+۲۵٪ در هر سطح)",
			maxLevel: 3,
			woodCost: 3
		},
		{
			id: "backpacker",
			name: "کوله‌پشتی جادار",
			desc: "افزایش ظرفیت حمل کوله (+۴ جا در هر سطح)",
			maxLevel: 3,
			woodCost: 4
		},
		{
			id: "pathfinder",
			name: "چابکی جزیره",
			desc: "سرعت حرکت بیشتر و کاهش اثر باران، توفان و مه (+۱۲٪)",
			maxLevel: 3,
			woodCost: 3
		},
		{
			id: "angler",
			name: "ماهی‌گیر چیره‌دست",
			desc: "سرعت ماهی‌گیری با قلاب و نیزه و شانس صید دوتایی",
			maxLevel: 3,
			woodCost: 4
		},
		{
			id: "pyromancer",
			name: "نگهبان شعله",
			desc: "افزایش حداکثر انرژی (+۲۰) و گرمای بیشتر آتش",
			maxLevel: 3,
			woodCost: 4
		}
	],
	JOYSTICK: {
		MAX_RADIUS_PX: 72,
		DEADZONE_RATIO: .12
	},
	COLORS: {
		SKY_ZENITH: 2852564,
		SKY_HORIZON: 0xbfefff,
		FOG: 0xaee6fc,
		SEA_DEEP: 743818,
		SEA_SHALLOW: 2938079,
		SEA_FOAM: 0xf4fcff,
		WOOD_PLANK: 0xb2743f,
		WOOD_DARK: 7554078,
		PALM_TRUNK: 0x9c5b2b,
		PALM_FROND: 3710028,
		JUNGLE_LEAF: 3903298,
		MUSHROOM_STEM: 0xf2e7d2,
		MUSHROOM_CAP_A: 0xd13b6e,
		MUSHROOM_CAP_B: 8014822,
		MUSHROOM_SPOT: 7796991,
		COCONUT: 6042134,
		ROCK_MAIN: 8160657,
		ROCK_LIGHT: 0x9ea8b6,
		BUSH_LEAF: 4105032,
		BERRY_RED: 0xff3b56,
		OBELISK_GLOW: 4124927,
		LAVA_CORE: 0xff5a1f,
		LAVA_GLOW: 0xffc842,
		SKIN: 0xffcfa3,
		HAIR: 5387296,
		CHEEK: 0xff8c82,
		SHIRT: 2392800,
		SHORTS: 2768735,
		CAP: 0xf59e2d,
		BACKPACK: 0xaa622e,
		BOOTS: 4664862
	},
	WILDLIFE_DIFFICULTY_MULTIPLIERS: {
		easy: .6,
		normal: 1,
		hard: 1.5
	},
	STORAGE_KEYS: {
		CURRENT_ISLAND_SEED: "survival_island_3d_normal_seed_v3",
		SAVED_RUN: "survival_island_saved_run_v1",
		BEST_SCORE: "survival_island_best_score_v1",
		DAILY_BEST_PREFIX: "survival_island_daily_v1_",
		WILDLIFE_DIFFICULTY: "survival_island_wildlife_difficulty_v1"
	}
};
// src/game/utils.ts
function getDailyDateKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function hashSeed(seed) {
	let h = 0x811c9dc5;
	for (let i = 0; i < seed.length; i += 1) {
		h ^= seed.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}
function createSeededRandom(seed) {
	let state = typeof seed === "number" ? seed >>> 0 : hashSeed(seed);
	if (state === 0) state = 0x6d2b79f5;
	return () => {
		state = state + 0x6d2b79f5 | 0;
		let t = Math.imul(state ^ state >>> 15, 1 | state);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function safeStorageGet(key, fallback, storage) {
	try {
		const target = storage ?? (typeof window !== "undefined" ? window.localStorage : void 0);
		if (!target) return fallback;
		const raw = target.getItem(key);
		if (raw === null) return fallback;
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
function safeStorageSet(key, value, storage) {
	try {
		const target = storage ?? (typeof window !== "undefined" ? window.localStorage : void 0);
		if (!target) return false;
		target.setItem(key, JSON.stringify(value));
		return true;
	} catch {
		return false;
	}
}
function safeStorageRemove(key, storage) {
	try {
		const target = storage ?? (typeof window !== "undefined" ? window.localStorage : void 0);
		if (!target) return false;
		if (typeof target.removeItem === "function") target.removeItem(key);
		else target.setItem(key, "null");
		return true;
	} catch {
		return false;
	}
}
var sessionNormalSeedFallback = null;
function generateFreshNormalSeed() {
	const randomSuffix = Math.floor(Math.random() * 1e9).toString(36);
	return `island-${Date.now().toString(36)}-${randomSuffix}`;
}
function getOrCreateNormalSeed(storage) {
	const saved = safeStorageGet(CONFIG.STORAGE_KEYS.CURRENT_ISLAND_SEED, null, storage);
	if (typeof saved === "string" && saved.length > 0) {
		sessionNormalSeedFallback = saved;
		return saved;
	}
	if (!storage && sessionNormalSeedFallback) return sessionNormalSeedFallback;
	const fresh = generateFreshNormalSeed();
	if (!storage) sessionNormalSeedFallback = fresh;
	safeStorageSet(CONFIG.STORAGE_KEYS.CURRENT_ISLAND_SEED, fresh, storage);
	return fresh;
}
function resetNormalSeed(storage) {
	const fresh = generateFreshNormalSeed();
	if (!storage) sessionNormalSeedFallback = fresh;
	safeStorageSet(CONFIG.STORAGE_KEYS.CURRENT_ISLAND_SEED, fresh, storage);
	return fresh;
}
function getSeedForMode(mode, date = /* @__PURE__ */ new Date(), storage) {
	if (mode === "daily") return `daily-${getDailyDateKey(date)}`;
	return getOrCreateNormalSeed(storage);
}
var PERSIAN_DIGITS = [
	"۰",
	"۱",
	"۲",
	"۳",
	"۴",
	"۵",
	"۶",
	"۷",
	"۸",
	"۹"
];
function toPersianDigits(input) {
	return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}
// src/components/SurvivalCompass.tsx
var import_jsx_runtime = require_jsx_runtime();
function SurvivalCompass({ compass, onCyclePin }) {
	const target = compass.activeTarget;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onCyclePin,
		"data-testid": "survival-compass",
		title: `قطب‌نما (${compass.pinMode === "auto" ? "خودکار" : "سنجاق‌شده"}): برای تغییر هدف کلیک کنید`,
		"aria-label": `قطب‌نما ${compass.cardinalFa}، ${target.labelFa} ${toPersianDigits(target.distanceM)} متر`,
		className: "pointer-events-auto group flex flex-col items-center gap-1 transition-transform active:scale-95 cursor-pointer select-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-12 h-12 sm:w-[50px] sm:h-[50px] rounded-full bg-[#0b1f30]/88 border border-white/25 shadow-[0_4px_12px_rgba(4,14,28,0.34)] flex items-center justify-center overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 64 64",
					className: "absolute inset-0 w-full h-full",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "32",
						cy: "32",
						r: "27",
						fill: "none",
						stroke: "rgba(255,255,255,0.12)",
						strokeWidth: "1"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute top-[2px] left-1/2 -translate-x-1/2 text-[7.5px] font-black text-[#ff7b6b] leading-none",
					children: "N"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute bottom-[2px] left-1/2 -translate-x-1/2 text-[7px] font-bold text-white/65 leading-none",
					children: "S"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute right-[3px] top-1/2 -translate-y-1/2 text-[7px] font-bold text-white/65 leading-none",
					children: "E"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-[3px] top-1/2 -translate-y-1/2 text-[7px] font-bold text-white/65 leading-none",
					children: "W"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 transition-transform duration-150",
					style: { transform: `rotate(${target.bearingDeg}deg)` },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 64 64",
						className: "w-full h-full",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M32 6.5 L35.5 14.5 L28.5 14.5 Z",
							fill: target.colorHex
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 transition-transform duration-100",
					style: { transform: `rotate(${compass.headingDeg}deg)` },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 64 64",
						className: "w-full h-full",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M32 18 L34.8 32 L29.2 32 Z",
							fill: "#f8fafc"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M32 45 L34.2 32 L29.8 32 Z",
							fill: "#64748b"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative z-10 w-1.5 h-1.5 rounded-full bg-white shadow-sm" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			dir: "rtl",
			className: "px-2 py-0.5 rounded-full bg-[#0b1f30]/88 border border-white/20 shadow-sm flex items-center gap-1 text-[9.5px] font-bold text-white/95 whitespace-nowrap tabular-nums",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-1.5 h-1.5 rounded-full shrink-0",
					style: { backgroundColor: target.colorHex },
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-white/75",
					children: compass.cardinalFa
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-white/35",
					children: "·"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-testid": "compass-target-label",
					style: { color: target.colorHex },
					children: target.labelFa
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-white/80",
					children: [toPersianDigits(target.distanceM), "م"]
				})
			]
		})]
	});
}
// src/game/world.ts
function smoothstep(edge0, edge1, x) {
	const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-6, edge1 - edge0)));
	return t * t * (3 - 2 * t);
}
function lerp(a, b, t) {
	return a + (b - a) * t;
}
function contourScaleAtAngle(phi, phaseA, phaseB) {
	return 1 + .095 * Math.cos(3 * phi + phaseA) + .065 * Math.sin(5 * phi + phaseB) + .045 * Math.cos(2 * phi - .6);
}
function normalizedCoastDistance(x, z, world) {
	const nx = x / CONFIG.WORLD.ISLAND_RX;
	const nz = z / CONFIG.WORLD.ISLAND_RZ;
	const scale = contourScaleAtAngle(Math.atan2(nz, nx), world.lobePhaseA, world.lobePhaseB);
	return Math.hypot(nx, nz) / scale;
}
function groundHeightAt(x, z, world) {
	const pA = world.lobePhaseA;
	const pB = world.lobePhaseB;
	const pC = world.lobePhaseC;
	const { CENTER, RUINS, VOLCANO, MUSHROOM, SHIPWRECK, SPRING } = CONFIG.ISLAND;
	const rCoast = normalizedCoastDistance(x, z, world);
	let h = 1.95;
	if (rCoast > .63) {
		const beachT = smoothstep(.63, .93, rCoast);
		const seaT = smoothstep(.93, 1.25, rCoast);
		h = lerp(1.95, .16, beachT);
		h = lerp(h, -2.75, seaT);
	}
	const undulation = .42 * Math.sin(x * .085 + pA) * Math.cos(z * .09 + pB) + .24 * Math.sin((x + z) * .14 + pC) + .16 * Math.cos(x * .22 - z * .18);
	const inlandMask = 1 - smoothstep(.69, .94, rCoast);
	h += undulation * inlandMask;
	const dSouthBay = Math.hypot((x - 5) / 22, (z - 63) / 16);
	h -= (1 - smoothstep(.25, 1, dSouthBay)) * 1.5;
	const dShipCove = Math.hypot((x - 42) / 18, (z - 37) / 14);
	h = lerp(h, .62, (1 - smoothstep(.25, .95, dShipCove)) * .78);
	const dHeadland = Math.hypot((x - SHIPWRECK.HEADLAND_CX) / 11.5, (z - SHIPWRECK.HEADLAND_CZ) / 10);
	h += (1 - smoothstep(.18, 1, dHeadland)) * 2.35;
	const dKnoll = Math.hypot((x - CENTER.KNOLL_CX) / 13, (z - CENTER.KNOLL_CZ) / 11);
	h += (1 - smoothstep(.15, 1, dKnoll)) * 1.9;
	const dEastHill = Math.hypot((x - 19) / 14, (z - 12) / 12);
	h += (1 - smoothstep(.15, 1, dEastHill)) * 1.35;
	const ruinsWeight = 1 - smoothstep(.58, 1, Math.hypot((x - RUINS.CX) / 16, (z - RUINS.CZ) / 14));
	h = lerp(h, 3.35, ruinsWeight);
	const dMush = Math.hypot((x - MUSHROOM.CX) / 18, (z - MUSHROOM.CZ) / 16);
	h = lerp(h, 1.85 + undulation * .35, (1 - smoothstep(.35, 1, dMush)) * .7);
	const dSpring = Math.hypot(x - SPRING.CX, z - SPRING.CZ);
	const springRim = Math.exp(-Math.pow((dSpring - 6.8) / 2.4, 2)) * 1.1;
	const springBasin = (1 - smoothstep(3.8, 6.2, dSpring)) * 1.15;
	h += springRim - springBasin;
	const dVolc = Math.hypot(x - VOLCANO.CX, z - VOLCANO.CZ);
	if (dVolc < VOLCANO.BASE_RADIUS) {
		const outerSlope = 1 - smoothstep(5.4, VOLCANO.BASE_RADIUS, dVolc);
		const craterPit = 1 - smoothstep(3, 5.4, dVolc);
		const coneHeight = outerSlope * 6.3 - craterPit * 2.95;
		const volcPhi = Math.atan2(z - VOLCANO.CZ, x - VOLCANO.CX);
		const flankMask = smoothstep(5.5, 10.5, dVolc) * outerSlope;
		const flankRib = (.38 * Math.cos(volcPhi * 6 + pC) + .2 * Math.sin(volcPhi * 4)) * flankMask;
		const bowlBlend = 1 - smoothstep(3.6, 5.6, dVolc);
		h = lerp(h + coneHeight + flankRib, 4.4 + dVolc / 4.2 * .45, bowlBlend * .88);
	}
	return h;
}
function detectBiomeAt(x, z, _world) {
	const { RUINS, VOLCANO, MUSHROOM, SHIPWRECK, SPRING } = CONFIG.ISLAND;
	if (Math.hypot(x - RUINS.CX, z - RUINS.CZ) <= 21) return "ruins";
	if (Math.hypot(x - VOLCANO.CX, z - VOLCANO.CZ) <= 26) return "volcano";
	if (Math.hypot(x - MUSHROOM.CX, z - MUSHROOM.CZ) <= 22) return "mushroom";
	if (Math.hypot(x - SHIPWRECK.CX, z - SHIPWRECK.CZ) <= 25) return "shipwreck";
	if (Math.hypot(x - SPRING.CX, z - SPRING.CZ) <= 17.5) return "spring";
	return "center";
}
function distToSegment(px, pz, ax, az, bx, bz) {
	const vx = bx - ax;
	const vz = bz - az;
	const wx = px - ax;
	const wz = pz - az;
	const lenSq = vx * vx + vz * vz;
	const t = lenSq > 1e-6 ? Math.max(0, Math.min(1, (wx * vx + wz * vz) / lenSq)) : 0;
	return Math.hypot(px - (ax + vx * t), pz - (az + vz * t));
}
function computeTerrainVertexColor(x, y, z, normalY, world) {
	const { RUINS, VOLCANO, MUSHROOM, SHIPWRECK, SPRING } = CONFIG.ISLAND;
	const deepSeaSand = [
		.62,
		.58,
		.44
	];
	const wetSand = [
		.75,
		.61,
		.36
	];
	const warmSand = [
		.98,
		.87,
		.58
	];
	const brightDuneSand = [
		1,
		.93,
		.72
	];
	const grassRich = [
		.27,
		.64,
		.21
	];
	const grassSunny = [
		.46,
		.78,
		.24
	];
	const sandToGrass = smoothstep(1.12, 1.66, y);
	const seaFloorToSurf = smoothstep(-.85, -.05, y);
	const wetToDry = smoothstep(.02, .52, y);
	const dryToDune = smoothstep(.58, 1.06, y);
	const macroNoise = .5 + .5 * Math.sin(x * .13 + world.lobePhaseA) * Math.cos(z * .13 - world.lobePhaseB);
	const beachSparkle = .5 + .5 * Math.sin(x * .42 - z * .37);
	let sr = lerp(deepSeaSand[0], wetSand[0], seaFloorToSurf);
	let sg = lerp(deepSeaSand[1], wetSand[1], seaFloorToSurf);
	let sb = lerp(deepSeaSand[2], wetSand[2], seaFloorToSurf);
	sr = lerp(sr, warmSand[0], wetToDry);
	sg = lerp(sg, warmSand[1], wetToDry);
	sb = lerp(sb, warmSand[2], wetToDry);
	sr = lerp(sr, brightDuneSand[0], dryToDune * (.45 + .35 * beachSparkle));
	sg = lerp(sg, brightDuneSand[1], dryToDune * (.45 + .35 * beachSparkle));
	sb = lerp(sb, brightDuneSand[2], dryToDune * (.45 + .35 * beachSparkle));
	let r = lerp(sr, lerp(grassRich[0], grassSunny[0], macroNoise), sandToGrass);
	let g = lerp(sg, lerp(grassRich[1], grassSunny[1], macroNoise), sandToGrass);
	let b = lerp(sb, lerp(grassRich[2], grassSunny[2], macroNoise), sandToGrass);
	if (y > 1.25 && y < 3.6) {
		const wiggle = Math.sin((x + z) * .17 + world.lobePhaseC) * 1.4;
		const trailMask = (1 - smoothstep(1.3, 3, Math.min(distToSegment(x + wiggle * .5, z, 0, 4, RUINS.CX + 6, RUINS.CZ + 5), distToSegment(x, z + wiggle * .5, 0, 4, VOLCANO.CX - 13, VOLCANO.CZ + 7), distToSegment(x + wiggle * .5, z, 0, 4, MUSHROOM.CX + 6, MUSHROOM.CZ - 5), distToSegment(x, z + wiggle * .5, 0, 4, SHIPWRECK.CX - 6, SHIPWRECK.CZ - 5), distToSegment(x + wiggle * .6, z, 0, 2, SPRING.CX, SPRING.CZ + 8), distToSegment(x + wiggle * .4, z, 0, 6, 4, 48)))) * smoothstep(1.25, 1.65, y);
		r = lerp(r, .78, trailMask * .68);
		g = lerp(g, .65, trailMask * .68);
		b = lerp(b, .42, trailMask * .68);
	}
	if (y > .75) {
		const cliffBlend = 1 - smoothstep(.74, .91, normalY);
		r = lerp(r, .48, cliffBlend * .92);
		g = lerp(g, .41, cliffBlend * .92);
		b = lerp(b, .35, cliffBlend * .92);
	}
	const ruinsMix = (1 - smoothstep(.55, .98, Math.hypot((x - RUINS.CX) / 16, (z - RUINS.CZ) / 14))) * smoothstep(2, 2.9, y);
	r = lerp(r, .56, ruinsMix);
	g = lerp(g, .61, ruinsMix);
	b = lerp(b, .65, ruinsMix);
	const dVolc = Math.hypot(x - VOLCANO.CX, z - VOLCANO.CZ);
	const volcMix = (1 - smoothstep(13, 24.5, dVolc)) * smoothstep(2, 3.5, y);
	const emberRim = Math.exp(-Math.pow((dVolc - 5.2) / 1.9, 2));
	r = lerp(r, .22, volcMix);
	g = lerp(g, .19, volcMix);
	b = lerp(b, .25, volcMix);
	r = lerp(r, .78, emberRim * .78);
	g = lerp(g, .28, emberRim * .78);
	b = lerp(b, .11, emberRim * .78);
	const mushMix = (1 - smoothstep(.32, .95, Math.hypot((x - MUSHROOM.CX) / 18, (z - MUSHROOM.CZ) / 16))) * smoothstep(.95, 1.45, y);
	r = lerp(r, .15, mushMix * .86);
	g = lerp(g, .54, mushMix * .86);
	b = lerp(b, .35, mushMix * .86);
	const springMix = 1 - smoothstep(5.5, 12.5, Math.hypot(x - SPRING.CX, z - SPRING.CZ));
	r = lerp(r, .32, springMix * .72);
	g = lerp(g, .58, springMix * .72);
	b = lerp(b, .62, springMix * .72);
	return {
		r,
		g,
		b
	};
}
function generateIslandWorld(seed) {
	const rng = createSeededRandom(seed);
	const lobePhaseA = rng() * Math.PI * 2;
	const lobePhaseB = rng() * Math.PI * 2;
	const lobePhaseC = rng() * Math.PI * 2;
	const meta = {
		lobePhaseA,
		lobePhaseB,
		lobePhaseC
	};
	const props = [];
	const { RUINS, VOLCANO, MUSHROOM, SHIPWRECK, SPRING, CAMPFIRE, AIRPLANE_WRECK } = CONFIG.ISLAND;
	const obstacles = [
		{
			id: "obs-obelisk",
			x: RUINS.CX,
			z: RUINS.CZ,
			radius: 1.9
		},
		{
			id: "obs-caldera",
			x: VOLCANO.CX,
			z: VOLCANO.CZ,
			radius: VOLCANO.CALDERA_COLLIDER_R
		},
		{
			id: "obs-shipwreck",
			x: SHIPWRECK.HULL_CX,
			z: SHIPWRECK.HULL_CZ,
			radius: SHIPWRECK.HULL_COLLIDER_R
		},
		{
			id: "obs-lighthouse",
			x: SHIPWRECK.LIGHTHOUSE_CX,
			z: SHIPWRECK.LIGHTHOUSE_CZ,
			radius: 1.35
		},
		{
			id: "obs-spring",
			x: SPRING.CX,
			z: SPRING.CZ,
			radius: SPRING.COLLIDER_R
		},
		{
			id: "obs-campfire",
			x: CAMPFIRE.CX,
			z: CAMPFIRE.CZ,
			radius: CAMPFIRE.COLLIDER_R
		},
		{
			id: "obs-wreck",
			x: AIRPLANE_WRECK.CX,
			z: AIRPLANE_WRECK.CZ,
			radius: AIRPLANE_WRECK.COLLIDER_R
		}
	];
	const fishingAngles = [
		Math.PI * .48,
		Math.PI * .16,
		-Math.PI * .14,
		-Math.PI * .32,
		-Math.PI * .52,
		-Math.PI * .78,
		Math.PI * .86,
		Math.PI * .68
	];
	const fishingSpots = [];
	fishingAngles.forEach((ang, idx) => {
		const dirX = Math.cos(ang);
		const dirZ = Math.sin(ang);
		let r = 40;
		let foundX = dirX * 72;
		let foundZ = dirZ * 62;
		for (let step = 0; step < 95; step += 1) {
			const tx = dirX * r;
			const tz = dirZ * r * (CONFIG.WORLD.ISLAND_RZ / CONFIG.WORLD.ISLAND_RX);
			const hy = groundHeightAt(tx, tz, meta);
			if (hy <= .02 && hy >= -.3) {
				foundX = tx;
				foundZ = tz;
				break;
			}
			r += .9;
		}
		const spotY = groundHeightAt(foundX, foundZ, meta);
		const waterDist = 4.6;
		fishingSpots.push({
			id: `fish-spot-${idx}`,
			x: foundX,
			y: spotY,
			z: foundZ,
			waterX: foundX + dirX * waterDist,
			waterZ: foundZ + dirZ * waterDist,
			waterAngle: Math.atan2(dirX, dirZ)
		});
	});
	const landmarkSites = [
		{
			id: "ruins",
			x: RUINS.CX,
			y: groundHeightAt(RUINS.CX, RUINS.CZ, meta),
			z: RUINS.CZ
		},
		{
			id: "volcano",
			x: VOLCANO.CX - 6.8,
			y: groundHeightAt(VOLCANO.CX - 6.8, VOLCANO.CZ + 2.5, meta),
			z: VOLCANO.CZ + 2.5
		},
		{
			id: "mushroom",
			x: MUSHROOM.CX,
			y: groundHeightAt(MUSHROOM.CX, MUSHROOM.CZ, meta),
			z: MUSHROOM.CZ
		},
		{
			id: "shipwreck",
			x: SHIPWRECK.HULL_CX - 3.6,
			y: groundHeightAt(SHIPWRECK.HULL_CX - 3.6, SHIPWRECK.HULL_CZ - 1.2, meta),
			z: SHIPWRECK.HULL_CZ - 1.2
		},
		{
			id: "spring",
			x: SPRING.CX,
			y: groundHeightAt(SPRING.CX, SPRING.CZ + 6.4, meta),
			z: SPRING.CZ + 6.4
		}
	];
	const southSpot = fishingSpots[0];
	const buildPads = [
		{
			id: "shelter",
			x: 7.4,
			y: groundHeightAt(7.4, 2.2, meta),
			z: 2.2,
			rotationY: -.35
		},
		{
			id: "rack",
			x: -2.4,
			y: groundHeightAt(-2.4, 2, meta),
			z: 2,
			rotationY: .35
		},
		{
			id: "pier",
			x: southSpot.x + Math.cos(southSpot.waterAngle) * 2.8 - Math.sin(southSpot.waterAngle) * .6,
			y: groundHeightAt(southSpot.x + Math.cos(southSpot.waterAngle) * 2.8 - Math.sin(southSpot.waterAngle) * .6, southSpot.z - Math.sin(southSpot.waterAngle) * 2.8 - Math.cos(southSpot.waterAngle) * .6, meta),
			z: southSpot.z - Math.sin(southSpot.waterAngle) * 2.8 - Math.cos(southSpot.waterAngle) * .6,
			rotationY: southSpot.waterAngle
		},
		{
			id: "boat",
			x: 6.2,
			y: groundHeightAt(6.2, 7.2, meta),
			z: 7.2,
			rotationY: .48
		}
	];
	const secretSpots = [
		{
			id: "waterfall_grotto",
			nameFa: "غار پنهان آبشار",
			x: SPRING.CX - 11.5,
			z: SPRING.CZ - 8.5,
			rot: .72,
			biome: "spring"
		},
		{
			id: "volcano_alcove",
			nameFa: "گنجینه خاکستر آتشفشان",
			x: VOLCANO.CX + 13.5,
			z: VOLCANO.CZ - 11.5,
			rot: -2.2,
			biome: "volcano"
		},
		{
			id: "pirate_vault",
			nameFa: "گنجینه مخفی خلیج استخوان",
			x: SHIPWRECK.HEADLAND_CX + 6.5,
			z: SHIPWRECK.HEADLAND_CZ + 7.5,
			rot: -1.4,
			biome: "shipwreck"
		},
		{
			id: "ruins_crypt",
			nameFa: "سرداب فراموش‌شده خرابه‌ها",
			x: RUINS.CX - 13.5,
			z: RUINS.CZ - 10.5,
			rot: .65,
			biome: "ruins"
		},
		{
			id: "mushroom_hollow",
			nameFa: "خلوتگاه اسپورهای طلایی",
			x: MUSHROOM.CX - 14.5,
			z: MUSHROOM.CZ + 12,
			rot: .95,
			biome: "mushroom"
		}
	].map((s) => {
		let bestX = s.x;
		let bestZ = s.z;
		let bestY = groundHeightAt(bestX, bestZ, meta);
		if (bestY < .45) for (let step = 1; step <= 8; step += 1) {
			const tx = s.x * (1 - step * .06);
			const tz = s.z * (1 - step * .06);
			const ty = groundHeightAt(tx, tz, meta);
			if (ty >= .45) {
				bestX = tx;
				bestZ = tz;
				bestY = ty;
				break;
			}
		}
		return {
			id: s.id,
			nameFa: s.nameFa,
			x: bestX,
			y: bestY,
			z: bestZ,
			rotationY: s.rot,
			biome: s.biome
		};
	});
	const wreckSite = {
		x: AIRPLANE_WRECK.CX,
		y: groundHeightAt(AIRPLANE_WRECK.CX, AIRPLANE_WRECK.CZ, meta),
		z: AIRPLANE_WRECK.CZ,
		rotationY: -.58
	};
	const ancientBoneSites = [
		{
			id: "bone-ruins-edge",
			nameFa: "استخوان‌های باستانی نگهبان",
			loreFa: "کتیبه‌ای در میان استخوان‌ها از طوفانی کهن و راز معبد خورشید می‌گوید.",
			x: RUINS.CX + 11.5,
			z: RUINS.CZ + 9.5,
			rot: .45
		},
		{
			id: "bone-volcano-pass",
			nameFa: "بقایای کاوشگر آتشفشان",
			loreFa: "استخوان‌های سوخته در خاکستر؛ یادگاری از نخستین کاوشگران قله آتش.",
			x: VOLCANO.CX - 15.5,
			z: VOLCANO.CZ + 10.5,
			rot: -1.1
		},
		{
			id: "bone-skull-cove",
			nameFa: "محراب دنده و جمجمه خلیج",
			loreFa: "جمجمه‌های باستانی رو به دریا؛ هشدار دزدان قدیمی خلیج.",
			x: SHIPWRECK.HULL_CX - 10.5,
			z: SHIPWRECK.HULL_CZ - 8.5,
			rot: 2.1
		},
		{
			id: "bone-jungle-trail",
			nameFa: "اسکلت گمشده بیشه‌زار",
			loreFa: "در دل علف‌ها بقایای مسافری قدیمی و پادزهری دست‌نخورده یافت شد.",
			x: -11.5,
			z: 27.5,
			rot: .85
		}
	].map((b) => {
		let bx = b.x;
		let bz = b.z;
		let by = groundHeightAt(bx, bz, meta);
		if (by < .45) for (let step = 1; step <= 6; step += 1) {
			const tx = b.x * (1 - step * .08);
			const tz = b.z * (1 - step * .08);
			const ty = groundHeightAt(tx, tz, meta);
			if (ty >= .45) {
				bx = tx;
				bz = tz;
				by = ty;
				break;
			}
		}
		return {
			id: b.id,
			nameFa: b.nameFa,
			loreFa: b.loreFa,
			x: bx,
			y: by,
			z: bz,
			rotationY: b.rot
		};
	});
	const mysterySpots = [
		{
			id: "mystery-center-urn",
			kind: "mystery_urn",
			nameFa: "کوزه سفالی ناشناخته",
			x: 13.5,
			z: -14.5,
			biome: "center"
		},
		{
			id: "mystery-beach-bottle",
			kind: "message_bottle",
			nameFa: "بطری اسرارآمیز ساحل",
			x: -24.5,
			z: 49.5,
			biome: "center"
		},
		{
			id: "mystery-mushroom-shroom",
			kind: "glowing_shroom",
			nameFa: "قارچ عجیب شب‌تاب",
			x: MUSHROOM.CX + 10.5,
			z: MUSHROOM.CZ + 8.5,
			biome: "mushroom"
		},
		{
			id: "mystery-ruins-totem",
			kind: "ancient_totem",
			nameFa: "توتم باستانی مرموز",
			x: RUINS.CX + 8.5,
			z: RUINS.CZ - 11.5,
			biome: "ruins"
		},
		{
			id: "mystery-volcano-crystal",
			kind: "unstable_crystal",
			nameFa: "کریستال ناپایدار آتشفشان",
			x: VOLCANO.CX - 9.5,
			z: VOLCANO.CZ - 13,
			biome: "volcano"
		},
		{
			id: "mystery-spring-pool",
			kind: "shadow_pool",
			nameFa: "چشمه کوچک سایه",
			x: SPRING.CX + 12.5,
			z: SPRING.CZ - 7.5,
			biome: "spring"
		},
		{
			id: "mystery-bay-casket",
			kind: "cursed_casket",
			nameFa: "صندوقچه مرموز خلیج",
			x: SHIPWRECK.HEADLAND_CX - 11.5,
			z: SHIPWRECK.HEADLAND_CZ + 12.5,
			biome: "shipwreck"
		}
	].map((m) => {
		let mx = m.x + (rng() - .5) * 3.5;
		let mz = m.z + (rng() - .5) * 3.5;
		let my = groundHeightAt(mx, mz, meta);
		if (my < .45) for (let step = 1; step <= 8; step += 1) {
			const tx = mx * (1 - step * .08);
			const tz = mz * (1 - step * .08);
			const ty = groundHeightAt(tx, tz, meta);
			if (ty >= .45) {
				mx = tx;
				mz = tz;
				my = ty;
				break;
			}
		}
		return {
			id: m.id,
			kind: m.kind,
			nameFa: m.nameFa,
			x: mx,
			y: my,
			z: mz,
			rotationY: rng() * Math.PI * 2,
			biome: m.biome,
			trapRoll: rng()
		};
	});
	const cellSize = 4;
	const grid = /* @__PURE__ */ new Map();
	const cellKey = (cx, cz) => `${cx},${cz}`;
	const addProp = (prop) => {
		props.push(prop);
		const gx = Math.floor(prop.x / cellSize);
		const gz = Math.floor(prop.z / cellSize);
		const key = cellKey(gx, gz);
		const list = grid.get(key);
		if (list) list.push(prop);
		else grid.set(key, [prop]);
	};
	for (let i = 0; i < 8; i += 1) {
		const a = i / 8 * Math.PI * 2 + .22;
		const rx = RUINS.CX + Math.cos(a) * 6.8;
		const rz = RUINS.CZ + Math.sin(a) * 6;
		addProp({
			id: `column-${i}`,
			kind: "column",
			x: rx,
			y: groundHeightAt(rx, rz, meta),
			z: rz,
			radius: .72,
			scale: i % 2 === 0 ? 1.08 : .85,
			rotationY: a,
			variant: i % 3
		});
	}
	for (let i = 0; i < 6; i += 1) {
		const a = i / 6 * Math.PI * 2 + .45;
		const mx = SPRING.CX + Math.cos(a) * 7.6;
		const mz = SPRING.CZ + Math.sin(a) * 7.4;
		addProp({
			id: `monolith-${i}`,
			kind: "column",
			x: mx,
			y: groundHeightAt(mx, mz, meta),
			z: mz,
			radius: .7,
			scale: .9 + i % 2 * .22,
			rotationY: a,
			variant: 0
		});
	}
	const slopeAt = (x, z) => {
		const h0 = groundHeightAt(x, z, meta);
		const d = .8;
		const dx = Math.abs(groundHeightAt(x + d, z, meta) - h0) / d;
		const dz = Math.abs(groundHeightAt(x, z + d, meta) - h0) / d;
		return Math.max(dx, dz);
	};
	const canPlace = (x, z, radius, minY, maxY, maxSlope = .54, keepTrailsClear = false) => {
		const y = groundHeightAt(x, z, meta);
		if (y < minY || y > maxY) return false;
		if (slopeAt(x, z) > maxSlope) return false;
		if (Math.hypot(x - CONFIG.WORLD.SPAWN_X, z - CONFIG.WORLD.SPAWN_Z) < CONFIG.WORLD.SPAWN_CLEAR_RADIUS + radius) return false;
		if (Math.hypot(x - CAMPFIRE.CX, z - CAMPFIRE.CZ) < 4.6 + radius) return false;
		if (Math.hypot(x - SPRING.CX, z - SPRING.CZ) < 6.4 + radius) return false;
		for (const pad of buildPads) if (Math.hypot(x - pad.x, z - pad.z) < 2.6 + radius) return false;
		for (const secret of secretSpots) if (Math.hypot(x - secret.x, z - secret.z) < 3 + radius) return false;
		for (const mystery of mysterySpots) if (Math.hypot(x - mystery.x, z - mystery.z) < 2.6 + radius) return false;
		if (Math.hypot(x - AIRPLANE_WRECK.CX, z - AIRPLANE_WRECK.CZ) < 5.2 + radius) return false;
		for (const bone of ancientBoneSites) if (Math.hypot(x - bone.x, z - bone.z) < 2.2 + radius) return false;
		for (const spot of fishingSpots) if (Math.hypot(x - spot.x, z - spot.z) < 2.8 + radius) return false;
		if (keepTrailsClear) {
			if (Math.min(distToSegment(x, z, 0, 4, RUINS.CX + 6, RUINS.CZ + 5), distToSegment(x, z, 0, 4, VOLCANO.CX - 13, VOLCANO.CZ + 7), distToSegment(x, z, 0, 4, MUSHROOM.CX + 6, MUSHROOM.CZ - 5), distToSegment(x, z, 0, 4, SHIPWRECK.CX - 6, SHIPWRECK.CZ - 5), distToSegment(x, z, 0, 2, SPRING.CX, SPRING.CZ + 8), distToSegment(x, z, 0, 6, southSpot.x, southSpot.z)) < 2.3 + radius) return false;
		}
		for (const obs of obstacles) if (Math.hypot(x - obs.x, z - obs.z) < obs.radius + radius + 1.45) return false;
		const gx = Math.floor(x / cellSize);
		const gz = Math.floor(z / cellSize);
		for (let ox = -1; ox <= 1; ox += 1) for (let oz = -1; oz <= 1; oz += 1) {
			const bucket = grid.get(cellKey(gx + ox, gz + oz));
			if (!bucket) continue;
			for (const existing of bucket) {
				const minGap = Math.max(CONFIG.WORLD.MIN_PROP_SPACING, existing.radius + radius + .72);
				if (Math.hypot(x - existing.x, z - existing.z) < minGap) return false;
			}
		}
		return true;
	};
	const scatterDisk = (kind, count, colliderRadius, cx, cz, rx, rz, rMin, rMax, minY, maxY, scaleMin, scaleMax, variants = 3, maxSlope = .54, keepTrailsClear = false) => {
		let placed = 0;
		let attempts = 0;
		const maxAttempts = count * 38;
		while (placed < count && attempts < maxAttempts) {
			attempts += 1;
			const phi = rng() * Math.PI * 2;
			const r = rMin + Math.sqrt(rng()) * (rMax - rMin);
			const x = cx + Math.cos(phi) * rx * r;
			const z = cz + Math.sin(phi) * rz * r;
			const scale = scaleMin + rng() * (scaleMax - scaleMin);
			const scaledRadius = colliderRadius * scale;
			if (!canPlace(x, z, scaledRadius, minY, maxY, maxSlope, keepTrailsClear)) continue;
			addProp({
				id: `${kind}-${props.length}`,
				kind,
				x,
				y: groundHeightAt(x, z, meta),
				z,
				radius: scaledRadius,
				scale,
				rotationY: rng() * Math.PI * 2,
				variant: Math.floor(rng() * variants)
			});
			placed += 1;
		}
	};
	scatterDisk("palm", CONFIG.PROPS.PALM_COUNT, CONFIG.PROPS.PALM_COLLIDER_RADIUS, 0, 0, CONFIG.WORLD.ISLAND_RX, CONFIG.WORLD.ISLAND_RZ, .62, .94, .25, 1.75, .96, 1.44, 3, .56, true);
	scatterDisk("banana", Math.floor(CONFIG.PROPS.BANANA_TREE_COUNT * .55), CONFIG.PROPS.BANANA_COLLIDER_RADIUS, 0, 4, 42, 36, .14, .88, 1.25, 3.6, .95, 1.28, 3, .52, true);
	scatterDisk("banana", Math.ceil(CONFIG.PROPS.BANANA_TREE_COUNT * .45), CONFIG.PROPS.BANANA_COLLIDER_RADIUS, 0, 0, 74, 62, .42, .84, 1.15, 3.4, .95, 1.28, 3, .52, true);
	scatterDisk("banyan", CONFIG.PROPS.BANYAN_TREE_COUNT, CONFIG.PROPS.BANYAN_COLLIDER_RADIUS, 0, 2, 46, 40, .12, .92, 1.45, 3.9, .95, 1.32, 3, .48, true);
	scatterDisk("willow", Math.floor(CONFIG.PROPS.WILLOW_TREE_COUNT * .55), CONFIG.PROPS.WILLOW_COLLIDER_RADIUS, SPRING.CX, SPRING.CZ, 22, 20, .38, .95, 1.25, 3.6, .92, 1.3, 2, .52, false);
	scatterDisk("willow", Math.ceil(CONFIG.PROPS.WILLOW_TREE_COUNT * .45), CONFIG.PROPS.WILLOW_COLLIDER_RADIUS, MUSHROOM.CX, MUSHROOM.CZ, 22, 20, .25, .95, 1.25, 3.5, .92, 1.3, 2, .52, false);
	scatterDisk("jungle", 95, CONFIG.PROPS.JUNGLE_COLLIDER_RADIUS, 0, 3, 38, 34, .16, .94, 1.35, 4.1, .92, 1.38, 5, .5, true);
	scatterDisk("jungle", CONFIG.PROPS.JUNGLE_TREE_COUNT - 95, CONFIG.PROPS.JUNGLE_COLLIDER_RADIUS, 0, 2, 78, 66, .25, .88, 1.35, 4.3, .96, 1.45, 5, .5, true);
	scatterDisk("pine", CONFIG.PROPS.PINE_TREE_COUNT, CONFIG.PROPS.PINE_COLLIDER_RADIUS, 0, -4, 74, 62, .16, .88, 1.6, 5.2, .96, 1.42, 3, .54, true);
	scatterDisk("baobab", CONFIG.PROPS.BAOBAB_TREE_COUNT, CONFIG.PROPS.BAOBAB_COLLIDER_RADIUS, 0, 2, 68, 56, .2, .85, 1.5, 4.1, .96, 1.28, 3, .45, true);
	scatterDisk("bamboo", Math.ceil(CONFIG.PROPS.BAMBOO_COUNT * .5), CONFIG.PROPS.BAMBOO_COLLIDER_RADIUS, SPRING.CX, SPRING.CZ, 24, 22, .35, .95, 1.2, 3.8, .94, 1.34, 3, .52, false);
	scatterDisk("bamboo", Math.floor(CONFIG.PROPS.BAMBOO_COUNT * .5), CONFIG.PROPS.BAMBOO_COLLIDER_RADIUS, 16, 6, 36, 32, .22, .9, 1.25, 3.8, .94, 1.34, 3, .52, true);
	scatterDisk("mangrove", CONFIG.PROPS.MANGROVE_COUNT, CONFIG.PROPS.MANGROVE_COLLIDER_RADIUS, 0, 0, CONFIG.WORLD.ISLAND_RX, CONFIG.WORLD.ISLAND_RZ, .72, .96, .12, 1.05, .92, 1.28, 3, .55, false);
	scatterDisk("maple", CONFIG.PROPS.MAPLE_TREE_COUNT, CONFIG.PROPS.MAPLE_COLLIDER_RADIUS, 0, 0, 62, 52, .18, .88, 1.45, 4.3, .95, 1.32, 3, .5, true);
	scatterDisk("rock", CONFIG.PROPS.ROCK_COUNT, CONFIG.PROPS.ROCK_COLLIDER_RADIUS, 0, 0, 80, 68, .14, .94, .7, 7.2, .85, 1.42, 3, .68, true);
	scatterDisk("bush", 48, CONFIG.PROPS.BUSH_COLLIDER_RADIUS, 0, 3, 36, 32, .12, .95, 1.3, 3.9, .88, 1.24, 2, .5, false);
	scatterDisk("bush", CONFIG.PROPS.BUSH_COUNT - 48, CONFIG.PROPS.BUSH_COLLIDER_RADIUS, 0, 2, 74, 62, .25, .85, 1.35, 3.9, .88, 1.24, 2, .5, false);
	scatterDisk("shell", CONFIG.PROPS.SHELL_COUNT, 0, 0, 0, CONFIG.WORLD.ISLAND_RX, CONFIG.WORLD.ISLAND_RZ, .64, .95, .08, 1.25, .9, 1.35, 3, .55, false);
	scatterDisk("mushroom", CONFIG.PROPS.GIANT_MUSHROOM_COUNT, CONFIG.PROPS.MUSHROOM_COLLIDER_RADIUS, MUSHROOM.CX, MUSHROOM.CZ, MUSHROOM.RADIUS, MUSHROOM.RADIUS * .9, .08, .9, 1.3, 3.4, .95, 1.44, 2, .48, false);
	scatterDisk("crystal", 12, CONFIG.PROPS.CRYSTAL_COLLIDER_RADIUS, SPRING.CX, SPRING.CZ, 14.5, 13.5, .42, .95, 1.3, 3.6, .9, 1.4, 2, .65, false);
	scatterDisk("crystal", 12, CONFIG.PROPS.CRYSTAL_COLLIDER_RADIUS, MUSHROOM.CX, MUSHROOM.CZ, 15.5, 14.5, .22, .92, 1.3, 3.4, .85, 1.3, 2, .62, false);
	return {
		seed,
		lobePhaseA,
		lobePhaseB,
		lobePhaseC,
		obstacles,
		props,
		fishingSpots,
		buildPads,
		landmarkSites,
		secretSpots,
		mysterySpots,
		ancientBoneSites,
		wreckSite
	};
}
function stepPlayerPhysics(pos, inputDx, inputDz, dt, world, speedScale = 1, seaLevelOffset = 0) {
	const len = Math.hypot(inputDx, inputDz);
	if (len <= 1e-4 || dt <= 0) {
		const currH = groundHeightAt(pos.x, pos.z, world);
		return {
			x: pos.x,
			y: currH,
			z: pos.z,
			moved: false,
			isSwimming: currH < seaLevelOffset - .32
		};
	}
	const clampedScale = (len > 1 ? 1 / len : 1) * Math.max(.2, speedScale);
	const vx = inputDx * clampedScale * CONFIG.PLAYER.MOVE_SPEED;
	const vz = inputDz * clampedScale * CONFIG.PLAYER.MOVE_SPEED;
	const currY = groundHeightAt(pos.x, pos.z, world);
	let nextX = pos.x + vx * dt;
	let nextZ = pos.z + vz * dt;
	const resolveCircle = (cx, cz, r) => {
		if (r <= 0) return;
		const minDist = CONFIG.PLAYER.RADIUS + r;
		const dx = nextX - cx;
		const dz = nextZ - cz;
		const distSq = dx * dx + dz * dz;
		if (distSq < minDist * minDist) {
			const dist = Math.sqrt(distSq);
			if (dist > 1e-5) {
				const push = minDist - dist;
				nextX += dx / dist * push;
				nextZ += dz / dist * push;
			} else nextX += minDist;
		}
	};
	for (let pass = 0; pass < 2; pass += 1) {
		for (const obs of world.obstacles) resolveCircle(obs.x, obs.z, obs.radius);
		for (const prop of world.props) resolveCircle(prop.x, prop.z, prop.radius);
	}
	const minWalkableY = CONFIG.WORLD.MIN_SWIM_HEIGHT + Math.min(.45, seaLevelOffset * .7);
	const isTerrainBlocked = (tx, tz) => {
		const halfSpan = CONFIG.WORLD.TERRAIN_SIZE * .47;
		if (Math.abs(tx) > halfSpan || Math.abs(tz) > halfSpan) return true;
		const targetY = groundHeightAt(tx, tz, world);
		if (targetY < minWalkableY) return true;
		const stepDist = Math.max(.05, Math.hypot(tx - pos.x, tz - pos.z));
		if ((targetY - currY) / stepDist > CONFIG.WORLD.MAX_CLIMB_SLOPE) return true;
		return false;
	};
	if (isTerrainBlocked(nextX, nextZ)) {
		const canSlideX = !isTerrainBlocked(nextX, pos.z);
		const canSlideZ = !isTerrainBlocked(pos.x, nextZ);
		if (canSlideX) nextZ = pos.z;
		else if (canSlideZ) nextX = pos.x;
		else {
			nextX = pos.x;
			nextZ = pos.z;
		}
	}
	const finalY = groundHeightAt(nextX, nextZ, world);
	const moved = Math.hypot(nextX - pos.x, nextZ - pos.z) > 1e-4;
	const isSwimming = finalY < seaLevelOffset - .32;
	return {
		x: nextX,
		y: finalY,
		z: nextZ,
		moved,
		isSwimming
	};
}
function computeVirtualJoystickVector(originX, originY, currentX, currentY, maxRadius = CONFIG.JOYSTICK.MAX_RADIUS_PX, deadzoneRatio = CONFIG.JOYSTICK.DEADZONE_RATIO) {
	const rawDx = currentX - originX;
	const rawDy = currentY - originY;
	const dist = Math.hypot(rawDx, rawDy);
	if (dist <= 1e-5 || maxRadius <= 0) return {
		dx: 0,
		dy: 0,
		knobX: 0,
		knobY: 0,
		magnitude: 0
	};
	const clampedDist = Math.min(dist, maxRadius);
	const knobX = rawDx / dist * clampedDist;
	const knobY = rawDy / dist * clampedDist;
	const ratio = clampedDist / maxRadius;
	if (ratio < deadzoneRatio) return {
		dx: 0,
		dy: 0,
		knobX,
		knobY,
		magnitude: 0
	};
	const normalizedMag = (ratio - deadzoneRatio) / Math.max(1e-5, 1 - deadzoneRatio);
	return {
		dx: rawDx / dist * normalizedMag,
		dy: rawDy / dist * normalizedMag,
		knobX,
		knobY,
		magnitude: normalizedMag
	};
}
// src/components/VirtualJoystick.tsx
function VirtualJoystick({ enabled, onChange }) {
	const zoneRef = (0, import_react.useRef)(null);
	const [stick, setStick] = (0, import_react.useState)(null);
	const stickRef = (0, import_react.useRef)(null);
	const maxRadius = CONFIG.JOYSTICK.MAX_RADIUS_PX;
	const updateStick = (0, import_react.useCallback)((next, dx, dy) => {
		stickRef.current = next;
		setStick(next);
		onChange(dx, dy);
	}, [onChange]);
	(0, import_react.useEffect)(() => {
		if (!enabled && stickRef.current !== null) {
			stickRef.current = null;
			setStick(null);
			onChange(0, 0);
		}
	}, [enabled, onChange]);
	const handlePointerDown = (0, import_react.useCallback)((event) => {
		if (!enabled) return;
		if (stickRef.current !== null) return;
		const zone = zoneRef.current;
		if (!zone) return;
		const rect = zone.getBoundingClientRect();
		const rawX = event.clientX - rect.left;
		const rawY = event.clientY - rect.top;
		const originX = rawX;
		const originY = rawY;
		event.stopPropagation();
		try {
			zone.setPointerCapture(event.pointerId);
		} catch {}
		const vec = computeVirtualJoystickVector(originX, originY, rawX, rawY, maxRadius);
		updateStick({
			pointerId: event.pointerId,
			originX,
			originY,
			knobX: vec.knobX,
			knobY: vec.knobY
		}, vec.dx, vec.dy);
	}, [
		enabled,
		maxRadius,
		updateStick
	]);
	const handlePointerMove = (0, import_react.useCallback)((event) => {
		const current = stickRef.current;
		if (!current || current.pointerId !== event.pointerId) return;
		const zone = zoneRef.current;
		if (!zone) return;
		const rect = zone.getBoundingClientRect();
		const rawX = event.clientX - rect.left;
		const rawY = event.clientY - rect.top;
		const vec = computeVirtualJoystickVector(current.originX, current.originY, rawX, rawY, maxRadius);
		updateStick({
			pointerId: current.pointerId,
			originX: current.originX,
			originY: current.originY,
			knobX: vec.knobX,
			knobY: vec.knobY
		}, vec.dx, vec.dy);
	}, [maxRadius, updateStick]);
	const handlePointerEnd = (0, import_react.useCallback)((event) => {
		const current = stickRef.current;
		if (!current || current.pointerId !== event.pointerId) return;
		const zone = zoneRef.current;
		if (zone) try {
			if (zone.hasPointerCapture(event.pointerId)) zone.releasePointerCapture(event.pointerId);
		} catch {}
		updateStick(null, 0, 0);
	}, [updateStick]);
	if (!enabled) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: zoneRef,
		"data-testid": "virtual-joystick-zone",
		onPointerDown: handlePointerDown,
		onPointerMove: handlePointerMove,
		onPointerUp: handlePointerEnd,
		onPointerCancel: handlePointerEnd,
		className: "absolute bottom-3.5 right-3 w-[178px] h-[178px] sm:w-[196px] sm:h-[196px] rounded-full z-15 touch-none select-none cursor-grab active:cursor-grabbing flex items-center justify-center",
		children: stick ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-testid": "virtual-joystick-active",
			className: "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/85 bg-white/20 flex items-center justify-center",
			style: {
				left: `${stick.originX}px`,
				top: `${stick.originY}px`,
				width: `${maxRadius * 2}px`,
				height: `${maxRadius * 2}px`,
				boxShadow: "0 8px 22px rgba(10, 62, 102, 0.28)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-b from-white to-[#ffe8a3] border-2 border-white",
				style: {
					transform: `translate(${stick.knobX}px, ${stick.knobY}px)`,
					boxShadow: "0 6px 14px rgba(12, 66, 108, 0.38)"
				}
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-none flex flex-col items-center gap-1.5 opacity-90",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-22 h-22 sm:w-24 sm:h-24 rounded-full border-2 border-dashed border-white/85 bg-white/18 flex items-center justify-center shadow-lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/92 shadow-md border border-[#ffe8a3]" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] font-extrabold text-white whitespace-nowrap",
				style: { textShadow: "0 2px 4px rgba(10, 58, 94, 0.78)" },
				children: "حرکت (لمس و کشیدن)"
			})]
		})
	});
}
// src/game/audio.ts
function computeWeatherAmbienceProfile(weather, opts) {
	const effectiveWeather = opts.activeEvent === "lightning_storm" && weather !== "storm" ? "storm" : weather;
	const danger = Math.max(0, Math.min(1, opts.dangerLevel ?? 0));
	const shoreBoost = opts.nearShore ? 1.65 : .72;
	const coastWindBoost = opts.nearShore ? 1.18 : .94;
	const playScale = opts.isPlaying ? 1 : .68;
	const isTsunami = opts.activeEvent === "tsunami";
	const isAutumnBreeze = opts.activeEvent === "autumn_breeze";
	const isCyclone = opts.activeEvent === "cyclone";
	const isBloodMoon = opts.activeEvent === "blood_moon";
	const isSolarFlare = opts.activeEvent === "solar_flare";
	let rainIntensity = 0;
	let rainGain = 1e-4;
	let rainFilterHz = 1650;
	let baseWind = .015;
	let windFilterHz = 420;
	let windGustSpeed = .48;
	let windGustDepth = .22;
	let windHowlGain = 1e-4;
	let windHowlHz = 440;
	let surfWeatherMult = 1;
	let surfCycleSpeed = .58;
	let surfFilterBaseHz = 250;
	let surfFilterSpanHz = 190;
	let surfFoamGain = .004;
	let surfFoamFilterHz = 1250;
	if (effectiveWeather === "rain") {
		rainIntensity = .65;
		rainGain = .092;
		rainFilterHz = 2350;
		baseWind = .048;
		windFilterHz = 640;
		windGustSpeed = .95;
		windGustDepth = .36;
		windHowlGain = .0065;
		windHowlHz = 510;
		surfWeatherMult = 1.42;
		surfCycleSpeed = .88;
		surfFilterBaseHz = 320;
		surfFilterSpanHz = 270;
		surfFoamGain = .014;
		surfFoamFilterHz = 1520;
	} else if (effectiveWeather === "storm") {
		rainIntensity = 1;
		rainGain = .155;
		rainFilterHz = 2950;
		baseWind = .118;
		windFilterHz = 860;
		windGustSpeed = 1.55;
		windGustDepth = .48;
		windHowlGain = .024;
		windHowlHz = 650;
		surfWeatherMult = 1.95;
		surfCycleSpeed = 1.32;
		surfFilterBaseHz = 410;
		surfFilterSpanHz = 440;
		surfFoamGain = .032;
		surfFoamFilterHz = 1850;
	} else if (effectiveWeather === "fog") {
		baseWind = .028;
		windFilterHz = 340;
		windGustSpeed = .34;
		windGustDepth = .16;
		surfWeatherMult = .84;
		surfCycleSpeed = .46;
		surfFilterBaseHz = 210;
		surfFilterSpanHz = 140;
		surfFoamGain = .002;
		surfFoamFilterHz = 1050;
	}
	if (isAutumnBreeze) {
		baseWind *= 1.32;
		windFilterHz += 110;
		windGustDepth = Math.min(.55, windGustDepth + .12);
		windHowlGain = Math.max(windHowlGain, .005);
	}
	if (isCyclone) {
		baseWind = Math.max(baseWind * 1.45, .165);
		windFilterHz += 260;
		windGustSpeed = Math.max(windGustSpeed * 1.35, 2.25);
		windGustDepth = Math.min(.68, windGustDepth + .24);
		windHowlGain = Math.max(windHowlGain * 1.6, .038);
		windHowlHz = 760;
		surfWeatherMult *= 1.32;
		surfFoamGain *= 1.4;
	}
	if (isBloodMoon) {
		baseWind *= 1.2;
		windFilterHz = Math.max(260, windFilterHz - 80);
		windHowlGain = Math.max(windHowlGain, .009);
		windHowlHz = 320;
	}
	if (isSolarFlare) {
		baseWind *= 1.12;
		windFilterHz += 150;
	}
	if (isTsunami) {
		surfWeatherMult *= 1.48;
		surfCycleSpeed *= 1.35;
		surfFilterBaseHz += 110;
		surfFilterSpanHz += 180;
		surfFoamGain *= 1.65;
	}
	const windGain = (baseWind * coastWindBoost + danger * (effectiveWeather === "clear" ? .018 : .012)) * (opts.isPlaying ? 1 : .72);
	const surfGain = (opts.isPlaying ? .052 * shoreBoost : .036) * surfWeatherMult;
	return {
		effectiveWeather,
		rainIntensity,
		rainGain: opts.isPlaying ? rainGain : rainGain * .65,
		rainFilterHz,
		windGain,
		windFilterHz: windFilterHz + danger * 180,
		windGustSpeed,
		windGustDepth,
		windHowlGain: windHowlGain * playScale,
		windHowlHz,
		surfGain,
		surfCycleSpeed,
		surfFilterBaseHz,
		surfFilterSpanHz,
		surfFoamGain: surfFoamGain * (opts.nearShore ? 1.35 : .75) * playScale,
		surfFoamFilterHz
	};
}
var IslandAudioEngine = class {
	constructor() {
		this.ctx = null;
		this.masterGain = null;
		this.sfxBus = null;
		this.reverbSend = null;
		this.surfGain = null;
		this.surfFilter = null;
		this.surfFoamGain = null;
		this.surfFoamFilter = null;
		this.rainGain = null;
		this.rainFilter = null;
		this.windGain = null;
		this.windFilter = null;
		this.windHowlGain = null;
		this.windHowlFilter = null;
		this.fireGain = null;
		this.musicBus = null;
		this.musicFilter = null;
		this.calmLayerGain = null;
		this.mysticLayerGain = null;
		this.dangerLayerGain = null;
		this.dangerFilter = null;
		this.noiseBuffer = null;
		this.muted = false;
		this.ambientStarted = false;
		this.nextChirpTimer = 0;
		this.nextCrackleTimer = 0;
		this.nextMusicNoteTimer = .5;
		this.nextBassTimer = .25;
		this.musicStepIdx = 0;
		this.surfPhase = 0;
		this.gustPhase = 0;
		this.smoothWindLevel = .015;
		this.smoothSurfLevel = .04;
		this.smoothRainLevel = 1e-4;
		this.currentDanger = 0;
		this.currentMystic = 0;
	}
	ensureContext() {
		if (typeof window === "undefined") return null;
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return null;
		if (!this.ctx) try {
			const ctx = new AudioCtx();
			this.ctx = ctx;
			const compressor = ctx.createDynamicsCompressor();
			compressor.threshold.value = -15;
			compressor.knee.value = 18;
			compressor.ratio.value = 3.8;
			compressor.attack.value = .006;
			compressor.release.value = .22;
			this.masterGain = ctx.createGain();
			this.masterGain.gain.value = this.muted ? 0 : .8;
			this.masterGain.connect(compressor);
			compressor.connect(ctx.destination);
			this.sfxBus = ctx.createGain();
			this.sfxBus.gain.value = 1;
			this.sfxBus.connect(this.masterGain);
			const delayL = ctx.createDelay(.6);
			delayL.delayTime.value = .095;
			const delayR = ctx.createDelay(.6);
			delayR.delayTime.value = .145;
			const delayFb = ctx.createGain();
			delayFb.gain.value = .22;
			const revLp = ctx.createBiquadFilter();
			revLp.type = "lowpass";
			revLp.frequency.value = 2600;
			const revOut = ctx.createGain();
			revOut.gain.value = .24;
			this.reverbSend = ctx.createGain();
			this.reverbSend.gain.value = .36;
			this.reverbSend.connect(delayL);
			this.reverbSend.connect(delayR);
			delayL.connect(revLp);
			delayR.connect(revLp);
			revLp.connect(delayFb);
			delayFb.connect(delayL);
			revLp.connect(revOut);
			revOut.connect(this.masterGain);
			const sampleRate = ctx.sampleRate;
			const len = Math.floor(sampleRate * 3);
			const buf = ctx.createBuffer(1, len, sampleRate);
			const data = buf.getChannelData(0);
			let b0 = 0;
			let b1 = 0;
			let b2 = 0;
			for (let i = 0; i < len; i += 1) {
				const white = Math.random() * 2 - 1;
				b0 = .997 * b0 + white * .029;
				b1 = .985 * b1 + white * .032;
				b2 = .95 * b2 + white * .048;
				data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2) * 1.9));
			}
			this.noiseBuffer = buf;
		} catch {
			return null;
		}
		if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
		return this.ctx;
	}
	unlockAndStartAmbience() {
		const ctx = this.ensureContext();
		if (!ctx || !this.masterGain || !this.noiseBuffer || this.ambientStarted) return;
		this.ambientStarted = true;
		try {
			const surfSrc = ctx.createBufferSource();
			surfSrc.buffer = this.noiseBuffer;
			surfSrc.loop = true;
			const surfFilter = ctx.createBiquadFilter();
			surfFilter.type = "lowpass";
			surfFilter.frequency.value = 360;
			surfFilter.Q.value = .85;
			const surfGain = ctx.createGain();
			surfGain.gain.value = .05;
			surfSrc.connect(surfFilter);
			surfFilter.connect(surfGain);
			surfGain.connect(this.masterGain);
			const surfFoamFilter = ctx.createBiquadFilter();
			surfFoamFilter.type = "bandpass";
			surfFoamFilter.frequency.value = 1350;
			surfFoamFilter.Q.value = .9;
			const surfFoamGain = ctx.createGain();
			surfFoamGain.gain.value = .002;
			surfSrc.connect(surfFoamFilter);
			surfFoamFilter.connect(surfFoamGain);
			surfFoamGain.connect(this.masterGain);
			surfSrc.start();
			this.surfGain = surfGain;
			this.surfFilter = surfFilter;
			this.surfFoamGain = surfFoamGain;
			this.surfFoamFilter = surfFoamFilter;
			const rainSrc = ctx.createBufferSource();
			rainSrc.buffer = this.noiseBuffer;
			rainSrc.loop = true;
			const rainFilter = ctx.createBiquadFilter();
			rainFilter.type = "bandpass";
			rainFilter.frequency.value = 2100;
			rainFilter.Q.value = .55;
			const rainGain = ctx.createGain();
			rainGain.gain.value = 1e-4;
			rainSrc.connect(rainFilter);
			rainFilter.connect(rainGain);
			rainGain.connect(this.masterGain);
			rainSrc.start();
			this.rainGain = rainGain;
			this.rainFilter = rainFilter;
			const windSrc = ctx.createBufferSource();
			windSrc.buffer = this.noiseBuffer;
			windSrc.loop = true;
			const windFilter = ctx.createBiquadFilter();
			windFilter.type = "bandpass";
			windFilter.frequency.value = 460;
			windFilter.Q.value = 1.6;
			const windGain = ctx.createGain();
			windGain.gain.value = 1e-4;
			windSrc.connect(windFilter);
			windFilter.connect(windGain);
			windGain.connect(this.masterGain);
			const windHowlFilter = ctx.createBiquadFilter();
			windHowlFilter.type = "bandpass";
			windHowlFilter.frequency.value = 560;
			windHowlFilter.Q.value = 5.2;
			const windHowlGain = ctx.createGain();
			windHowlGain.gain.value = 1e-4;
			windSrc.connect(windHowlFilter);
			windHowlFilter.connect(windHowlGain);
			windHowlGain.connect(this.masterGain);
			windSrc.start();
			this.windGain = windGain;
			this.windFilter = windFilter;
			this.windHowlGain = windHowlGain;
			this.windHowlFilter = windHowlFilter;
			const fireSrc = ctx.createBufferSource();
			fireSrc.buffer = this.noiseBuffer;
			fireSrc.loop = true;
			const fireFilter = ctx.createBiquadFilter();
			fireFilter.type = "bandpass";
			fireFilter.frequency.value = 920;
			fireFilter.Q.value = .9;
			const fireGain = ctx.createGain();
			fireGain.gain.value = 1e-4;
			fireSrc.connect(fireFilter);
			fireFilter.connect(fireGain);
			fireGain.connect(this.masterGain);
			fireSrc.start();
			this.fireGain = fireGain;
			const musicFilter = ctx.createBiquadFilter();
			musicFilter.type = "lowpass";
			musicFilter.frequency.value = 2500;
			const musicBus = ctx.createGain();
			musicBus.gain.value = .68;
			musicFilter.connect(musicBus);
			musicBus.connect(this.masterGain);
			if (this.reverbSend) musicBus.connect(this.reverbSend);
			this.musicFilter = musicFilter;
			this.musicBus = musicBus;
			const calmLayerGain = ctx.createGain();
			calmLayerGain.gain.value = 1e-4;
			calmLayerGain.connect(musicFilter);
			for (const freq of [
				146.83,
				220,
				293.66
			]) {
				const osc = ctx.createOscillator();
				osc.type = "sine";
				osc.frequency.value = freq;
				const g = ctx.createGain();
				g.gain.value = freq < 180 ? .48 : .24;
				osc.connect(g);
				g.connect(calmLayerGain);
				osc.start();
			}
			this.calmLayerGain = calmLayerGain;
			const mysticLayerGain = ctx.createGain();
			mysticLayerGain.gain.value = 1e-4;
			mysticLayerGain.connect(musicFilter);
			for (const freq of [
				110,
				164.81,
				246.94
			]) {
				const osc = ctx.createOscillator();
				osc.type = "triangle";
				osc.frequency.value = freq;
				const g = ctx.createGain();
				g.gain.value = freq < 180 ? .34 : .18;
				osc.connect(g);
				g.connect(mysticLayerGain);
				osc.start();
			}
			this.mysticLayerGain = mysticLayerGain;
			const dangerFilter = ctx.createBiquadFilter();
			dangerFilter.type = "lowpass";
			dangerFilter.frequency.value = 340;
			const dangerLayerGain = ctx.createGain();
			dangerLayerGain.gain.value = 1e-4;
			dangerFilter.connect(dangerLayerGain);
			dangerLayerGain.connect(musicFilter);
			for (const freq of [73.42, 87.31]) {
				const osc = ctx.createOscillator();
				osc.type = "sawtooth";
				osc.frequency.value = freq;
				const g = ctx.createGain();
				g.gain.value = .3;
				osc.connect(g);
				g.connect(dangerFilter);
				osc.start();
			}
			this.dangerFilter = dangerFilter;
			this.dangerLayerGain = dangerLayerGain;
		} catch {
			this.ambientStarted = false;
		}
	}
	setMuted(muted) {
		this.muted = muted;
		if (this.ctx && this.masterGain) this.masterGain.gain.setTargetAtTime(muted ? 0 : .8, this.ctx.currentTime, .05);
	}
	isMuted() {
		return this.muted;
	}
	toggleMute() {
		this.setMuted(!this.muted);
		if (!this.muted) {
			this.unlockAndStartAmbience();
			this.playClick();
		}
		return this.muted;
	}
	playTone(freqStart, freqEnd, duration, type, peakGain, startTimeOffset = 0, sendReverb = true, filterHz = 5200) {
		const ctx = this.ctx;
		if (!ctx || !this.sfxBus || this.muted) return;
		const t0 = ctx.currentTime + startTimeOffset;
		const osc = ctx.createOscillator();
		const lp = ctx.createBiquadFilter();
		const g = ctx.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(Math.max(24, freqStart), t0);
		if (Math.abs(freqEnd - freqStart) > .5) osc.frequency.exponentialRampToValueAtTime(Math.max(24, freqEnd), t0 + duration);
		lp.type = "lowpass";
		lp.frequency.value = filterHz;
		g.gain.setValueAtTime(1e-4, t0);
		g.gain.linearRampToValueAtTime(peakGain, t0 + Math.min(.014, duration * .25));
		g.gain.exponentialRampToValueAtTime(1e-4, t0 + duration);
		osc.connect(lp);
		lp.connect(g);
		g.connect(this.sfxBus);
		if (sendReverb && this.reverbSend) g.connect(this.reverbSend);
		osc.start(t0);
		osc.stop(t0 + duration + .03);
	}
	playNoiseBurst(duration, filterType, freqStart, freqEnd, peakGain, q = 1, offset = 0, sendReverb = false) {
		const ctx = this.ctx;
		if (!ctx || !this.sfxBus || !this.noiseBuffer || this.muted) return;
		const t0 = ctx.currentTime + offset;
		const src = ctx.createBufferSource();
		src.buffer = this.noiseBuffer;
		const filter = ctx.createBiquadFilter();
		filter.type = filterType;
		filter.Q.value = q;
		filter.frequency.setValueAtTime(Math.max(40, freqStart), t0);
		if (Math.abs(freqEnd - freqStart) > 1) filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + duration);
		const g = ctx.createGain();
		g.gain.setValueAtTime(1e-4, t0);
		g.gain.linearRampToValueAtTime(peakGain, t0 + Math.min(.02, duration * .25));
		g.gain.exponentialRampToValueAtTime(1e-4, t0 + duration);
		src.connect(filter);
		filter.connect(g);
		g.connect(this.sfxBus);
		if (sendReverb && this.reverbSend) g.connect(this.reverbSend);
		src.start(t0, Math.random() * 1.4, duration + .03);
	}
	updateAmbience(dt, weather, nearShore, isNight, isPlaying, nearCampfire = false, env) {
		if (!this.ctx || !this.ambientStarted || this.ctx.state !== "running" || this.muted) return;
		const now = this.ctx.currentTime;
		const rawDanger = Math.max(0, Math.min(1, env?.dangerLevel ?? 0));
		const rawMystic = Math.max(0, Math.min(1, env?.mysticLevel ?? (isNight ? .55 : 0)));
		this.currentDanger += (rawDanger - this.currentDanger) * Math.min(1, dt * 2.5);
		this.currentMystic += (rawMystic - this.currentMystic) * Math.min(1, dt * 2);
		const profile = computeWeatherAmbienceProfile(weather, {
			nearShore,
			isPlaying,
			dangerLevel: this.currentDanger,
			activeEvent: env?.activeEvent
		});
		const weatherSmoothing = Math.min(1, dt * 1.45);
		this.smoothWindLevel += (profile.windGain - this.smoothWindLevel) * weatherSmoothing;
		this.smoothSurfLevel += (profile.surfGain - this.smoothSurfLevel) * weatherSmoothing;
		this.smoothRainLevel += (profile.rainGain - this.smoothRainLevel) * weatherSmoothing;
		const rainIntensity = profile.rainIntensity;
		this.surfPhase += dt * profile.surfCycleSpeed;
		this.gustPhase += dt * profile.windGustSpeed;
		const waveCycle = .5 + .5 * Math.sin(this.surfPhase);
		const waveCrest = waveCycle * waveCycle;
		const gustWave = .5 + .34 * Math.sin(this.gustPhase) + .16 * Math.sin(this.gustPhase * 2.37 + 1.1);
		if (this.surfGain) this.surfGain.gain.setTargetAtTime(this.smoothSurfLevel * (.58 + waveCycle * .82), now, .22);
		if (this.surfFilter) this.surfFilter.frequency.setTargetAtTime(profile.surfFilterBaseHz + waveCycle * profile.surfFilterSpanHz, now, .25);
		if (this.surfFoamGain && this.surfFoamFilter) {
			this.surfFoamGain.gain.setTargetAtTime(Math.max(1e-4, profile.surfFoamGain * (.25 + waveCrest * 1.15)), now, .22);
			this.surfFoamFilter.frequency.setTargetAtTime(profile.surfFoamFilterHz + waveCrest * 480, now, .25);
		}
		if (this.rainGain) this.rainGain.gain.setTargetAtTime(Math.max(1e-4, this.smoothRainLevel), now, .35);
		if (this.rainFilter) this.rainFilter.frequency.setTargetAtTime(profile.rainFilterHz, now, .35);
		if (this.windGain) {
			const gustMod = 1 - profile.windGustDepth * .45 + gustWave * profile.windGustDepth;
			this.windGain.gain.setTargetAtTime(Math.max(1e-4, this.smoothWindLevel * gustMod), now, .28);
		}
		if (this.windFilter) this.windFilter.frequency.setTargetAtTime(profile.windFilterHz + gustWave * 210, now, .35);
		if (this.windHowlGain && this.windHowlFilter) {
			const howlPulse = Math.max(0, gustWave - .35) / .65;
			this.windHowlGain.gain.setTargetAtTime(Math.max(1e-4, profile.windHowlGain * (.3 + howlPulse * 1.1)), now, .28);
			this.windHowlFilter.frequency.setTargetAtTime(profile.windHowlHz + gustWave * 190, now, .32);
		}
		if (this.fireGain) {
			const fireBoost = Math.min(1.65, 1 + Math.max(0, (env?.fireLevel ?? 1) - 1) * .14);
			this.fireGain.gain.setTargetAtTime(nearCampfire && isPlaying ? .048 * fireBoost : 1e-4, now, .2);
		}
		if (this.musicBus && this.musicFilter) {
			const targetBus = isPlaying ? .7 : .44;
			this.musicBus.gain.setTargetAtTime(targetBus, now, .4);
			const filterHz = Math.max(850, 2650 - rainIntensity * 950 - (isNight ? 320 : 0) + this.currentDanger * 420);
			this.musicFilter.frequency.setTargetAtTime(filterHz, now, .45);
		}
		if (this.calmLayerGain) {
			const calmTarget = !isNight ? Math.max(.004, (isPlaying ? .032 : .022) * (1 - this.currentDanger * .85) * (1 - this.currentMystic * .45)) : .008;
			this.calmLayerGain.gain.setTargetAtTime(calmTarget, now, .5);
		}
		if (this.mysticLayerGain) {
			const mysticMix = Math.max(isNight ? .72 : 0, this.currentMystic);
			const mysticTarget = isPlaying ? Math.max(1e-4, mysticMix * .038 * (1 - this.currentDanger * .4)) : .005;
			this.mysticLayerGain.gain.setTargetAtTime(mysticTarget, now, .45);
		}
		if (this.dangerLayerGain && this.dangerFilter) {
			const dangerTarget = isPlaying && this.currentDanger > .08 ? this.currentDanger * .058 : 1e-4;
			this.dangerLayerGain.gain.setTargetAtTime(dangerTarget, now, .28);
			const pulse = .5 + .5 * Math.sin(this.surfPhase * 4.5);
			this.dangerFilter.frequency.setTargetAtTime(220 + this.currentDanger * 460 + pulse * 180 * this.currentDanger, now, .15);
		}
		const activeMusic = isPlaying || env?.screen === "title";
		const isBloodMoonEvt = env?.activeEvent === "blood_moon";
		if (activeMusic) {
			this.nextMusicNoteTimer -= dt;
			if (this.nextMusicNoteTimer <= 0) {
				this.musicStepIdx += 1;
				if (isPlaying && (this.currentDanger >= .45 || isBloodMoonEvt)) {
					this.nextMusicNoteTimer = isBloodMoonEvt ? .38 : .4 + (1 - this.currentDanger) * .2;
					const dangerScale = [
						146.83,
						155.56,
						174.61,
						220,
						233.08,
						293.66
					];
					const note = dangerScale[this.musicStepIdx * 2 % dangerScale.length];
					this.playMusicNote(note, .34, "triangle", .03 * (.65 + this.currentDanger * .55), 1350, true);
				} else if (isPlaying && (isNight || this.currentMystic >= .45)) {
					this.nextMusicNoteTimer = .78 + Math.random() * .48;
					const mysticScale = [
						293.66,
						349.23,
						440,
						523.25,
						659.25,
						587.33
					];
					const note = mysticScale[this.musicStepIdx * 3 % mysticScale.length];
					this.playMusicNote(note, .76, "sine", .028, 2600, true);
				} else {
					this.nextMusicNoteTimer = isPlaying ? .62 + Math.random() * .38 : .8 + Math.random() * .45;
					const dayScale = [
						293.66,
						329.63,
						369.99,
						440,
						493.88,
						587.33,
						659.25,
						739.99
					];
					const note = dayScale[(this.musicStepIdx * 2 + (this.musicStepIdx % 4 === 0 ? 1 : 0)) % dayScale.length];
					const rainSoft = 1 - rainIntensity * .32;
					const titleSoft = isPlaying ? 1 : .76;
					this.playMusicNote(note, .54, "sine", .028 * rainSoft * titleSoft, 3200 - rainIntensity * 900, this.musicStepIdx % 3 === 0);
				}
			}
			if (isPlaying) {
				this.nextBassTimer -= dt;
				if (this.nextBassTimer <= 0) {
					this.nextBassTimer = this.currentDanger >= .45 || isBloodMoonEvt ? .46 : 1.45;
					const bassProgression = this.currentDanger >= .45 || isBloodMoonEvt ? [
						73.42,
						87.31,
						77.78,
						98
					] : isNight ? [
						110,
						98,
						130.81,
						110
					] : [
						146.83,
						110,
						123.47,
						98
					];
					const bassFreq = bassProgression[Math.floor(this.musicStepIdx / 3) % bassProgression.length];
					this.playMusicNote(bassFreq, this.currentDanger >= .45 || isBloodMoonEvt ? .26 : .62, "sine", this.currentDanger >= .45 || isBloodMoonEvt ? .044 : .024, 460, false);
				}
			}
		}
		if (nearCampfire && isPlaying) {
			this.nextCrackleTimer -= dt;
			if (this.nextCrackleTimer <= 0) {
				this.nextCrackleTimer = .24 + Math.random() * .7;
				this.playTone(1350 + Math.random() * 1450, 420, .032, "triangle", .026, 0, true, 2800);
			}
		}
		this.nextChirpTimer -= dt;
		if (this.nextChirpTimer <= 0 && isPlaying) {
			this.nextChirpTimer = 3 + Math.random() * 4.2;
			if (weather === "clear" || weather === "fog") {
				if (isNight || isBloodMoonEvt) this.playCricketChirp();
				else this.playBirdChirp();
			}
		}
	}
	playMusicNote(freq, duration, type, peakGain, filterHz, withHarmonic = false) {
		const ctx = this.ctx;
		if (!ctx || !this.musicBus || this.muted) return;
		const t0 = ctx.currentTime;
		const osc = ctx.createOscillator();
		const lp = ctx.createBiquadFilter();
		const g = ctx.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(freq, t0);
		lp.type = "lowpass";
		lp.frequency.value = filterHz;
		g.gain.setValueAtTime(1e-4, t0);
		g.gain.linearRampToValueAtTime(peakGain, t0 + .022);
		g.gain.exponentialRampToValueAtTime(1e-4, t0 + duration);
		osc.connect(lp);
		lp.connect(g);
		g.connect(this.musicBus);
		osc.start(t0);
		osc.stop(t0 + duration + .04);
		if (withHarmonic && freq > 160) {
			const over = ctx.createOscillator();
			const og = ctx.createGain();
			over.type = "triangle";
			over.frequency.setValueAtTime(freq * 1.5, t0 + .018);
			og.gain.setValueAtTime(1e-4, t0 + .018);
			og.gain.linearRampToValueAtTime(peakGain * .32, t0 + .045);
			og.gain.exponentialRampToValueAtTime(1e-4, t0 + duration * .82);
			over.connect(og);
			og.connect(lp);
			over.start(t0 + .018);
			over.stop(t0 + duration + .04);
		}
	}
	playBirdChirp() {
		if (!this.ctx || !this.sfxBus || this.muted) return;
		const base = 1650 + Math.random() * 520;
		[
			1,
			1.25,
			1.12
		].forEach((mult, idx) => {
			this.playTone(base * mult, base * mult * 1.18, .075, "sine", .026, idx * .085, true, 4800);
		});
	}
	playCricketChirp() {
		if (!this.ctx || !this.sfxBus || this.muted) return;
		for (let i = 0; i < 4; i += 1) this.playTone(3250, 3180, .036, "sine", .015, i * .052, true, 4400);
	}
	playClick() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playTone(740, 470, .045, "sine", .085, 0, false, 3200);
		this.playTone(1180, 880, .03, "triangle", .038, .006, false, 3600);
	}
	playModalOpen() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playTone(392, 587.33, .09, "sine", .075, 0, true, 3200);
		this.playTone(587.33, 783.99, .11, "triangle", .045, .045, true, 3800);
	}
	playModalClose() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playTone(620, 370, .08, "sine", .065, 0, false, 2800);
	}
	playError() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playTone(230, 170, .09, "triangle", .09, 0, false, 1400);
		this.playTone(180, 130, .11, "triangle", .08, .08, false, 1200);
	}
	playFootstep(surface) {
		if (!this.ctx || !this.sfxBus || this.muted) return;
		const jitter = .88 + Math.random() * .24;
		if (surface === "water") {
			this.playNoiseBurst(.11, "bandpass", 950 * jitter, 420, .055, 1.2, 0, false);
			this.playTone(310 * jitter, 180, .06, "sine", .025, 0, false, 1600);
		} else if (surface === "sand") {
			this.playNoiseBurst(.065, "bandpass", 1800 * jitter, 1100, .038, .9, 0, false);
			this.playTone(135 * jitter, 85, .04, "sine", .022, 0, false, 700);
		} else if (surface === "rock") {
			this.playTone(220 * jitter, 115, .045, "triangle", .04, 0, false, 1400);
			this.playNoiseBurst(.035, "highpass", 1400, 900, .025, 1.1, 0, false);
		} else if (surface === "wood") this.playTone(185 * jitter, 92, .055, "triangle", .05, 0, false, 1200);
		else {
			this.playNoiseBurst(.055, "bandpass", 2400 * jitter, 1500, .028, 1.1, 0, false);
			this.playTone(125 * jitter, 78, .038, "sine", .02, 0, false, 680);
		}
	}
	playChop() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		const pitchJitter = .92 + Math.random() * .16;
		this.playTone(195 * pitchJitter, 68, .12, "triangle", .24, 0, true, 1600);
		this.playTone(390 * pitchJitter, 160, .065, "sine", .12, 0, true, 2200);
		this.playNoiseBurst(.075, "bandpass", 1420 * pitchJitter, 980, .15, 1.2, 0, false);
	}
	playForage() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playNoiseBurst(.09, "bandpass", 2600, 1400, .07, 1.1, 0, false);
		this.playTone(620, 880, .08, "sine", .065, .02, true, 3600);
	}
	playShellPickup() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		[
			880,
			1174.66,
			1567.98
		].forEach((f, idx) => {
			this.playTone(f, f * 1.01, .15, "sine", .07, idx * .04, true, 4800);
		});
	}
	playPickup() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		[
			523.25,
			659.25,
			783.99,
			1046.5
		].forEach((freq, idx) => {
			this.playTone(freq, freq * 1.005, .16, "sine", .09, idx * .04, true, 4200);
			this.playTone(freq * 2, freq * 2, .07, "triangle", .025, idx * .04, true, 4800);
		});
	}
	playEat() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playNoiseBurst(.07, "bandpass", 1850, 950, .11, 1.3, 0, false);
		this.playNoiseBurst(.065, "bandpass", 2100, 1050, .09, 1.3, .11, false);
		this.playTone(523.25, 783.99, .18, "sine", .09, .16, true, 3600);
		this.playTone(783.99, 1046.5, .22, "sine", .075, .24, true, 4200);
	}
	playCook() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playNoiseBurst(.16, "highpass", 3200, 2200, .055, .8, 0, false);
		this.playTone(587.33, 587.33, .12, "sine", .09, .02, true, 3600);
		this.playTone(880, 880, .18, "sine", .11, .09, true, 3800);
	}
	playBuildTick() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		const j = .94 + Math.random() * .12;
		this.playTone(250 * j, 105, .09, "triangle", .15, 0, true, 1800);
		this.playNoiseBurst(.045, "bandpass", 1800, 900, .08, 1.2, 0, false);
	}
	playSplash() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playNoiseBurst(.3, "bandpass", 1150, 360, .16, .9, 0, true);
		this.playTone(420, 860, .1, "sine", .09, .04, true, 3200);
		this.playTone(783.99, 1046.5, .14, "sine", .06, .08, true, 3800);
	}
	playSwimSplash() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playNoiseBurst(.2, "bandpass", 680, 290, .11, .9, 0, false);
		this.playTone(340, 210, .1, "sine", .04, .02, true, 1600);
	}
	playOarStroke() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playNoiseBurst(.24, "bandpass", 780, 280, .13, 1, 0, true);
		this.playTone(185, 110, .12, "sine", .06, .02, true, 900);
	}
	playCastRod() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playTone(280, 840, .13, "sine", .075, 0, true, 3200);
		this.playNoiseBurst(.11, "bandpass", 1600, 750, .06, 1.2, .02, false);
		this.playTone(620, 340, .07, "sine", .045, .13, true, 2400);
	}
	playFishEscape() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playNoiseBurst(.15, "bandpass", 900, 400, .09, 1, 0, false);
		this.playTone(520, 220, .22, "sine", .09, 0, true, 2400);
	}
	playWeaponStrike(weaponId) {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		if (weaponId === "bow") {
			this.playBowShot();
			return;
		}
		if (weaponId === "hammer") {
			this.playTone(190, 62, .2, "triangle", .22, 0, true, 1300);
			this.playNoiseBurst(.14, "lowpass", 950, 220, .14, 1, 0, true);
			return;
		}
		if (weaponId === "spear") {
			this.playTone(520, 175, .1, "triangle", .14, 0, true, 2800);
			this.playNoiseBurst(.08, "bandpass", 2600, 950, .11, 1.1, 0, false);
			return;
		}
		this.playTone(420, 125, .11, "triangle", .14, 0, true, 2400);
		this.playNoiseBurst(.095, "bandpass", 2200, 600, .11, 1, 0, false);
	}
	playBowShot() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playTone(540, 175, .16, "triangle", .14, 0, true, 2800);
		this.playTone(980, 420, .08, "sine", .06, .02, true, 3600);
		this.playNoiseBurst(.09, "bandpass", 3e3, 1200, .065, 1.4, .01, false);
	}
	playHammerSlam() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playTone(150, 38, .34, "sine", .34, 0, true, 900);
		this.playTone(220, 62, .22, "triangle", .16, 0, true, 1200);
		this.playNoiseBurst(.28, "lowpass", 750, 140, .2, .8, 0, true);
	}
	playPredatorGrowl(isStalker = false) {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		if (isStalker) {
			this.playTone(92, 44, .42, "sawtooth", .13, 0, true, 640);
			this.playTone(312, 168, .28, "triangle", .08, .03, true, 1600);
			this.playNoiseBurst(.28, "bandpass", 2400, 900, .11, 2.2, .02, true);
			return;
		}
		this.playTone(135, 78, .28, "sawtooth", .085, 0, true, 780);
		this.playTone(195, 110, .22, "triangle", .06, .02, true, 900);
	}
	playHitDamage() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playTone(175, 52, .2, "triangle", .24, 0, true, 1100);
		this.playTone(260, 88, .14, "sawtooth", .09, 0, false, 950);
	}
	playPoisonHiss() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playNoiseBurst(.36, "bandpass", 3200, 1800, .18, 3.2, 0, false);
		this.playTone(620, 290, .2, "sawtooth", .06, .04, false, 2200);
	}
	playSecretOpen() {
		this.playSecretReward();
	}
	playSecretReward() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		[
			523.25,
			659.25,
			783.99,
			1046.5,
			1318.5
		].forEach((f, idx) => {
			this.playTone(f, f, .36, "sine", .13, idx * .072, true, 4800);
			this.playTone(f * 1.5, f * 1.5, .2, "triangle", .035, idx * .072, true, 4800);
		});
	}
	playSecretTrap() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playNoiseBurst(.12, "bandpass", 2400, 620, .2, 1.4, 0, false);
		this.playTone(392, 110, .28, "sawtooth", .15, .02, true, 1600);
		this.playTone(277.18, 92, .34, "triangle", .18, .08, true, 1200);
		this.playTone(130, 52, .36, "sine", .22, .1, true, 600);
	}
	playLevelUp() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		[
			440,
			554.37,
			659.25,
			880,
			1108.73
		].forEach((f, idx) => {
			this.playTone(f, f * 1.003, .32, "triangle", .11, idx * .072, true, 4600);
			this.playTone(f * .5, f * .5, .28, "sine", .08, idx * .072, true, 2400);
		});
	}
	playCraftSuccess() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		[
			523.25,
			659.25,
			987.77
		].forEach((f, idx) => {
			this.playTone(f, f, .24, "triangle", .11, idx * .065, true, 4200);
		});
	}
	playFireIgnite() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playTone(1850, 920, .06, "triangle", .11, 0, false, 4800);
		this.playNoiseBurst(.52, "bandpass", 300, 1400, .22, .85, .02, true);
		[
			392,
			493.88,
			587.33
		].forEach((f, idx) => {
			this.playTone(f, f * 1.02, .28, "sine", .08, .08 + idx * .05, true, 2600);
		});
	}
	playStokeFire() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		this.playNoiseBurst(.32, "bandpass", 420, 1300, .15, .9, 0, true);
		[
			440,
			587.33,
			739.99
		].forEach((f, idx) => {
			this.playTone(f, f * 1.01, .22, "triangle", .09, idx * .055, true, 3200);
		});
	}
	playThunder() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playNoiseBurst(1.5, "lowpass", 280, 65, .28, .7, 0, true);
	}
	playEarthquake() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playTone(68, 36, .85, "sine", .24, 0, true, 320);
		this.playNoiseBurst(.95, "lowpass", 140, 85, .22, .8, 0, false);
	}
	playLightningStrike() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playTone(190, 48, .22, "sawtooth", .14, 0, true, 1400);
		this.playNoiseBurst(.64, "bandpass", 1900, 120, .3, .8, 0, true);
	}
	playEventAlert(kind) {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		if (kind === "blood_moon") {
			[
				220,
				174.61,
				146.83
			].forEach((f, idx) => {
				this.playTone(f, f * .96, .46, "sawtooth", .11, idx * .16, true, 1300);
				this.playTone(f * .5, f * .48, .48, "sine", .14, idx * .16, true, 700);
			});
			return;
		}
		if (kind === "cyclone") {
			this.playNoiseBurst(.85, "bandpass", 420, 1180, .16, 1.8, 0, true);
			[
				349.23,
				293.66,
				233.08
			].forEach((f, idx) => {
				this.playTone(f, f * .92, .34, "triangle", .12, idx * .12, true, 2200);
			});
			return;
		}
		if (kind === "solar_flare") {
			[
				587.33,
				440,
				349.23
			].forEach((f, idx) => {
				this.playTone(f, f * 1.04, .32, "triangle", .12, idx * .11, true, 3200);
				this.playTone(f * .5, f * .5, .35, "sine", .09, idx * .11, true, 1400);
			});
			return;
		}
		const isDanger = kind === "tsunami" || kind === "volcano_eruption" || kind === "earthquake" || kind === "lightning_storm";
		(isDanger ? [
			329.63,
			293.66,
			220
		] : [
			523.25,
			659.25,
			783.99
		]).forEach((f, idx) => {
			this.playTone(f, f, .32, isDanger ? "triangle" : "sine", .13, idx * .13, true, 2600);
			this.playTone(f * .5, f * .5, .34, "sine", .08, idx * .13, true, 1600);
		});
	}
	playTempleUnlock() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playNoiseBurst(1.25, "lowpass", 160, 240, .24, .8, 0, true);
		[
			293.66,
			440,
			587.33,
			659.25,
			880,
			1174.66
		].forEach((freq, idx) => {
			this.playTone(freq, freq * 1.004, .48, "triangle", .12, .16 + idx * .095, true, 4800);
		});
	}
	playPlaneCutscene() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		for (let i = 0; i < 6; i += 1) {
			const delay = i * .44;
			this.playTone(96 - i * 4, 68 - i * 3, .36, "sawtooth", .085, delay, false, 420);
			if (i % 2 === 0) this.playTone(880, 660, .14, "square", .035, delay + .1, false, 1800);
		}
		this.playNoiseBurst(1.4, "bandpass", 620, 320, .09, 1.2, 1.85, true);
	}
	playPlaneCrash() {
		this.unlockAndStartAmbience();
		if (!this.ctx || !this.sfxBus || this.muted) return;
		this.playTone(112, 32, .48, "sawtooth", .26, 0, true, 850);
		this.playTone(480, 140, .22, "square", .08, .04, false, 1400);
		this.playNoiseBurst(.76, "lowpass", 1600, 140, .32, .8, 0, true);
	}
	playVictoryFanfare() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		[
			{
				f: 392,
				t: 0,
				d: .18
			},
			{
				f: 523.25,
				t: .16,
				d: .18
			},
			{
				f: 659.25,
				t: .32,
				d: .18
			},
			{
				f: 783.99,
				t: .48,
				d: .34
			},
			{
				f: 659.25,
				t: .78,
				d: .16
			},
			{
				f: 1046.5,
				t: .94,
				d: .65
			}
		].forEach((n) => {
			this.playTone(n.f, n.f * 1.002, n.d, "triangle", .13, n.t, true, 4600);
			this.playTone(n.f * .5, n.f * .5, n.d, "sine", .08, n.t, true, 2200);
		});
	}
	playDefeatSting() {
		this.unlockAndStartAmbience();
		if (!this.ctx || this.muted) return;
		[
			329.63,
			293.66,
			261.63,
			196
		].forEach((f, idx) => {
			this.playTone(f, f * .96, .38, "triangle", .13, idx * .22, true, 1600);
			this.playTone(f * .5, f * .48, .4, "sine", .09, idx * .22, true, 900);
		});
	}
};
var soundEngine = new IslandAudioEngine();
// src/game/compass.ts
var COMPASS_PIN_CYCLE = [
	"auto",
	"camp",
	"boat",
	"shipwreck",
	"ruins",
	"volcano",
	"mushroom",
	"spring",
	"fishing"
];
var CARDINAL_LABELS_FA = [
	"شمال",
	"شمال‌شرق",
	"شرق",
	"جنوب‌شرق",
	"جنوب",
	"جنوب‌غرب",
	"غرب",
	"شمال‌غرب"
];
var CARDINAL_LABELS_EN = [
	"North",
	"NE",
	"East",
	"SE",
	"South",
	"SW",
	"West",
	"NW"
];
function normalizeDeg(deg) {
	const m = deg % 360;
	return m < 0 ? m + 360 : m;
}
/**
* Bearing clockwise from World North (-Z = 0°), East (+X = 90°), South (+Z = 180°), West (-X = 270°).
*/
function computeBearingDeg(fromX, fromZ, toX, toZ) {
	const dx = toX - fromX;
	const dz = toZ - fromZ;
	if (dx * dx + dz * dz < 1e-8) return 0;
	return normalizeDeg(Math.atan2(dx, -dz) * 180 / Math.PI);
}
/**
* Player yaw in ThreeScene uses Math.atan2(moveX, moveZ) so facing vector is (sin(yaw), cos(yaw)).
*/
function computeHeadingDeg(playerYaw) {
	return computeBearingDeg(0, 0, Math.sin(playerYaw), Math.cos(playerYaw));
}
function getCardinalDirectionFa(headingDeg) {
	return CARDINAL_LABELS_FA[Math.round(normalizeDeg(headingDeg) / 45) % 8];
}
function getCardinalDirectionEn(headingDeg) {
	return CARDINAL_LABELS_EN[Math.round(normalizeDeg(headingDeg) / 45) % 8];
}
function cycleCompassPinMode(current) {
	const idx = COMPASS_PIN_CYCLE.indexOf(current);
	if (idx === -1) return "auto";
	return COMPASS_PIN_CYCLE[(idx + 1) % COMPASS_PIN_CYCLE.length];
}
function computeCompassSnapshot(input) {
	const pinMode = input.pinMode ?? "auto";
	const headingDeg = Math.round(computeHeadingDeg(input.playerYaw));
	const cardinalFa = getCardinalDirectionFa(headingDeg);
	const cardinalEn = getCardinalDirectionEn(headingDeg);
	const targets = [
		{
			id: "camp",
			labelFa: "کمپ آتش",
			labelEn: "Camp",
			x: CONFIG.ISLAND.CAMPFIRE.CX,
			z: CONFIG.ISLAND.CAMPFIRE.CZ,
			colorHex: "#ff922b"
		},
		{
			id: "boat",
			labelFa: "کشتی نجات",
			labelEn: "Boat",
			x: input.boatX ?? 6.2,
			z: input.boatZ ?? 7.2,
			colorHex: "#38bdf8"
		},
		{
			id: "shipwreck",
			labelFa: "معبد مدفون",
			labelEn: "Temple",
			x: CONFIG.ISLAND.SHIPWRECK.CX,
			z: CONFIG.ISLAND.SHIPWRECK.CZ,
			colorHex: "#facc15"
		},
		{
			id: "ruins",
			labelFa: "خرابه‌های باستانی",
			labelEn: "Ruins",
			x: CONFIG.ISLAND.RUINS.CX,
			z: CONFIG.ISLAND.RUINS.CZ,
			colorHex: "#fbbf24"
		},
		{
			id: "volcano",
			labelFa: "قله آتشفشان",
			labelEn: "Volcano",
			x: CONFIG.ISLAND.VOLCANO.CX,
			z: CONFIG.ISLAND.VOLCANO.CZ,
			colorHex: "#f97316"
		},
		{
			id: "mushroom",
			labelFa: "جنگل قارچ‌ها",
			labelEn: "Forest",
			x: CONFIG.ISLAND.MUSHROOM.CX,
			z: CONFIG.ISLAND.MUSHROOM.CZ,
			colorHex: "#c084fc"
		},
		{
			id: "spring",
			labelFa: "چشمه بلورین",
			labelEn: "Spring",
			x: CONFIG.ISLAND.SPRING.CX,
			z: CONFIG.ISLAND.SPRING.CZ,
			colorHex: "#2dd4bf"
		},
		{
			id: "fishing",
			labelFa: "خلیج صید",
			labelEn: "Bay",
			x: input.fishingX ?? 2.5,
			z: input.fishingZ ?? 52,
			colorHex: "#60a5fa"
		}
	].map((site) => {
		const distanceM = Math.round(Math.hypot(site.x - input.playerX, site.z - input.playerZ));
		const bearingDeg = Math.round(computeBearingDeg(input.playerX, input.playerZ, site.x, site.z));
		return {
			id: site.id,
			labelFa: site.labelFa,
			labelEn: site.labelEn,
			bearingDeg,
			distanceM,
			colorHex: site.colorHex
		};
	});
	const byId = /* @__PURE__ */ new Map();
	for (const t of targets) byId.set(t.id, t);
	let chosenId;
	if (pinMode !== "auto") chosenId = pinMode;
	else {
		const campDist = byId.get("camp")?.distanceM ?? 0;
		const canSail = Boolean(input.boatBuilt) && (input.playerLevel ?? 1) >= CONFIG.SURVIVAL.VICTORY_MIN_LEVEL;
		const bonesReady = (input.bonesFound ?? 0) >= Math.max(1, input.bonesTotal ?? 4) && !input.templeRelicClaimed;
		if (canSail) chosenId = "boat";
		else if (((input.energy ?? 100) < 28 || Boolean(input.isNight) && !input.nearCampfire) && campDist > 7) chosenId = "camp";
		else if (bonesReady) chosenId = "shipwreck";
		else if ((input.fireLevel ?? 0) >= 5) chosenId = "boat";
		else if (campDist > 26) chosenId = "camp";
		else chosenId = "fishing";
	}
	return {
		headingDeg,
		cardinalFa,
		cardinalEn,
		pinMode,
		activeTarget: byId.get(chosenId) ?? targets[0],
		targets,
		threat: null
	};
}
// src/game/sculptGeometry.ts
function setLinearAttrColors(geo, rSrgb, gSrgb, bSrgb) {
	const pos = geo.attributes.position;
	const cols = new Float32Array(pos.count * 3);
	const c = new Color().setRGB(rSrgb, gSrgb, bSrgb, SRGBColorSpace);
	for (let i = 0; i < pos.count; i += 1) {
		cols[i * 3] = c.r;
		cols[i * 3 + 1] = c.g;
		cols[i * 3 + 2] = c.b;
	}
	geo.setAttribute("color", new BufferAttribute(cols, 3));
	return geo;
}
function safeMerge(parts, fallback) {
	if (parts.length === 0) return fallback;
	const anyColor = parts.some((p) => Boolean(p.attributes.color));
	const allIndexed = parts.every((p) => Boolean(p.index));
	const normalized = parts.map((orig) => {
		const g = allIndexed ? orig : orig.index ? orig.toNonIndexed() : orig;
		if (!g.attributes.normal) g.computeVertexNormals();
		if (!g.attributes.uv) {
			const count = g.attributes.position.count;
			g.setAttribute("uv", new BufferAttribute(new Float32Array(count * 2), 2));
		}
		if (anyColor && !g.attributes.color) setLinearAttrColors(g, 1, 1, 1);
		return g;
	});
	const merged = mergeGeometries(normalized, false);
	for (const g of normalized) g.dispose();
	for (const p of parts) if (!normalized.includes(p)) p.dispose();
	if (merged) {
		fallback.dispose();
		return merged;
	}
	return fallback;
}
function buildTaperedCurveTube(points, rBottom, rTop, tubularSegments = 10, radialSegments = 8, ringRipple = 0) {
	const curve = new CatmullRomCurve3(points);
	const geo = new TubeGeometry(curve, tubularSegments, 1, radialSegments, false);
	const pos = geo.attributes.position;
	const ringStride = radialSegments + 1;
	for (let i = 0; i <= tubularSegments; i += 1) {
		const t = i / tubularSegments;
		const center = curve.getPointAt(t);
		const flare = t < .18 ? (1 - t / .18) * .28 : 0;
		const ripple = ringRipple > 0 ? Math.sin(t * 32) * ringRipple : 0;
		const radius = MathUtils.lerp(rBottom, rTop, t) * (1 + flare + ripple);
		for (let j = 0; j < ringStride; j += 1) {
			const idx = i * ringStride + j;
			if (idx >= pos.count) break;
			const dx = pos.getX(idx) - center.x;
			const dy = pos.getY(idx) - center.y;
			const dz = pos.getZ(idx) - center.z;
			pos.setXYZ(idx, center.x + dx * radius, center.y + dy * radius, center.z + dz * radius);
		}
	}
	geo.computeVertexNormals();
	return geo;
}
function buildCurvedLeafStrip(width, height, bend, segments = 5) {
	const positions = [];
	const uvs = [];
	const indices = [];
	for (let i = 0; i <= segments; i += 1) {
		const t = i / segments;
		const y = t * height;
		const z = Math.pow(t, 1.7) * bend;
		const halfW = width * .5 * Math.sin((1 - t * .88) * Math.PI * .5 + .15) * (1 - Math.pow(t, 2.2));
		const archY = y - halfW * .12;
		positions.push(-halfW, archY, z);
		positions.push(0, y, z + .008);
		positions.push(halfW, archY, z);
		uvs.push(0, t, .5, t, 1, t);
		if (i < segments) {
			const base = i * 3;
			const next = (i + 1) * 3;
			indices.push(base, base + 1, next);
			indices.push(base + 1, next + 1, next);
			indices.push(base + 1, base + 2, next + 1);
			indices.push(base + 2, next + 2, next + 1);
		}
	}
	const geo = new BufferGeometry();
	geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
	geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
	geo.setIndex(indices);
	geo.computeVertexNormals();
	return geo;
}
function buildSculptedBoulderGeometry(radius, seedNum, withVertexColor = true) {
	const geo = new SphereGeometry(radius, 18, 13);
	const pos = geo.attributes.position;
	const colors = withVertexColor ? new Float32Array(pos.count * 3) : null;
	const tmpColor = new Color();
	for (let i = 0; i < pos.count; i += 1) {
		const vx = pos.getX(i);
		const vy = pos.getY(i);
		const vz = pos.getZ(i);
		const n = 1 + .11 * Math.sin(vx * 2.9 + seedNum) * Math.cos(vz * 2.6 - seedNum * .5) + .07 * Math.cos(vy * 3.8 + vx * 2);
		const flatBottom = vy < -radius * .35 ? .72 : 1;
		const ny = vy * n * flatBottom;
		pos.setXYZ(i, vx * n, ny, vz * n);
		if (colors) {
			const hNorm = MathUtils.clamp((ny / Math.max(.1, radius) + 1) * .5, 0, 1);
			const shade = .78 + hNorm * .28;
			tmpColor.setRGB(Math.min(1, shade * (.96 + hNorm * .06)), Math.min(1, shade * (.98 + hNorm * .04)), Math.min(1, shade * (.94 - hNorm * .03)), SRGBColorSpace);
			colors[i * 3] = tmpColor.r;
			colors[i * 3 + 1] = tmpColor.g;
			colors[i * 3 + 2] = tmpColor.b;
		}
	}
	if (colors) geo.setAttribute("color", new BufferAttribute(colors, 3));
	geo.computeVertexNormals();
	return geo;
}
function buildSerratedPalmFrondMeshGeometry(length, width, droop) {
	const segments = 12;
	const positions = [];
	const uvs = [];
	const colors = [];
	const indices = [];
	const c = new Color();
	for (let i = 0; i <= segments; i += 1) {
		const t = i / segments;
		const x = t * length;
		const y = Math.sin(t * Math.PI * .65) * .44 - Math.pow(t, 1.92) * droop;
		const notch = i > 1 && i < segments ? i % 2 === 0 ? 1.08 : .68 : 1;
		const halfW = width * Math.sin(Math.pow(t, .58) * Math.PI * .94 + .12) * notch;
		const sagY = y - halfW * .34;
		positions.push(x, sagY, -halfW);
		positions.push(x, y + .055, 0);
		positions.push(x, sagY, halfW);
		uvs.push(t, 0, t, .5, t, 1);
		c.setRGB(.62 + t * .32, .84 + t * .15, .64 + t * .1, SRGBColorSpace);
		colors.push(c.r * .9, c.g * .9, c.b * .9);
		colors.push(c.r * 1.06, c.g * 1.06, c.b);
		colors.push(c.r * .9, c.g * .9, c.b * .9);
		if (i < segments) {
			const base = i * 3;
			const next = (i + 1) * 3;
			indices.push(base, next, base + 1);
			indices.push(base + 1, next, next + 1);
			indices.push(base + 1, next + 1, base + 2);
			indices.push(base + 2, next + 1, next + 2);
		}
	}
	const geo = new BufferGeometry();
	geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
	geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
	geo.setAttribute("color", new Float32BufferAttribute(colors, 3));
	geo.setIndex(indices);
	geo.computeVertexNormals();
	return geo;
}
function buildCurvedPalmFrondMeshGeometry(length, width, droop) {
	return buildSerratedPalmFrondMeshGeometry(length, width, droop);
}
function buildCurvedPalmTrunkGeometry() {
	const parts = [];
	parts.push(buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(.14, 1.15, .04),
		new Vector3(.42, 2.55, -.04),
		new Vector3(.74, 3.84, 0)
	], .35, .15, 13, 10, .048));
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2 + .35;
		const r = buildTaperedCurveTube([
			new Vector3(Math.cos(a) * .56, -.05, Math.sin(a) * .56),
			new Vector3(Math.cos(a) * .3, .16, Math.sin(a) * .3),
			new Vector3(Math.cos(a) * .14, .42, Math.sin(a) * .14)
		], .11, .06, 4, 6);
		parts.push(r);
	}
	return safeMerge(parts, new CapsuleGeometry(.24, 3.6, 5, 8));
}
function buildPalmCanopyGeometry() {
	const parts = [];
	const crownX = .74;
	const crownY = 3.82;
	for (let i = 0; i < 7; i += 1) {
		const yaw = i / 7 * Math.PI * 2 + i % 2 * .14;
		const blade = buildSerratedPalmFrondMeshGeometry(2.38 + i % 3 * .14, .56, 1.16 + i % 2 * .16);
		blade.rotateX((i % 2 === 0 ? 1 : -1) * .06);
		blade.rotateY(yaw);
		blade.translate(crownX, crownY, 0);
		parts.push(blade);
	}
	for (let i = 0; i < 5; i += 1) {
		const yaw = i / 5 * Math.PI * 2 + .48;
		const blade = buildSerratedPalmFrondMeshGeometry(1.75, .44, .52);
		blade.rotateZ(.26);
		blade.rotateY(yaw);
		blade.translate(crownX, 3.92, 0);
		parts.push(blade);
	}
	return safeMerge(parts, new SphereGeometry(1.1, 10, 8));
}
function buildCoconutClusterGeometry() {
	const crownX = .69;
	const crownY = 3.56;
	const parts = [];
	for (let i = 0; i < 3; i += 1) {
		const a = i / 3 * Math.PI * 2 + .4;
		const nut = new SphereGeometry(.16, 10, 8);
		nut.scale(.95, 1.12, .95);
		nut.translate(crownX + Math.cos(a) * .22, crownY - i % 2 * .05, Math.sin(a) * .22);
		parts.push(nut);
	}
	return safeMerge(parts, new SphereGeometry(.16, 8, 7));
}
function buildOrganicLeafSprayTuple(radius, seed, leafBlades = 9, flatness = .64) {
	const parts = [];
	const core = new IcosahedronGeometry(radius * .72, 1);
	const pos = core.attributes.position;
	const cols = new Float32Array(pos.count * 3);
	const c = new Color();
	for (let i = 0; i < pos.count; i += 1) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const n = .86 + .24 * Math.sin(x * 4.5 + seed) * Math.cos(z * 4.1 - seed) + .14 * Math.cos(y * 5.2 + seed * 1.7);
		const ny = y * flatness * n;
		pos.setXYZ(i, x * n * 1.08, ny, z * n * 1.04);
		const shade = .74 + MathUtils.clamp((ny / Math.max(.1, radius) + .8) * .25, 0, .34);
		c.setRGB(shade * .94, shade * 1.02, shade * .9, SRGBColorSpace);
		cols[i * 3] = c.r;
		cols[i * 3 + 1] = c.g;
		cols[i * 3 + 2] = c.b;
	}
	core.setAttribute("color", new BufferAttribute(cols, 3));
	core.computeVertexNormals();
	parts.push(core);
	for (let i = 0; i < leafBlades; i += 1) {
		const a = i / leafBlades * Math.PI * 2 + seed * .65;
		const tier = i % 3;
		const bladeLen = radius * (.78 + i % 2 * .24);
		const blade = buildCurvedLeafStrip(radius * .44, bladeLen, radius * .28, 4);
		const bPos = blade.attributes.position;
		const bCols = new Float32Array(bPos.count * 3);
		for (let v = 0; v < bPos.count; v += 1) {
			const t = MathUtils.clamp(bPos.getY(v) / Math.max(.1, bladeLen), 0, 1);
			c.setRGB(.8 + t * .22, .88 + t * .14, .76 + t * .1, SRGBColorSpace);
			bCols[v * 3] = c.r;
			bCols[v * 3 + 1] = c.g;
			bCols[v * 3 + 2] = c.b;
		}
		blade.setAttribute("color", new BufferAttribute(bCols, 3));
		blade.rotateZ(.65 + tier * .24);
		blade.rotateY(a);
		blade.translate(Math.cos(a) * radius * .32, (tier - 1) * radius * .22, Math.sin(a) * radius * .32);
		parts.push(blade);
	}
	return safeMerge(parts, core);
}
function buildJungleTrunkGeometry() {
	const parts = [];
	parts.push(buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(.08, .85, .05),
		new Vector3(-.07, 1.78, -.03),
		new Vector3(.04, 2.62, .02)
	], .42, .18, 10, 9));
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2 + .5;
		parts.push(buildTaperedCurveTube([
			new Vector3(Math.cos(a) * .68, -.05, Math.sin(a) * .68),
			new Vector3(Math.cos(a) * .38, .24, Math.sin(a) * .38),
			new Vector3(Math.cos(a) * .16, .65, Math.sin(a) * .16)
		], .13, .07, 5, 6));
	}
	parts.push(buildTaperedCurveTube([
		new Vector3(-.04, 1.38, .02),
		new Vector3(-.42, 1.92, .2),
		new Vector3(-.88, 2.48, .36)
	], .18, .08, 7, 7), buildTaperedCurveTube([
		new Vector3(.04, 1.52, -.03),
		new Vector3(.44, 2.02, -.22),
		new Vector3(.86, 2.55, -.34)
	], .17, .08, 7, 7), buildTaperedCurveTube([
		new Vector3(0, 1.72, .04),
		new Vector3(.18, 2.18, .44),
		new Vector3(.32, 2.54, .82)
	], .14, .06, 6, 6));
	return safeMerge(parts, new CapsuleGeometry(.3, 2, 6, 10));
}
function buildJungleCanopyGeometry() {
	const parts = [];
	[
		{
			x: -.08,
			y: 2.95,
			z: .04,
			r: 1.18,
			blades: 10
		},
		{
			x: -.92,
			y: 2.55,
			z: .38,
			r: .88,
			blades: 8
		},
		{
			x: .88,
			y: 2.62,
			z: -.34,
			r: .92,
			blades: 8
		},
		{
			x: .34,
			y: 2.58,
			z: .84,
			r: .82,
			blades: 7
		},
		{
			x: -.32,
			y: 3.45,
			z: -.28,
			r: .84,
			blades: 8
		},
		{
			x: .42,
			y: 3.22,
			z: .25,
			r: .72,
			blades: 7
		}
	].forEach((cl, idx) => {
		const spray = buildOrganicLeafSprayTuple(cl.r, idx * 1.9 + .4, cl.blades, .58);
		spray.rotateY(idx * .85);
		spray.translate(cl.x, cl.y, cl.z);
		parts.push(spray);
	});
	return safeMerge(parts, new SphereGeometry(1.3, 12, 10));
}
function buildJungleCanopyVariantBGeometry() {
	const parts = [];
	[
		{
			x: .14,
			y: 3.42,
			z: -.08,
			r: 1.08,
			blades: 10
		},
		{
			x: -.82,
			y: 2.75,
			z: .28,
			r: .84,
			blades: 8
		},
		{
			x: .76,
			y: 2.35,
			z: .35,
			r: .82,
			blades: 8
		},
		{
			x: -.18,
			y: 3.92,
			z: .16,
			r: .78,
			blades: 7
		},
		{
			x: .24,
			y: 2.86,
			z: -.78,
			r: .84,
			blades: 7
		}
	].forEach((cl, idx) => {
		const spray = buildOrganicLeafSprayTuple(cl.r, idx * 2.3 + 4.1, cl.blades, .54);
		spray.rotateY(idx * 1.15);
		spray.translate(cl.x, cl.y, cl.z);
		parts.push(spray);
	});
	return safeMerge(parts, new SphereGeometry(1.2, 10, 8));
}
function buildPineTrunkGeometry() {
	const parts = [];
	parts.push(buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(.08, .95, .04),
		new Vector3(-.07, 2, -.05),
		new Vector3(.06, 3.15, .03)
	], .34, .11, 9, 8));
	for (let i = 0; i < 3; i += 1) {
		const a = i / 3 * Math.PI * 2 + .2;
		parts.push(buildTaperedCurveTube([new Vector3(Math.cos(a) * .55, -.04, Math.sin(a) * .55), new Vector3(Math.cos(a) * .18, .38, Math.sin(a) * .18)], .1, .05, 4, 5));
	}
	return safeMerge(parts, new CapsuleGeometry(.24, 2.6, 5, 8));
}
function buildAsymmetricPineBoughPad(radius, seed, srgb) {
	const parts = [];
	const needleFans = 7;
	const c = new Color();
	for (let i = 0; i < needleFans; i += 1) {
		const a = i / needleFans * Math.PI * 2 + seed * .4;
		const len = radius * (.85 + Math.sin(i * 2.1 + seed) * .22);
		const fan = buildCurvedLeafStrip(radius * .52, len, radius * .3, 4);
		const pos = fan.attributes.position;
		const cols = new Float32Array(pos.count * 3);
		for (let v = 0; v < pos.count; v += 1) {
			const lit = .8 + MathUtils.clamp(pos.getY(v) / Math.max(.1, len), 0, 1) * .3;
			c.setRGB(Math.min(1, srgb[0] * lit), Math.min(1, srgb[1] * lit), Math.min(1, srgb[2] * lit), SRGBColorSpace);
			cols[v * 3] = c.r;
			cols[v * 3 + 1] = c.g;
			cols[v * 3 + 2] = c.b;
		}
		fan.setAttribute("color", new BufferAttribute(cols, 3));
		fan.rotateZ(1.08 + i % 2 * .18);
		fan.rotateY(a);
		parts.push(fan);
	}
	const hub = buildOrganicLeafSprayTuple(radius * .55, seed, 5, .48);
	setLinearAttrColors(hub, srgb[0] * .92, srgb[1] * .95, srgb[2] * .92);
	parts.push(hub);
	return safeMerge(parts, new SphereGeometry(radius * .5, 8, 6));
}
function buildPineCanopyGeometry() {
	const parts = [];
	[
		{
			x: -.22,
			y: 1.72,
			z: .14,
			r: 1.38,
			rot: .2,
			shade: [
				.22,
				.54,
				.26
			]
		},
		{
			x: .24,
			y: 2.18,
			z: -.18,
			r: 1.24,
			rot: 1.4,
			shade: [
				.25,
				.59,
				.27
			]
		},
		{
			x: -.14,
			y: 2.68,
			z: -.1,
			r: 1.12,
			rot: 2.6,
			shade: [
				.28,
				.64,
				.28
			]
		},
		{
			x: .16,
			y: 3.16,
			z: .12,
			r: .94,
			rot: .7,
			shade: [
				.33,
				.69,
				.29
			]
		},
		{
			x: -.05,
			y: 3.64,
			z: .02,
			r: .72,
			rot: 1.9,
			shade: [
				.38,
				.75,
				.32
			]
		},
		{
			x: .04,
			y: 4.05,
			z: .02,
			r: .48,
			rot: 3.1,
			shade: [
				.43,
				.8,
				.34
			]
		}
	].forEach((p, idx) => {
		const pad = buildAsymmetricPineBoughPad(p.r, idx * 1.7 + .8, p.shade);
		pad.rotateY(p.rot);
		pad.translate(p.x, p.y, p.z);
		parts.push(pad);
	});
	return safeMerge(parts, new SphereGeometry(1.1, 12, 8));
}
function buildCrystalClusterGeometry() {
	const parts = [];
	[
		{
			x: 0,
			y: .75,
			z: 0,
			rx: .3,
			ry: .92,
			rz: .28,
			rotX: .08,
			rotZ: -.06
		},
		{
			x: -.28,
			y: .48,
			z: .16,
			rx: .22,
			ry: .65,
			rz: .2,
			rotX: .22,
			rotZ: .32
		},
		{
			x: .27,
			y: .42,
			z: -.14,
			rx: .2,
			ry: .58,
			rz: .19,
			rotX: -.24,
			rotZ: -.28
		}
	].forEach((s, idx) => {
		const pod = new SphereGeometry(1, 12, 10);
		const pos = pod.attributes.position;
		for (let i = 0; i < pos.count; i += 1) {
			const px = pos.getX(i);
			const py = pos.getY(i);
			const pz = pos.getZ(i);
			const taper = 1 - Math.max(0, py) * .45;
			const rib = 1 + .1 * Math.cos(Math.atan2(pz, px) * 5 + idx);
			pos.setXYZ(i, px * s.rx * taper * rib, py * s.ry, pz * s.rz * taper * rib);
		}
		pod.computeVertexNormals();
		pod.rotateX(s.rotX);
		pod.rotateZ(s.rotZ);
		pod.translate(s.x, s.y, s.z);
		parts.push(pod);
	});
	return safeMerge(parts, new SphereGeometry(.4, 10, 8));
}
function buildOrganicBasaltCragGeometry(radius = .9, height = 2.6, seed = 1.7) {
	const geo = new SphereGeometry(1, 16, 12);
	const pos = geo.attributes.position;
	for (let i = 0; i < pos.count; i += 1) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const t = MathUtils.clamp((y + 1) * .5, 0, 1);
		const taper = Math.pow(1 - t * .72, .65);
		const crag = 1 + .18 * Math.sin(Math.atan2(z, x) * 4 + seed) + .1 * Math.cos(y * 5 + seed);
		const bendX = t * t * .25;
		pos.setXYZ(i, x * radius * taper * crag + bendX, t * height, z * radius * taper * crag);
	}
	geo.computeVertexNormals();
	return geo;
}
function buildSculptedStoneSlabGeometry(width, height, depth, seed = .9) {
	const geo = new SphereGeometry(1, 16, 12);
	const pos = geo.attributes.position;
	for (let i = 0; i < pos.count; i += 1) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const sx = Math.sign(x) * Math.pow(Math.abs(x), .58) * (width * .5);
		const sy = Math.sign(y) * Math.pow(Math.abs(y), .58) * (height * .5);
		const sz = Math.sign(z) * Math.pow(Math.abs(z), .58) * (depth * .5);
		const wear = 1 + .04 * Math.sin(x * 6 + seed) * Math.cos(y * 5 - seed);
		pos.setXYZ(i, sx * wear, sy, sz * wear);
	}
	geo.computeVertexNormals();
	return geo;
}
function buildSculptedSunCrystalGeometry() {
	const pts = [
		new Vector2(0, -1.25),
		new Vector2(.32, -.78),
		new Vector2(.68, -.12),
		new Vector2(.56, .58),
		new Vector2(.24, 1.05),
		new Vector2(0, 1.32)
	];
	const geo = new LatheGeometry(pts, 14);
	geo.computeVertexNormals();
	return geo;
}
function buildWeatheredRuinsPillarGeometry() {
	const geo = new SphereGeometry(1, 16, 14);
	const pos = geo.attributes.position;
	for (let i = 0; i < pos.count; i += 1) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const t = MathUtils.clamp((y + 1) * .5, 0, 1);
		const entasis = .44 - t * .08 + Math.sin(t * Math.PI) * .04;
		const capFlare = t > .86 ? (t - .86) * .85 : 0;
		const baseFlare = t < .14 ? (.14 - t) * .9 : 0;
		const r = entasis + capFlare + baseFlare;
		const flute = 1 + .045 * Math.cos(Math.atan2(z, x) * 8);
		pos.setXYZ(i, x * r * flute, t * 2.35, z * r * flute);
	}
	geo.computeVertexNormals();
	return geo;
}
function buildRoundedChestGeometry() {
	const base = buildSculptedStoneSlabGeometry(.84, .44, .56, 2.1);
	base.translate(0, .22, 0);
	const lid = new CylinderGeometry(.27, .27, .8, 12, 1, false, 0, Math.PI);
	lid.rotateZ(Math.PI / 2);
	lid.rotateX(-Math.PI / 2);
	lid.translate(0, .42, 0);
	return safeMerge([base, lid], buildSculptedBoulderGeometry(.45, 2.1, false));
}
function buildFernTuftGeometry() {
	const parts = [];
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2 + .3;
		const leaf = buildCurvedPalmFrondMeshGeometry(.55, .16, .16);
		leaf.rotateZ(.38);
		leaf.rotateY(a);
		leaf.translate(0, .04, 0);
		parts.push(leaf);
	}
	return safeMerge(parts, buildCurvedLeafStrip(.2, .45, .15));
}
function buildGrassClumpGeometry() {
	const parts = [];
	const tmpColor = new Color();
	for (let i = 0; i < 7; i += 1) {
		const a = i / 7 * Math.PI * 2 + i % 2 * .26;
		const h = .34 + i % 3 * .12;
		const blade = buildCurvedLeafStrip(.085, h, .14 + i % 2 * .05, 4);
		const pos = blade.attributes.position;
		const cols = new Float32Array(pos.count * 3);
		for (let v = 0; v < pos.count; v += 1) {
			const t = MathUtils.clamp(pos.getY(v) / h, 0, 1);
			tmpColor.setRGB(.22 + t * .36, .52 + t * .38, .16 + t * .12, SRGBColorSpace);
			cols[v * 3] = tmpColor.r;
			cols[v * 3 + 1] = tmpColor.g;
			cols[v * 3 + 2] = tmpColor.b;
		}
		blade.setAttribute("color", new BufferAttribute(cols, 3));
		blade.rotateZ(.14 + i % 2 * .1);
		blade.rotateY(a);
		blade.translate(Math.cos(a) * .06, 0, Math.sin(a) * .06);
		parts.push(blade);
	}
	return safeMerge(parts, buildCurvedLeafStrip(.1, .35, .1));
}
function buildCloverPatchGeometry() {
	const parts = [];
	for (const sp of [
		{
			x: 0,
			z: 0,
			y: .09,
			s: 1,
			rot: .2
		},
		{
			x: .16,
			z: .1,
			y: .07,
			s: .82,
			rot: 1.3
		},
		{
			x: -.14,
			z: .12,
			y: .08,
			s: .88,
			rot: 2.4
		}
	]) for (let l = 0; l < 3; l += 1) {
		const a = l / 3 * Math.PI * 2 + sp.rot;
		const leaflet = buildCurvedLeafStrip(.11 * sp.s, .14 * sp.s, .04, 2);
		leaflet.rotateX(1.22);
		leaflet.rotateY(a);
		leaflet.translate(sp.x, sp.y, sp.z);
		setLinearAttrColors(leaflet, .26, .68 + l % 2 * .08, .24);
		parts.push(leaflet);
	}
	return safeMerge(parts, new SphereGeometry(.12, 6, 5));
}
function buildSavannaPlumeGrassGeometry() {
	const parts = [];
	const tmpColor = new Color();
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2 + .35;
		const h = .72 + i % 2 * .24;
		const stalk = buildCurvedLeafStrip(.065, h, .28, 5);
		const pos = stalk.attributes.position;
		const cols = new Float32Array(pos.count * 3);
		for (let v = 0; v < pos.count; v += 1) {
			const t = MathUtils.clamp(pos.getY(v) / h, 0, 1);
			tmpColor.setRGB(MathUtils.lerp(.32, .96, Math.pow(t, 1.5)), MathUtils.lerp(.62, .86, t), MathUtils.lerp(.2, .42, Math.pow(t, 1.8)), SRGBColorSpace);
			cols[v * 3] = tmpColor.r;
			cols[v * 3 + 1] = tmpColor.g;
			cols[v * 3 + 2] = tmpColor.b;
		}
		stalk.setAttribute("color", new BufferAttribute(cols, 3));
		stalk.rotateZ(.12);
		stalk.rotateY(a);
		stalk.translate(Math.cos(a) * .07, 0, Math.sin(a) * .07);
		parts.push(stalk);
	}
	return safeMerge(parts, buildCurvedLeafStrip(.08, .7, .2));
}
function buildWildflowerGeometry() {
	const parts = [];
	const stemA = buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(.03, .2, .01),
		new Vector3(0, .4, 0)
	], .024, .016, 4, 5);
	setLinearAttrColors(stemA, .26, .62, .22);
	parts.push(stemA);
	for (const s of [-1, 1]) {
		const leaf = buildCurvedLeafStrip(.085, .18, .06, 3);
		leaf.rotateZ(s * .95);
		leaf.translate(s * .02, .1 + (s > 0 ? .03 : 0), 0);
		setLinearAttrColors(leaf, .3, .68, .24);
		parts.push(leaf);
	}
	for (let i = 0; i < 6; i += 1) {
		const a = i / 6 * Math.PI * 2;
		const petal = buildCurvedLeafStrip(.075, .14, .035, 3);
		petal.rotateX(1.32);
		petal.rotateY(a);
		petal.translate(0, .39, 0);
		setLinearAttrColors(petal, .98, .98, .98);
		parts.push(petal);
	}
	const center = new SphereGeometry(.052, 7, 5);
	center.scale(1, .65, 1);
	center.translate(0, .4, 0);
	setLinearAttrColors(center, .98, .82, .22);
	parts.push(center);
	return safeMerge(parts, new SphereGeometry(.15, 6, 5));
}
function buildTropicalHibiscusGeometry() {
	const parts = [];
	const stem = buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(-.02, .22, .02),
		new Vector3(0, .42, 0)
	], .028, .018, 4, 5);
	setLinearAttrColors(stem, .22, .56, .2);
	parts.push(stem);
	for (let i = 0; i < 3; i += 1) {
		const la = i / 3 * Math.PI * 2 + .4;
		const leaf = buildCurvedLeafStrip(.11, .2, .07, 3);
		leaf.rotateZ(1.05);
		leaf.rotateY(la);
		leaf.translate(0, .14, 0);
		setLinearAttrColors(leaf, .24, .64, .22);
		parts.push(leaf);
	}
	for (let i = 0; i < 5; i += 1) {
		const a = i / 5 * Math.PI * 2;
		const petal = buildCurvedLeafStrip(.13, .18, .06, 3);
		petal.rotateX(1.08);
		petal.rotateY(a);
		petal.translate(0, .41, 0);
		setLinearAttrColors(petal, .98, .96, .98);
		parts.push(petal);
	}
	const stamen = buildTaperedCurveTube([new Vector3(0, .41, 0), new Vector3(.02, .56, 0)], .02, .014, 3, 5);
	setLinearAttrColors(stamen, 1, .85, .28);
	parts.push(stamen);
	return safeMerge(parts, new SphereGeometry(.16, 6, 5));
}
function buildBellflowerSpikeGeometry() {
	const parts = [];
	const stalk = buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(.04, .3, .02),
		new Vector3(.11, .62, 0)
	], .026, .012, 6, 5);
	setLinearAttrColors(stalk, .24, .58, .24);
	parts.push(stalk);
	for (let i = 0; i < 4; i += 1) {
		const t = .35 + i * .17;
		const a = i * 1.9;
		const bell = new SphereGeometry(.068 - i * .008, 7, 6, 0, Math.PI * 2, 0, Math.PI * .65);
		bell.rotateX(Math.PI * .78);
		bell.rotateY(a);
		bell.translate(.04 + t * .08 + Math.cos(a) * .06, t * .62, Math.sin(a) * .06);
		setLinearAttrColors(bell, .96, .94, 1);
		parts.push(bell);
	}
	return safeMerge(parts, new CapsuleGeometry(.04, .5, 4, 5));
}
function buildLotusBloomGeometry() {
	const parts = [];
	const pad = new CylinderGeometry(.42, .42, .03, 14, 1, false, .2, Math.PI * 1.82);
	setLinearAttrColors(pad, .24, .72, .34);
	parts.push(pad);
	for (let ring = 0; ring < 2; ring += 1) {
		const count = ring === 0 ? 7 : 5;
		for (let i = 0; i < count; i += 1) {
			const a = i / count * Math.PI * 2 + ring * .3;
			const petal = buildCurvedLeafStrip(.1, ring === 0 ? .22 : .16, .05, 3);
			petal.rotateX(ring === 0 ? 1.05 : .68);
			petal.rotateY(a);
			petal.translate(0, .04, 0);
			setLinearAttrColors(petal, 1, .74 + ring * .14, .86 + ring * .1);
			parts.push(petal);
		}
	}
	const core = new SphereGeometry(.065, 8, 6);
	core.translate(0, .09, 0);
	setLinearAttrColors(core, 1, .86, .24);
	parts.push(core);
	return safeMerge(parts, new CylinderGeometry(.35, .35, .05, 10));
}
function buildSporeBloomGeometry() {
	const parts = [];
	const stem = buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(.03, .18, 0),
		new Vector3(0, .34, 0)
	], .025, .018, 4, 5);
	setLinearAttrColors(stem, .26, .72, .76);
	parts.push(stem);
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2;
		const petal = buildCurvedLeafStrip(.11, .2, .08, 3);
		petal.rotateX(.85);
		petal.rotateY(a);
		petal.translate(0, .32, 0);
		setLinearAttrColors(petal, .62, .96, 1);
		parts.push(petal);
	}
	const glow = new SphereGeometry(.058, 7, 6);
	glow.translate(0, .4, 0);
	setLinearAttrColors(glow, 1, .54, .92);
	parts.push(glow);
	return safeMerge(parts, new SphereGeometry(.14, 6, 5));
}
function buildCoastalReedGeometry() {
	const parts = [];
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2 + .4;
		const h = .85 + i % 2 * .25;
		const stalk = buildTaperedCurveTube([
			new Vector3(0, 0, 0),
			new Vector3(.05, h * .5, 0),
			new Vector3(.12, h, 0)
		], .036, .018, 5, 5);
		stalk.rotateY(a);
		stalk.translate(Math.cos(a) * .08, 0, Math.sin(a) * .08);
		setLinearAttrColors(stalk, .34, .64, .26);
		parts.push(stalk);
		if (i < 2) {
			const head = new CapsuleGeometry(.052, .16, 4, 6);
			head.translate(.1, h * .88, 0);
			head.rotateY(a);
			head.translate(Math.cos(a) * .08, 0, Math.sin(a) * .08);
			setLinearAttrColors(head, .46, .28, .14);
			parts.push(head);
		}
	}
	return safeMerge(parts, new CapsuleGeometry(.04, .8, 4, 5));
}
function buildTinyMushroomGeometry() {
	const parts = [];
	for (const sp of [
		{
			x: 0,
			z: 0,
			s: 1
		},
		{
			x: .16,
			z: .11,
			s: .65
		},
		{
			x: -.13,
			z: .14,
			s: .52
		}
	]) {
		const st = new CapsuleGeometry(.04 * sp.s, .12 * sp.s, 4, 6);
		st.translate(sp.x, .09 * sp.s, sp.z);
		setLinearAttrColors(st, .92, .88, .8);
		parts.push(st);
		const cp = new SphereGeometry(.12 * sp.s, 8, 6, 0, Math.PI * 2, 0, Math.PI * .58);
		cp.scale(1.1, .75, 1.1);
		cp.translate(sp.x, .18 * sp.s, sp.z);
		setLinearAttrColors(cp, .45, .95, 1);
		parts.push(cp);
	}
	return safeMerge(parts, new SphereGeometry(.12, 7, 5));
}
function reverseTriangleWinding(geo) {
	const idx = geo.getIndex();
	if (idx) {
		const arr = idx.array;
		for (let i = 0; i < arr.length; i += 3) {
			const tmp = arr[i + 1];
			arr[i + 1] = arr[i + 2];
			arr[i + 2] = tmp;
		}
		idx.needsUpdate = true;
	} else {
		const pos = geo.attributes.position;
		for (let i = 0; i < pos.count; i += 3) {
			const x1 = pos.getX(i + 1);
			const y1 = pos.getY(i + 1);
			const z1 = pos.getZ(i + 1);
			pos.setXYZ(i + 1, pos.getX(i + 2), pos.getY(i + 2), pos.getZ(i + 2));
			pos.setXYZ(i + 2, x1, y1, z1);
		}
		pos.needsUpdate = true;
	}
	geo.computeVertexNormals();
	return geo;
}
function buildCurvedGullWingGeometry(side = 1) {
	const parts = [];
	const spanSegs = 10;
	const chordSegs = 4;
	const positions = [];
	const uvs = [];
	const colors = [];
	const indices = [];
	const cTmp = new Color();
	for (let surface = 0; surface < 2; surface += 1) {
		const isTop = surface === 0;
		for (let i = 0; i <= spanSegs; i += 1) {
			const u = i / spanSegs;
			const x = u * .78;
			const gullLift = Math.sin(u * Math.PI * .92) * .095 - Math.pow(u, 2.2) * .04;
			const sweepZ = .05 - Math.pow(u, 1.45) * .28;
			const chord = .34 * (1 - Math.pow(u, 1.55) * .68);
			const thickness = .042 * (1 - u * .72);
			for (let j = 0; j <= chordSegs; j += 1) {
				const v = j / chordSegs;
				const zLocal = (.35 - v) * chord;
				const camber = Math.sin(v * Math.PI) * .032 * (1 - u * .5);
				const foilThick = Math.sin(v * Math.PI) * thickness * (isTop ? .68 : -.32);
				const y = gullLift + camber + foilThick;
				const z = sweepZ + zLocal;
				positions.push(x * side, y, z);
				uvs.push(u, v);
				const tipShade = 1 - u * .24 - v * .14 + (isTop ? .04 : -.06);
				cTmp.setRGB(MathUtils.clamp(tipShade, .45, 1), MathUtils.clamp(tipShade * .98, .45, 1), MathUtils.clamp(tipShade * .96, .45, 1), SRGBColorSpace);
				colors.push(cTmp.r, cTmp.g, cTmp.b);
			}
		}
	}
	const stride = 5;
	const ringOffset = 55;
	for (let i = 0; i < spanSegs; i += 1) for (let j = 0; j < chordSegs; j += 1) {
		const a = i * stride + j;
		const b = a + 1;
		const c = (i + 1) * stride + j;
		const d = c + 1;
		if (side > 0) {
			indices.push(a, c, b, b, c, d);
			const ba = ringOffset + a;
			const bb = ringOffset + b;
			const bc = ringOffset + c;
			const bd = ringOffset + d;
			indices.push(ba, bb, bc, bb, bd, bc);
		} else {
			indices.push(a, b, c, b, d, c);
			const ba = ringOffset + a;
			const bb = ringOffset + b;
			const bc = ringOffset + c;
			const bd = ringOffset + d;
			indices.push(ba, bc, bb, bb, bc, bd);
		}
	}
	for (let i = 0; i < spanSegs; i += 1) {
		const tLead0 = i * stride;
		const tLead1 = (i + 1) * stride;
		const bLead0 = ringOffset + tLead0;
		const bLead1 = ringOffset + tLead1;
		if (side > 0) indices.push(tLead0, bLead0, tLead1, tLead1, bLead0, bLead1);
		else indices.push(tLead0, tLead1, bLead0, tLead1, bLead1, bLead0);
		const tTrail0 = i * stride + chordSegs;
		const tTrail1 = (i + 1) * stride + chordSegs;
		const bTrail0 = ringOffset + tTrail0;
		const bTrail1 = ringOffset + tTrail1;
		if (side > 0) indices.push(tTrail0, tTrail1, bTrail0, tTrail1, bTrail1, bTrail0);
		else indices.push(tTrail0, bTrail0, tTrail1, tTrail1, bTrail0, bTrail1);
	}
	const airfoilGeo = new BufferGeometry();
	airfoilGeo.setAttribute("position", new Float32BufferAttribute(positions, 3));
	airfoilGeo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
	airfoilGeo.setAttribute("color", new Float32BufferAttribute(colors, 3));
	airfoilGeo.setIndex(indices);
	airfoilGeo.computeVertexNormals();
	parts.push(airfoilGeo);
	for (let f = 0; f < 5; f += 1) {
		const t = f / 4;
		const fLen = .24 - t * .07;
		const feather = new CapsuleGeometry(.022 - t * .004, fLen, 3, 6);
		feather.scale(1, 1, .36);
		feather.rotateZ(Math.PI * .5);
		feather.rotateY((.12 - t * .52) * side);
		feather.rotateX(-.08 + t * .05);
		feather.translate((.71 - t * .14) * side, .036 - t * .018, -.16 - t * .06);
		const shade = .72 + t * .12;
		setLinearAttrColors(feather, shade, shade * .98, shade * .95);
		parts.push(feather);
	}
	const covert = new CapsuleGeometry(.052, .34, 4, 8);
	covert.scale(1, .52, .85);
	covert.rotateZ(Math.PI * .5);
	covert.rotateY(-.18 * side);
	covert.translate(.24 * side, .048, -.02);
	setLinearAttrColors(covert, .96, .96, .98);
	parts.push(covert);
	return safeMerge(parts, new BoxGeometry(.5, .05, .2));
}
function buildBatWingGeometry(side = 1) {
	const parts = [];
	const shape = new Shape();
	shape.moveTo(0, .04);
	shape.bezierCurveTo(.22, .16, .48, .18, .78, .08);
	shape.quadraticCurveTo(.62, -.08, .54, -.22);
	shape.quadraticCurveTo(.42, -.1, .32, -.25);
	shape.quadraticCurveTo(.2, -.08, .1, -.2);
	shape.quadraticCurveTo(.04, -.06, 0, -.06);
	const membrane = new ExtrudeGeometry(shape, {
		depth: .016,
		bevelEnabled: false,
		curveSegments: 8
	});
	membrane.rotateX(-Math.PI * .5);
	membrane.translate(0, .01, -.02);
	if (side < 0) {
		membrane.scale(-1, 1, 1);
		reverseTriangleWinding(membrane);
	}
	setLinearAttrColors(membrane, .78, .74, .84);
	parts.push(membrane);
	for (const [len, yaw, xOff, zOff] of [
		[
			.74,
			-.08,
			.36,
			.05
		],
		[
			.44,
			.42,
			.42,
			-.06
		],
		[
			.36,
			.78,
			.26,
			-.1
		]
	]) {
		const strut = new CapsuleGeometry(.016, len, 3, 6);
		strut.rotateZ(Math.PI * .5);
		strut.rotateY(yaw * side);
		strut.translate(xOff * side, .024, zOff);
		setLinearAttrColors(strut, .55, .5, .62);
		parts.push(strut);
	}
	return safeMerge(parts, new BoxGeometry(.5, .03, .24));
}
function buildBirdTorsoGeometry() {
	const pts = [
		new Vector2(0, -.36),
		new Vector2(.055, -.32),
		new Vector2(.115, -.2),
		new Vector2(.165, -.04),
		new Vector2(.185, .1),
		new Vector2(.155, .22),
		new Vector2(.09, .29),
		new Vector2(0, .31)
	];
	const geo = new LatheGeometry(pts, 16);
	geo.rotateX(Math.PI / 2);
	geo.scale(.92, .96, 1);
	geo.computeVertexNormals();
	return geo;
}
function buildFeatherPlumeGeometry() {
	const parts = [];
	const blade = new CapsuleGeometry(.042, .28, 4, 8);
	blade.scale(1.15, 1, .28);
	blade.rotateX(Math.PI * .5);
	blade.translate(0, 0, -.15);
	parts.push(blade);
	return safeMerge(parts, new CapsuleGeometry(.03, .24, 3, 6));
}
function buildQuadrupedTorsoGeometry() {
	const pts = [
		new Vector2(0, -.36),
		new Vector2(.11, -.33),
		new Vector2(.205, -.22),
		new Vector2(.195, -.08),
		new Vector2(.182, .03),
		new Vector2(.222, .17),
		new Vector2(.205, .28),
		new Vector2(.135, .35),
		new Vector2(0, .37)
	];
	const geo = new LatheGeometry(pts, 16);
	geo.rotateX(Math.PI / 2);
	geo.scale(.92, .98, 1);
	geo.computeVertexNormals();
	return geo;
}
function buildFishFinGeometry() {
	const shape = new Shape();
	shape.moveTo(0, 0);
	shape.bezierCurveTo(.08, .14, .2, .16, .26, .05);
	shape.bezierCurveTo(.2, -.04, .09, -.05, 0, -.02);
	const geo = new ExtrudeGeometry(shape, {
		depth: .014,
		bevelEnabled: false,
		curveSegments: 6
	});
	geo.computeVertexNormals();
	return geo;
}
function buildCampfireLogsGeometry() {
	const parts = [];
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2 + .3;
		const log = new CapsuleGeometry(.11, .95, 5, 8);
		log.rotateZ(Math.PI * .36);
		log.rotateY(a);
		log.translate(Math.cos(a) * .16, .22, Math.sin(a) * .16);
		parts.push(log);
	}
	return safeMerge(parts, new CapsuleGeometry(.12, .8, 5, 8));
}
function buildFlameTongueGeometry() {
	const pts = [
		new Vector2(0, 0),
		new Vector2(.32, .14),
		new Vector2(.28, .42),
		new Vector2(.14, .72),
		new Vector2(0, .96)
	];
	return new LatheGeometry(pts, 12);
}
function buildWoodLogGeometry(radius = .085, length = .56) {
	const half = length * .5;
	const pts = [
		new Vector2(0, -half),
		new Vector2(radius * .76, -half),
		new Vector2(radius * .96, -half * .88),
		new Vector2(radius * 1.02, -half * .3),
		new Vector2(radius * .98, 0),
		new Vector2(radius * 1.03, half * .35),
		new Vector2(radius * .95, half * .88),
		new Vector2(radius * .76, half),
		new Vector2(0, half)
	];
	const geo = new LatheGeometry(pts, 12);
	geo.rotateZ(Math.PI / 2);
	const pos = geo.attributes.position;
	const cols = new Float32Array(pos.count * 3);
	const c = new Color();
	for (let i = 0; i < pos.count; i += 1) {
		const px = pos.getX(i);
		const py = pos.getY(i);
		const pz = pos.getZ(i);
		if (Math.abs(px) >= half * .89) c.setRGB(.94, .78, .52, SRGBColorSpace);
		else {
			const barkShade = .86 + .14 * Math.sin(py * 24 + pz * 24);
			c.setRGB(.56 * barkShade, .34 * barkShade, .17 * barkShade, SRGBColorSpace);
		}
		cols[i * 3] = c.r;
		cols[i * 3 + 1] = c.g;
		cols[i * 3 + 2] = c.b;
	}
	geo.setAttribute("color", new BufferAttribute(cols, 3));
	geo.computeVertexNormals();
	return geo;
}
function buildTreeStumpGeometry() {
	const pts = [
		new Vector2(.56, 0),
		new Vector2(.42, .14),
		new Vector2(.32, .36),
		new Vector2(.3, .56),
		new Vector2(.24, .58),
		new Vector2(0, .58)
	];
	const stump = new LatheGeometry(pts, 14);
	const pos = stump.attributes.position;
	const cols = new Float32Array(pos.count * 3);
	const c = new Color();
	for (let i = 0; i < pos.count; i += 1) {
		const px = pos.getX(i);
		const py = pos.getY(i);
		const pz = pos.getZ(i);
		const phi = Math.atan2(pz, px);
		if (py < .32) {
			const rootFlare = 1 + .18 * Math.cos(phi * 4) * (1 - py / .32);
			pos.setXYZ(i, px * rootFlare, py, pz * rootFlare);
		}
		if (py >= .55) c.setRGB(.93, .77, .49, SRGBColorSpace);
		else c.setRGB(.54, .33, .16, SRGBColorSpace);
		cols[i * 3] = c.r;
		cols[i * 3 + 1] = c.g;
		cols[i * 3 + 2] = c.b;
	}
	stump.setAttribute("color", new BufferAttribute(cols, 3));
	stump.computeVertexNormals();
	return stump;
}
function buildAxeToolGeometry() {
	const parts = [];
	const handle = buildTaperedCurveTube([
		new Vector3(0, -.14, .02),
		new Vector3(0, .16, .045),
		new Vector3(0, .54, 0),
		new Vector3(0, .84, -.05)
	], .044, .036, 12, 8);
	setLinearAttrColors(handle, .48, .25, .1);
	parts.push(handle);
	const grip = new CapsuleGeometry(.051, .22, 5, 8);
	grip.translate(0, .06, .034);
	setLinearAttrColors(grip, .28, .14, .06);
	parts.push(grip);
	const pommel = new SphereGeometry(.056, 9, 8);
	pommel.scale(1, .85, 1.15);
	pommel.translate(0, -.14, .02);
	setLinearAttrColors(pommel, .94, .72, .22);
	parts.push(pommel);
	const collar = new SphereGeometry(.072, 10, 8);
	collar.scale(.88, 1.25, 1.45);
	collar.translate(0, .72, -.02);
	setLinearAttrColors(collar, .28, .34, .42);
	parts.push(collar);
	const collarBand = new TorusGeometry(.055, .015, 6, 12);
	collarBand.rotateX(Math.PI / 2);
	collarBand.translate(0, .62, -.01);
	setLinearAttrColors(collarBand, .94, .74, .25);
	parts.push(collarBand);
	const blade = new SphereGeometry(.24, 16, 12);
	const pos = blade.attributes.position;
	const cols = new Float32Array(pos.count * 3);
	const c = new Color();
	for (let i = 0; i < pos.count; i += 1) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const zNorm = MathUtils.clamp((z / .24 + 1) * .5, 0, 1);
		const edgeThin = z > 0 ? Math.max(.11, 1 - z / .24 * .88) : .76;
		const fan = 1 + Math.max(0, z / .24) * .56;
		const sweep = Math.pow(Math.abs(y) / .24, 1.5) * .035;
		pos.setXYZ(i, x * .24 * edgeThin, y * .86 * fan, z * 1.32 + sweep);
		c.setRGB(MathUtils.lerp(.38, .95, Math.pow(zNorm, 1.15)), MathUtils.lerp(.45, .97, Math.pow(zNorm, 1.1)), MathUtils.lerp(.54, 1, Math.pow(zNorm, 1.05)), SRGBColorSpace);
		cols[i * 3] = c.r;
		cols[i * 3 + 1] = c.g;
		cols[i * 3 + 2] = c.b;
	}
	blade.setAttribute("color", new BufferAttribute(cols, 3));
	blade.computeVertexNormals();
	blade.translate(0, .74, .16);
	parts.push(blade);
	const backSpike = new ConeGeometry(.044, .16, 7);
	backSpike.rotateX(-Math.PI / 2);
	backSpike.translate(0, .73, -.14);
	setLinearAttrColors(backSpike, .68, .75, .84);
	parts.push(backSpike);
	const goldInlay = new SphereGeometry(.038, 8, 6);
	goldInlay.scale(.85, 1.15, 1.15);
	goldInlay.translate(0, .74, .11);
	setLinearAttrColors(goldInlay, .98, .78, .26);
	parts.push(goldInlay);
	return safeMerge(parts, new CapsuleGeometry(.04, .7, 5, 8));
}
function buildFishingRodPoleGeometry() {
	const parts = [];
	const grip = new CapsuleGeometry(.048, .24, 5, 8);
	grip.translate(0, .08, 0);
	setLinearAttrColors(grip, .48, .26, .12);
	parts.push(grip);
	const pommel = new SphereGeometry(.052, 8, 6);
	pommel.translate(0, -.05, 0);
	setLinearAttrColors(pommel, .94, .74, .24);
	parts.push(pommel);
	const reel = new SphereGeometry(.068, 10, 8);
	reel.scale(.88, 1, 1.18);
	reel.translate(0, .22, .055);
	setLinearAttrColors(reel, .94, .74, .22);
	parts.push(reel);
	const crank = new CapsuleGeometry(.012, .065, 3, 5);
	crank.rotateZ(Math.PI / 2);
	crank.translate(.068, .22, .055);
	setLinearAttrColors(crank, .85, .9, .95);
	parts.push(crank);
	const pole = buildTaperedCurveTube([
		new Vector3(0, .16, 0),
		new Vector3(0, .65, .14),
		new Vector3(0, 1.16, .42),
		new Vector3(0, 1.48, .86)
	], .032, .011, 12, 7);
	setLinearAttrColors(pole, .78, .62, .32);
	parts.push(pole);
	for (const [gx, gy, gz] of [
		[
			0,
			.65,
			.16
		],
		[
			0,
			1.16,
			.44
		],
		[
			0,
			1.48,
			.86
		]
	]) {
		const guide = new TorusGeometry(.022, .007, 5, 10);
		guide.translate(gx, gy, gz);
		setLinearAttrColors(guide, .94, .78, .34);
		parts.push(guide);
	}
	return safeMerge(parts, new CapsuleGeometry(.03, 1.2, 5, 8));
}
function buildFishGeometry() {
	const parts = [];
	const body = new SphereGeometry(.16, 14, 10);
	const pos = body.attributes.position;
	const cols = new Float32Array(pos.count * 3);
	const c = new Color();
	for (let i = 0; i < pos.count; i += 1) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const nz = z * 1.65;
		const taper = z < 0 ? Math.max(.28, 1 + z * 3.4) : 1 - z * .25;
		pos.setXYZ(i, x * .62 * taper, y * .92 * taper, nz);
		const stripe = Math.sin(nz * 22) > .35 ? 1 : 0;
		c.setRGB(MathUtils.lerp(.98, 1, stripe), MathUtils.lerp(.45, .92, stripe), MathUtils.lerp(.18, .78, stripe), SRGBColorSpace);
		cols[i * 3] = c.r;
		cols[i * 3 + 1] = c.g;
		cols[i * 3 + 2] = c.b;
	}
	body.setAttribute("color", new BufferAttribute(cols, 3));
	body.computeVertexNormals();
	parts.push(body);
	const tail = buildCurvedLeafStrip(.2, .22, .03, 3);
	tail.rotateX(-Math.PI / 2);
	tail.rotateZ(Math.PI / 2);
	tail.translate(0, 0, -.22);
	setLinearAttrColors(tail, .98, .68, .18);
	parts.push(tail);
	const dorsal = buildCurvedLeafStrip(.11, .14, .05, 3);
	dorsal.rotateX(-.45);
	dorsal.translate(0, .1, -.02);
	setLinearAttrColors(dorsal, .98, .68, .18);
	parts.push(dorsal);
	return safeMerge(parts, new SphereGeometry(.14, 10, 8));
}
function buildSeashellGeometry() {
	const geo = new SphereGeometry(.26, 16, 12);
	const pos = geo.attributes.position;
	const cols = new Float32Array(pos.count * 3);
	const c = new Color();
	for (let i = 0; i < pos.count; i += 1) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const phi = Math.atan2(x, z + .26);
		const fan = 1 + .14 * Math.cos(phi * 10);
		const flattenZ = z < 0 ? z * .42 : z * 1.15;
		const ny = y * .42 + (z > 0 ? .04 : 0);
		pos.setXYZ(i, x * 1.18 * fan, ny, flattenZ);
		const t = MathUtils.clamp((z / .26 + 1) * .5, 0, 1);
		const ribShade = .9 + .1 * Math.cos(phi * 10);
		c.setRGB(Math.min(1, MathUtils.lerp(.98, 1, t) * ribShade), Math.min(1, MathUtils.lerp(.68, .92, t) * ribShade), Math.min(1, MathUtils.lerp(.76, .88, t) * ribShade), SRGBColorSpace);
		cols[i * 3] = c.r;
		cols[i * 3 + 1] = c.g;
		cols[i * 3 + 2] = c.b;
	}
	geo.setAttribute("color", new BufferAttribute(cols, 3));
	geo.computeVertexNormals();
	geo.translate(0, .09, 0);
	return geo;
}
function buildCanopyBlossomsGeometry() {
	const parts = [];
	[
		[
			.58,
			3.68,
			.56,
			1.15,
			[
				1,
				.48,
				.68
			]
		],
		[
			-.86,
			3.05,
			.72,
			1.05,
			[
				1,
				.84,
				.3
			]
		],
		[
			.98,
			3.1,
			-.45,
			1.1,
			[
				1,
				.56,
				.76
			]
		],
		[
			-.25,
			3.92,
			-.32,
			1,
			[
				1,
				.94,
				.58
			]
		],
		[
			.14,
			3.12,
			1.24,
			1,
			[
				1,
				.52,
				.72
			]
		],
		[
			-1.12,
			2.86,
			-.32,
			1.05,
			[
				1,
				.8,
				.28
			]
		],
		[
			.05,
			3.82,
			.42,
			.95,
			[
				.98,
				.64,
				.95
			]
		]
	].forEach(([x, y, z, s, rgb], sIdx) => {
		for (let p = 0; p < 5; p += 1) {
			const a = p / 5 * Math.PI * 2 + sIdx * .5;
			const petal = buildCurvedLeafStrip(.14 * s, .26 * s, .06, 3);
			petal.rotateX(1.18);
			petal.rotateY(a);
			petal.translate(x, y, z);
			setLinearAttrColors(petal, rgb[0], rgb[1], rgb[2]);
			parts.push(petal);
		}
	});
	return safeMerge(parts, new SphereGeometry(.24, 8, 6));
}
function buildBananaTrunkGeometry() {
	return buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(.06, .9, .04),
		new Vector3(.14, 1.9, .08),
		new Vector3(.18, 2.75, .06)
	], .26, .15, 10, 9, .03);
}
function buildBananaCanopyGeometry() {
	const parts = [];
	const crownX = .18;
	const crownY = 2.75;
	const crownZ = .06;
	for (let i = 0; i < 6; i += 1) {
		const yaw = i / 6 * Math.PI * 2 + .2;
		const blade = buildCurvedPalmFrondMeshGeometry(2.05, .66, .92);
		blade.rotateZ(.18);
		blade.rotateY(yaw);
		blade.translate(crownX, crownY, crownZ);
		parts.push(blade);
	}
	for (let i = 0; i < 3; i += 1) {
		const yaw = i / 3 * Math.PI * 2 + .7;
		const blade = buildCurvedPalmFrondMeshGeometry(1.45, .52, .38);
		blade.rotateZ(.45);
		blade.rotateY(yaw);
		blade.translate(crownX, 2.9, crownZ);
		parts.push(blade);
	}
	return safeMerge(parts, new SphereGeometry(.9, 10, 8));
}
function buildBananaItemGeometry(scale = 1) {
	const bananaCurve = buildTaperedCurveTube([
		new Vector3(-.14 * scale, .04 * scale, 0),
		new Vector3(0, .12 * scale, 0),
		new Vector3(.15 * scale, .02 * scale, 0)
	], .048 * scale, .038 * scale, 6, 7);
	setLinearAttrColors(bananaCurve, 1, .86, .22);
	return bananaCurve;
}
function buildBananaBunchGeometry() {
	const parts = [];
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2 + .3;
		const b = buildBananaItemGeometry(1.1);
		b.rotateZ(-Math.PI * .42);
		b.rotateY(a);
		b.translate(.18 + Math.cos(a) * .22, 2.42 - i % 2 * .08, .06 + Math.sin(a) * .22);
		parts.push(b);
	}
	return safeMerge(parts, new SphereGeometry(.2, 8, 6));
}
function buildBanyanTrunkGeometry() {
	const parts = [];
	const main = buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(-.1, .95, .08),
		new Vector3(.08, 1.95, -.05),
		new Vector3(-.02, 2.75, .02)
	], .58, .26, 10, 9);
	parts.push(main);
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2 + .45;
		const bough = buildTaperedCurveTube([
			new Vector3(0, 1.9, 0),
			new Vector3(Math.cos(a) * .65, 2.35, Math.sin(a) * .65),
			new Vector3(Math.cos(a) * 1.18, 2.68, Math.sin(a) * 1.18)
		], .18, .08, 6, 6);
		parts.push(bough);
		const root = buildTaperedCurveTube([
			new Vector3(Math.cos(a) * .92, -.05, Math.sin(a) * .92),
			new Vector3(Math.cos(a) * .72, 1.15, Math.sin(a) * .72),
			new Vector3(Math.cos(a) * .62, 2.28, Math.sin(a) * .62)
		], .1, .065, 6, 6);
		parts.push(root);
	}
	return safeMerge(parts, new CapsuleGeometry(.45, 2.2, 6, 8));
}
function buildBanyanCanopyGeometry() {
	const parts = [];
	[
		{
			x: 0,
			y: 3.12,
			z: 0,
			r: 1.42,
			blades: 11
		},
		{
			x: -1.16,
			y: 2.68,
			z: .44,
			r: .98,
			blades: 8
		},
		{
			x: 1.14,
			y: 2.74,
			z: -.36,
			r: 1,
			blades: 8
		},
		{
			x: .25,
			y: 2.64,
			z: 1.08,
			r: .94,
			blades: 7
		},
		{
			x: -.34,
			y: 2.78,
			z: -1.04,
			r: .92,
			blades: 7
		},
		{
			x: .14,
			y: 3.68,
			z: -.1,
			r: .95,
			blades: 8
		}
	].forEach((cl, idx) => {
		const spray = buildOrganicLeafSprayTuple(cl.r, idx * 2.7 + 1.4, cl.blades, .5);
		spray.rotateY(idx * .9);
		spray.translate(cl.x, cl.y, cl.z);
		parts.push(spray);
	});
	return safeMerge(parts, new SphereGeometry(1.5, 12, 10));
}
function buildWillowTrunkGeometry() {
	const parts = [];
	parts.push(buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(-.14, 1, .1),
		new Vector3(.12, 2.1, -.08),
		new Vector3(.02, 3.05, .04)
	], .38, .15, 10, 8));
	for (let i = 0; i < 3; i += 1) {
		const a = i / 3 * Math.PI * 2 + .3;
		parts.push(buildTaperedCurveTube([
			new Vector3(.02, 2.25, 0),
			new Vector3(Math.cos(a) * .55, 2.8, Math.sin(a) * .55),
			new Vector3(Math.cos(a) * .95, 3.12, Math.sin(a) * .95)
		], .13, .06, 5, 6));
	}
	return safeMerge(parts, new CapsuleGeometry(.28, 2.4, 5, 8));
}
function buildWillowCanopyGeometry() {
	const parts = [];
	const crownA = buildOrganicLeafSprayTuple(1.08, 4.2, 9, .52);
	crownA.translate(.1, 3.25, 0);
	setLinearAttrColors(crownA, .42, .86, .74);
	parts.push(crownA);
	const crownB = buildOrganicLeafSprayTuple(.86, 7.1, 7, .55);
	crownB.translate(-.48, 3.02, .32);
	setLinearAttrColors(crownB, .48, .92, .8);
	parts.push(crownB);
	for (let i = 0; i < 12; i += 1) {
		const a = i / 12 * Math.PI * 2 + i % 2 * .14;
		const rad = .92 + i % 3 * .22;
		const vine = buildCurvedLeafStrip(.32, 1.85 + i % 2 * .35, .24, 5);
		vine.rotateX(Math.PI * .94);
		vine.rotateY(a);
		vine.translate(Math.cos(a) * rad, 3.15, Math.sin(a) * rad);
		setLinearAttrColors(vine, .44 + i % 2 * .08, .88, .78);
		parts.push(vine);
	}
	return safeMerge(parts, new SphereGeometry(1.1, 10, 8));
}
function buildSpearToolGeometry(isFireSpear = false) {
	const parts = [];
	const shaft = buildTaperedCurveTube([
		new Vector3(0, -.5, 0),
		new Vector3(0, .45, .01),
		new Vector3(0, 1.48, 0)
	], .038, .029, 10, 8);
	setLinearAttrColors(shaft, isFireSpear ? .34 : .54, isFireSpear ? .18 : .32, isFireSpear ? .1 : .14);
	parts.push(shaft);
	const buttSpike = new ConeGeometry(.036, .14, 7);
	buttSpike.rotateX(Math.PI);
	buttSpike.translate(0, -.54, 0);
	setLinearAttrColors(buttSpike, .92, .72, .22);
	parts.push(buttSpike);
	const grip = new CapsuleGeometry(.044, .26, 4, 8);
	grip.translate(0, .15, .008);
	setLinearAttrColors(grip, .28, .14, .07);
	parts.push(grip);
	for (const ry of [
		1.34,
		1.4,
		1.46
	]) {
		const ring = new TorusGeometry(.044, .014, 5, 10);
		ring.rotateX(Math.PI / 2);
		ring.translate(0, ry, 0);
		setLinearAttrColors(ring, isFireSpear ? .96 : .92, isFireSpear ? .64 : .78, isFireSpear ? .16 : .44);
		parts.push(ring);
	}
	for (const side of [-1, 1]) {
		const feather = buildCurvedLeafStrip(.09, .24, .05, 4);
		feather.rotateX(Math.PI * .85);
		feather.rotateZ(side * .28);
		feather.translate(side * .045, 1.38, -.02);
		if (isFireSpear) setLinearAttrColors(feather, 1, .44, .12);
		else setLinearAttrColors(feather, side > 0 ? .14 : .94, side > 0 ? .78 : .32, side > 0 ? .72 : .24);
		parts.push(feather);
	}
	const tip = new SphereGeometry(.115, 12, 10);
	const pos = tip.attributes.position;
	const cols = new Float32Array(pos.count * 3);
	const c = new Color();
	for (let i = 0; i < pos.count; i += 1) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const t = MathUtils.clamp((y / .115 + 1) * .5, 0, 1);
		const flare = t < .28 ? .65 + t / .28 * .55 : Math.max(.06, 1.2 - (t - .28) / .72 * 1.14);
		pos.setXYZ(i, x * .88 * flare, y * 2.55, z * .3 * flare);
		if (isFireSpear) c.setRGB(1, MathUtils.lerp(.28, .92, t), MathUtils.lerp(.06, .36, t), SRGBColorSpace);
		else c.setRGB(MathUtils.lerp(.55, .98, t), MathUtils.lerp(.66, .99, t), MathUtils.lerp(.76, 1, t), SRGBColorSpace);
		cols[i * 3] = c.r;
		cols[i * 3 + 1] = c.g;
		cols[i * 3 + 2] = c.b;
	}
	tip.setAttribute("color", new BufferAttribute(cols, 3));
	tip.computeVertexNormals();
	tip.translate(0, 1.68, 0);
	parts.push(tip);
	for (const side of [-1, 1]) {
		const barb = new ConeGeometry(.032, .14, 6);
		barb.rotateZ(side * 2.38);
		barb.translate(side * .082, 1.5, 0);
		if (isFireSpear) setLinearAttrColors(barb, 1, .58, .12);
		else setLinearAttrColors(barb, .86, .92, .98);
		parts.push(barb);
	}
	return safeMerge(parts, new CapsuleGeometry(.03, 1.8, 5, 7));
}
function buildMeatCutGeometry() {
	const parts = [];
	const bone = new CapsuleGeometry(.032, .24, 4, 6);
	bone.rotateZ(Math.PI / 2);
	bone.translate(-.14, 0, 0);
	setLinearAttrColors(bone, .96, .92, .82);
	parts.push(bone);
	const knob = new SphereGeometry(.048, 7, 6);
	knob.translate(-.26, .015, 0);
	setLinearAttrColors(knob, .96, .92, .82);
	parts.push(knob);
	const haunch = new SphereGeometry(.135, 11, 9);
	haunch.scale(1.28, .88, .94);
	haunch.translate(.06, .01, 0);
	setLinearAttrColors(haunch, .86, .28, .22);
	parts.push(haunch);
	return safeMerge(parts, new SphereGeometry(.14, 8, 6));
}
function buildAnvilGeometry() {
	const parts = [];
	const base = buildSculptedStoneSlabGeometry(.95, .36, .65, 1.4);
	base.translate(0, .18, 0);
	const waist = buildSculptedStoneSlabGeometry(.54, .42, .44, 2.1);
	waist.translate(0, .52, 0);
	const top = buildSculptedStoneSlabGeometry(1.18, .28, .52, 3.2);
	top.translate(.08, .82, 0);
	const horn = buildOrganicBasaltCragGeometry(.2, .55, 1.1);
	horn.rotateZ(-Math.PI * .48);
	horn.translate(.58, .82, 0);
	parts.push(base, waist, top, horn);
	return safeMerge(parts, new CapsuleGeometry(.4, .7, 5, 8));
}
function buildBrazierGeometry() {
	const pts = [
		new Vector2(0, 0),
		new Vector2(.48, .05),
		new Vector2(.32, .35),
		new Vector2(.26, .72),
		new Vector2(.56, .98),
		new Vector2(.42, .92),
		new Vector2(0, .84)
	];
	const geo = new LatheGeometry(pts, 12);
	geo.computeVertexNormals();
	return geo;
}
function buildBowToolGeometry() {
	const parts = [];
	const stave = buildTaperedCurveTube([
		new Vector3(0, -.66, -.14),
		new Vector3(0, -.46, -.22),
		new Vector3(0, -.24, .16),
		new Vector3(0, 0, .25),
		new Vector3(0, .24, .16),
		new Vector3(0, .46, -.22),
		new Vector3(0, .66, -.14)
	], .034, .034, 16, 8);
	setLinearAttrColors(stave, .58, .31, .12);
	parts.push(stave);
	for (const sy of [-1, 1]) {
		const nock = new ConeGeometry(.028, .11, 7);
		nock.rotateX(sy > 0 ? -.55 : Math.PI + .55);
		nock.translate(0, sy * .68, -.11);
		setLinearAttrColors(nock, .98, .94, .82);
		parts.push(nock);
	}
	const grip = new CapsuleGeometry(.046, .22, 5, 8);
	grip.translate(0, 0, .25);
	setLinearAttrColors(grip, .34, .17, .08);
	parts.push(grip);
	for (const gy of [-.12, .12]) {
		const band = new TorusGeometry(.044, .012, 5, 10);
		band.rotateX(Math.PI / 2);
		band.translate(0, gy, .23);
		setLinearAttrColors(band, .96, .76, .24);
		parts.push(band);
	}
	const bowString = new CapsuleGeometry(.01, 1.32, 3, 6);
	bowString.translate(0, 0, -.15);
	setLinearAttrColors(bowString, .97, .95, .88);
	parts.push(bowString);
	const arrowShaft = new CapsuleGeometry(.016, .68, 4, 6);
	arrowShaft.rotateX(Math.PI / 2);
	arrowShaft.translate(.028, .03, .18);
	setLinearAttrColors(arrowShaft, .74, .52, .26);
	parts.push(arrowShaft);
	const arrowTip = new ConeGeometry(.04, .13, 6);
	arrowTip.rotateX(Math.PI / 2);
	arrowTip.translate(.028, .03, .56);
	setLinearAttrColors(arrowTip, .92, .96, 1);
	parts.push(arrowTip);
	const arrowFletch = new SphereGeometry(.048, 6, 5);
	arrowFletch.scale(.28, .9, 1.5);
	arrowFletch.translate(.028, .03, -.12);
	setLinearAttrColors(arrowFletch, .96, .28, .22);
	parts.push(arrowFletch);
	return safeMerge(parts, new CapsuleGeometry(.04, 1.1, 4, 6));
}
function buildArrowGeometry() {
	const parts = [];
	const shaft = new CapsuleGeometry(.02, .76, 4, 6);
	shaft.rotateX(Math.PI / 2);
	setLinearAttrColors(shaft, .7, .46, .22);
	parts.push(shaft);
	const ferrule = new TorusGeometry(.024, .008, 4, 8);
	ferrule.translate(0, 0, .34);
	setLinearAttrColors(ferrule, .95, .76, .26);
	parts.push(ferrule);
	const tip = new ConeGeometry(.056, .16, 6);
	tip.rotateX(Math.PI / 2);
	tip.scale(1, .45, 1);
	tip.translate(0, 0, .44);
	setLinearAttrColors(tip, .92, .97, 1);
	parts.push(tip);
	for (let v = 0; v < 3; v += 1) {
		const fletch = new SphereGeometry(.058, 6, 5);
		fletch.scale(.24, .88, 1.45);
		fletch.rotateZ(v * Math.PI * 2 / 3);
		fletch.translate(0, 0, -.34);
		setLinearAttrColors(fletch, v === 0 ? .98 : .94, v === 0 ? .76 : .28, .2);
		parts.push(fletch);
	}
	return safeMerge(parts, new CapsuleGeometry(.025, .7, 4, 6));
}
function buildHammerToolGeometry() {
	const parts = [];
	const handle = buildTaperedCurveTube([
		new Vector3(0, -.12, 0),
		new Vector3(0, .45, .015),
		new Vector3(0, 1.15, 0)
	], .044, .038, 10, 8);
	setLinearAttrColors(handle, .46, .24, .11);
	parts.push(handle);
	const grip = new CapsuleGeometry(.052, .26, 4, 8);
	grip.translate(0, .1, 0);
	setLinearAttrColors(grip, .28, .14, .06);
	parts.push(grip);
	const pommel = new SphereGeometry(.056, 8, 6);
	pommel.translate(0, -.14, 0);
	setLinearAttrColors(pommel, .96, .76, .24);
	parts.push(pommel);
	const neckCollar = new TorusGeometry(.056, .016, 6, 12);
	neckCollar.rotateX(Math.PI / 2);
	neckCollar.translate(0, .93, 0);
	setLinearAttrColors(neckCollar, .96, .76, .24);
	parts.push(neckCollar);
	const head = buildSculptedStoneSlabGeometry(.3, .28, .56, 4.2);
	head.translate(0, 1.09, 0);
	setLinearAttrColors(head, .46, .56, .7);
	parts.push(head);
	for (const side of [-1, 1]) {
		const face = new CylinderGeometry(.145, .165, .06, 8);
		face.rotateX(Math.PI / 2);
		face.translate(0, 1.09, side * .29);
		setLinearAttrColors(face, .86, .92, .98);
		parts.push(face);
		const goldBand = new TorusGeometry(.155, .024, 6, 12);
		goldBand.translate(0, 1.09, side * .16);
		setLinearAttrColors(goldBand, .98, .78, .24);
		parts.push(goldBand);
	}
	const gem = new OctahedronGeometry(.085, 0);
	gem.scale(.9, 1.15, .9);
	gem.translate(0, 1.25, 0);
	setLinearAttrColors(gem, .34, .92, 1);
	parts.push(gem);
	return safeMerge(parts, new CapsuleGeometry(.06, 1.1, 4, 6));
}
function buildDriftwoodLogGeometry(seed = 1) {
	const parts = [];
	const main = buildTaperedCurveTube([
		new Vector3(-.62, .08, -.06),
		new Vector3(-.1, .11, .04),
		new Vector3(.56, .09, -.04)
	], .11, .075, 8, 7, seed * .03);
	setLinearAttrColors(main, .76, .67, .56);
	parts.push(main);
	const snag = buildTaperedCurveTube([new Vector3(.08, .1, .02), new Vector3(.28, .22, .18)], .055, .025, 5, 6);
	setLinearAttrColors(snag, .72, .62, .52);
	parts.push(snag);
	return safeMerge(parts, new CapsuleGeometry(.09, 1, 4, 6));
}
function buildBeachStarfishGeometry() {
	const parts = [];
	for (let i = 0; i < 5; i += 1) {
		const a = i / 5 * Math.PI * 2;
		const arm = buildTaperedCurveTube([
			new Vector3(0, .035, 0),
			new Vector3(Math.sin(a) * .12, .03, Math.cos(a) * .12),
			new Vector3(Math.sin(a) * .23, .015, Math.cos(a) * .23)
		], .045, .015, 4, 6);
		parts.push(arm);
	}
	const hub = new SphereGeometry(.062, 8, 6);
	hub.scale(1.1, .55, 1.1);
	hub.translate(0, .032, 0);
	parts.push(hub);
	return safeMerge(parts, new SphereGeometry(.14, 8, 6));
}
function buildSecretChestBaseGeometry() {
	const parts = [];
	const plinth = buildSculptedStoneSlabGeometry(1.35, .24, 1.05, 5.4);
	plinth.translate(0, .12, 0);
	setLinearAttrColors(plinth, .45, .48, .52);
	parts.push(plinth);
	const chestBody = buildSculptedStoneSlabGeometry(.92, .42, .64, 2.7);
	chestBody.translate(0, .45, 0);
	setLinearAttrColors(chestBody, .56, .32, .14);
	parts.push(chestBody);
	for (const xOff of [-.32, .32]) {
		const band = buildSculptedStoneSlabGeometry(.08, .44, .67, xOff + 3);
		band.translate(xOff, .45, 0);
		setLinearAttrColors(band, .96, .78, .28);
		parts.push(band);
	}
	const lock = new SphereGeometry(.09, 8, 6);
	lock.scale(1, 1.2, .6);
	lock.translate(0, .54, .34);
	setLinearAttrColors(lock, 1, .86, .32);
	parts.push(lock);
	return safeMerge(parts, new CapsuleGeometry(.45, .6, 5, 8));
}
function buildSecretChestLidGeometry() {
	const parts = [];
	const dome = new CylinderGeometry(.32, .32, .92, 10, 1, false, 0, Math.PI);
	dome.rotateZ(Math.PI / 2);
	dome.rotateX(-Math.PI / 2);
	dome.scale(1, .68, 1);
	dome.translate(0, 0, .32);
	setLinearAttrColors(dome, .64, .36, .16);
	parts.push(dome);
	for (const xOff of [-.32, .32]) {
		const strap = new TorusGeometry(.33, .032, 5, 10, Math.PI);
		strap.rotateY(Math.PI / 2);
		strap.scale(1, .68, 1);
		strap.translate(xOff, 0, .32);
		setLinearAttrColors(strap, .98, .8, .3);
		parts.push(strap);
	}
	return safeMerge(parts, new CapsuleGeometry(.25, .7, 4, 7));
}
function buildClawSlashGeometry() {
	const parts = [];
	for (let i = -1; i <= 1; i += 1) {
		const arc = buildTaperedCurveTube([
			new Vector3(-.75, i * .24, -.35),
			new Vector3(0, i * .2, .28),
			new Vector3(.75, i * .24, -.35)
		], .045, .015, 8, 6);
		setLinearAttrColors(arc, 1, .28, .24);
		parts.push(arc);
	}
	return safeMerge(parts, new TorusGeometry(.6, .04, 6, 12, Math.PI));
}
function buildLeafSnowQuadGeometry() {
	const shape = new Shape();
	shape.moveTo(0, .14);
	shape.bezierCurveTo(.09, .08, .11, -.02, 0, -.14);
	shape.bezierCurveTo(-.11, -.02, -.09, .08, 0, .14);
	const geo = new ShapeGeometry(shape, 4);
	geo.computeVertexNormals();
	return geo;
}
function buildLightningBoltGeometry() {
	const bolt = buildTaperedCurveTube([
		new Vector3(0, 14, 0),
		new Vector3(.75, 10.5, -.4),
		new Vector3(-.65, 7.2, .45),
		new Vector3(.45, 3.8, -.2),
		new Vector3(0, 0, 0)
	], .26, .08, 12, 6);
	setLinearAttrColors(bolt, .82, .96, 1);
	return bolt;
}
function buildHumanSkullGeometry() {
	const parts = [];
	const cranium = new SphereGeometry(.28, 14, 12);
	cranium.scale(.95, 1.02, 1.12);
	cranium.translate(0, .24, -.02);
	setLinearAttrColors(cranium, .94, .89, .78);
	parts.push(cranium);
	const brow = new CapsuleGeometry(.065, .22, 4, 8);
	brow.rotateZ(Math.PI * .5);
	brow.translate(0, .25, .22);
	setLinearAttrColors(brow, .9, .85, .74);
	parts.push(brow);
	const jaw = new SphereGeometry(.16, 10, 8);
	jaw.scale(.92, .78, 1.05);
	jaw.translate(0, .08, .14);
	setLinearAttrColors(jaw, .88, .82, .7);
	parts.push(jaw);
	for (const side of [-1, 1]) {
		const cheek = new SphereGeometry(.085, 8, 6);
		cheek.scale(1.1, .85, .9);
		cheek.translate(side * .14, .15, .2);
		setLinearAttrColors(cheek, .91, .86, .75);
		parts.push(cheek);
		const eyeSocket = new SphereGeometry(.068, 8, 8);
		eyeSocket.scale(1.05, .95, .6);
		eyeSocket.translate(side * .1, .2, .25);
		setLinearAttrColors(eyeSocket, .16, .14, .12);
		parts.push(eyeSocket);
	}
	const noseHole = new ConeGeometry(.036, .08, 5);
	noseHole.rotateX(-.25);
	noseHole.translate(0, .14, .27);
	setLinearAttrColors(noseHole, .18, .15, .13);
	parts.push(noseHole);
	for (let t = -2; t <= 2; t += 1) {
		const tooth = new BoxGeometry(.032, .04, .03);
		tooth.translate(t * .042, .045, .27 - Math.abs(t) * .018);
		setLinearAttrColors(tooth, .96, .92, .83);
		parts.push(tooth);
	}
	return safeMerge(parts, new SphereGeometry(.24, 10, 8));
}
function buildFemurBoneGeometry() {
	const parts = [];
	const shaft = new CapsuleGeometry(.042, .56, 4, 8);
	shaft.rotateZ(Math.PI * .5);
	setLinearAttrColors(shaft, .93, .88, .77);
	parts.push(shaft);
	for (const endSide of [-1, 1]) for (const knobSide of [-1, 1]) {
		const knob = new SphereGeometry(.058, 7, 6);
		knob.translate(endSide * .3, knobSide * .035, .01 * knobSide);
		setLinearAttrColors(knob, .9, .84, .72);
		parts.push(knob);
	}
	return safeMerge(parts, new CapsuleGeometry(.045, .55, 4, 8));
}
function buildAirplaneFuselageWingGeo() {
	const parts = [];
	const hull = new CapsuleGeometry(.62, 2.3, 6, 12);
	hull.rotateX(Math.PI * .5);
	hull.scale(.95, 1, 1.15);
	setLinearAttrColors(hull, .94, .38, .24);
	parts.push(hull);
	const stripe = new CylinderGeometry(.635, .635, 1.5, 12);
	stripe.rotateX(Math.PI * .5);
	stripe.scale(.98, .34, 1);
	stripe.translate(0, .02, -.05);
	setLinearAttrColors(stripe, .98, .95, .88);
	parts.push(stripe);
	const cowl = new CylinderGeometry(.42, .58, .55, 12);
	cowl.rotateX(Math.PI * .5);
	cowl.translate(0, -.02, 1.65);
	setLinearAttrColors(cowl, .28, .33, .38);
	parts.push(cowl);
	const canopy = new SphereGeometry(.48, 12, 10);
	canopy.scale(.86, .72, 1.55);
	canopy.translate(0, .5, .32);
	setLinearAttrColors(canopy, .56, .84, .96);
	parts.push(canopy);
	for (const side of [-1, 1]) {
		const wing = new BoxGeometry(2.55, .12, .92);
		wing.rotateY(side * -.1);
		wing.rotateZ(side * .04);
		wing.translate(side * 1.52, .38, .24);
		setLinearAttrColors(wing, .97, .78, .28);
		parts.push(wing);
		const wingTip = new BoxGeometry(.32, .14, .72);
		wingTip.rotateY(side * -.1);
		wingTip.translate(side * 2.86, .42, .1);
		setLinearAttrColors(wingTip, .9, .25, .2);
		parts.push(wingTip);
		const strut = new CylinderGeometry(.035, .035, .82, 6);
		strut.rotateZ(side * -.58);
		strut.translate(side * .95, .05, .28);
		setLinearAttrColors(strut, .32, .36, .4);
		parts.push(strut);
	}
	const tailFin = new BoxGeometry(.11, .95, .72);
	tailFin.rotateX(-.22);
	tailFin.translate(0, .68, -1.62);
	setLinearAttrColors(tailFin, .9, .25, .2);
	parts.push(tailFin);
	const hTail = new BoxGeometry(1.75, .09, .48);
	hTail.translate(0, .22, -1.66);
	setLinearAttrColors(hTail, .97, .78, .28);
	parts.push(hTail);
	for (const side of [-1, 1]) {
		const gear = new CylinderGeometry(.04, .04, .6, 6);
		gear.rotateZ(side * .32);
		gear.translate(side * .46, -.68, .55);
		setLinearAttrColors(gear, .3, .34, .38);
		parts.push(gear);
		const tire = new CylinderGeometry(.2, .2, .14, 10);
		tire.rotateZ(Math.PI * .5);
		tire.translate(side * .56, -.94, .55);
		setLinearAttrColors(tire, .14, .15, .17);
		parts.push(tire);
	}
	return safeMerge(parts, new BoxGeometry(2.5, .9, 3.2));
}
function buildAirplanePropellerGeo() {
	const parts = [];
	const spinner = new ConeGeometry(.22, .36, 10);
	spinner.rotateX(Math.PI * .5);
	spinner.translate(0, 0, .12);
	setLinearAttrColors(spinner, .88, .24, .2);
	parts.push(spinner);
	for (const side of [-1, 1]) {
		const blade = new BoxGeometry(.18, 1.05, .045);
		blade.rotateY(side * .22);
		blade.translate(0, side * .54, .02);
		setLinearAttrColors(blade, .24, .26, .3);
		parts.push(blade);
		const tip = new BoxGeometry(.18, .16, .05);
		tip.rotateY(side * .22);
		tip.translate(0, side * 1.04, .02);
		setLinearAttrColors(tip, .98, .8, .18);
		parts.push(tip);
	}
	return safeMerge(parts, new BoxGeometry(.2, 1.8, .1));
}
function buildParachuteCanopyGeo() {
	const parts = [];
	const dome = new SphereGeometry(1.15, 16, 10, 0, Math.PI * 2, 0, Math.PI * .52);
	dome.scale(1.05, .72, 1.05);
	dome.translate(0, 1.45, 0);
	setLinearAttrColors(dome, .98, .54, .16);
	parts.push(dome);
	const band = new SphereGeometry(1.165, 16, 6, 0, Math.PI * 2, Math.PI * .26, Math.PI * .18);
	band.scale(1.05, .72, 1.05);
	band.translate(0, 1.45, 0);
	setLinearAttrColors(band, .98, .96, .9);
	parts.push(band);
	for (let i = 0; i < 4; i += 1) {
		const ang = i / 4 * Math.PI * 2 + Math.PI * .25;
		const tx = Math.cos(ang) * .85;
		const tz = Math.sin(ang) * .85;
		const cord = buildTaperedCurveTube([new Vector3(tx * .2, .05, tz * .2), new Vector3(tx, 1.44, tz)], .018, .018, 4, 5);
		setLinearAttrColors(cord, .88, .86, .8);
		parts.push(cord);
	}
	return safeMerge(parts, new SphereGeometry(1, 12, 8));
}
function buildAncientBoneShrineGeo() {
	const parts = [];
	const slab = new CylinderGeometry(.68, .82, .18, 9);
	slab.translate(0, .09, 0);
	setLinearAttrColors(slab, .39, .41, .44);
	parts.push(slab);
	const skull = buildHumanSkullGeometry();
	skull.scale(.95, .95, .95);
	skull.rotateY(.28);
	skull.rotateX(-.12);
	skull.translate(.02, .2, .06);
	parts.push(skull);
	const femurA = buildFemurBoneGeometry();
	femurA.scale(1.05, 1.05, 1.05);
	femurA.rotateY(.55);
	femurA.rotateZ(.08);
	femurA.translate(-.18, .22, -.14);
	parts.push(femurA);
	const femurB = buildFemurBoneGeometry();
	femurB.scale(.92, .92, .92);
	femurB.rotateY(-.68);
	femurB.rotateZ(-.1);
	femurB.translate(.2, .2, -.1);
	parts.push(femurB);
	const rib = buildTaperedCurveTube([
		new Vector3(-.34, .16, .22),
		new Vector3(-.42, .46, .05),
		new Vector3(-.24, .62, -.18)
	], .04, .025, 8, 6);
	setLinearAttrColors(rib, .9, .85, .74);
	parts.push(rib);
	return safeMerge(parts, new SphereGeometry(.4, 10, 8));
}
function buildBuriedStoneTempleGeo() {
	const parts = [];
	const sandMound = new SphereGeometry(4.3, 18, 12, 0, Math.PI * 2, 0, Math.PI * .52);
	sandMound.scale(1.18, .36, 1.15);
	sandMound.translate(0, -.18, -.55);
	setLinearAttrColors(sandMound, .92, .81, .56);
	parts.push(sandMound);
	const plinth = buildSculptedStoneSlabGeometry(5.6, .62, 5.2, 3.1);
	plinth.translate(0, .16, 0);
	setLinearAttrColors(plinth, .66, .58, .44);
	parts.push(plinth);
	const innerFloor = buildSculptedStoneSlabGeometry(4.2, .28, 3.8, 5.7);
	innerFloor.translate(0, .52, -.15);
	setLinearAttrColors(innerFloor, .58, .5, .38);
	parts.push(innerFloor);
	const backWall = buildSculptedStoneSlabGeometry(4.4, 3.1, .72, 6.4);
	backWall.translate(0, 1.95, -1.75);
	setLinearAttrColors(backWall, .45, .4, .32);
	parts.push(backWall);
	for (const side of [-1, 1]) {
		const sideWall = buildSculptedStoneSlabGeometry(.74, 3, 3.8, 7.2 + side);
		sideWall.translate(side * 1.95, 1.9, -.05);
		setLinearAttrColors(sideWall, .54, .47, .37);
		parts.push(sideWall);
		const pillar = buildWeatheredRuinsPillarGeometry();
		pillar.scale(.95, 1.2, .95);
		pillar.translate(side * 1.48, .45, 1.65);
		setLinearAttrColors(pillar, .71, .63, .49);
		parts.push(pillar);
		const stele = buildSculptedStoneSlabGeometry(.95, 1.85, .34, 9.1 + side);
		stele.rotateY(side * -.26);
		stele.translate(side * 2.48, 1.15, 1.38);
		setLinearAttrColors(stele, .62, .55, .43);
		parts.push(stele);
		const steleSkull = buildHumanSkullGeometry();
		steleSkull.scale(.86, .86, .65);
		steleSkull.rotateY(side * -.26);
		steleSkull.translate(side * 2.46, 1.48, 1.56);
		parts.push(steleSkull);
		const steleFemurA = buildFemurBoneGeometry();
		steleFemurA.scale(.85, .85, .85);
		steleFemurA.rotateZ(.55);
		steleFemurA.rotateY(side * -.26);
		steleFemurA.translate(side * 2.46, 1, 1.56);
		parts.push(steleFemurA);
		const steleFemurB = buildFemurBoneGeometry();
		steleFemurB.scale(.85, .85, .85);
		steleFemurB.rotateZ(-.55);
		steleFemurB.rotateY(side * -.26);
		steleFemurB.translate(side * 2.46, 1, 1.56);
		parts.push(steleFemurB);
	}
	const lintel = buildSculptedStoneSlabGeometry(4.6, .86, 1.35, 8.3);
	lintel.translate(0, 3.55, 1.48);
	setLinearAttrColors(lintel, .69, .61, .47);
	parts.push(lintel);
	const roofSlab = buildSculptedStoneSlabGeometry(4.5, .62, 3.6, 10.4);
	roofSlab.rotateX(.06);
	roofSlab.translate(0, 3.52, -.25);
	setLinearAttrColors(roofSlab, .56, .49, .39);
	parts.push(roofSlab);
	const centerSkull = buildHumanSkullGeometry();
	centerSkull.scale(1.18, 1.18, .85);
	centerSkull.translate(0, 3.42, 2.08);
	parts.push(centerSkull);
	for (const side of [-1, 1]) {
		const lintelSkull = buildHumanSkullGeometry();
		lintelSkull.scale(.76, .76, .65);
		lintelSkull.translate(side * 1.25, 3.46, 2.04);
		parts.push(lintelSkull);
		const lintelBone = buildFemurBoneGeometry();
		lintelBone.scale(.95, .95, .95);
		lintelBone.rotateZ(side * .2);
		lintelBone.translate(side * .62, 3.54, 2.08);
		parts.push(lintelBone);
	}
	const altarPedestal = buildSculptedStoneSlabGeometry(1.1, .85, 1.1, 12.2);
	altarPedestal.translate(0, .88, -.35);
	setLinearAttrColors(altarPedestal, .48, .44, .37);
	parts.push(altarPedestal);
	return safeMerge(parts, new BoxGeometry(4.2, 3.2, 3.6));
}
function buildTempleDoorSlabGeo() {
	const parts = [];
	const doorSlab = buildSculptedStoneSlabGeometry(2.35, 2.75, .38, 15.6);
	doorSlab.translate(0, 1.38, 0);
	setLinearAttrColors(doorSlab, .52, .46, .36);
	parts.push(doorSlab);
	const sealRing = new TorusGeometry(.56, .065, 7, 18);
	sealRing.translate(0, 1.48, .19);
	setLinearAttrColors(sealRing, .82, .68, .32);
	parts.push(sealRing);
	const sealSkull = buildHumanSkullGeometry();
	sealSkull.scale(.85, .85, .65);
	sealSkull.translate(0, 1.38, .24);
	parts.push(sealSkull);
	for (const side of [-1, 1]) {
		const crossBone = buildFemurBoneGeometry();
		crossBone.scale(.95, .95, .95);
		crossBone.rotateZ(side * .68);
		crossBone.translate(0, 1.42, .21);
		parts.push(crossBone);
	}
	return safeMerge(parts, new BoxGeometry(2.2, 2.6, .36));
}
function buildTempleRelicCrownGeo() {
	const parts = [];
	const baseRing = new TorusGeometry(.32, .065, 8, 18);
	baseRing.rotateX(Math.PI * .5);
	baseRing.translate(0, .12, 0);
	setLinearAttrColors(baseRing, 1, .82, .24);
	parts.push(baseRing);
	for (let i = 0; i < 6; i += 1) {
		const a = i / 6 * Math.PI * 2;
		const spike = new ConeGeometry(.065, .34, 6);
		spike.translate(Math.cos(a) * .28, .3, Math.sin(a) * .28);
		setLinearAttrColors(spike, 1, .88, .35);
		parts.push(spike);
	}
	const gem = new OctahedronGeometry(.24, 0);
	gem.scale(.9, 1.35, .9);
	gem.translate(0, .38, 0);
	setLinearAttrColors(gem, .22, .96, .84);
	parts.push(gem);
	return safeMerge(parts, new OctahedronGeometry(.3, 0));
}
function buildBaobabTrunkGeometry() {
	const parts = [];
	const pts = [
		new Vector2(0, 0),
		new Vector2(.76, 0),
		new Vector2(.68, .65),
		new Vector2(.74, 1.65),
		new Vector2(.56, 2.75),
		new Vector2(.42, 3.25),
		new Vector2(0, 3.3)
	];
	const trunk = new LatheGeometry(pts, 12);
	setLinearAttrColors(trunk, .56, .42, .31);
	parts.push(trunk);
	for (let i = 0; i < 4; i += 1) {
		const a = i / 4 * Math.PI * 2 + .35;
		const limb = buildTaperedCurveTube([
			new Vector3(Math.cos(a) * .24, 2.85, Math.sin(a) * .24),
			new Vector3(Math.cos(a) * .95, 3.45, Math.sin(a) * .95),
			new Vector3(Math.cos(a) * 1.42, 3.72, Math.sin(a) * 1.42)
		], .24, .1, 5, 6);
		setLinearAttrColors(limb, .52, .39, .28);
		parts.push(limb);
	}
	return safeMerge(parts, new CylinderGeometry(.5, .72, 3.4, 10));
}
function buildBaobabCanopyGeometry() {
	const parts = [];
	for (const pad of [
		{
			x: 0,
			y: 4.02,
			z: 0,
			r: 1.45,
			s: 1.2
		},
		{
			x: 1.28,
			y: 3.78,
			z: .35,
			r: 1.05,
			s: 2.3
		},
		{
			x: -1.18,
			y: 3.82,
			z: -.4,
			r: 1.08,
			s: 3.7
		},
		{
			x: .25,
			y: 3.8,
			z: 1.25,
			r: 1.02,
			s: 5.1
		},
		{
			x: -.22,
			y: 3.78,
			z: -1.25,
			r: 1.04,
			s: 6.4
		}
	]) {
		const tuft = buildOrganicLeafSprayTuple(pad.r, pad.s, 8, .46);
		tuft.translate(pad.x, pad.y, pad.z);
		parts.push(tuft);
	}
	return safeMerge(parts, new SphereGeometry(1.5, 8, 6));
}
function buildBambooTrunkGeometry() {
	const parts = [];
	for (const c of [
		{
			x: 0,
			z: 0,
			h: 4.3,
			leanX: .14,
			leanZ: .06,
			r: .095
		},
		{
			x: .24,
			z: .14,
			h: 3.8,
			leanX: .26,
			leanZ: -.1,
			r: .082
		},
		{
			x: -.22,
			z: .18,
			h: 3.55,
			leanX: -.22,
			leanZ: .16,
			r: .08
		},
		{
			x: .06,
			z: -.24,
			h: 3.95,
			leanX: -.1,
			leanZ: -.24,
			r: .086
		}
	]) {
		const stalk = buildTaperedCurveTube([
			new Vector3(c.x, 0, c.z),
			new Vector3(c.x + c.leanX * .4, c.h * .5, c.z + c.leanZ * .4),
			new Vector3(c.x + c.leanX, c.h, c.z + c.leanZ)
		], c.r, c.r * .65, 8, 6, .085);
		setLinearAttrColors(stalk, .44, .74, .28);
		parts.push(stalk);
	}
	return safeMerge(parts, new CylinderGeometry(.08, .1, 4, 6));
}
function buildBambooCanopyGeometry() {
	const parts = [];
	const crowns = [
		{
			x: .14,
			y: 4.05,
			z: .06,
			s: 1
		},
		{
			x: .5,
			y: 3.55,
			z: .04,
			s: .85
		},
		{
			x: -.44,
			y: 3.35,
			z: .34,
			s: .82
		},
		{
			x: -.04,
			y: 3.7,
			z: -.48,
			s: .86
		}
	];
	for (let idx = 0; idx < crowns.length; idx += 1) {
		const cr = crowns[idx];
		for (let l = 0; l < 6; l += 1) {
			const a = l / 6 * Math.PI * 2 + idx * .4;
			const leaf = buildCurvedLeafStrip(.24 * cr.s, .92 * cr.s, .36 * cr.s, 4);
			leaf.rotateZ(.48);
			leaf.rotateY(a);
			leaf.translate(cr.x, cr.y - .15, cr.z);
			setLinearAttrColors(leaf, .34, .78 + l % 2 * .1, .26);
			parts.push(leaf);
		}
	}
	return safeMerge(parts, new SphereGeometry(.9, 7, 5));
}
function buildMangroveTrunkGeometry() {
	const parts = [];
	const stem = buildTaperedCurveTube([
		new Vector3(0, .9, 0),
		new Vector3(.08, 2, -.05),
		new Vector3(-.04, 2.95, .04)
	], .26, .16, 7, 7);
	setLinearAttrColors(stem, .48, .34, .24);
	parts.push(stem);
	for (let i = 0; i < 6; i += 1) {
		const a = i / 6 * Math.PI * 2 + i % 2 * .18;
		const spread = .82 + i % 2 * .18;
		const propRoot = buildTaperedCurveTube([
			new Vector3(Math.cos(a) * .14, 1.32 - i % 2 * .2, Math.sin(a) * .14),
			new Vector3(Math.cos(a) * spread * .65, .72, Math.sin(a) * spread * .65),
			new Vector3(Math.cos(a) * spread, -.15, Math.sin(a) * spread)
		], .085, .055, 6, 5);
		setLinearAttrColors(propRoot, .42, .29, .2);
		parts.push(propRoot);
	}
	return safeMerge(parts, new CylinderGeometry(.2, .35, 2.8, 8));
}
function buildMangroveCanopyGeometry() {
	const parts = [];
	for (const tf of [
		{
			x: 0,
			y: 3.1,
			z: 0,
			r: 1.05,
			s: 1.4
		},
		{
			x: .78,
			y: 2.75,
			z: .32,
			r: .84,
			s: 2.9
		},
		{
			x: -.74,
			y: 2.8,
			z: -.26,
			r: .88,
			s: 4.2
		},
		{
			x: .15,
			y: 2.7,
			z: -.76,
			r: .82,
			s: 5.8
		}
	]) {
		const spray = buildOrganicLeafSprayTuple(tf.r, tf.s, 7, .62);
		spray.translate(tf.x, tf.y, tf.z);
		parts.push(spray);
	}
	return safeMerge(parts, new SphereGeometry(1.1, 8, 6));
}
function buildMapleTrunkGeometry() {
	const parts = [];
	const main = buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(-.08, 1.15, .05),
		new Vector3(.06, 2.35, -.04),
		new Vector3(0, 3.05, 0)
	], .28, .14, 8, 7);
	setLinearAttrColors(main, .44, .3, .22);
	parts.push(main);
	for (let i = 0; i < 3; i += 1) {
		const a = i / 3 * Math.PI * 2 + .5;
		const br = buildTaperedCurveTube([new Vector3(0, 2.1, 0), new Vector3(Math.cos(a) * .68, 2.72, Math.sin(a) * .68)], .11, .06, 4, 5);
		setLinearAttrColors(br, .44, .3, .22);
		parts.push(br);
	}
	return safeMerge(parts, new CylinderGeometry(.18, .28, 3, 7));
}
function buildMapleCanopyGeometry() {
	const parts = [];
	for (const cl of [
		{
			x: 0,
			y: 3.45,
			z: 0,
			r: 1.08,
			s: 1.1
		},
		{
			x: .78,
			y: 2.95,
			z: .4,
			r: .85,
			s: 2.5
		},
		{
			x: -.76,
			y: 3.05,
			z: .35,
			r: .88,
			s: 4.1
		},
		{
			x: .04,
			y: 2.95,
			z: -.82,
			r: .86,
			s: 5.4
		}
	]) {
		const spray = buildOrganicLeafSprayTuple(cl.r, cl.s, 8, .66);
		spray.translate(cl.x, cl.y, cl.z);
		parts.push(spray);
	}
	return safeMerge(parts, new SphereGeometry(1.15, 8, 6));
}
function buildMonsteraPlantGeometry() {
	const parts = [];
	for (let i = 0; i < 5; i += 1) {
		const a = i / 5 * Math.PI * 2 + i % 2 * .2;
		const stem = buildTaperedCurveTube([new Vector3(0, 0, 0), new Vector3(Math.cos(a) * .18, .32 + i % 2 * .1, Math.sin(a) * .18)], .026, .016, 4, 5);
		setLinearAttrColors(stem, .2, .56, .24);
		parts.push(stem);
		const leaf = buildCurvedLeafStrip(.32, .42, .16, 4);
		leaf.rotateX(1.02);
		leaf.rotateY(a);
		leaf.translate(Math.cos(a) * .18, .32 + i % 2 * .1, Math.sin(a) * .18);
		setLinearAttrColors(leaf, .16, .66 + i % 2 * .08, .28);
		parts.push(leaf);
	}
	return safeMerge(parts, new SphereGeometry(.24, 6, 5));
}
function buildAgaveSucculentGeometry() {
	const parts = [];
	for (let ring = 0; ring < 2; ring += 1) {
		const count = ring === 0 ? 7 : 5;
		for (let i = 0; i < count; i += 1) {
			const a = i / count * Math.PI * 2 + ring * .32;
			const blade = buildCurvedLeafStrip(.15 - ring * .03, .52 - ring * .1, .08, 4);
			blade.rotateZ(ring === 0 ? .68 : .32);
			blade.rotateY(a);
			setLinearAttrColors(blade, .32 + ring * .06, .68 + ring * .06, .56);
			parts.push(blade);
		}
	}
	return safeMerge(parts, new ConeGeometry(.22, .45, 7));
}
function buildOrchidBloomGeometry() {
	const parts = [];
	const stalk = buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(.06, .26, .02),
		new Vector3(.14, .52, -.02)
	], .022, .012, 5, 5);
	setLinearAttrColors(stalk, .22, .6, .24);
	parts.push(stalk);
	for (let b = 0; b < 3; b += 1) {
		const t = .48 + b * .24;
		const by = t * .52;
		const bx = t * .14;
		for (let p = 0; p < 5; p += 1) {
			const pa = p / 5 * Math.PI * 2 + b * .4;
			const petal = buildCurvedLeafStrip(.075, .11, .025, 2);
			petal.rotateX(1.28);
			petal.rotateY(pa);
			petal.translate(bx, by, 0);
			setLinearAttrColors(petal, .98, .94, .99);
			parts.push(petal);
		}
		const lip = new SphereGeometry(.032, 6, 5);
		lip.translate(bx, by, .02);
		setLinearAttrColors(lip, 1, .84, .24);
		parts.push(lip);
	}
	return safeMerge(parts, new SphereGeometry(.14, 6, 5));
}
function buildNightBloomGeometry() {
	const parts = [];
	const stem = buildTaperedCurveTube([
		new Vector3(0, 0, 0),
		new Vector3(-.02, .18, 0),
		new Vector3(0, .36, 0)
	], .024, .014, 4, 5);
	setLinearAttrColors(stem, .18, .52, .48);
	parts.push(stem);
	for (let i = 0; i < 6; i += 1) {
		const a = i / 6 * Math.PI * 2;
		const petal = buildCurvedLeafStrip(.095, .19, .06, 3);
		petal.rotateX(1.12);
		petal.rotateY(a);
		petal.translate(0, .35, 0);
		setLinearAttrColors(petal, .48, .92, 1);
		parts.push(petal);
	}
	const core = new SphereGeometry(.056, 7, 5);
	core.translate(0, .39, 0);
	setLinearAttrColors(core, .96, .98, .56);
	parts.push(core);
	return safeMerge(parts, new SphereGeometry(.14, 6, 5));
}
// src/game/animalModels.ts
function buildOrganicTorsoLathe() {
	return buildQuadrupedTorsoGeometry();
}
function buildTaperedLegLathe() {
	const pts = [
		new Vector2(0, -.24),
		new Vector2(.044, -.23),
		new Vector2(.036, -.14),
		new Vector2(.048, -.04),
		new Vector2(.068, .05),
		new Vector2(0, .07)
	];
	const geo = new LatheGeometry(pts, 10);
	geo.computeVertexNormals();
	return geo;
}
function buildSnoutGeo() {
	const pts = [
		new Vector2(0, -.1),
		new Vector2(.11, -.08),
		new Vector2(.085, .03),
		new Vector2(.052, .12),
		new Vector2(0, .145)
	];
	const geo = new LatheGeometry(pts, 10);
	geo.rotateX(Math.PI / 2);
	geo.scale(1, .84, 1);
	geo.computeVertexNormals();
	return geo;
}
function buildCurvedTailGeo() {
	const curve = new CatmullRomCurve3([
		new Vector3(0, 0, 0),
		new Vector3(0, .09, -.12),
		new Vector3(0, .2, -.22),
		new Vector3(0, .25, -.32)
	]);
	const geo = new TubeGeometry(curve, 10, .058, 8, false);
	const pos = geo.attributes.position;
	for (let i = 0; i < pos.count; i += 1) {
		const z = pos.getZ(i);
		const t = MathUtils.clamp(-z / .32, 0, 1);
		const swell = .65 + Math.sin(t * Math.PI) * .72;
		pos.setX(i, pos.getX(i) * swell);
	}
	geo.computeVertexNormals();
	return geo;
}
function buildAntlerBranchGeo() {
	const main = new TubeGeometry(new CatmullRomCurve3([
		new Vector3(0, 0, 0),
		new Vector3(.05, .12, -.02),
		new Vector3(.12, .25, -.05),
		new Vector3(.16, .36, .02)
	]), 8, .02, 6, false);
	const tine = new TubeGeometry(new CatmullRomCurve3([new Vector3(.06, .14, -.02), new Vector3(.04, .22, .09)]), 4, .014, 5, false);
	const g1 = main.index ? main.toNonIndexed() : main;
	const g2 = tine.index ? tine.toNonIndexed() : tine;
	const p1 = g1.attributes.position.array;
	const p2 = g2.attributes.position.array;
	const n1 = g1.attributes.normal.array;
	const n2 = g2.attributes.normal.array;
	const mergedPos = new Float32Array(p1.length + p2.length);
	mergedPos.set(p1, 0);
	mergedPos.set(p2, p1.length);
	const mergedNorm = new Float32Array(n1.length + n2.length);
	mergedNorm.set(n1, 0);
	mergedNorm.set(n2, n1.length);
	const out = new BufferGeometry();
	out.setAttribute("position", new BufferAttribute(mergedPos, 3));
	out.setAttribute("normal", new BufferAttribute(mergedNorm, 3));
	main.dispose();
	tine.dispose();
	g1.dispose();
	g2.dispose();
	return out;
}
function buildCurvedBeakGeo() {
	const curve = new CatmullRomCurve3([
		new Vector3(0, .02, 0),
		new Vector3(0, .01, .11),
		new Vector3(0, -.04, .2)
	]);
	const geo = new TubeGeometry(curve, 8, .048, 7, false);
	const pos = geo.attributes.position;
	for (let i = 0; i < pos.count; i += 1) {
		const z = pos.getZ(i);
		const t = MathUtils.clamp(z / .2, 0, 1);
		const taper = Math.max(.14, 1 - t * .86);
		pos.setX(i, pos.getX(i) * taper * .85);
		pos.setY(i, pos.getY(i) * taper + (1 - taper) * -.02);
	}
	geo.computeVertexNormals();
	return geo;
}
function buildTurtleDomeGeo() {
	const geo = new SphereGeometry(.32, 16, 12, 0, Math.PI * 2, 0, Math.PI * .56);
	const pos = geo.attributes.position;
	for (let i = 0; i < pos.count; i += 1) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const scute = 1 + .04 * Math.sin(x * 16) * Math.cos(z * 14);
		pos.setXYZ(i, x * 1.08 * scute, y * .78 * scute, z * 1.24 * scute);
	}
	geo.computeVertexNormals();
	return geo;
}
function buildButterflyWingGeo() {
	const shape = new Shape();
	shape.moveTo(0, 0);
	shape.bezierCurveTo(.18, .24, .48, .28, .44, .06);
	shape.bezierCurveTo(.4, -.06, .24, -.04, .18, -.08);
	shape.bezierCurveTo(.32, -.18, .26, -.34, .06, -.24);
	shape.bezierCurveTo(.02, -.16, 0, -.06, 0, 0);
	const geo = new ShapeGeometry(shape, 10);
	geo.rotateX(-Math.PI / 2);
	return geo;
}
function createAnimalGeometryLibrary() {
	const sphere = new SphereGeometry(.28, 14, 11);
	const smallSphere = new SphereGeometry(.14, 11, 9);
	const capsule = new CapsuleGeometry(.11, .26, 5, 10);
	const legGeo = buildTaperedLegLathe();
	const torsoGeo = buildOrganicTorsoLathe();
	const snoutGeo = buildSnoutGeo();
	const curvedTailGeo = buildCurvedTailGeo();
	const antlerGeo = buildAntlerBranchGeo();
	const beakGeo = buildCurvedBeakGeo();
	const turtleShellGeo = buildTurtleDomeGeo();
	const butterflyWingGeo = buildButterflyWingGeo();
	const birdTorsoGeo = buildBirdTorsoGeometry();
	const featherPlumeGeo = buildFeatherPlumeGeometry();
	const fishFinGeo = buildFishFinGeometry();
	const earCap = new CapsuleGeometry(.042, .18, 4, 8);
	const wingRightGeo = buildCurvedGullWingGeometry(1);
	const wingLeftGeo = buildCurvedGullWingGeometry(-1);
	const batWingRightGeo = buildBatWingGeometry(1);
	const batWingLeftGeo = buildBatWingGeometry(-1);
	const fishGeo = buildFishGeometry();
	const shellGeo = buildSeashellGeometry();
	const crystalShardGeo = buildSculptedSunCrystalGeometry();
	const eyeScleraGeo = new SphereGeometry(.044, 9, 8);
	const eyePupilGeo = new SphereGeometry(.028, 8, 7);
	const eyeGlintGeo = new SphereGeometry(.011, 6, 5);
	const sleepBubbleGeo = new SphereGeometry(.11, 8, 6);
	return {
		sphere,
		smallSphere,
		capsule,
		legGeo,
		torsoGeo,
		birdTorsoGeo,
		featherPlumeGeo,
		fishFinGeo,
		snoutGeo,
		curvedTailGeo,
		antlerGeo,
		beakGeo,
		turtleShellGeo,
		butterflyWingGeo,
		earCap,
		wingRightGeo,
		wingLeftGeo,
		batWingRightGeo,
		batWingLeftGeo,
		fishGeo,
		shellGeo,
		crystalShardGeo,
		eyeScleraGeo,
		eyePupilGeo,
		eyeGlintGeo,
		sleepBubbleGeo,
		dispose: () => {
			sphere.dispose();
			smallSphere.dispose();
			capsule.dispose();
			legGeo.dispose();
			torsoGeo.dispose();
			birdTorsoGeo.dispose();
			featherPlumeGeo.dispose();
			fishFinGeo.dispose();
			snoutGeo.dispose();
			curvedTailGeo.dispose();
			antlerGeo.dispose();
			beakGeo.dispose();
			turtleShellGeo.dispose();
			butterflyWingGeo.dispose();
			earCap.dispose();
			wingRightGeo.dispose();
			wingLeftGeo.dispose();
			batWingRightGeo.dispose();
			batWingLeftGeo.dispose();
			fishGeo.dispose();
			shellGeo.dispose();
			crystalShardGeo.dispose();
			eyeScleraGeo.dispose();
			eyePupilGeo.dispose();
			eyeGlintGeo.dispose();
			sleepBubbleGeo.dispose();
		}
	};
}
function buildSculptedAnimalRig(spec, geoLib, shadowDiscMat) {
	const disposables = [];
	const root = new Group();
	const bodyGroup = new Group();
	root.add(bodyGroup);
	const shadowGeo = new CircleGeometry(.42 * spec.scale, 14);
	shadowGeo.rotateX(-Math.PI / 2);
	const shadow = new Mesh(shadowGeo, shadowDiscMat);
	shadow.position.y = .03;
	if (!spec.aquatic) root.add(shadow);
	disposables.push(shadowGeo);
	const primaryMat = new MeshStandardMaterial({
		color: spec.primaryColor,
		roughness: spec.archetype === "crab" || spec.archetype === "turtle" ? .42 : .72,
		metalness: spec.archetype === "golem" ? .18 : .04,
		emissive: spec.category === "strange" ? spec.secondaryColor : 0,
		emissiveIntensity: spec.category === "strange" ? .24 : 0
	});
	const secondaryMat = new MeshStandardMaterial({
		color: spec.secondaryColor,
		roughness: .58,
		metalness: .04,
		emissive: spec.category === "strange" || spec.id === "night_viper" ? spec.secondaryColor : 0,
		emissiveIntensity: spec.category === "strange" ? .42 : spec.id === "night_viper" ? .3 : 0
	});
	const accentMat = new MeshStandardMaterial({
		color: spec.accentColor,
		roughness: .45,
		metalness: .08,
		emissive: spec.category === "night_predator" ? spec.accentColor : 0,
		emissiveIntensity: spec.category === "night_predator" ? .85 : 0
	});
	const scleraMat = new MeshStandardMaterial({
		color: 0xfffdf8,
		roughness: .25,
		emissive: spec.category === "night_predator" ? spec.accentColor : 0,
		emissiveIntensity: spec.category === "night_predator" ? .35 : 0
	});
	const pupilMat = new MeshStandardMaterial({
		color: spec.category === "night_predator" ? spec.accentColor : 1448740,
		roughness: .15,
		emissive: spec.category === "night_predator" ? spec.accentColor : 0,
		emissiveIntensity: spec.category === "night_predator" ? 1.25 : 0
	});
	const sleepMat = new MeshBasicMaterial({
		color: 0xd9ecff,
		transparent: true,
		opacity: .85
	});
	disposables.push(primaryMat, secondaryMat, accentMat, scleraMat, pupilMat, sleepMat);
	const wingTranslucentMat = spec.archetype === "butterfly" ? new MeshStandardMaterial({
		color: spec.primaryColor,
		roughness: .35,
		metalness: .08,
		transparent: true,
		opacity: .88,
		side: 2,
		emissive: spec.secondaryColor,
		emissiveIntensity: spec.category === "strange" ? .38 : .14
	}) : primaryMat;
	if (wingTranslucentMat !== primaryMat) disposables.push(wingTranslucentMat);
	const addLayeredEye = (parent, x, y, z, scale = 1) => {
		const eyeGroup = new Group();
		eyeGroup.position.set(x, y, z);
		const sclera = new Mesh(geoLib.eyeScleraGeo, scleraMat);
		sclera.scale.setScalar(scale);
		const pupil = new Mesh(geoLib.eyePupilGeo, pupilMat);
		pupil.scale.setScalar(scale);
		pupil.position.set(0, 0, .022 * scale);
		const glint = new Mesh(geoLib.eyeGlintGeo, scleraMat);
		glint.scale.setScalar(scale);
		glint.position.set(.01 * scale, .012 * scale, .044 * scale);
		const brow = new Mesh(geoLib.smallSphere, primaryMat);
		brow.scale.set(.32 * scale, .14 * scale, .24 * scale);
		brow.position.set(0, .038 * scale, .01 * scale);
		brow.rotation.z = x < 0 ? .16 : -.16;
		eyeGroup.add(sclera, pupil, glint, brow);
		parent.add(eyeGroup);
	};
	let headGroup;
	const legs = [];
	let leftWing;
	let rightWing;
	let leftWingTip;
	let rightWingTip;
	let tailGroup;
	let clawL;
	let clawR;
	let haloGroup;
	const segments = [];
	let tongueGroup;
	const wingFeatheredMat = new MeshStandardMaterial({
		color: spec.id === "vampire_bat" ? spec.secondaryColor : spec.primaryColor,
		roughness: spec.id === "vampire_bat" ? .56 : .62,
		metalness: .04,
		vertexColors: true,
		emissive: spec.category === "strange" ? spec.secondaryColor : 0,
		emissiveIntensity: spec.category === "strange" ? .28 : 0
	});
	disposables.push(wingFeatheredMat);
	const arch = spec.archetype;
	if (arch === "crab") {
		const carapace = new Mesh(geoLib.sphere, primaryMat);
		carapace.scale.set(1.32, .52, 1);
		carapace.position.y = .24;
		carapace.castShadow = true;
		bodyGroup.add(carapace);
		for (const [rx, rz, rs] of [
			[
				-.14,
				-.04,
				.48
			],
			[
				.14,
				-.04,
				.48
			],
			[
				0,
				-.1,
				.58
			]
		]) {
			const ridge = new Mesh(geoLib.smallSphere, accentMat);
			ridge.scale.set(rs, rs * .45, rs * .72);
			ridge.position.set(rx, .36, rz);
			bodyGroup.add(ridge);
		}
		const apron = new Mesh(geoLib.smallSphere, secondaryMat);
		apron.scale.set(1.5, .55, .72);
		apron.position.set(0, .23, .12);
		bodyGroup.add(apron);
		if (spec.id === "hermit_crab") {
			const shell = new Mesh(geoLib.shellGeo, secondaryMat);
			shell.scale.setScalar(1.48);
			shell.position.set(0, .39, -.06);
			shell.rotation.x = -.38;
			shell.castShadow = true;
			bodyGroup.add(shell);
		} else if (spec.id === "pirate_crab") {
			const crown = new Mesh(geoLib.smallSphere, secondaryMat);
			crown.scale.set(.85, .5, .85);
			crown.position.set(0, .4, .04);
			bodyGroup.add(crown);
		}
		for (const side of [-1, 1]) {
			for (let l = 0; l < 3; l += 1) {
				const legPivot = new Group();
				legPivot.position.set(side * .28, .2, (l - 1) * .16);
				const legUpper = new Mesh(geoLib.legGeo, secondaryMat);
				legUpper.rotation.z = side * .92;
				legUpper.scale.set(.8, .88, .8);
				legUpper.position.set(side * .1, -.06, 0);
				legPivot.add(legUpper);
				bodyGroup.add(legPivot);
				legs.push(legPivot);
			}
			const clawArm = new Group();
			clawArm.position.set(side * .34, .26, .24);
			const isGiantLeft = spec.id === "pirate_crab" && side > 0;
			const armSeg = new Mesh(geoLib.legGeo, primaryMat);
			armSeg.rotation.x = Math.PI * .42;
			armSeg.scale.setScalar(isGiantLeft ? 1.05 : .75);
			clawArm.add(armSeg);
			const pincerTop = new Mesh(geoLib.snoutGeo, secondaryMat);
			pincerTop.scale.set(isGiantLeft ? 1.55 : 1.05, .78, isGiantLeft ? 1.55 : 1.05);
			pincerTop.position.set(side * .06, .06, .18);
			const pincerBot = new Mesh(geoLib.snoutGeo, primaryMat);
			pincerBot.scale.set(isGiantLeft ? 1.25 : .85, .52, isGiantLeft ? 1.25 : .85);
			pincerBot.position.set(side * .06, 0, .16);
			for (const tz of [.22, .27]) {
				const tooth = new Mesh(geoLib.smallSphere, accentMat);
				tooth.scale.setScalar(isGiantLeft ? .22 : .15);
				tooth.position.set(side * .04, .032, tz);
				clawArm.add(tooth);
			}
			clawArm.add(pincerTop, pincerBot);
			bodyGroup.add(clawArm);
			if (side < 0) clawL = clawArm;
			else clawR = clawArm;
			const stalk = new Mesh(geoLib.earCap, secondaryMat);
			stalk.scale.set(.45, .55, .45);
			stalk.position.set(side * .12, .37, .22);
			bodyGroup.add(stalk);
			addLayeredEye(bodyGroup, side * .12, .44, .24, .95);
		}
	} else if (arch === "starfish") {
		for (let i = 0; i < 5; i += 1) {
			const a = i / 5 * Math.PI * 2;
			const arm = new Mesh(geoLib.snoutGeo, i % 2 === 0 ? primaryMat : secondaryMat);
			arm.rotation.y = a;
			arm.scale.set(.95, .58, 1.55);
			arm.position.set(Math.sin(a) * .16, .075, Math.cos(a) * .16);
			bodyGroup.add(arm);
			const bump = new Mesh(geoLib.smallSphere, accentMat);
			bump.scale.setScalar(.28);
			bump.position.set(Math.sin(a) * .2, .125, Math.cos(a) * .2);
			bodyGroup.add(bump);
		}
		const hub = new Mesh(geoLib.smallSphere, primaryMat);
		hub.scale.set(1.35, .65, 1.35);
		hub.position.y = .095;
		bodyGroup.add(hub);
	} else if (arch === "fish") {
		const fishMesh = new Mesh(geoLib.fishGeo, primaryMat);
		fishMesh.scale.setScalar(1.42);
		fishMesh.castShadow = true;
		bodyGroup.add(fishMesh);
		const dorsal = new Mesh(geoLib.fishFinGeo, secondaryMat);
		dorsal.rotation.y = Math.PI * .5;
		dorsal.rotation.z = .22;
		dorsal.scale.set(1.25, 1.35, 1.2);
		dorsal.position.set(0, .14, .08);
		bodyGroup.add(dorsal);
		for (const sx of [-1, 1]) {
			const pec = new Mesh(geoLib.fishFinGeo, secondaryMat);
			pec.rotation.x = Math.PI * .42;
			pec.rotation.y = sx * .55;
			pec.scale.set(sx * .85, .85, .9);
			pec.position.set(sx * .12, -.02, .08);
			bodyGroup.add(pec);
		}
		const tailPivot = new Group();
		tailPivot.position.set(0, .01, -.34);
		for (const ang of [.36, -.36]) {
			const fork = new Mesh(geoLib.fishFinGeo, secondaryMat);
			fork.rotation.y = Math.PI * .5;
			fork.rotation.x = ang;
			fork.scale.set(.95, .85, 1);
			tailPivot.add(fork);
		}
		bodyGroup.add(tailPivot);
		tailGroup = tailPivot;
		for (const sx of [-1, 1]) addLayeredEye(bodyGroup, sx * .1, .04, .22, .85);
	} else if (arch === "turtle") {
		const dome = new Mesh(geoLib.turtleShellGeo, secondaryMat);
		dome.position.y = .16;
		dome.castShadow = true;
		bodyGroup.add(dome);
		for (const [sx, sy, sz] of [
			[
				0,
				.38,
				.08
			],
			[
				0,
				.36,
				-.12
			],
			[
				-.14,
				.31,
				-.02
			],
			[
				.14,
				.31,
				-.02
			]
		]) {
			const scute = new Mesh(geoLib.smallSphere, primaryMat);
			scute.scale.set(.55, .28, .62);
			scute.position.set(sx, sy, sz);
			bodyGroup.add(scute);
		}
		const rim = new Mesh(geoLib.sphere, accentMat);
		rim.scale.set(1.25, .22, 1.44);
		rim.position.y = .16;
		bodyGroup.add(rim);
		const headPivot = new Group();
		headPivot.position.set(0, .23, .38);
		const head = new Mesh(geoLib.snoutGeo, primaryMat);
		head.scale.set(.95, .92, 1.08);
		head.castShadow = true;
		headPivot.add(head);
		for (const sx of [-1, 1]) addLayeredEye(headPivot, sx * .078, .045, .075, .85);
		bodyGroup.add(headPivot);
		headGroup = headPivot;
		const tail = new Mesh(geoLib.snoutGeo, primaryMat);
		tail.rotation.y = Math.PI;
		tail.scale.set(.45, .4, .65);
		tail.position.set(0, .16, -.4);
		bodyGroup.add(tail);
		tailGroup = tail;
		for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
			const flipPivot = new Group();
			flipPivot.position.set(sx * .28, .15, sz * .22);
			const flipper = new Mesh(geoLib.legGeo, primaryMat);
			flipper.rotation.z = sx * (spec.aquatic ? 1.28 : .42);
			flipper.scale.set(.85, .9, 1.15);
			flipPivot.add(flipper);
			bodyGroup.add(flipPivot);
			legs.push(flipPivot);
		}
	} else if (arch === "bird" || arch === "butterfly") {
		const isFlamingo = spec.id === "flamingo";
		const isOwl = spec.id === "giant_owl";
		const isPhoenix = spec.id === "ember_phoenix";
		const isToucan = spec.id === "toucan";
		const isParrot = spec.id === "parrot";
		const isButterfly = arch === "butterfly";
		const isBat = spec.id === "vampire_bat";
		const torso = new Mesh(isButterfly ? geoLib.torsoGeo : geoLib.birdTorsoGeo, primaryMat);
		torso.rotation.x = isFlamingo ? -.18 : isOwl ? -.14 : -.1;
		torso.scale.set(isButterfly ? .34 : isOwl ? 1.18 : isPhoenix ? .92 : .84, isButterfly ? .34 : isOwl ? 1.14 : .86, isButterfly ? .85 : isPhoenix ? 1.08 : .94);
		torso.position.y = isFlamingo ? .56 : .34;
		torso.castShadow = true;
		bodyGroup.add(torso);
		if (!isButterfly) {
			const breast = new Mesh(geoLib.smallSphere, isBat ? primaryMat : secondaryMat);
			breast.scale.set(isOwl ? 1.14 : .82, .88, 1.08);
			breast.position.set(0, isFlamingo ? .54 : .31, .08);
			bodyGroup.add(breast);
			const rump = new Mesh(geoLib.smallSphere, isParrot ? accentMat : primaryMat);
			rump.scale.set(.64, .54, .9);
			rump.position.set(0, isFlamingo ? .53 : .33, -.18);
			bodyGroup.add(rump);
		}
		const headPivot = new Group();
		headPivot.position.set(0, isFlamingo ? .94 : isButterfly ? .38 : .46, isFlamingo ? .24 : .24);
		if (!isButterfly) {
			const neckCollar = new Mesh(geoLib.smallSphere, isParrot || isToucan ? accentMat : secondaryMat);
			neckCollar.scale.set(isOwl ? 1.08 : .72, .65, .76);
			neckCollar.position.set(0, -.09, -.05);
			headPivot.add(neckCollar);
		}
		const head = new Mesh(geoLib.smallSphere, isButterfly || isBat || isFlamingo || isToucan ? primaryMat : isParrot ? primaryMat : secondaryMat);
		head.scale.set(isOwl ? 1.3 : .94, isOwl ? 1.12 : .92, .98);
		head.castShadow = true;
		headPivot.add(head);
		if (isFlamingo) {
			const neck = new Mesh(geoLib.curvedTailGeo, primaryMat);
			neck.rotation.y = Math.PI;
			neck.scale.set(.58, 1.32, .62);
			neck.position.set(0, -.32, -.05);
			headPivot.add(neck);
		}
		if (arch === "bird") {
			const upperBeak = new Mesh(geoLib.beakGeo, isToucan ? accentMat : isParrot ? accentMat : secondaryMat);
			upperBeak.scale.set(isToucan ? 1.35 : isOwl ? .78 : .88, isToucan ? 1.45 : isOwl ? .88 : .85, isToucan ? 2.15 : isFlamingo ? 1.2 : isOwl ? .82 : .98);
			upperBeak.position.set(0, 0, .09);
			headPivot.add(upperBeak);
			if (isToucan) {
				const beakTip = new Mesh(geoLib.smallSphere, secondaryMat);
				beakTip.scale.set(.42, .56, .68);
				beakTip.position.set(0, -.03, .44);
				headPivot.add(beakTip);
			} else if (!isFlamingo) {
				const lowerBeak = new Mesh(geoLib.snoutGeo, accentMat);
				lowerBeak.scale.set(.45, .34, .65);
				lowerBeak.position.set(0, -.045, .13);
				headPivot.add(lowerBeak);
			}
		} else if (isBat) for (const sx of [-1, 1]) {
			const ear = new Mesh(geoLib.earCap, secondaryMat);
			ear.scale.set(.56, .98, .48);
			ear.position.set(sx * .085, .14, -.01);
			ear.rotation.z = -sx * .28;
			headPivot.add(ear);
		}
		if (isPhoenix || isParrot) for (let c = 0; c < (isPhoenix ? 3 : 2); c += 1) {
			const crest = new Mesh(geoLib.featherPlumeGeo, c === 0 ? accentMat : secondaryMat);
			crest.scale.set(.75, .75, isPhoenix ? 1.25 - c * .16 : .85);
			crest.rotation.x = .48 + c * .2;
			crest.position.set(0, .1 + c * .015, -.02);
			headPivot.add(crest);
		}
		else if (isOwl) for (const sx of [-1, 1]) {
			const disc = new Mesh(geoLib.smallSphere, primaryMat);
			disc.scale.set(.62, .62, .25);
			disc.position.set(sx * .072, .015, .098);
			headPivot.add(disc);
			const tuft = new Mesh(geoLib.featherPlumeGeo, secondaryMat);
			tuft.scale.set(.72, .72, .82);
			tuft.position.set(sx * .1, .11, -.02);
			tuft.rotation.set(.52, sx * .42, -sx * .32);
			headPivot.add(tuft);
		}
		for (const sx of [-1, 1]) addLayeredEye(headPivot, sx * (isOwl ? .075 : .074), .026, isOwl ? .118 : .085, isOwl ? 1.12 : .8);
		bodyGroup.add(headPivot);
		headGroup = headPivot;
		const wingY = isFlamingo ? .6 : .38;
		const wScale = isButterfly ? 1.35 : isPhoenix ? 1.48 : isOwl ? 1.42 : isFlamingo ? 1.36 : 1.32;
		const wingShoulderX = isButterfly ? .05 : .1;
		const wl = new Group();
		wl.position.set(-wingShoulderX, wingY, .05);
		const wlMesh = new Mesh(isButterfly ? geoLib.butterflyWingGeo : isBat ? geoLib.batWingLeftGeo : geoLib.wingLeftGeo, isButterfly ? wingTranslucentMat : wingFeatheredMat);
		if (isButterfly) wlMesh.scale.set(-wScale, wScale, wScale);
		else wlMesh.scale.setScalar(wScale);
		wlMesh.castShadow = !isButterfly;
		wl.add(wlMesh);
		const wr = new Group();
		wr.position.set(wingShoulderX, wingY, .05);
		const wrMesh = new Mesh(isButterfly ? geoLib.butterflyWingGeo : isBat ? geoLib.batWingRightGeo : geoLib.wingRightGeo, isButterfly ? wingTranslucentMat : wingFeatheredMat);
		wrMesh.scale.setScalar(wScale);
		wrMesh.castShadow = !isButterfly;
		wr.add(wrMesh);
		if (arch === "bird") {
			const wlTip = new Group();
			wlTip.position.set(-.56 * wScale, .02 * wScale, -.06 * wScale);
			const lTipFeather = new Mesh(geoLib.featherPlumeGeo, secondaryMat);
			lTipFeather.scale.set(.75 * wScale, .65 * wScale, .95 * wScale);
			lTipFeather.rotation.y = .72;
			wlTip.add(lTipFeather);
			wl.add(wlTip);
			leftWingTip = wlTip;
			const wrTip = new Group();
			wrTip.position.set(.56 * wScale, .02 * wScale, -.06 * wScale);
			const rTipFeather = new Mesh(geoLib.featherPlumeGeo, secondaryMat);
			rTipFeather.scale.set(.75 * wScale, .65 * wScale, .95 * wScale);
			rTipFeather.rotation.y = -.72;
			wrTip.add(rTipFeather);
			wr.add(wrTip);
			rightWingTip = wrTip;
		}
		bodyGroup.add(wl, wr);
		leftWing = wl;
		rightWing = wr;
		if (arch === "bird") {
			const tailFan = new Group();
			tailFan.position.set(0, isFlamingo ? .5 : .31, -.25);
			for (const yaw of [
				-.46,
				-.22,
				0,
				.22,
				.46
			]) {
				const feather = new Mesh(geoLib.featherPlumeGeo, isPhoenix ? yaw === 0 ? accentMat : secondaryMat : Math.abs(yaw) < .1 ? secondaryMat : isParrot ? accentMat : primaryMat);
				const fLen = isPhoenix ? 2.1 - Math.abs(yaw) * 1.1 : 1.15 - Math.abs(yaw) * .45;
				feather.scale.set(isPhoenix ? 1.05 : .85, .85, fLen);
				feather.rotation.x = -.14;
				feather.rotation.y = yaw;
				tailFan.add(feather);
			}
			bodyGroup.add(tailFan);
			tailGroup = tailFan;
		}
		if (isFlamingo) for (const sx of [-1, 1]) {
			const legPivot = new Group();
			legPivot.position.set(sx * .08, .44, -.04);
			const leg = new Mesh(geoLib.legGeo, secondaryMat);
			leg.scale.set(.42, 1.95, .42);
			leg.rotation.x = -1.1;
			legPivot.add(leg);
			bodyGroup.add(legPivot);
			legs.push(legPivot);
		}
		else if (arch === "bird") for (const sx of [-1, 1]) {
			const talon = new Mesh(geoLib.legGeo, accentMat);
			talon.scale.set(.4, .55, .4);
			talon.rotation.x = -1.25;
			talon.position.set(sx * .07, .21, -.08);
			bodyGroup.add(talon);
		}
	} else if (arch === "serpent") {
		const isIguana = spec.id === "iguana";
		const isSalamander = spec.id === "lava_salamander";
		const isTrueSnake = !isIguana && !isSalamander;
		const isVenomSnake = spec.id === "venomous_snake";
		const isCobra = spec.id === "jungle_cobra" || spec.id === "night_viper" || isVenomSnake;
		const segCount = isTrueSnake ? 9 : 6;
		for (let s = 0; s < segCount; s += 1) {
			const segPivot = new Group();
			const zPos = (isTrueSnake ? .34 : .24) - s * (isTrueSnake ? .145 : .17);
			segPivot.position.set(0, isTrueSnake ? .085 : .13, zPos);
			const t = s / Math.max(1, segCount - 1);
			const rScale = isTrueSnake ? .96 - t * .66 : 1.08 - s * .14;
			const segMat = s % 2 === 0 ? primaryMat : secondaryMat;
			const seg = new Mesh(geoLib.smallSphere, segMat);
			seg.scale.set(rScale * (isTrueSnake ? .85 : 1), rScale * .7, (isTrueSnake ? 1.45 : 1.35) * rScale);
			seg.castShadow = true;
			segPivot.add(seg);
			if (isTrueSnake && s % 2 === 1 && s < segCount - 1) {
				const band = new Mesh(geoLib.smallSphere, accentMat);
				band.scale.set(rScale * .9, rScale * .55, rScale * .6);
				band.position.y = .02;
				segPivot.add(band);
			}
			if ((isIguana || isSalamander) && s < 4) {
				const spine = new Mesh(geoLib.earCap, isSalamander ? accentMat : secondaryMat);
				spine.scale.set(.35, .55 - s * .06, .45);
				spine.position.set(0, .12, 0);
				segPivot.add(spine);
			}
			bodyGroup.add(segPivot);
			segments.push(segPivot);
		}
		if (isIguana || isSalamander) for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
			const legPivot = new Group();
			legPivot.position.set(sx * .14, .14, sz * .14);
			const leg = new Mesh(geoLib.legGeo, primaryMat);
			leg.rotation.z = sx * .85;
			leg.scale.set(.65, .72, .65);
			legPivot.add(leg);
			bodyGroup.add(legPivot);
			legs.push(legPivot);
		}
		const headPivot = new Group();
		headPivot.position.set(0, isTrueSnake ? .24 : .2, isTrueSnake ? .44 : .36);
		const head = new Mesh(geoLib.snoutGeo, primaryMat);
		head.scale.set(1.08, .82, 1.22);
		head.castShadow = true;
		headPivot.add(head);
		if (isCobra) {
			const hood = new Mesh(geoLib.smallSphere, isVenomSnake ? accentMat : secondaryMat);
			hood.scale.set(isVenomSnake ? 1.85 : 1.65, .48, .98);
			hood.position.set(0, -.02, -.08);
			headPivot.add(hood);
		}
		if (isVenomSnake) {
			const fangMat = new MeshBasicMaterial({ color: 0xbef264 });
			const fangGeo = new ConeGeometry(.02, .095, 6);
			disposables.push(fangMat, fangGeo);
			for (const sx of [-1, 1]) {
				const fang = new Mesh(fangGeo, fangMat);
				fang.rotation.x = Math.PI + .18;
				fang.position.set(sx * .056, -.045, .145);
				headPivot.add(fang);
			}
		}
		if (isTrueSnake) {
			const tongueMat = new MeshBasicMaterial({ color: isVenomSnake ? 0xa3e635 : 0xff2b4f });
			disposables.push(tongueMat);
			const tongue = new Group();
			tongue.position.set(0, -.02, .16);
			const tStem = new Mesh(geoLib.earCap, tongueMat);
			tStem.rotation.x = Math.PI * .5;
			tStem.scale.set(.24, .55, .24);
			tStem.position.set(0, 0, .05);
			const forkL = new Mesh(geoLib.earCap, tongueMat);
			forkL.rotation.set(Math.PI * .5, .42, 0);
			forkL.scale.set(.18, .3, .18);
			forkL.position.set(-.022, 0, .11);
			const forkR = new Mesh(geoLib.earCap, tongueMat);
			forkR.rotation.set(Math.PI * .5, -.42, 0);
			forkR.scale.set(.18, .3, .18);
			forkR.position.set(.022, 0, .11);
			tongue.add(tStem, forkL, forkR);
			headPivot.add(tongue);
			tongueGroup = tongue;
		}
		for (const sx of [-1, 1]) addLayeredEye(headPivot, sx * .08, .055, .075, .92);
		bodyGroup.add(headPivot);
		headGroup = headPivot;
	} else if (arch === "scorpion") {
		const carapace = new Mesh(geoLib.torsoGeo, primaryMat);
		carapace.scale.set(.88, .55, .82);
		carapace.position.y = .18;
		carapace.castShadow = true;
		bodyGroup.add(carapace);
		const tail = new Group();
		tail.position.set(0, .22, -.22);
		for (let s = 0; s < 3; s += 1) {
			const seg = new Mesh(geoLib.smallSphere, s % 2 === 0 ? secondaryMat : primaryMat);
			seg.scale.setScalar(.55 - s * .08);
			seg.position.set(0, .09 + s * .1, -.06 + s * .08);
			tail.add(seg);
		}
		const stinger = new Mesh(geoLib.beakGeo, accentMat);
		stinger.scale.set(.75, .75, .95);
		stinger.position.set(0, .34, .12);
		tail.add(stinger);
		bodyGroup.add(tail);
		tailGroup = tail;
		for (const sx of [-1, 1]) {
			for (let l = 0; l < 3; l += 1) {
				const legPivot = new Group();
				legPivot.position.set(sx * .18, .15, (l - 1) * .12);
				const leg = new Mesh(geoLib.legGeo, primaryMat);
				leg.rotation.z = sx * .88;
				leg.scale.set(.65, .78, .65);
				legPivot.add(leg);
				bodyGroup.add(legPivot);
				legs.push(legPivot);
			}
			const clawArm = new Group();
			clawArm.position.set(sx * .2, .2, .22);
			const pincer = new Mesh(geoLib.snoutGeo, secondaryMat);
			pincer.scale.set(.95, .68, 1.15);
			pincer.position.set(sx * .05, 0, .14);
			clawArm.add(pincer);
			bodyGroup.add(clawArm);
			if (sx < 0) clawL = clawArm;
			else clawR = clawArm;
			addLayeredEye(bodyGroup, sx * .07, .24, .24, .75);
		}
	} else if (arch === "golem") {
		const torso = new Mesh(geoLib.crystalShardGeo, primaryMat);
		torso.scale.set(.95, .65, .85);
		torso.position.y = .22;
		torso.castShadow = true;
		bodyGroup.add(torso);
		const headPivot = new Group();
		headPivot.position.set(0, .96, .04);
		const head = new Mesh(geoLib.sphere, secondaryMat);
		head.scale.set(.85, .95, .85);
		headPivot.add(head);
		for (const sx of [-1, 1]) addLayeredEye(headPivot, sx * .1, .02, .2, 1.18);
		bodyGroup.add(headPivot);
		headGroup = headPivot;
		const halo = new Group();
		halo.position.set(0, 1.32, 0);
		for (let i = 0; i < 4; i += 1) {
			const a = i / 4 * Math.PI * 2;
			const shard = new Mesh(geoLib.crystalShardGeo, i % 2 === 0 ? secondaryMat : accentMat);
			shard.scale.setScalar(.24);
			shard.position.set(Math.cos(a) * .34, 0, Math.sin(a) * .34);
			shard.rotation.z = Math.cos(a) * .3;
			halo.add(shard);
		}
		bodyGroup.add(halo);
		haloGroup = halo;
		for (const sx of [-1, 1]) {
			const armPivot = new Group();
			armPivot.position.set(sx * .44, .76, .04);
			const arm = new Mesh(geoLib.legGeo, secondaryMat);
			arm.scale.set(1.5, 1.5, 1.5);
			armPivot.add(arm);
			bodyGroup.add(armPivot);
			legs.push(armPivot);
		}
	} else if (arch === "stalker") {
		const cloakConeGeo = new ConeGeometry(.38, .94, 11);
		const maskDomeGeo = new SphereGeometry(.19, 12, 10);
		const socketGeo = new SphereGeometry(.05, 8, 6);
		const hornTubeGeo = new ConeGeometry(.048, .38, 7);
		const fangGeo = new ConeGeometry(.02, .085, 5);
		const auraRingGeo = new RingGeometry(.55, .72, 24);
		auraRingGeo.rotateX(-Math.PI * 2 * .25);
		const cloakShadowMat = new MeshStandardMaterial({
			color: 1448728,
			roughness: .92,
			metalness: .06
		});
		const crimsonEyeMat = new MeshStandardMaterial({
			color: 0xff2233,
			emissive: 0xff1122,
			emissiveIntensity: 2.4,
			roughness: .2
		});
		const socketMat = new MeshStandardMaterial({
			color: 591368,
			roughness: .95
		});
		const spearWoodMat = new MeshStandardMaterial({
			color: 2890516,
			roughness: .88
		});
		const boneMat = new MeshStandardMaterial({
			color: 0xede2c7,
			roughness: .48
		});
		const obsidianMat = new MeshStandardMaterial({
			color: 1775396,
			emissive: 3868694,
			emissiveIntensity: .55,
			roughness: .24,
			metalness: .35
		});
		const auraMat = new MeshBasicMaterial({
			color: 0xff1e35,
			transparent: true,
			opacity: .48,
			side: 2,
			depthWrite: false
		});
		disposables.push(cloakConeGeo, maskDomeGeo, socketGeo, hornTubeGeo, fangGeo, auraRingGeo, cloakShadowMat, crimsonEyeMat, socketMat, spearWoodMat, boneMat, obsidianMat, auraMat);
		const terrorAura = new Group();
		const auraMesh = new Mesh(auraRingGeo, auraMat);
		auraMesh.position.y = .05;
		terrorAura.add(auraMesh);
		bodyGroup.add(terrorAura);
		haloGroup = terrorAura;
		const cloak = new Mesh(cloakConeGeo, cloakShadowMat);
		cloak.position.set(0, .68, -.02);
		cloak.scale.set(1.08, 1.04, .95);
		cloak.castShadow = true;
		bodyGroup.add(cloak);
		const upperMantle = new Mesh(geoLib.sphere, primaryMat);
		upperMantle.position.set(0, 1, .03);
		upperMantle.scale.set(1.22, .82, 1.02);
		upperMantle.rotation.x = .16;
		upperMantle.castShadow = true;
		bodyGroup.add(upperMantle);
		for (let i = 0; i < 6; i += 1) {
			const a = i / 6 * Math.PI * 2;
			const tuft = new Mesh(geoLib.smallSphere, primaryMat);
			tuft.scale.set(1.15, .72, 1.15);
			tuft.position.set(Math.cos(a) * .26, .92 + i % 2 * .12, Math.sin(a) * .22 - .02);
			tuft.castShadow = true;
			bodyGroup.add(tuft);
			const shoulderSpike = new Mesh(hornTubeGeo, boneMat);
			shoulderSpike.scale.set(.55, .45, .55);
			shoulderSpike.rotation.z = -Math.cos(a) * .65;
			shoulderSpike.rotation.x = Math.sin(a) * .45;
			shoulderSpike.position.set(Math.cos(a) * .3, 1.08, Math.sin(a) * .2);
			bodyGroup.add(shoulderSpike);
		}
		for (let n = -2; n <= 2; n += 1) {
			const fang = new Mesh(fangGeo, boneMat);
			fang.rotation.x = Math.PI + .18;
			fang.rotation.z = n * .14;
			fang.position.set(n * .068, .95 - Math.abs(n) * .018, .26);
			bodyGroup.add(fang);
		}
		for (const sx of [-1, 1]) {
			const legPivot = new Group();
			legPivot.position.set(sx * .13, .3, .02);
			const leg = new Mesh(geoLib.legGeo, spearWoodMat);
			leg.scale.set(1, 1.28, 1);
			leg.castShadow = true;
			legPivot.add(leg);
			bodyGroup.add(legPivot);
			legs.push(legPivot);
		}
		const headPivot = new Group();
		headPivot.position.set(0, 1.26, .12);
		const hood = new Mesh(geoLib.sphere, cloakShadowMat);
		hood.scale.set(.92, .94, .96);
		hood.position.set(0, .02, -.04);
		hood.castShadow = true;
		headPivot.add(hood);
		const maskFace = new Mesh(maskDomeGeo, boneMat);
		maskFace.scale.set(.92, 1.22, .62);
		maskFace.position.set(0, -.02, .14);
		maskFace.castShadow = true;
		headPivot.add(maskFace);
		const scarSlash = new Mesh(fangGeo, crimsonEyeMat);
		scarSlash.scale.set(.6, 1.6, .5);
		scarSlash.rotation.z = .25;
		scarSlash.position.set(.01, .08, .25);
		headPivot.add(scarSlash);
		for (let f = -2; f <= 2; f += 1) {
			const tooth = new Mesh(fangGeo, boneMat);
			tooth.scale.set(.75, .72, .75);
			tooth.rotation.x = Math.PI;
			tooth.position.set(f * .036, -.17, .21 - Math.abs(f) * .012);
			headPivot.add(tooth);
		}
		for (const sx of [-1, 1]) {
			const socket = new Mesh(socketGeo, socketMat);
			socket.scale.set(1.18, .85, .65);
			socket.position.set(sx * .072, .035, .225);
			headPivot.add(socket);
			const eyeGlow = new Mesh(geoLib.eyePupilGeo, crimsonEyeMat);
			eyeGlow.scale.set(1.38, .52, .72);
			eyeGlow.rotation.z = sx * -.22;
			eyeGlow.position.set(sx * .072, .035, .252);
			headPivot.add(eyeGlow);
			const hornLower = new Mesh(hornTubeGeo, boneMat);
			hornLower.scale.set(.88, .88, .88);
			hornLower.rotation.z = -sx * .58;
			hornLower.rotation.x = .22;
			hornLower.position.set(sx * .17, .22, .04);
			headPivot.add(hornLower);
			const hornTip = new Mesh(hornTubeGeo, obsidianMat);
			hornTip.scale.set(.62, .72, .62);
			hornTip.rotation.z = sx * .24;
			hornTip.rotation.x = -.35;
			hornTip.position.set(sx * .28, .36, -.02);
			headPivot.add(hornTip);
		}
		bodyGroup.add(headPivot);
		headGroup = headPivot;
		for (const sx of [-1, 1]) {
			const armPivot = new Group();
			armPivot.position.set(sx * .3, .96, .06);
			const arm = new Mesh(geoLib.legGeo, cloakShadowMat);
			arm.scale.set(.86, 1.18, .86);
			arm.rotation.x = .5;
			armPivot.add(arm);
			if (sx < 0) for (let c = -1; c <= 1; c += 1) {
				const claw = new Mesh(fangGeo, boneMat);
				claw.scale.set(.85, 1.3, .85);
				claw.rotation.x = Math.PI * .68;
				claw.position.set(c * .035, -.26, .14);
				armPivot.add(claw);
			}
			else {
				const spearShaft = new Mesh(geoLib.earCap, spearWoodMat);
				spearShaft.scale.set(.7, 4.1, .7);
				spearShaft.rotation.x = Math.PI * .44;
				spearShaft.position.set(.03, -.18, .36);
				spearShaft.castShadow = true;
				armPivot.add(spearShaft);
				const spearTip = new Mesh(geoLib.crystalShardGeo, obsidianMat);
				spearTip.scale.set(.28, .5, .22);
				spearTip.rotation.x = Math.PI * .44;
				spearTip.position.set(.03, -.08, .86);
				armPivot.add(spearTip);
				const skullGuard = new Mesh(fangGeo, boneMat);
				skullGuard.scale.set(1.2, 1.2, 1.2);
				skullGuard.rotation.z = Math.PI * .5;
				skullGuard.position.set(.03, -.11, .66);
				armPivot.add(skullGuard);
			}
			bodyGroup.add(armPivot);
			if (sx < 0) clawL = armPivot;
			else clawR = armPivot;
		}
	} else {
		const isRabbit = spec.id === "rabbit" || spec.id === "squirrel";
		const isToad = spec.id === "spore_toad";
		const isDeer = arch === "deer";
		const isBoar = spec.id === "boar";
		const isFox = spec.id === "fox";
		const isMonkey = spec.id === "monkey";
		const isOtter = spec.id === "spirit_otter";
		const isPanther = spec.id === "black_panther";
		const isWolf = spec.id === "night_wolf" || spec.id === "hyena";
		const torso = new Mesh(geoLib.torsoGeo, primaryMat);
		torso.scale.set(isToad ? 1.22 : isBoar ? 1.18 : isDeer || isPanther ? .88 : 1, isToad ? .95 : isBoar ? 1.1 : .96, isToad ? .88 : isPanther || isOtter ? 1.18 : 1.02);
		torso.position.set(0, isDeer ? .56 : isToad ? .24 : .38, 0);
		torso.castShadow = true;
		bodyGroup.add(torso);
		const belly = new Mesh(geoLib.smallSphere, secondaryMat);
		belly.scale.set(.92, .58, 1.52);
		belly.position.set(0, isDeer ? .48 : isToad ? .18 : .3, 0);
		bodyGroup.add(belly);
		if (!isToad) {
			const haunchY = isDeer ? .54 : .37;
			for (const sx of [-1, 1]) {
				const shoulder = new Mesh(geoLib.smallSphere, primaryMat);
				shoulder.scale.set(.56, .74, .72);
				shoulder.position.set(sx * .125, haunchY, .18);
				bodyGroup.add(shoulder);
				const hip = new Mesh(geoLib.smallSphere, primaryMat);
				hip.scale.set(.6, .76, .78);
				hip.position.set(sx * .13, haunchY - .01, -.2);
				bodyGroup.add(hip);
			}
		}
		if (isBoar || isWolf) for (let d = 0; d < 4; d += 1) {
			const ridge = new Mesh(geoLib.smallSphere, isBoar ? accentMat : secondaryMat);
			ridge.scale.set(.3, .48 - d * .05, .52);
			ridge.position.set(0, .54 - d * .015, .22 - d * .14);
			bodyGroup.add(ridge);
		}
		else if (isPanther || spec.id === "hyena") for (const [sx, sy, sz] of [
			[
				-.14,
				.44,
				.06
			],
			[
				.14,
				.45,
				-.02
			],
			[
				-.12,
				.42,
				-.15
			],
			[
				.13,
				.43,
				.13
			]
		]) {
			const rosette = new Mesh(geoLib.smallSphere, spec.id === "hyena" ? accentMat : secondaryMat);
			rosette.scale.set(.24, .22, .28);
			rosette.position.set(sx, sy, sz);
			bodyGroup.add(rosette);
		}
		if (spec.id === "deer" || spec.id === "mushroom_stag") for (const [sx, sy, sz] of [
			[
				-.14,
				.64,
				.05
			],
			[
				.14,
				.65,
				-.04
			],
			[
				-.12,
				.62,
				-.14
			],
			[
				.12,
				.63,
				.1
			],
			[
				0,
				.68,
				-.05
			]
		]) {
			const spot = new Mesh(geoLib.smallSphere, secondaryMat);
			spot.scale.setScalar(.25);
			spot.position.set(sx, sy, sz);
			bodyGroup.add(spot);
		}
		if (isToad) for (const [sx, sz] of [
			[-.12, -.05],
			[.13, .02],
			[0, -.14]
		]) {
			const wart = new Mesh(geoLib.smallSphere, secondaryMat);
			wart.scale.setScalar(.32);
			wart.position.set(sx, .39, sz);
			bodyGroup.add(wart);
		}
		const headPivot = new Group();
		const headY = isDeer ? .8 : isToad ? .36 : isPanther || isWolf ? .56 : .52;
		const headZ = isDeer ? .3 : isToad ? .22 : .31;
		headPivot.position.set(0, headY, headZ);
		if (isDeer) {
			const neck = new Mesh(geoLib.legGeo, primaryMat);
			neck.scale.set(1.2, 1, 1.2);
			neck.rotation.x = .28;
			neck.position.set(0, -.14, -.06);
			headPivot.add(neck);
		} else if (isFox || isWolf || isPanther) {
			const ruff = new Mesh(geoLib.smallSphere, isFox || isWolf ? secondaryMat : primaryMat);
			ruff.scale.set(1.42, 1.18, 1.05);
			ruff.position.set(0, -.12, -.06);
			headPivot.add(ruff);
			for (const sx of [-1, 1]) {
				const cheekTuft = new Mesh(geoLib.smallSphere, isFox ? secondaryMat : primaryMat);
				cheekTuft.scale.set(.56, .44, .52);
				cheekTuft.position.set(sx * .13, -.03, .01);
				headPivot.add(cheekTuft);
			}
		}
		const headSkull = new Mesh(geoLib.smallSphere, isMonkey ? secondaryMat : primaryMat);
		headSkull.scale.set(isBoar || isToad ? 1.28 : 1.08, isToad ? .85 : 1.02, 1.12);
		headSkull.castShadow = true;
		headPivot.add(headSkull);
		if (!isToad) {
			const muzzle = new Mesh(geoLib.snoutGeo, isFox || isMonkey || isOtter ? secondaryMat : primaryMat);
			muzzle.scale.set(isRabbit ? .72 : isBoar ? .95 : .76, isRabbit ? .68 : .75, isWolf || isFox ? 1.08 : .85);
			muzzle.position.set(0, -.03, .11);
			headPivot.add(muzzle);
			const nose = new Mesh(geoLib.smallSphere, isRabbit ? secondaryMat : accentMat);
			nose.scale.setScalar(.24);
			nose.position.set(0, -.015, isWolf || isFox ? .24 : .21);
			headPivot.add(nose);
			for (const nx of [-.022, .022]) {
				const nostril = new Mesh(geoLib.smallSphere, accentMat);
				nostril.scale.setScalar(.08);
				nostril.position.set(nx, -.01, isWolf || isFox ? .25 : .22);
				headPivot.add(nostril);
			}
		}
		if (isBoar) for (const sx of [-1, 1]) {
			const tusk = new Mesh(geoLib.beakGeo, accentMat);
			tusk.rotation.x = -Math.PI * .42;
			tusk.rotation.z = -sx * .35;
			tusk.scale.set(.42, .42, .7);
			tusk.position.set(sx * .09, -.04, .17);
			headPivot.add(tusk);
		}
		for (const sx of [-1, 1]) {
			if (isDeer) {
				const antler = new Mesh(geoLib.antlerGeo, spec.id === "mushroom_stag" ? secondaryMat : accentMat);
				antler.scale.set(sx * 1.15, 1.15, 1.15);
				antler.position.set(sx * .06, .11, -.02);
				headPivot.add(antler);
				if (spec.id === "mushroom_stag") {
					const glowTip = new Mesh(geoLib.smallSphere, accentMat);
					glowTip.scale.setScalar(.22);
					glowTip.position.set(sx * .22, .48, 0);
					headPivot.add(glowTip);
				}
			} else if (!isToad) {
				const ear = new Mesh(geoLib.earCap, isRabbit ? primaryMat : isFox || isWolf ? primaryMat : secondaryMat);
				ear.scale.set(isMonkey ? .85 : .68, isRabbit ? 1.55 : isMonkey ? .6 : .82, isMonkey ? .4 : .68);
				ear.position.set(sx * (isMonkey ? .15 : .095), isRabbit ? .16 : isMonkey ? .03 : .13, -.02);
				ear.rotation.z = -sx * (isRabbit ? .2 : isMonkey ? 1.25 : .32);
				headPivot.add(ear);
			}
			addLayeredEye(headPivot, sx * (isToad ? .1 : .088), isToad ? .06 : .038, isToad ? .11 : .125, isToad ? 1.1 : .92);
		}
		bodyGroup.add(headPivot);
		headGroup = headPivot;
		if (isRabbit) {
			const puffGroup = new Group();
			puffGroup.position.set(0, .42, -.34);
			const puff = new Mesh(geoLib.smallSphere, secondaryMat);
			puff.scale.setScalar(spec.id === "squirrel" ? 1.15 : .62);
			puffGroup.add(puff);
			if (spec.id === "squirrel") {
				const plumeTop = new Mesh(geoLib.curvedTailGeo, primaryMat);
				plumeTop.scale.set(1.2, 1.35, 1.15);
				plumeTop.position.set(0, .04, .04);
				puffGroup.add(plumeTop);
			}
			bodyGroup.add(puffGroup);
			tailGroup = puffGroup;
		} else if (!isToad) {
			const tailHolder = new Group();
			tailHolder.position.set(0, isDeer ? .56 : .38, -.3);
			const tail = new Mesh(geoLib.curvedTailGeo, isFox ? secondaryMat : primaryMat);
			tail.scale.set(isFox ? 1.25 : isPanther || isMonkey ? .68 : .85, isFox || isMonkey ? 1.25 : .85, isPanther || isMonkey || isOtter ? 1.35 : .95);
			tailHolder.add(tail);
			if (isFox || isWolf) {
				const tailTip = new Mesh(geoLib.smallSphere, secondaryMat);
				tailTip.scale.set(.62, .62, .9);
				tailTip.position.set(0, .25, -.34);
				tailHolder.add(tailTip);
			}
			bodyGroup.add(tailHolder);
			tailGroup = tailHolder;
		}
		const legY = isDeer ? .36 : isToad ? .16 : .24;
		const legHeightScale = isDeer ? 1.48 : isToad ? .68 : 1;
		for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
			const legPivot = new Group();
			legPivot.position.set(sx * (isToad ? .19 : .13), legY, sz * .21);
			const leg = new Mesh(geoLib.legGeo, primaryMat);
			leg.scale.set(isDeer ? .82 : 1, legHeightScale, isDeer ? .82 : 1);
			leg.castShadow = true;
			legPivot.add(leg);
			const paw = new Mesh(geoLib.smallSphere, isDeer || isBoar || isFox && sz > 0 ? accentMat : secondaryMat);
			paw.scale.set(.38, .24, .48);
			paw.position.set(0, -.22 * legHeightScale, .03);
			legPivot.add(paw);
			bodyGroup.add(legPivot);
			legs.push(legPivot);
		}
	}
	const sleepTag = new Mesh(geoLib.sleepBubbleGeo, sleepMat);
	sleepTag.position.set(0, .82, .1);
	sleepTag.visible = false;
	root.add(sleepTag);
	root.scale.setScalar(spec.scale);
	return {
		group: root,
		bodyGroup,
		headGroup,
		legs,
		leftWing,
		rightWing,
		leftWingTip,
		rightWingTip,
		tailGroup,
		clawL,
		clawR,
		haloGroup,
		segments,
		tongueGroup,
		sleepTag,
		shadowMesh: !spec.aquatic ? shadow : void 0,
		dispose: () => {
			for (const d of disposables) d.dispose();
		}
	};
}
// src/game/wildlife.ts
var ANIMAL_SPECIES = [
	{
		id: "rabbit",
		nameFa: "خرگوش جزیره",
		category: "day",
		archetype: "rabbit",
		habitatFa: "چمنزار مرکزی",
		homeBiome: "center",
		speed: 2.3,
		scale: .78,
		primaryColor: 0xf4ece1,
		secondaryColor: 0xffb3c1,
		accentColor: 3877408,
		huntable: true,
		meatYield: 1,
		huntDuration: .65,
		requiresSpear: false
	},
	{
		id: "deer",
		nameFa: "آهوی خال‌دار",
		category: "day",
		archetype: "deer",
		habitatFa: "جنگل میانی",
		homeBiome: "center",
		speed: 2.6,
		scale: 1.15,
		primaryColor: 0xc97b3e,
		secondaryColor: 0xfff0d4,
		accentColor: 5517592,
		huntable: true,
		meatYield: 2,
		huntDuration: .95,
		requiresSpear: true
	},
	{
		id: "fox",
		nameFa: "روباه طلایی",
		category: "day",
		archetype: "quadruped",
		habitatFa: "بیشه آفتابی",
		homeBiome: "center",
		speed: 2.8,
		scale: .88,
		primaryColor: 0xeb6e24,
		secondaryColor: 0xfff7ea,
		accentColor: 2759959
	},
	{
		id: "boar",
		nameFa: "گراز جنگلی",
		category: "day",
		archetype: "quadruped",
		habitatFa: "جنگل انبوه",
		homeBiome: "center",
		speed: 2,
		scale: 1.05,
		primaryColor: 7031614,
		secondaryColor: 0x997362,
		accentColor: 0xf5ecd8,
		huntable: true,
		meatYield: 2,
		huntDuration: 1,
		requiresSpear: true
	},
	{
		id: "monkey",
		nameFa: "میمون موزخوار",
		category: "day",
		archetype: "quadruped",
		habitatFa: "درختان موز",
		homeBiome: "center",
		speed: 2.7,
		scale: .85,
		primaryColor: 9393710,
		secondaryColor: 0xf2c89b,
		accentColor: 3809296
	},
	{
		id: "parrot",
		nameFa: "طوطی رنگین‌کمان",
		category: "day",
		archetype: "bird",
		habitatFa: "تاج درختان",
		homeBiome: "center",
		speed: 3.4,
		scale: .8,
		primaryColor: 0xff3b47,
		secondaryColor: 2536959,
		accentColor: 0xffe042,
		flying: true
	},
	{
		id: "toucan",
		nameFa: "توکان نوک‌بزرگ",
		category: "day",
		archetype: "bird",
		habitatFa: "جنگل استوایی",
		homeBiome: "center",
		speed: 3.1,
		scale: .86,
		primaryColor: 2173238,
		secondaryColor: 0xff9f1c,
		accentColor: 0xfff566,
		flying: true
	},
	{
		id: "tortoise",
		nameFa: "لاک‌پشت خشکی",
		category: "day",
		archetype: "turtle",
		habitatFa: "چمنزار شرقی",
		homeBiome: "center",
		speed: .85,
		scale: .92,
		primaryColor: 5803066,
		secondaryColor: 0x9e743b,
		accentColor: 0xd6b569
	},
	{
		id: "squirrel",
		nameFa: "سنجاب دم‌پشمالو",
		category: "day",
		archetype: "rabbit",
		habitatFa: "کاجستان جزیره",
		homeBiome: "center",
		speed: 2.9,
		scale: .65,
		primaryColor: 0xb85e28,
		secondaryColor: 0xf7dec2,
		accentColor: 4006418,
		huntable: true,
		meatYield: 1,
		huntDuration: .6,
		requiresSpear: false
	},
	{
		id: "iguana",
		nameFa: "ایگوانای سبز",
		category: "day",
		archetype: "serpent",
		habitatFa: "تخته‌سنگ‌های گرم",
		homeBiome: "center",
		speed: 1.65,
		scale: .85,
		primaryColor: 4572239,
		secondaryColor: 0xa6f056,
		accentColor: 1924136,
		huntable: true,
		meatYield: 1,
		huntDuration: .72,
		requiresSpear: true
	},
	{
		id: "flamingo",
		nameFa: "فلامینگوی صورتی",
		category: "day",
		archetype: "bird",
		habitatFa: "حاشیه چشمه",
		homeBiome: "spring",
		speed: 1.5,
		scale: 1.05,
		primaryColor: 0xff7096,
		secondaryColor: 0xffb3c6,
		accentColor: 2366753
	},
	{
		id: "butterfly",
		nameFa: "پروانه سلطنتی",
		category: "day",
		archetype: "butterfly",
		habitatFa: "گلزارهای وحشی",
		homeBiome: "center",
		speed: 2.4,
		scale: .75,
		primaryColor: 0xff9914,
		secondaryColor: 3022356,
		accentColor: 0xfff5d6,
		flying: true
	},
	{
		id: "jungle_cobra",
		nameFa: "مار کبرا طلایی",
		category: "day",
		archetype: "serpent",
		habitatFa: "علفزار و سنگلاخ جزیره",
		homeBiome: "center",
		speed: 2.15,
		scale: 1.02,
		primaryColor: 0xc28f27,
		secondaryColor: 3876369,
		accentColor: 0xffe46b,
		huntable: true,
		meatYield: 1,
		huntDuration: .72,
		requiresSpear: false
	},
	{
		id: "island_python",
		nameFa: "مار پیتون جنگل",
		category: "day",
		archetype: "serpent",
		habitatFa: "جنگل استوایی مرطوب",
		homeBiome: "center",
		speed: 1.75,
		scale: 1.15,
		primaryColor: 6061876,
		secondaryColor: 3095321,
		accentColor: 0xd9c26f,
		huntable: true,
		meatYield: 2,
		huntDuration: .8,
		requiresSpear: false
	},
	{
		id: "venomous_snake",
		nameFa: "مار سمی افعی",
		category: "day",
		archetype: "serpent",
		habitatFa: "سنگلاخ و بیشه‌زار جزیره",
		homeBiome: "center",
		speed: 2.4,
		scale: 1.06,
		primaryColor: 2984510,
		secondaryColor: 0x9ef01a,
		accentColor: 0xfff033,
		huntable: true,
		meatYield: 1,
		huntDuration: .72,
		requiresSpear: false
	},
	{
		id: "red_crab",
		nameFa: "خرچنگ قرمز ساحلی",
		category: "coastal",
		archetype: "crab",
		habitatFa: "ماسه ساحل بزرگ",
		homeBiome: "beach",
		speed: 1.75,
		scale: .9,
		primaryColor: 0xff4633,
		secondaryColor: 0xff8a61,
		accentColor: 1976635,
		amphibious: true,
		huntable: true,
		meatYield: 1,
		huntDuration: .6,
		requiresSpear: false
	},
	{
		id: "hermit_crab",
		nameFa: "خرچنگ گوشه‌گیر",
		category: "coastal",
		archetype: "crab",
		habitatFa: "ساحل شنی مرطوب",
		homeBiome: "beach",
		speed: 1.25,
		scale: .82,
		primaryColor: 0xe67c4c,
		secondaryColor: 0xffc4db,
		accentColor: 4860186,
		amphibious: true
	},
	{
		id: "starfish",
		nameFa: "ستاره دریایی مرجانی",
		category: "coastal",
		archetype: "starfish",
		habitatFa: "لب آب ساحل",
		homeBiome: "beach",
		speed: .2,
		scale: .85,
		primaryColor: 0xff6b52,
		secondaryColor: 0xffc76e,
		accentColor: 0xffeacc
	},
	{
		id: "sea_turtle",
		nameFa: "لاک‌پشت دریایی",
		category: "coastal",
		archetype: "turtle",
		habitatFa: "آب‌های کم‌عمق دریا",
		homeBiome: "ocean",
		speed: 1.45,
		scale: 1.08,
		primaryColor: 3057282,
		secondaryColor: 8443039,
		accentColor: 1858634,
		aquatic: true
	},
	{
		id: "coral_fish",
		nameFa: "ماهی مرجانی",
		category: "coastal",
		archetype: "fish",
		habitatFa: "دریای فیروزه‌ای",
		homeBiome: "ocean",
		speed: 2.35,
		scale: 1.05,
		primaryColor: 0xff7a2e,
		secondaryColor: 0xfff2cc,
		accentColor: 1976635,
		aquatic: true,
		fishable: true
	},
	{
		id: "golden_snapper",
		nameFa: "ماهی طلایی دریا",
		category: "coastal",
		archetype: "fish",
		habitatFa: "آب‌های عمیق‌تر",
		homeBiome: "ocean",
		speed: 2.7,
		scale: 1.18,
		primaryColor: 0xffc824,
		secondaryColor: 0xfff59d,
		accentColor: 0xd9480f,
		aquatic: true,
		fishable: true
	},
	{
		id: "night_wolf",
		nameFa: "گرگ شب",
		category: "night_predator",
		archetype: "quadruped",
		habitatFa: "شکارچی شبانه جنگل",
		homeBiome: "center",
		speed: 3.35,
		scale: 1.12,
		primaryColor: 4147033,
		secondaryColor: 7766940,
		accentColor: 0xffb703,
		huntable: true,
		meatYield: 2,
		huntDuration: .9,
		requiresSpear: true
	},
	{
		id: "black_panther",
		nameFa: "پلنگ سیاه",
		category: "night_predator",
		archetype: "quadruped",
		habitatFa: "سایه‌های شب جزیره",
		homeBiome: "center",
		speed: 3.7,
		scale: 1.16,
		primaryColor: 2105902,
		secondaryColor: 3685458,
		accentColor: 5439382,
		huntable: true,
		meatYield: 2,
		huntDuration: .95,
		requiresSpear: true
	},
	{
		id: "hyena",
		nameFa: "کفتار شکارچی",
		category: "night_predator",
		archetype: "quadruped",
		habitatFa: "حاشیه تپه‌ها در شب",
		homeBiome: "center",
		speed: 3.15,
		scale: 1.04,
		primaryColor: 9071947,
		secondaryColor: 3877917,
		accentColor: 0xff5a36,
		huntable: true,
		meatYield: 2,
		huntDuration: .9,
		requiresSpear: true
	},
	{
		id: "night_viper",
		nameFa: "مار افعی شب",
		category: "night_predator",
		archetype: "serpent",
		habitatFa: "بوته‌زار شبانه",
		homeBiome: "center",
		speed: 2.55,
		scale: .95,
		primaryColor: 4402014,
		secondaryColor: 0xc74bff,
		accentColor: 0xffe047,
		huntable: true,
		meatYield: 1,
		huntDuration: .75,
		requiresSpear: true
	},
	{
		id: "giant_owl",
		nameFa: "جغد شکارچی غول‌پیکر",
		category: "night_predator",
		archetype: "bird",
		habitatFa: "آسمان شب جزیره",
		homeBiome: "center",
		speed: 3.9,
		scale: 1.1,
		primaryColor: 5061426,
		secondaryColor: 0xc2ab93,
		accentColor: 0xffcc29,
		flying: true,
		huntable: true,
		meatYield: 1,
		huntDuration: .72
	},
	{
		id: "scorpion",
		nameFa: "عقرب زهرآگین",
		category: "night_predator",
		archetype: "scorpion",
		habitatFa: "ساحل و دامنه کوه در شب",
		homeBiome: "beach",
		speed: 2.35,
		scale: .92,
		primaryColor: 2825518,
		secondaryColor: 0xa62639,
		accentColor: 0xff6e40,
		huntable: true,
		meatYield: 1,
		huntDuration: .75,
		requiresSpear: true
	},
	{
		id: "vampire_bat",
		nameFa: "خفاش شب‌گرد",
		category: "night_predator",
		archetype: "butterfly",
		habitatFa: "غار و شب‌هنگام",
		homeBiome: "center",
		speed: 4.1,
		scale: .95,
		primaryColor: 2957880,
		secondaryColor: 6044782,
		accentColor: 0xff3b5c,
		flying: true,
		huntable: true,
		meatYield: 1,
		huntDuration: .68
	},
	{
		id: "lava_salamander",
		nameFa: "سمندر گدازه",
		category: "strange",
		archetype: "serpent",
		habitatFa: "قله آتشفشان",
		homeBiome: "volcano",
		speed: 2.1,
		scale: 1.15,
		primaryColor: 0xd9381e,
		secondaryColor: 0xffb703,
		accentColor: 0xfff1a8
	},
	{
		id: "ember_phoenix",
		nameFa: "ققنوس خاکستر",
		category: "strange",
		archetype: "bird",
		habitatFa: "دهانه آتشفشان",
		homeBiome: "volcano",
		speed: 3.2,
		scale: 1.25,
		primaryColor: 0xff5a1f,
		secondaryColor: 0xffd23f,
		accentColor: 0xfff7cc,
		flying: true
	},
	{
		id: "mushroom_stag",
		nameFa: "گوزن قارچی شب‌تاب",
		category: "strange",
		archetype: "deer",
		habitatFa: "جنگل قارچ‌ها",
		homeBiome: "mushroom",
		speed: 2,
		scale: 1.28,
		primaryColor: 6966246,
		secondaryColor: 6748159,
		accentColor: 0xff66b3
	},
	{
		id: "spore_toad",
		nameFa: "وزغ اسپور نورانی",
		category: "strange",
		archetype: "rabbit",
		habitatFa: "جنگل قارچ‌ها",
		homeBiome: "mushroom",
		speed: 1.5,
		scale: 1.1,
		primaryColor: 0xd13b6e,
		secondaryColor: 7796991,
		accentColor: 0xffe680
	},
	{
		id: "crystal_golem",
		nameFa: "نگهبان بلورین",
		category: "strange",
		archetype: "golem",
		habitatFa: "خرابه‌های باستانی",
		homeBiome: "ruins",
		speed: 1.4,
		scale: 1.25,
		primaryColor: 4119536,
		secondaryColor: 0x9bf6ff,
		accentColor: 0xffd166
	},
	{
		id: "spirit_otter",
		nameFa: "سمور روحانی چشمه",
		category: "strange",
		archetype: "quadruped",
		habitatFa: "چشمه بلورین",
		homeBiome: "spring",
		speed: 2.4,
		scale: .95,
		primaryColor: 7532509,
		secondaryColor: 0xe0fbfc,
		accentColor: 5155038,
		amphibious: true
	},
	{
		id: "pirate_crab",
		nameFa: "خرچنگ غول‌پیکر خلیج استخوان",
		category: "strange",
		archetype: "crab",
		habitatFa: "خلیج جمجمه و استخوان",
		homeBiome: "shipwreck",
		speed: 1.85,
		scale: 1.45,
		primaryColor: 0xb8292f,
		secondaryColor: 0xffc83d,
		accentColor: 1778738,
		amphibious: true,
		huntable: true,
		meatYield: 2,
		huntDuration: .85
	},
	{
		id: "masked_stalker",
		nameFa: "کمین‌گر نقاب‌دار جزیره",
		category: "strange",
		archetype: "stalker",
		habitatFa: "سراسر جزیره (پنهان در روز و شب)",
		homeBiome: "center",
		speed: 3.35,
		scale: 1.08,
		primaryColor: 2510380,
		secondaryColor: 7029286,
		accentColor: 0xffb703,
		huntable: true,
		meatYield: 2,
		huntDuration: .9,
		requiresSpear: false
	}
];
function getSpeciesMaxHp(speciesId) {
	if (speciesId === "pirate_crab" || speciesId === "masked_stalker") return 5;
	if (speciesId === "black_panther" || speciesId === "night_wolf") return 4;
	if (speciesId === "hyena" || speciesId === "scorpion" || speciesId === "venomous_snake" || speciesId === "night_viper" || speciesId === "boar" || speciesId === "giant_owl" || speciesId === "vampire_bat") return 3;
	if (speciesId === "jungle_cobra" || speciesId === "iguana" || speciesId === "deer") return 2;
	return 1;
}
function getFlyingTargetY(spec, groundY, phase, attackState = "idle", attackTimer = 0) {
	if (spec.id === "butterfly") return Math.max(.8, groundY) + 1.55 + Math.sin(phase * 1.45) * .34;
	const thermalWave = Math.sin(phase * .42) * .85 + Math.cos(phase * .19) * .45;
	const cruiseHeight = spec.id === "ember_phoenix" ? Math.max(4, groundY) + 7.2 + thermalWave : Math.max(2.2, groundY) + 6.3 + thermalWave * .85;
	if (attackState === "windup") {
		const t = Math.max(0, Math.min(1, 1 - attackTimer / .35));
		return cruiseHeight + (Math.max(.8, groundY) + 1.35 - cruiseHeight) * t;
	}
	if (attackState === "strike") return Math.max(.8, groundY) + 1.15;
	return cruiseHeight;
}
function createWildlifeState(world, seed) {
	const rng = createSeededRandom(`${seed}-wildlife-32`);
	const actors = [];
	const { RUINS, VOLCANO, MUSHROOM, SHIPWRECK, SPRING } = CONFIG.ISLAND;
	const pickLandPointNear = (cx, cz, rMin, rMax, minY = 1, maxY = 5.5) => {
		for (let i = 0; i < 40; i += 1) {
			const a = rng() * Math.PI * 2;
			const r = rMin + rng() * (rMax - rMin);
			const tx = cx + Math.cos(a) * r;
			const tz = cz + Math.sin(a) * r;
			const hy = groundHeightAt(tx, tz, world);
			if (hy >= minY && hy <= maxY) return {
				x: tx,
				y: hy,
				z: tz
			};
		}
		return {
			x: cx,
			y: groundHeightAt(cx, cz, world),
			z: cz
		};
	};
	const pickBeachPoint = () => {
		for (let i = 0; i < 60; i += 1) {
			const a = rng() * Math.PI * 2;
			const rFrac = .72 + rng() * .2;
			const tx = Math.cos(a) * CONFIG.WORLD.ISLAND_RX * rFrac;
			const tz = Math.sin(a) * CONFIG.WORLD.ISLAND_RZ * rFrac;
			const hy = groundHeightAt(tx, tz, world);
			if (hy >= .08 && hy <= 1.15) return {
				x: tx,
				y: hy,
				z: tz
			};
		}
		return {
			x: 0,
			y: .4,
			z: 68
		};
	};
	const pickOceanPoint = () => {
		for (let i = 0; i < 60; i += 1) {
			const a = rng() * Math.PI * 2;
			const rFrac = .98 + rng() * .14;
			const tx = Math.cos(a) * CONFIG.WORLD.ISLAND_RX * rFrac;
			const tz = Math.sin(a) * CONFIG.WORLD.ISLAND_RZ * rFrac;
			const hy = groundHeightAt(tx, tz, world);
			if (hy <= -.55 && hy >= -2.3) return {
				x: tx,
				y: .02,
				z: tz
			};
		}
		return {
			x: 0,
			y: .02,
			z: 86
		};
	};
	for (const spec of ANIMAL_SPECIES) {
		const count = spec.id === "masked_stalker" ? 6 : spec.id === "red_crab" || spec.id === "coral_fish" || spec.id === "rabbit" ? 3 : spec.category === "strange" ? 2 : 2;
		for (let copy = 0; copy < count; copy += 1) {
			let pt = {
				x: 0,
				y: 1.9,
				z: 0
			};
			let roamRadius = 11;
			if (spec.id === "masked_stalker") {
				roamRadius = 15.5;
				if (copy === 0) pt = pickLandPointNear(26, 12, 4.5, 11.5, 1.1, 4.5);
				else if (copy === 1) pt = pickLandPointNear(RUINS.CX, RUINS.CZ, 4.5, 12.5, 1.8, 4.6);
				else if (copy === 2) pt = pickLandPointNear(VOLCANO.CX, VOLCANO.CZ, 7.5, 16, 2, 6.2);
				else if (copy === 3) pt = pickLandPointNear(MUSHROOM.CX, MUSHROOM.CZ, 4, 13.5, 1.1, 3.8);
				else if (copy === 4) pt = pickLandPointNear(SHIPWRECK.HULL_CX, SHIPWRECK.HULL_CZ, 5.5, 13.5, .4, 2.8);
				else pt = pickLandPointNear(SPRING.CX, SPRING.CZ, 5.5, 12.5, .9, 3.6);
			} else if (spec.homeBiome === "beach") {
				pt = pickBeachPoint();
				roamRadius = 7.5;
			} else if (spec.homeBiome === "ocean") {
				pt = pickOceanPoint();
				roamRadius = 9;
			} else if (spec.homeBiome === "volcano") {
				pt = pickLandPointNear(VOLCANO.CX, VOLCANO.CZ, 6.2, 13.5, 2.2, 7.2);
				roamRadius = 8.5;
			} else if (spec.homeBiome === "mushroom") {
				pt = pickLandPointNear(MUSHROOM.CX, MUSHROOM.CZ, 3, 12, 1.1, 3.6);
				roamRadius = 9;
			} else if (spec.homeBiome === "ruins") {
				pt = pickLandPointNear(RUINS.CX, RUINS.CZ, 3.2, 10.5, 2.2, 4.2);
				roamRadius = 8;
			} else if (spec.homeBiome === "spring") {
				pt = pickLandPointNear(SPRING.CX, SPRING.CZ, 4.5, 9.5, .8, 3.2);
				roamRadius = 7.5;
			} else if (spec.homeBiome === "shipwreck") {
				pt = pickLandPointNear(SHIPWRECK.HULL_CX, SHIPWRECK.HULL_CZ, 3.2, 9.5, .1, 1.8);
				roamRadius = 7.5;
			} else {
				pt = pickLandPointNear(0, 2, 8.5, 42, 1.1, 4.5);
				roamRadius = 12.5;
			}
			const yaw = rng() * Math.PI * 2;
			const maxHp = getSpeciesMaxHp(spec.id);
			actors.push({
				id: `${spec.id}-${copy}`,
				speciesId: spec.id,
				category: spec.category,
				x: pt.x,
				y: spec.flying ? getFlyingTargetY(spec, pt.y, copy * 1.7) : spec.aquatic ? .02 : pt.y,
				z: pt.z,
				homeX: pt.x,
				homeZ: pt.z,
				roamRadius,
				vx: Math.cos(yaw) * spec.speed * .4,
				vz: Math.sin(yaw) * spec.speed * .4,
				yaw,
				phase: rng() * Math.PI * 2,
				decisionTimer: rng() * 3,
				sleeping: false,
				hidden: false,
				visible: true,
				koTimer: 0,
				respawnTimer: 0,
				stunTimer: 0,
				attackState: "idle",
				attackTimer: 0,
				attackCooldown: 0,
				attackTargetX: pt.x,
				attackTargetZ: pt.z,
				enraged: false,
				pauseTimer: 0,
				turnBank: 0,
				flyPitch: 0,
				emergeAlpha: spec.category === "night_predator" ? 0 : spec.id === "masked_stalker" ? .55 : 1,
				stealthHidden: spec.id === "masked_stalker",
				hp: maxHp,
				maxHp
			});
		}
	}
	return {
		actors,
		discoveredSpecies: [],
		ambushCooldown: 0
	};
}
var SPECIES_BY_ID = new Map(ANIMAL_SPECIES.map((s) => [s.id, s]));
function getAnimalSpecies(speciesId) {
	return SPECIES_BY_ID.get(speciesId);
}
function isHostilePredatorActor(actor) {
	return actor.category === "night_predator" || actor.speciesId === "masked_stalker" || actor.speciesId === "venomous_snake" || actor.speciesId === "jungle_cobra" || actor.speciesId === "pirate_crab" || Boolean(actor.enraged) || actor.attackState !== "idle";
}
function markAnimalHunted(actor) {
	actor.koTimer = .55;
	actor.respawnTimer = CONFIG.SURVIVAL.RESPAWN_HUNT_SEC;
	actor.vx = 0;
	actor.vz = 0;
	actor.sleeping = false;
	actor.hidden = false;
	actor.visible = true;
	actor.attackState = "idle";
	actor.attackTimer = 0;
	actor.enraged = false;
	actor.hp = 0;
}
function isActorPositionValidForHabitat(spec, x, z, world) {
	const h = groundHeightAt(x, z, world);
	if (spec.aquatic) return h <= -.4;
	if (spec.flying) return Math.hypot(x / CONFIG.WORLD.ISLAND_RX, z / CONFIG.WORLD.ISLAND_RZ) <= 1.06;
	if (spec.homeBiome === "beach") return h >= -.15 && h <= 1.35;
	if (!spec.amphibious) return h >= .1;
	return true;
}
function damageAnimalActor(actor, damage, fromX, fromZ, world) {
	const maxHp = actor.maxHp ?? getSpeciesMaxHp(actor.speciesId);
	actor.maxHp = maxHp;
	const currentHp = actor.hp ?? maxHp;
	const nextHp = Math.max(0, currentHp - Math.max(1, damage));
	actor.hp = nextHp;
	const dx = actor.x - fromX;
	const dz = actor.z - fromZ;
	const dist = Math.max(.05, Math.hypot(dx, dz));
	const nx = dx / dist;
	const nz = dz / dist;
	if (nextHp <= 0) {
		markAnimalHunted(actor);
		return {
			defeated: true,
			hp: 0,
			maxHp,
			knockedX: nx,
			knockedZ: nz
		};
	}
	actor.attackState = "idle";
	actor.attackTimer = 0;
	actor.attackCooldown = Math.max(actor.attackCooldown, 1.15);
	actor.stunTimer = Math.max(actor.stunTimer, .72);
	actor.enraged = true;
	const spec = SPECIES_BY_ID.get(actor.speciesId);
	if (world && spec) {
		const candFullX = actor.x + nx * 1.05;
		const candFullZ = actor.z + nz * 1.05;
		if (isActorPositionValidForHabitat(spec, candFullX, candFullZ, world)) {
			actor.x = candFullX;
			actor.z = candFullZ;
		} else {
			const candHalfX = actor.x + nx * .45;
			const candHalfZ = actor.z + nz * .45;
			if (isActorPositionValidForHabitat(spec, candHalfX, candHalfZ, world)) {
				actor.x = candHalfX;
				actor.z = candHalfZ;
			}
		}
	} else {
		actor.x += nx * 1.05;
		actor.z += nz * 1.05;
	}
	actor.vx = nx * 2.2;
	actor.vz = nz * 2.2;
	return {
		defeated: false,
		hp: nextHp,
		maxHp,
		knockedX: nx,
		knockedZ: nz
	};
}
function enrageAnimal(actor) {
	actor.enraged = true;
}
function stepWildlifeSystem(state, dt, isNight, playerX, playerZ, nearCampfire, fireLevel, hasFireSpear, world, activeHuntActorId = null, torchActive = false, timeOfDay, phase, bloodMoonActive = false) {
	if (dt <= 0) return {
		discoveredNew: [],
		predatorNearby: false,
		ambushEnergyLoss: 0,
		predatorStrikes: []
	};
	if (state.ambushCooldown > 0) state.ambushCooldown = Math.max(0, state.ambushCooldown - dt);
	const discoveredNew = [];
	const predatorStrikes = [];
	let predatorNearby = false;
	let ambushEnergyLoss = 0;
	const camp = CONFIG.ISLAND.CAMPFIRE;
	const fireLit = fireLevel > 0;
	const wardRadius = fireLit ? CONFIG.ISLAND.CAMPFIRE.AURA_RADIUS + (fireLevel - 1) * 2.2 : 0;
	const { DAWN_START, DAY_START, DUSK_START, NIGHT_START } = CONFIG.DAY_NIGHT;
	const hasClock = typeof timeOfDay === "number";
	const normTime = hasClock ? (timeOfDay % 1 + 1) % 1 : 0;
	const effPhase = hasClock ? phase ?? (normTime >= NIGHT_START || normTime < DAWN_START ? "night" : normTime < DAY_START ? "dawn" : normTime < DUSK_START ? "day" : "dusk") : isNight ? "night" : "day";
	const duskProg = hasClock ? Math.max(0, Math.min(1, (normTime - DUSK_START) / Math.max(.01, NIGHT_START - DUSK_START))) : 0;
	const dawnProg = hasClock ? Math.max(0, Math.min(1, (normTime - DAWN_START) / Math.max(.01, DAY_START - DAWN_START))) : 0;
	for (let actorIdx = 0; actorIdx < state.actors.length; actorIdx += 1) {
		const actor = state.actors[actorIdx];
		const spec = SPECIES_BY_ID.get(actor.speciesId);
		if (!spec) continue;
		const actorStagger = actorIdx * .6180339887 % 1 * .82;
		if (actor.stunTimer > 0) actor.stunTimer = Math.max(0, actor.stunTimer - dt);
		if (actor.attackCooldown > 0) actor.attackCooldown = Math.max(0, actor.attackCooldown - dt);
		if (actor.koTimer > 0) {
			actor.koTimer = Math.max(0, actor.koTimer - dt);
			actor.visible = actor.koTimer > 0;
			actor.hidden = !actor.visible;
			actor.vx = 0;
			actor.vz = 0;
			actor.attackState = "idle";
			continue;
		}
		if (actor.respawnTimer > 0) {
			actor.respawnTimer = Math.max(0, actor.respawnTimer - dt);
			if (actor.respawnTimer <= 0) {
				actor.x = actor.homeX;
				actor.z = actor.homeZ;
				const hy = groundHeightAt(actor.homeX, actor.homeZ, world);
				actor.y = spec.flying ? getFlyingTargetY(spec, hy, actor.phase) : spec.aquatic ? .02 : hy;
				actor.hidden = false;
				actor.visible = true;
				actor.stealthHidden = spec.id === "masked_stalker";
				actor.emergeAlpha = spec.id === "masked_stalker" ? .55 : 1;
				actor.attackState = "idle";
				actor.attackTimer = 0;
				actor.enraged = false;
				const maxHp = actor.maxHp ?? getSpeciesMaxHp(actor.speciesId);
				actor.maxHp = maxHp;
				actor.hp = maxHp;
				continue;
			} else {
				actor.visible = false;
				actor.hidden = true;
				continue;
			}
		}
		if (actor.category === "day") {
			const canHideAtNight = Boolean(spec.flying || spec.id === "squirrel" || spec.id === "rabbit");
			if (!hasClock) {
				if (isNight) {
					actor.sleeping = true;
					actor.hidden = canHideAtNight;
					actor.visible = !actor.hidden;
					actor.emergeAlpha = actor.visible ? 1 : 0;
					actor.vx = 0;
					actor.vz = 0;
					continue;
				}
				actor.sleeping = false;
				actor.hidden = false;
				actor.visible = true;
				actor.emergeAlpha = 1;
			} else if (effPhase === "night" || effPhase === "dusk" && duskProg >= .32 + actorStagger * .64) {
				actor.sleeping = true;
				if (canHideAtNight) {
					actor.emergeAlpha = Math.max(0, (actor.emergeAlpha ?? 1) - dt * .72);
					actor.hidden = actor.emergeAlpha <= .04;
					actor.visible = !actor.hidden;
				} else {
					actor.emergeAlpha = 1;
					actor.hidden = false;
					actor.visible = true;
				}
				actor.vx = 0;
				actor.vz = 0;
				continue;
			} else if (effPhase === "dawn" && dawnProg < actorStagger * .72) {
				actor.sleeping = true;
				actor.hidden = canHideAtNight && (actor.emergeAlpha ?? 0) <= .04;
				actor.visible = !actor.hidden;
				actor.vx = 0;
				actor.vz = 0;
				continue;
			} else {
				actor.sleeping = false;
				actor.hidden = false;
				actor.visible = true;
				actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? 1) + dt * .85);
			}
		} else if (actor.category === "night_predator") {
			if (bloodMoonActive) {
				actor.sleeping = false;
				actor.hidden = false;
				actor.visible = true;
				actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? .3) + dt * 1.4);
			} else if (!hasClock) {
				if (!isNight) {
					actor.sleeping = true;
					actor.hidden = true;
					actor.visible = false;
					actor.emergeAlpha = 0;
					actor.vx = 0;
					actor.vz = 0;
					continue;
				}
				actor.sleeping = false;
				actor.hidden = false;
				actor.visible = true;
				actor.emergeAlpha = 1;
			} else if (effPhase === "day") {
				actor.sleeping = true;
				actor.hidden = true;
				actor.visible = false;
				actor.emergeAlpha = 0;
				actor.vx = 0;
				actor.vz = 0;
				continue;
			} else if (effPhase === "dusk") {
				if (duskProg < actorStagger) {
					actor.sleeping = true;
					actor.hidden = true;
					actor.visible = false;
					actor.emergeAlpha = 0;
					actor.vx = 0;
					actor.vz = 0;
					continue;
				}
				actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? 0) + dt * .42);
				actor.sleeping = false;
				actor.hidden = false;
				actor.visible = true;
			} else if (effPhase === "dawn") {
				if (dawnProg >= actorStagger * .78) {
					actor.emergeAlpha = Math.max(0, (actor.emergeAlpha ?? 1) - dt * .52);
					if (actor.emergeAlpha <= .04) {
						actor.sleeping = true;
						actor.hidden = true;
						actor.visible = false;
						actor.emergeAlpha = 0;
						actor.vx = 0;
						actor.vz = 0;
						continue;
					}
				}
				actor.sleeping = false;
				actor.hidden = false;
				actor.visible = true;
			} else {
				actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? 0) + dt * 1.1);
				actor.sleeping = false;
				actor.hidden = false;
				actor.visible = true;
			}
		} else {
			actor.sleeping = false;
			actor.hidden = false;
			actor.visible = true;
			actor.emergeAlpha = 1;
		}
		const distToPlayer = Math.hypot(playerX - actor.x, playerZ - actor.z);
		if (distToPlayer <= 10.5 && !state.discoveredSpecies.includes(actor.speciesId)) {
			state.discoveredSpecies.push(actor.speciesId);
			discoveredNew.push(actor.speciesId);
		}
		const isMaskedStalker = actor.speciesId === "masked_stalker";
		if (isMaskedStalker) {
			const revealRadius = bloodMoonActive ? 15.5 : 9.5;
			if (Boolean(actor.enraged) || actor.attackState !== "idle" || distToPlayer <= revealRadius) {
				actor.stealthHidden = false;
				actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? .55) + dt * 3.8);
			} else if (distToPlayer > revealRadius + 3) {
				actor.stealthHidden = true;
				actor.emergeAlpha = Math.max(.48, (actor.emergeAlpha ?? .55) - dt * 1.4);
			}
		}
		const speedMag = Math.hypot(actor.vx, actor.vz);
		actor.decisionTimer -= dt;
		actor.phase += dt * (1.8 + speedMag * 1.9);
		if (actor.stunTimer > 0) {
			actor.vx = 0;
			actor.vz = 0;
			actor.attackState = "idle";
			actor.attackTimer = 0;
			actor.turnBank = 0;
			continue;
		}
		const protectedByCamp = nearCampfire && fireLit;
		const isVenomousSnake = actor.speciesId === "venomous_snake";
		const isCobra = actor.speciesId === "jungle_cobra";
		const isEmergingPredator = actor.category === "night_predator" && (actor.emergeAlpha ?? 1) < .9 && !actor.enraged;
		const isAggressiveHostile = actor.category === "night_predator" && !isEmergingPredator || isMaskedStalker && !torchActive && (Boolean(actor.enraged) || distToPlayer <= (bloodMoonActive ? 17.5 : 12.5) && !protectedByCamp) || isVenomousSnake && !torchActive && (Boolean(actor.enraged) || distToPlayer < 5.8 && !protectedByCamp) || isCobra && !torchActive && (Boolean(actor.enraged) || distToPlayer < 4.2 && !protectedByCamp) || actor.speciesId === "pirate_crab" && !torchActive && (Boolean(actor.enraged) || distToPlayer < 6.2 && !protectedByCamp) || actor.speciesId === "boar" && !torchActive && (Boolean(actor.enraged) || distToPlayer < 3.8 && !protectedByCamp);
		let desiredVx = actor.vx;
		let desiredVz = actor.vz;
		let velBlendRate = spec.flying ? 3.2 : 6.8;
		if (actor.attackState === "windup") {
			actor.attackTimer -= dt;
			desiredVx = 0;
			desiredVz = 0;
			velBlendRate = 16;
			actor.yaw = Math.atan2(actor.attackTargetX - actor.x, actor.attackTargetZ - actor.z);
			if (actor.attackTimer <= 0) {
				actor.attackState = "strike";
				actor.attackTimer = .26;
				const lungeAng = Math.atan2(playerZ - actor.z, playerX - actor.x);
				actor.attackTargetX = playerX;
				actor.attackTargetZ = playerZ;
				actor.vx = Math.cos(lungeAng) * spec.speed * 1.92;
				actor.vz = Math.sin(lungeAng) * spec.speed * 1.92;
				desiredVx = actor.vx;
				desiredVz = actor.vz;
				actor.attackCooldown = 1.55;
				if (distToPlayer <= 2.75) {
					const strikeDamage = actor.speciesId === "black_panther" || actor.speciesId === "pirate_crab" ? 22 : actor.speciesId === "night_wolf" || actor.speciesId === "hyena" || isMaskedStalker ? 18 : actor.speciesId === "scorpion" ? 17 : isVenomousSnake || isCobra ? 14 : 16;
					const venomSec = isVenomousSnake ? 8.5 : isCobra || actor.speciesId === "night_viper" ? 4.5 : actor.speciesId === "scorpion" ? 5 : void 0;
					const kDist = Math.max(.05, distToPlayer);
					const knockbackX = (playerX - actor.x) / kDist;
					const knockbackZ = (playerZ - actor.z) / kDist;
					const knockbackForce = actor.speciesId === "black_panther" || actor.speciesId === "pirate_crab" || actor.speciesId === "night_wolf" ? 10.2 : isMaskedStalker || actor.speciesId === "boar" ? 9 : 6.8;
					ambushEnergyLoss += strikeDamage;
					state.ambushCooldown = 1.05;
					predatorStrikes.push({
						actorId: actor.id,
						speciesId: actor.speciesId,
						x: playerX,
						z: playerZ,
						damage: strikeDamage,
						knockbackX,
						knockbackZ,
						knockbackForce,
						venomSec
					});
				}
			}
		} else if (actor.attackState === "strike") {
			actor.attackTimer -= dt;
			desiredVx = actor.vx * .85;
			desiredVz = actor.vz * .85;
			velBlendRate = 5;
			if (actor.attackTimer <= 0) {
				actor.attackState = "idle";
				actor.attackTimer = 0;
				desiredVx = 0;
				desiredVz = 0;
			}
		} else if (actor.id === activeHuntActorId) {
			desiredVx = actor.vx * .25;
			desiredVz = actor.vz * .25;
			velBlendRate = 10;
		} else if (isAggressiveHostile) {
			const distToCamp = Math.hypot(actor.x - camp.CX, actor.z - camp.CZ);
			const playerSafe = (actor.category === "night_predator" || isMaskedStalker) && (protectedByCamp || hasFireSpear && nearCampfire) || torchActive;
			if ((actor.category === "night_predator" || isMaskedStalker) && fireLit && distToCamp < wardRadius + 1.8) {
				const awayAngle = Math.atan2(actor.z - camp.CZ, actor.x - camp.CX);
				desiredVx = Math.cos(awayAngle) * spec.speed;
				desiredVz = Math.sin(awayAngle) * spec.speed;
			} else if (distToPlayer < 21 && !playerSafe) {
				predatorNearby = true;
				if (distToPlayer <= 2.05 && actor.attackCooldown <= 0) {
					actor.attackState = "windup";
					actor.attackTimer = isMaskedStalker ? .42 : .35;
					actor.attackTargetX = playerX;
					actor.attackTargetZ = playerZ;
					desiredVx = 0;
					desiredVz = 0;
					velBlendRate = 18;
					actor.yaw = Math.atan2(playerX - actor.x, playerZ - actor.z);
				} else if (distToPlayer <= 2.05) {
					desiredVx = 0;
					desiredVz = 0;
					velBlendRate = 12;
					actor.yaw = Math.atan2(playerX - actor.x, playerZ - actor.z);
				} else {
					const chaseAngle = Math.atan2(playerZ - actor.z, playerX - actor.x);
					const chaseMult = bloodMoonActive ? 1.22 : 1.05;
					desiredVx = Math.cos(chaseAngle) * spec.speed * chaseMult;
					desiredVz = Math.sin(chaseAngle) * spec.speed * chaseMult;
					velBlendRate = 8.5;
				}
			} else if (actor.decisionTimer <= 0) {
				actor.enraged = false;
				actor.decisionTimer = 1.6 + Math.abs(Math.sin(actor.phase)) * 2.2;
				const toHome = Math.atan2(actor.homeZ - actor.z, actor.homeX - actor.x);
				const wobble = (Math.sin(actor.phase * 1.7) - .5) * 2.4;
				const angle = Math.hypot(actor.x - actor.homeX, actor.z - actor.homeZ) > actor.roamRadius ? toHome : toHome + wobble;
				const roamPace = isMaskedStalker && actor.stealthHidden ? .36 : .65;
				desiredVx = Math.cos(angle) * spec.speed * roamPace;
				desiredVz = Math.sin(angle) * spec.speed * roamPace;
			}
		} else if (spec.flying) {
			const orbitDir = actorIdx % 2 === 0 ? 1 : -1;
			const dxHome = actor.x - actor.homeX;
			const dzHome = actor.z - actor.homeZ;
			const distHome = Math.max(.25, Math.hypot(dxHome, dzHome));
			const desiredOrbitR = spec.id === "butterfly" ? 3.6 : actor.roamRadius * 1.25;
			const tangentAngle = Math.atan2(dzHome, dxHome) + orbitDir * (Math.PI * .5);
			const radialPull = Math.max(-.85, Math.min(.85, (distHome - desiredOrbitR) / desiredOrbitR * .65));
			const waveMeander = Math.sin(actor.phase * .26 + actorIdx * 1.3) * .34;
			let flightAngle = tangentAngle + orbitDir * radialPull + waveMeander;
			const islandFrac = Math.hypot(actor.x / CONFIG.WORLD.ISLAND_RX, actor.z / CONFIG.WORLD.ISLAND_RZ);
			if (islandFrac > .88) {
				let aDiff = Math.atan2(-actor.z, -actor.x) - flightAngle;
				while (aDiff > Math.PI) aDiff -= Math.PI * 2;
				while (aDiff < -Math.PI) aDiff += Math.PI * 2;
				flightAngle += aDiff * Math.min(1, (islandFrac - .88) * 5);
			}
			const flySpeed = spec.speed * (spec.id === "butterfly" ? .82 + Math.sin(actor.phase * .7) * .16 : .96 + Math.sin(actor.phase * .38 + actorIdx) * .22);
			desiredVx = Math.cos(flightAngle) * flySpeed;
			desiredVz = Math.sin(flightAngle) * flySpeed;
			velBlendRate = spec.id === "butterfly" ? 4.8 : 2.9;
		} else if ((actor.speciesId === "rabbit" || actor.speciesId === "deer" || actor.speciesId === "squirrel") && distToPlayer < 4.2 && distToPlayer > 1.2) {
			const fleeAngle = Math.atan2(actor.z - playerZ, actor.x - playerX);
			desiredVx = Math.cos(fleeAngle) * spec.speed * 1.05;
			desiredVz = Math.sin(fleeAngle) * spec.speed * 1.05;
			velBlendRate = 9;
			actor.pauseTimer = 0;
			actor.decisionTimer = .7;
		} else if ((actor.pauseTimer ?? 0) > 0) {
			actor.pauseTimer = Math.max(0, (actor.pauseTimer ?? 0) - dt);
			desiredVx = 0;
			desiredVz = 0;
			velBlendRate = 5.5;
		} else if (actor.decisionTimer <= 0) {
			const pauseRoll = Math.abs(Math.sin(actor.phase * 3.17));
			if (!spec.aquatic && pauseRoll > .72) {
				actor.pauseTimer = 1 + pauseRoll * 1.2;
				actor.decisionTimer = actor.pauseTimer + .5;
				desiredVx = 0;
				desiredVz = 0;
			} else {
				actor.decisionTimer = 1.4 + Math.abs(Math.cos(actor.phase)) * 2.6;
				const angle = Math.hypot(actor.x - actor.homeX, actor.z - actor.homeZ) > actor.roamRadius ? Math.atan2(actor.homeZ - actor.z, actor.homeX - actor.x) : actor.yaw + Math.sin(actor.phase * 2.3) * 1.75;
				const roamScale = spec.aquatic ? .85 : .7;
				desiredVx = Math.cos(angle) * spec.speed * roamScale;
				desiredVz = Math.sin(angle) * spec.speed * roamScale;
			}
		}
		const blend = 1 - Math.exp(-velBlendRate * dt);
		actor.vx += (desiredVx - actor.vx) * blend;
		actor.vz += (desiredVz - actor.vz) * blend;
		const nextX = actor.x + actor.vx * dt;
		const nextZ = actor.z + actor.vz * dt;
		const nextH = groundHeightAt(nextX, nextZ, world);
		if (isActorPositionValidForHabitat(spec, nextX, nextZ, world)) {
			actor.x = nextX;
			actor.z = nextZ;
			if (spec.flying) {
				const prevY = actor.y;
				const targetFlyY = getFlyingTargetY(spec, nextH, actor.phase, actor.attackState, actor.attackTimer);
				actor.y += (targetFlyY - actor.y) * Math.min(1, dt * 3.8);
				const vyRate = (actor.y - prevY) / Math.max(.01, dt * Math.max(.8, speedMag));
				const targetPitch = Math.max(-.48, Math.min(.48, -vyRate * .75));
				actor.flyPitch = (actor.flyPitch ?? 0) + (targetPitch - (actor.flyPitch ?? 0)) * Math.min(1, dt * 6.5);
			} else {
				actor.y = spec.aquatic ? .02 : nextH;
				actor.flyPitch = 0;
			}
		} else if (!isActorPositionValidForHabitat(spec, actor.x, actor.z, world)) {
			const hdx = actor.homeX - actor.x;
			const hdz = actor.homeZ - actor.z;
			const hDist = Math.max(.05, Math.hypot(hdx, hdz));
			actor.vx = hdx / hDist * Math.max(1.2, spec.speed);
			actor.vz = hdz / hDist * Math.max(1.2, spec.speed);
			actor.x += actor.vx * dt;
			actor.z += actor.vz * dt;
			actor.decisionTimer = .25;
		} else {
			actor.vx = -actor.vx;
			actor.vz = -actor.vz;
			actor.decisionTimer = .25;
		}
		if (Math.hypot(actor.vx, actor.vz) > .06) {
			let diff = Math.atan2(actor.vx, actor.vz) - actor.yaw;
			while (diff > Math.PI) diff -= Math.PI * 2;
			while (diff < -Math.PI) diff += Math.PI * 2;
			const turnRate = spec.flying ? 4.8 : spec.aquatic ? 7.5 : 9;
			actor.yaw += diff * Math.min(1, dt * turnRate);
			const targetBank = spec.flying ? Math.max(-.62, Math.min(.62, diff * 1.35)) : Math.max(-.45, Math.min(.45, diff * .65));
			actor.turnBank = (actor.turnBank ?? 0) + (targetBank - (actor.turnBank ?? 0)) * Math.min(1, dt * 6.5);
		} else actor.turnBank = (actor.turnBank ?? 0) * Math.max(0, 1 - dt * 8);
	}
	return {
		discoveredNew,
		predatorNearby,
		ambushEnergyLoss,
		predatorStrikes
	};
}
// src/game/survival.ts
function getDayPhase(timeOfDay) {
	const t = (timeOfDay % 1 + 1) % 1;
	const { DAWN_START, DAY_START, DUSK_START, NIGHT_START } = CONFIG.DAY_NIGHT;
	if (t >= NIGHT_START || t < DAWN_START) return "night";
	if (t < DAY_START) return "dawn";
	if (t < DUSK_START) return "day";
	return "dusk";
}
function mapPropToHarvestConfig(prop) {
	if (prop.kind === "palm" || prop.kind === "jungle" || prop.kind === "pine" || prop.kind === "banyan" || prop.kind === "willow" || prop.kind === "baobab" || prop.kind === "bamboo" || prop.kind === "mangrove" || prop.kind === "maple") return {
		kind: "wood",
		propKind: prop.kind,
		range: CONFIG.SURVIVAL.HARVEST_RANGE_TREE + (prop.scale - 1) * .35,
		duration: CONFIG.SURVIVAL.HARVEST_DURATION_TREE,
		energyCost: CONFIG.SURVIVAL.HARVEST_ENERGY_COST_TREE,
		regrowDuration: CONFIG.SURVIVAL.REGROW_TREE_SEC
	};
	if (prop.kind === "banana") return {
		kind: "banana",
		propKind: "banana",
		range: CONFIG.SURVIVAL.HARVEST_RANGE_BANANA + (prop.scale - 1) * .25,
		duration: CONFIG.SURVIVAL.HARVEST_DURATION_BANANA,
		energyCost: CONFIG.SURVIVAL.HARVEST_ENERGY_COST_BANANA,
		regrowDuration: CONFIG.SURVIVAL.REGROW_BANANA_SEC
	};
	if (prop.kind === "bush") return {
		kind: "berries",
		propKind: prop.kind,
		range: CONFIG.SURVIVAL.HARVEST_RANGE_BUSH + (prop.scale - 1) * .25,
		duration: CONFIG.SURVIVAL.HARVEST_DURATION_BUSH,
		energyCost: CONFIG.SURVIVAL.HARVEST_ENERGY_COST_BUSH,
		regrowDuration: CONFIG.SURVIVAL.REGROW_BUSH_SEC
	};
	if (prop.kind === "shell") return {
		kind: "shell",
		propKind: prop.kind,
		range: CONFIG.SURVIVAL.HARVEST_RANGE_SHELL,
		duration: CONFIG.SURVIVAL.HARVEST_DURATION_SHELL,
		energyCost: .2,
		regrowDuration: CONFIG.SURVIVAL.REGROW_SHELL_SEC
	};
	return null;
}
function mapFishingSpotToNode(spot) {
	return {
		id: spot.id,
		kind: "fish",
		propKind: "fishing",
		x: spot.x,
		y: spot.y,
		z: spot.z,
		waterX: spot.waterX,
		waterZ: spot.waterZ,
		waterAngle: spot.waterAngle,
		range: CONFIG.SURVIVAL.HARVEST_RANGE_FISHING,
		duration: CONFIG.SURVIVAL.HARVEST_DURATION_FISHING,
		energyCost: CONFIG.SURVIVAL.HARVEST_ENERGY_COST_FISHING,
		regrowDuration: CONFIG.SURVIVAL.REGROW_FISHING_SEC,
		cooldownRemaining: 0
	};
}
function createHarvestNodesFromWorld(world) {
	const nodes = [];
	for (const prop of world.props) {
		const cfg = mapPropToHarvestConfig(prop);
		if (!cfg) continue;
		nodes.push({
			id: prop.id,
			x: prop.x,
			y: prop.y,
			z: prop.z,
			cooldownRemaining: 0,
			...cfg
		});
	}
	for (const spot of world.fishingSpots) nodes.push(mapFishingSpotToNode(spot));
	return nodes;
}
function recomputeMaxEnergy(state) {
	const lvlBonus = Math.max(0, (state.playerLevel ?? 1) - 1) * 5;
	return CONFIG.PLAYER.MAX_ENERGY + state.skills.pyromancer * 20 + lvlBonus;
}
function recomputeBackpackCapacity(state) {
	const base = state.buildings.rack ? CONFIG.PLAYER.UPGRADED_BACKPACK_CAPACITY : CONFIG.PLAYER.BACKPACK_CAPACITY;
	const lvlBonus = Math.floor(Math.max(0, (state.playerLevel ?? 1) - 1) / 2);
	return base + state.skills.backpacker * 4 + lvlBonus;
}
function getWeaponXpThreshold(level) {
	const thresholds = CONFIG.SURVIVAL.WEAPON_XP_PER_LEVEL;
	return thresholds[Math.max(0, Math.min(thresholds.length - 1, level))];
}
function getPlayerXpThreshold(level) {
	const thresholds = CONFIG.PLAYER.LEVEL_XP_THRESHOLDS;
	return thresholds[Math.max(0, Math.min(thresholds.length - 1, level))];
}
function awardXp(state, baseAmount) {
	const fireXpMult = state.fireLevel >= 7 ? 1.75 : state.fireLevel >= 4 ? 1.5 : 1;
	const gained = Math.round(baseAmount * fireXpMult);
	state.xp += gained;
	state.playerXp += gained;
	const threshold = CONFIG.SURVIVAL.XP_PER_SKILL_POINT;
	while (state.xp >= threshold) {
		state.xp -= threshold;
		state.skillPoints += 1;
	}
	let leveledUpTo;
	while (state.playerLevel < CONFIG.PLAYER.MAX_LEVEL && state.playerXp >= getPlayerXpThreshold(state.playerLevel)) {
		state.playerLevel += 1;
		leveledUpTo = state.playerLevel;
		state.skillPoints += 1;
		state.coins += 6;
		state.maxEnergy = recomputeMaxEnergy(state);
		state.backpackCapacity = recomputeBackpackCapacity(state);
		state.energy = Math.min(state.maxEnergy, state.energy + 20);
	}
	state.playerXpToNext = state.playerLevel >= CONFIG.PLAYER.MAX_LEVEL ? getPlayerXpThreshold(CONFIG.PLAYER.MAX_LEVEL - 1) : getPlayerXpThreshold(state.playerLevel);
	return leveledUpTo;
}
function awardWeaponXp(state, weaponId, amount) {
	if (!state.unlockedWeapons[weaponId] || amount <= 0) return null;
	const maxLvl = CONFIG.SURVIVAL.MAX_WEAPON_LEVEL;
	if (state.weaponLevels[weaponId] >= maxLvl) return null;
	state.weaponXp[weaponId] += amount;
	let newLevel = null;
	while (state.weaponLevels[weaponId] < maxLvl && state.weaponXp[weaponId] >= getWeaponXpThreshold(state.weaponLevels[weaponId])) {
		state.weaponLevels[weaponId] += 1;
		newLevel = state.weaponLevels[weaponId];
	}
	return newLevel ? {
		weaponId,
		newLevel
	} : null;
}
function createSurvivalState(world, initialTimeOfDay = .38) {
	const normalizedT = (initialTimeOfDay % 1 + 1) % 1;
	const phase = getDayPhase(normalizedT);
	return {
		carried: {
			wood: 0,
			fish: 0,
			berries: 0,
			shell: 0,
			banana: 0,
			meat: 0
		},
		carriedStack: [],
		stashed: {
			wood: 0,
			shell: 0
		},
		cookedFish: 0,
		roastedBanana: 0,
		cookedMeat: 0,
		huntedCount: 0,
		coins: 0,
		energy: CONFIG.PLAYER.MAX_ENERGY,
		maxEnergy: CONFIG.PLAYER.MAX_ENERGY,
		hunger: CONFIG.PLAYER.MAX_HUNGER,
		maxHunger: CONFIG.PLAYER.MAX_HUNGER,
		backpackCapacity: CONFIG.PLAYER.BACKPACK_CAPACITY,
		hasSpear: false,
		hasFireSpear: false,
		equippedWeapon: "axe",
		unlockedWeapons: {
			axe: true,
			spear: false,
			bow: false,
			hammer: false
		},
		weaponLevels: {
			axe: 1,
			spear: 1,
			bow: 1,
			hammer: 1
		},
		weaponXp: {
			axe: 0,
			spear: 0,
			bow: 0,
			hammer: 0
		},
		fireLit: false,
		fireLevel: 0,
		fireStokedCount: 0,
		venomTimer: 0,
		antidotes: 1,
		shellArmorCharges: 0,
		elixirTimer: 0,
		torchTimer: 0,
		baitCharges: 0,
		xp: 0,
		playerLevel: 1,
		playerXp: 0,
		playerXpToNext: CONFIG.PLAYER.LEVEL_XP_THRESHOLDS[1],
		skillPoints: 1,
		skills: {
			lumberjack: 0,
			backpacker: 0,
			pathfinder: 0,
			angler: 0,
			pyromancer: 0
		},
		timeOfDay: normalizedT,
		dayCount: 1,
		phase,
		isNight: phase === "night",
		weather: "clear",
		weatherTimer: 22,
		weatherTick: 0,
		groundWetness: 0,
		season: "summer",
		seasonMix: 0,
		isSwimming: false,
		gameOutcome: "playing",
		activeEvent: "none",
		eventPhase: "idle",
		eventTimer: 0,
		nextEventTimer: 44,
		eventTick: 0,
		seaLevelOffset: 0,
		boatVoyageCooldown: 0,
		nodes: createHarvestNodesFromWorld(world),
		buildPads: world.buildPads.map((p) => ({ ...p })),
		landmarkSites: world.landmarkSites.map((l) => ({ ...l })),
		secretSpots: world.secretSpots ? world.secretSpots.map((s) => ({ ...s })) : [],
		discoveredSecrets: [],
		mysterySpots: world.mysterySpots ? world.mysterySpots.map((m) => ({ ...m })) : [],
		discoveredMysteries: [],
		ancientBoneSites: world.ancientBoneSites ? world.ancientBoneSites.map((b) => ({ ...b })) : [],
		inspectedBones: [],
		templeUnlocked: false,
		templeRelicClaimed: false,
		templeDoorProgress: 0,
		wreckSite: world.wreckSite ? { ...world.wreckSite } : null,
		wreckLooted: false,
		disasterChallenge: null,
		landmarkCooldowns: {
			ruins: 0,
			volcano: 0,
			mushroom: 0,
			shipwreck: 0,
			spring: 0
		},
		landmarkSpecialCooldowns: {
			ruins: 0,
			volcano: 0,
			mushroom: 0,
			shipwreck: 0,
			spring: 0
		},
		buildings: {
			shelter: false,
			rack: false,
			pier: false,
			boat: false
		},
		buildProgress: {
			shelter: 0,
			rack: 0,
			pier: 0,
			boat: 0
		},
		wildlife: createWildlifeState(world, world.seed),
		focusedTarget: null,
		interactTriggerQueued: false,
		queuedTargetInteract: null,
		rangedShotTarget: null,
		hazardImpacts: [],
		lavaPools: [],
		hazardSpawnTimer: 1.4,
		tsunamiDamageTimer: 0,
		autoFishIdleTimer: 0,
		autoFishCooldown: 0,
		activeNodeId: null,
		activeHuntActorId: null,
		activeBuildId: null,
		activeAction: "idle",
		actionTargetX: 0,
		actionTargetZ: 0,
		harvestProgress: 0,
		huntProgress: 0,
		actionProgress: 0,
		cookProgress: 0,
		nearCampfire: false,
		backpackFullBlocked: false,
		lowEnergyBlocked: false,
		needSpearBlocked: false,
		needSpearHuntBlocked: false,
		predatorAlert: false,
		nearbyPad: null,
		nearbyLandmark: null,
		stashedTotalForCoin: 0,
		fireStokeAnimTimer: 0,
		hammerSlamCooldown: 0,
		meleeCombatCooldown: 0,
		postEventBreatherTimer: 0,
		combatSwingTimer: 0,
		wildlifeDifficulty: "normal"
	};
}
function setWildlifeDifficulty(state, difficulty) {
	state.wildlifeDifficulty = difficulty;
}
function getBackpackUsed(state) {
	return state.carried.wood + state.carried.fish + state.carried.berries + state.carried.shell + state.carried.banana + state.carried.meat;
}
function getPlayerSpeedScale(state) {
	if (state.energy <= 1) return CONFIG.SURVIVAL.EXHAUSTED_SPEED_SCALE;
	const skillBonus = 1 + state.skills.pathfinder * .12;
	const levelBonus = 1 + Math.max(0, (state.playerLevel ?? 1) - 1) * .025;
	const fireAuraBonus = state.fireLevel >= 6 ? 1.16 : state.fireLevel >= 3 ? 1.1 : 1;
	const elixirBonus = (state.elixirTimer ?? 0) > 0 ? 1.18 : 1;
	let weatherScale = 1;
	const resistance = state.skills.pathfinder * .3;
	if (state.weather === "rain") weatherScale = CONFIG.WEATHER.RAIN_SPEED_SCALE + (1 - CONFIG.WEATHER.RAIN_SPEED_SCALE) * resistance;
	else if (state.weather === "storm") weatherScale = CONFIG.WEATHER.STORM_SPEED_SCALE + (1 - CONFIG.WEATHER.STORM_SPEED_SCALE) * resistance;
	else if (state.weather === "fog") weatherScale = CONFIG.WEATHER.FOG_SPEED_SCALE + (1 - CONFIG.WEATHER.FOG_SPEED_SCALE) * resistance;
	const swimScale = state.isSwimming ? CONFIG.SURVIVAL.SWIM_SPEED_SCALE : 1;
	return skillBonus * levelBonus * fireAuraBonus * elixirBonus * weatherScale * swimScale;
}
function getFishingSpeedMultiplier(state) {
	let mult = 1 + state.skills.angler * .25;
	if (state.weather === "rain") mult *= CONFIG.WEATHER.RAIN_FISHING_SPEED_MULT;
	else if (state.weather === "storm") mult *= CONFIG.WEATHER.STORM_FISHING_SPEED_MULT;
	if (state.activeEvent === "fish_frenzy" && state.eventPhase === "active") mult *= 1.65;
	return mult;
}
function getFishingCatchChance(state, node) {
	if ((state.baitCharges ?? 0) > 0) return 1;
	let chance = .8;
	chance += state.skills.angler * .06;
	chance += Math.max(0, state.weaponLevels.spear - 1) * .04;
	if (state.weather === "rain" || state.weather === "storm") chance += .08;
	if (state.activeEvent === "fish_frenzy" && state.eventPhase === "active") chance += .12;
	if (node?.id === "fish-spot-0" && state.buildings.pier) chance += .07;
	return Math.max(.75, Math.min(.97, chance));
}
function removeFromStack(stack, kind, count) {
	let remaining = count;
	for (let i = stack.length - 1; i >= 0 && remaining > 0; i -= 1) if (stack[i] === kind) {
		stack.splice(i, 1);
		remaining -= 1;
	}
}
function spendWood(state, cost) {
	if (state.stashed.wood + state.carried.wood < cost) return false;
	let remaining = cost;
	const fromStash = Math.min(state.stashed.wood, remaining);
	state.stashed.wood -= fromStash;
	remaining -= fromStash;
	if (remaining > 0) {
		state.carried.wood = Math.max(0, state.carried.wood - remaining);
		removeFromStack(state.carriedStack, "wood", remaining);
	}
	return true;
}
function craftSpear(state) {
	if (state.hasSpear) return false;
	if (!spendWood(state, CONFIG.SURVIVAL.SPEAR_CRAFT_WOOD_COST)) return false;
	state.hasSpear = true;
	state.unlockedWeapons.spear = true;
	state.equippedWeapon = "spear";
	state.needSpearBlocked = false;
	state.needSpearHuntBlocked = false;
	awardXp(state, 10);
	return true;
}
function selectWeapon(state, weaponId) {
	if (!state.unlockedWeapons[weaponId]) return false;
	state.equippedWeapon = weaponId;
	return true;
}
function upgradeWeapon(state, weaponId) {
	if (!state.unlockedWeapons[weaponId]) return false;
	const current = state.weaponLevels[weaponId];
	if (current >= CONFIG.SURVIVAL.MAX_WEAPON_LEVEL) return false;
	if (state.skillPoints > 0) state.skillPoints -= 1;
	else if (!spendWood(state, CONFIG.SURVIVAL.WEAPON_UPGRADE_WOOD_COST)) return false;
	state.weaponLevels[weaponId] = current + 1;
	return true;
}
function lightCampfire(state) {
	if (!state.nearCampfire || state.fireLit) return false;
	if (!spendWood(state, CONFIG.SURVIVAL.FIRE_IGNITE_WOOD_COST)) return false;
	state.fireLit = true;
	state.fireLevel = Math.max(1, state.fireLevel);
	state.fireStokeAnimTimer = .8;
	state.energy = Math.min(state.maxEnergy, state.energy + 12);
	state.coins += 2;
	awardXp(state, 12);
	return true;
}
function stokeCampfire(state) {
	if (!state.nearCampfire || !state.fireLit) return false;
	if (state.fireLevel >= CONFIG.SURVIVAL.MAX_FIRE_LEVEL) return false;
	if (!spendWood(state, CONFIG.SURVIVAL.FIRE_FUEL_WOOD_COST)) return false;
	state.fireStokedCount += 1;
	state.fireLevel = Math.min(CONFIG.SURVIVAL.MAX_FIRE_LEVEL, state.fireLevel + 1);
	if (state.fireLevel >= 3) state.unlockedWeapons.bow = true;
	if (state.fireLevel >= 4) state.unlockedWeapons.hammer = true;
	state.energy = Math.min(state.maxEnergy, state.energy + 18);
	state.fireStokeAnimTimer = .65;
	state.coins += 2;
	awardXp(state, 14);
	return true;
}
function useAntidote(state) {
	if (state.venomTimer <= 0 || state.antidotes <= 0) return false;
	state.antidotes -= 1;
	state.venomTimer = 0;
	state.energy = Math.min(state.maxEnergy, state.energy + 10);
	return true;
}
function spendCarriedItem(state, kind, count) {
	if (state.carried[kind] < count) return false;
	state.carried[kind] -= count;
	removeFromStack(state.carriedStack, kind, count);
	return true;
}
function craftWorkshopItem(state, recipeId) {
	if (recipeId === "antidote") {
		if (state.carried.berries >= 2 && state.coins >= 2) {
			spendCarriedItem(state, "berries", 2);
			state.coins -= 2;
		} else if (state.coins >= 5) state.coins -= 5;
		else return {
			crafted: false,
			notice: "برای پادزهر به ۲ توت + ۲ سکه (یا ۵ سکه) نیاز دارید"
		};
		state.antidotes += 1;
		awardXp(state, 8);
		return {
			crafted: true,
			notice: "پادزهر زهر مار ساخته شد (+۱ پادزهر)"
		};
	}
	if (recipeId === "elixir") {
		if (state.carried.banana < 1 || state.carried.berries < 2) return {
			crafted: false,
			notice: "برای معجون چابکی به ۱ موز و ۲ توت نیاز دارید"
		};
		spendCarriedItem(state, "banana", 1);
		spendCarriedItem(state, "berries", 2);
		state.elixirTimer = Math.max(state.elixirTimer, 24);
		state.energy = Math.min(state.maxEnergy, state.energy + 15);
		awardXp(state, 10);
		return {
			crafted: true,
			notice: "معجون چابکی نوشیده شد! سرعت +۱۸٪ و بازیابی انرژی"
		};
	}
	if (recipeId === "shell_armor") {
		if (!spendShells(state, 3)) return {
			crafted: false,
			notice: "برای طلسم صدف به ۳ صدف نیاز دارید"
		};
		state.shellArmorCharges += 2;
		awardXp(state, 10);
		return {
			crafted: true,
			notice: "طلسم دفاعی صدف فعال شد (+۲ محافظ ضربه)"
		};
	}
	if (recipeId === "golden_bait") {
		if (state.carried.fish < 1 || state.carried.berries < 1) return {
			crafted: false,
			notice: "برای طعمه طلایی به ۱ ماهی خام و ۱ توت نیاز دارید"
		};
		spendCarriedItem(state, "fish", 1);
		spendCarriedItem(state, "berries", 1);
		state.baitCharges += 3;
		awardXp(state, 10);
		return {
			crafted: true,
			notice: "طعمه طلایی آماده شد (+۳ صید ۱۰۰٪ و ماهی اضافه)"
		};
	}
	if (recipeId === "ward_torch") {
		if (state.coins < 2 || state.stashed.wood + state.carried.wood < 2) return {
			crafted: false,
			notice: "برای مشعل محافظ به ۲ چوب و ۲ سکه نیاز دارید"
		};
		spendWood(state, 2);
		state.coins -= 2;
		state.torchTimer = Math.max(state.torchTimer, 38);
		awardXp(state, 10);
		return {
			crafted: true,
			notice: "مشعل محافظ روشن شد! مارها و شکارچیان شب دور می‌مانند"
		};
	}
	if (recipeId === "supply_pack") {
		if (state.coins < 10) return {
			crafted: false,
			notice: "برای بسته انرژی به ۱۰ سکه نیاز دارید"
		};
		state.coins -= 10;
		state.energy = Math.min(state.maxEnergy, state.energy + 45);
		state.hunger = Math.min(state.maxHunger, state.hunger + 30);
		state.lowEnergyBlocked = false;
		return {
			crafted: true,
			notice: "بسته تدارکات کمپ باز شد (+۴۵ انرژی و +۳۰ سیری)"
		};
	}
	if (state.coins < 12) return {
		crafted: false,
		notice: "برای تومار تجربه به ۱۲ سکه نیاز دارید"
	};
	state.coins -= 12;
	awardXp(state, 24);
	awardWeaponXp(state, state.equippedWeapon, 15);
	return {
		crafted: true,
		notice: "تومار تجربه خوانده شد! (+۲۴ تجربه و +۱۵ مهارت سلاح)"
	};
}
function salvagePlaneWreck(state, playerX, playerZ) {
	if (state.wreckLooted || !state.wreckSite) return {
		salvaged: false,
		notice: "تجهیزات لاشه هواپیما قبلاً جمع‌آوری شده است"
	};
	if (playerX !== void 0 && playerZ !== void 0 && Math.hypot(playerX - state.wreckSite.x, playerZ - state.wreckSite.z) > CONFIG.SURVIVAL.HARVEST_RANGE_WRECK + .8) return {
		salvaged: false,
		notice: "برای جست‌وجو به لاشه هواپیما نزدیک‌تر شوید"
	};
	state.wreckLooted = true;
	const freeSlots = Math.max(0, state.backpackCapacity - getBackpackUsed(state));
	const toCarry = Math.min(3, freeSlots);
	const toStash = 3 - toCarry;
	if (toCarry > 0) {
		state.carried.wood += toCarry;
		for (let i = 0; i < toCarry; i += 1) state.carriedStack.push("wood");
	}
	if (toStash > 0) state.stashed.wood += toStash;
	state.coins += 8;
	state.antidotes += 1;
	awardXp(state, 18);
	return {
		salvaged: true,
		notice: "جعبه‌سیاه و تدارکات هواپیما پیدا شد! (+۳ چوب، +۸ سکه و ۱ پادزهر)"
	};
}
function inspectAncientBones(state, boneId, playerX, playerZ) {
	const bone = state.ancientBoneSites.find((b) => b.id === boneId);
	if (!bone) return {
		inspected: false,
		notice: "محراب استخوان پیدا نشد"
	};
	if (state.inspectedBones.includes(boneId)) return {
		inspected: false,
		bone,
		notice: bone.loreFa
	};
	if (playerX !== void 0 && playerZ !== void 0 && Math.hypot(playerX - bone.x, playerZ - bone.z) > CONFIG.SURVIVAL.HARVEST_RANGE_BONE + .6) return {
		inspected: false,
		bone,
		notice: "به استخوان‌های باستانی نزدیک‌تر شوید"
	};
	state.inspectedBones.push(boneId);
	state.coins += 5;
	if (state.inspectedBones.length === 1 || boneId === "bone-jungle-trail") state.antidotes += 1;
	awardXp(state, 12);
	return {
		inspected: true,
		bone,
		notice: `${bone.nameFa}: ${bone.loreFa} (+۵ سکه و تجربه)`
	};
}
function openBuriedTempleDoor(state, playerX, playerZ) {
	if (state.templeRelicClaimed) return {
		opened: false,
		lockedReason: "already_claimed",
		notice: "گنجینه و آیتم مخفی معبد سنگی قبلاً دریافت شده است"
	};
	const templeX = CONFIG.ISLAND.SHIPWRECK.HULL_CX;
	const templeZ = CONFIG.ISLAND.SHIPWRECK.HULL_CZ;
	if (playerX !== void 0 && playerZ !== void 0 && Math.hypot(playerX - templeX, playerZ - templeZ) > CONFIG.SURVIVAL.HARVEST_RANGE_TEMPLE + .85) return {
		opened: false,
		lockedReason: "too_far",
		notice: "به درب معبد سنگی نیمه‌مدفون نزدیک‌تر شوید"
	};
	const requiredBones = Math.max(1, state.ancientBoneSites.length);
	const collectedBones = state.inspectedBones.length;
	if (collectedBones < requiredBones) return {
		opened: false,
		lockedReason: "need_bones",
		notice: `درب معبد سنگی قفل است! ابتدا استخوان‌های باستانی جزیره را جمع کن (${collectedBones} از ${requiredBones})`
	};
	state.templeUnlocked = true;
	state.templeRelicClaimed = true;
	state.templeDoorProgress = 1;
	state.coins += 40;
	state.skillPoints += 2;
	state.hasSpear = true;
	state.hasFireSpear = true;
	state.unlockedWeapons.spear = true;
	state.unlockedWeapons.bow = true;
	state.unlockedWeapons.hammer = true;
	state.antidotes += 2;
	state.shellArmorCharges += 3;
	state.elixirTimer = Math.max(state.elixirTimer, 40);
	state.energy = state.maxEnergy;
	state.hunger = state.maxHunger;
	awardXp(state, 55);
	return {
		opened: true,
		notice: "درب معبد سنگی گشوده شد! آیتم مخفی باستانی (تاج خورشید، نیزه آتشین و +۴۰ سکه) دریافت شد!"
	};
}
function upgradeSkill(state, skillId) {
	const spec = CONFIG.SKILL_TREE.find((s) => s.id === skillId);
	if (!spec) return false;
	const currentLvl = state.skills[skillId];
	if (currentLvl >= spec.maxLevel) return false;
	if (state.skillPoints > 0) state.skillPoints -= 1;
	else if (!spendWood(state, spec.woodCost)) return false;
	state.skills[skillId] = currentLvl + 1;
	state.maxEnergy = recomputeMaxEnergy(state);
	state.backpackCapacity = recomputeBackpackCapacity(state);
	if (skillId === "pyromancer") state.energy = Math.min(state.maxEnergy, state.energy + 20);
	return true;
}
function requestPlayerInteract(state) {
	state.interactTriggerQueued = true;
}
function requestTargetInteract(state, kind, id) {
	state.queuedTargetInteract = {
		kind,
		id
	};
}
function requestBowShotAt(state, x, z, actorId) {
	state.rangedShotTarget = {
		x,
		z,
		actorId
	};
}
function openSecretSpot(state, secretId, playerX, playerZ, randomFn = Math.random) {
	if (state.discoveredSecrets.includes(secretId)) return {
		opened: false,
		reason: "already_opened"
	};
	const secret = state.secretSpots.find((s) => s.id === secretId);
	if (!secret) return {
		opened: false,
		reason: "not_found"
	};
	if (playerX !== void 0 && playerZ !== void 0 && Math.hypot(playerX - secret.x, playerZ - secret.z) > CONFIG.SURVIVAL.HARVEST_RANGE_SECRET + .55) return {
		opened: false,
		reason: "too_far"
	};
	state.discoveredSecrets.push(secret.id);
	const roll = randomFn();
	if (secret.id !== "waterfall_grotto" && roll < .32) {
		let rawDmg = secret.id === "volcano_alcove" ? 22 : 18;
		if (state.shellArmorCharges > 0) {
			rawDmg = Math.ceil(rawDmg * .5);
			state.shellArmorCharges -= 1;
		}
		state.energy = Math.max(0, state.energy - rawDmg);
		if (secret.id === "ruins_crypt" || secret.id === "mushroom_hollow") state.venomTimer = Math.max(state.venomTimer, 5);
		const scrapCoins = roll < .18 ? 6 : 0;
		if (scrapCoins > 0) state.coins += scrapCoins;
		awardXp(state, 12);
		if (state.energy <= 0) state.gameOutcome = "defeat";
		const dmgFa = toPersianDigits(rawDmg);
		const notice = scrapCoins > 0 ? `تله پنهان در ${secret.nameFa}! -${dmgFa} انرژی کم شد (اما ${toPersianDigits(scrapCoins)} سکه افتاد)` : `تله نفرین‌شده در ${secret.nameFa}! -${dmgFa} انرژی از دست دادی!`;
		return {
			opened: true,
			secret,
			isTrap: true,
			energyDelta: -rawDmg,
			coinsDelta: scrapCoins,
			notice
		};
	}
	state.coins += 15;
	state.skillPoints += 1;
	state.energy = Math.min(state.maxEnergy, state.energy + 25);
	awardXp(state, 30);
	return {
		opened: true,
		secret,
		isTrap: false,
		energyDelta: 25,
		coinsDelta: 15,
		notice: `گنج مخفی کشف شد: ${secret.nameFa} (+۱۵ سکه و +۲۵ انرژی)`
	};
}
function inspectMysterySpot(state, mysteryId, playerX, playerZ, randomFn) {
	if (state.discoveredMysteries.includes(mysteryId)) return {
		opened: false,
		reason: "already_opened"
	};
	const mystery = state.mysterySpots.find((m) => m.id === mysteryId);
	if (!mystery) return {
		opened: false,
		reason: "not_found"
	};
	if (playerX !== void 0 && playerZ !== void 0 && Math.hypot(playerX - mystery.x, playerZ - mystery.z) > CONFIG.SURVIVAL.HARVEST_RANGE_MYSTERY + .55) return {
		opened: false,
		reason: "too_far"
	};
	state.discoveredMysteries.push(mystery.id);
	if ((randomFn ? randomFn() : (mystery.trapRoll + Math.random()) * .5) < .38) {
		let dmg = mystery.kind === "cursed_casket" ? 26 : mystery.kind === "unstable_crystal" ? 20 : mystery.kind === "mystery_urn" ? 18 : 15;
		if (state.shellArmorCharges > 0) {
			dmg = Math.ceil(dmg * .5);
			state.shellArmorCharges -= 1;
		}
		state.energy = Math.max(0, state.energy - dmg);
		let poisonedSec;
		if (mystery.kind === "glowing_shroom" || mystery.kind === "mystery_urn") {
			poisonedSec = 5;
			state.venomTimer = Math.max(state.venomTimer, poisonedSec);
		}
		awardXp(state, 10);
		if (state.energy <= 0) state.gameOutcome = "defeat";
		const dmgFa = toPersianDigits(dmg);
		const harmMessages = {
			glowing_shroom: `اسپور سمی قارچ پخش شد! -${dmgFa} انرژی و مسمومیت!`,
			ancient_totem: `توتم باستانی خشمگین شد و صاعقه زد! -${dmgFa} انرژی!`,
			message_bottle: `در بطری یک عروس دریایی گزنده بود! -${dmgFa} انرژی!`,
			mystery_urn: `مار پنهان در کوزه نیش زد! -${dmgFa} انرژی و سم!`,
			unstable_crystal: `کریستال منفجر شد! موج گرما -${dmgFa} انرژی کم کرد!`,
			shadow_pool: `آب سرد سایه جانت را مکید! -${dmgFa} انرژی!`,
			cursed_casket: `نفرین صندوقچه مرموز فعال شد! -${dmgFa} انرژی!`
		};
		return {
			opened: true,
			mystery,
			isHarmful: true,
			energyDelta: -dmg,
			coinsDelta: 0,
			poisonedSec,
			notice: harmMessages[mystery.kind]
		};
	}
	let coins = 12;
	let energyGain = 15;
	let notice = "";
	if (mystery.kind === "glowing_shroom") {
		energyGain = 24;
		state.elixirTimer = Math.max(state.elixirTimer, 16);
		notice = "قارچ جادویی انرژی‌ات را پر کرد (+۲۴ انرژی و چابکی)!";
	} else if (mystery.kind === "ancient_totem") {
		coins = 18;
		energyGain = 15;
		state.skillPoints += 1;
		notice = "توتم باستانی تو را برکت داد (+۱۸ سکه و +۱۵ انرژی)!";
	} else if (mystery.kind === "message_bottle") {
		coins = 14;
		state.stashed.shell += 2;
		notice = "نقشه گنج در بطری! (+۱۴ سکه و +۲ صدف در کمپ)";
	} else if (mystery.kind === "mystery_urn") {
		coins = 12;
		state.antidotes += 1;
		notice = "در کوزه سکه‌های قدیمی و یک پادزهر پیدا شد (+۱۲ سکه و +۱ پادزهر)!";
	} else if (mystery.kind === "unstable_crystal") {
		coins = 14;
		awardWeaponXp(state, state.equippedWeapon, 22);
		notice = "انرژی کریستال سلاح را تقویت کرد (+۲۲ تجربه سلاح و +۱۴ سکه)!";
	} else if (mystery.kind === "shadow_pool") {
		coins = 10;
		energyGain = 28;
		state.venomTimer = 0;
		notice = "آب زلال پنهان خستگی و سم را شست (+۲۸ انرژی و +۱۰ سکه)!";
	} else {
		coins = 24;
		state.skillPoints += 1;
		notice = "گنج نایاب دزدان دریایی! (+۲۴ سکه و +۱۵ انرژی)";
	}
	state.coins += coins;
	state.energy = Math.min(state.maxEnergy, state.energy + energyGain);
	awardXp(state, 20);
	return {
		opened: true,
		mystery,
		isHarmful: false,
		energyDelta: energyGain,
		coinsDelta: coins,
		notice
	};
}
function getBoatBuildLock(state) {
	const missingStructures = [];
	if (!state.buildings.shelter) missingStructures.push("پناهگاه");
	if (!state.buildings.rack) missingStructures.push("قفسه کوله");
	if (!state.buildings.pier) missingStructures.push("اسکله");
	if (missingStructures.length > 0) return {
		blockedReason: "need_camp_buildings",
		reasonFa: `کشتی نجات (ابتدا ${missingStructures.join("، ")} را بساز)`
	};
	if (!state.templeRelicClaimed) return {
		blockedReason: "need_temple_relic",
		reasonFa: "کشتی نجات (ابتدا ۴ استخوان و معبد مدفون را باز کن)"
	};
	const minFire = CONFIG.SURVIVAL.BOAT_MIN_FIRE_LEVEL;
	if (!state.fireLit || state.fireLevel < minFire) return {
		blockedReason: "need_fire_level",
		reasonFa: `کشتی نجات (نیاز به آتش سطح ${toPersianDigits(minFire)})`
	};
	const minPlayer = CONFIG.SURVIVAL.VICTORY_MIN_LEVEL;
	if (state.playerLevel < minPlayer) return {
		blockedReason: "need_player_level",
		reasonFa: `کشتی نجات (نیاز به سطح ${toPersianDigits(minPlayer)} شخصیت)`
	};
	const cost = CONFIG.SURVIVAL.BUILD_COSTS.boat;
	const totalWood = state.stashed.wood + state.carried.wood;
	if (totalWood < cost) return {
		blockedReason: "need_wood",
		reasonFa: `کشتی چوبی نجات (${toPersianDigits(totalWood)}/${toPersianDigits(cost)} چوب)`
	};
	return {};
}
function isBoatVictoryReady(state) {
	return state.buildings.boat && state.buildings.shelter && state.buildings.rack && state.buildings.pier && state.templeRelicClaimed && state.fireLevel >= CONFIG.SURVIVAL.BOAT_MIN_FIRE_LEVEL && state.playerLevel >= CONFIG.SURVIVAL.VICTORY_MIN_LEVEL;
}
function triggerVictoryVoyage(state) {
	if (!isBoatVictoryReady(state)) return false;
	state.gameOutcome = "victory";
	state.coins += 25 + state.discoveredSecrets.length * 10;
	return true;
}
function getWorldEventActiveDuration(kind) {
	const ev = CONFIG.SURVIVAL.WORLD_EVENTS;
	if (kind === "low_tide") return ev.LOW_TIDE_DURATION_SEC;
	if (kind === "tsunami") return ev.TSUNAMI_DURATION_SEC;
	if (kind === "volcano_eruption") return ev.VOLCANO_DURATION_SEC;
	if (kind === "meteor_shower") return ev.METEOR_DURATION_SEC;
	if (kind === "fish_frenzy") return ev.FISH_FRENZY_DURATION_SEC;
	if (kind === "autumn_breeze") return ev.AUTUMN_DURATION_SEC;
	if (kind === "winter_frost") return ev.WINTER_DURATION_SEC;
	if (kind === "earthquake") return ev.EARTHQUAKE_DURATION_SEC;
	if (kind === "lightning_storm") return ev.LIGHTNING_STORM_DURATION_SEC;
	if (kind === "cyclone") return ev.CYCLONE_DURATION_SEC;
	if (kind === "blood_moon") return ev.BLOOD_MOON_DURATION_SEC;
	if (kind === "solar_flare") return ev.SOLAR_FLARE_DURATION_SEC;
	return 0;
}
function getWorldEventNoticeText(kind, phase) {
	if (kind === "tsunami") return phase === "warning" ? "هشدار سونامی! موج عظیم به ساحل نزدیک می‌شود — به بلندی برو!" : "سونامی رسید! موج بلند سواحل جزیره را درنوردید!";
	if (kind === "low_tide") return "جزر و مد پایین! آب دریا عقب نشست و صدف‌های بستر نمایان شدند!";
	if (kind === "volcano_eruption") return phase === "warning" ? "لرزش آتشفشان! قله آتشفشان آماده فوران است!" : "فوران آتشفشان! سنگ‌های گدازه نزدیک شما فرود می‌آیند — جاخالی بده!";
	if (kind === "meteor_shower") return "بارش شهاب‌سنگ! از دایره‌های قرمز برخورد جاخالی بده و سکه بگیر!";
	if (kind === "fish_frenzy") return "رونق ماهی‌گیری! دسته‌های ماهی در خلیج جمع شدند (+سرعت و صید بیشتر)!";
	if (kind === "earthquake") return phase === "warning" ? "لرزش شدید زمین! زلزله در راه است — مراقب سقوط صخره‌ها باش!" : "زلزله بزرگ جزیره! زمین می‌لرزد و صخره‌ها فرود می‌آیند — جاخالی بده!";
	if (kind === "lightning_storm") return phase === "warning" ? "ابرهای تیره جمع شدند! توفان صاعقه نزدیک است!" : "توفان سهمگین صاعقه! رعدوبرق پی‌درپی بر جزیره می‌کوبد!";
	if (kind === "cyclone") return phase === "warning" ? "هشدار گردباد! بادهای چرخان به جزیره نزدیک می‌شوند!" : "گردباد دریایی رسید! از گرداب‌های بادی جاخالی بده!";
	if (kind === "blood_moon") return phase === "warning" ? "ماه خونین طلوع می‌کند! سایه‌ها و شکارچیان جنگل بیدار می‌شوند!" : "ماه خونین نفرین‌شده! شکارچیان نقاب‌دار و درندگان تهاجمی شدند!";
	if (kind === "solar_flare") return phase === "warning" ? "شراره خورشیدی در آسمان شعله‌ور شد! آماده بارش گوی‌های آتشین باش!" : "طوفان شراره خورشیدی! گوی‌های سوزان از آسمان فرود می‌آیند — جاخالی بده!";
	if (kind === "autumn_breeze") return "فصل نادر پاییز! برگ‌های نارنجی جزیره را پوشاندند و گیاهان سریع‌تر می‌رویند!";
	if (kind === "winter_frost") return "فصل نادر زمستان! برف قله‌ها و دامنه‌ها را سفیدپوش کرد!";
	return "";
}
function triggerWorldEvent(state, kind, skipWarning = false) {
	const evCfg = CONFIG.SURVIVAL.WORLD_EVENTS;
	state.activeEvent = kind;
	const needsWarning = !skipWarning && (kind === "tsunami" || kind === "volcano_eruption" || kind === "earthquake" || kind === "lightning_storm" || kind === "cyclone" || kind === "blood_moon" || kind === "solar_flare");
	state.eventPhase = needsWarning ? "warning" : "active";
	state.eventTimer = needsWarning ? evCfg.WARNING_SEC : getWorldEventActiveDuration(kind);
	if (state.eventPhase === "active") applyWorldEventActiveEffects(state, kind);
	return {
		kind,
		phase: state.eventPhase,
		notice: getWorldEventNoticeText(kind, state.eventPhase)
	};
}
function triggerSeasonEvent(state, season) {
	const ev = triggerWorldEvent(state, season === "autumn" ? "autumn_breeze" : "winter_frost", true);
	state.season = season;
	state.seasonMix = 1;
	return ev;
}
function createChallengeForEvent(kind) {
	if (kind === "tsunami") return {
		event: "tsunami",
		titleFa: "چالش موج عظیم سونامی",
		goalFa: "تا پایان موج، وارد آب عمیق نشو و در بلندی بمان",
		status: "active",
		dodgedCount: 0,
		hitsTaken: 0,
		rewardCoins: 10,
		rewardXp: 20
	};
	if (kind === "volcano_eruption") return {
		event: "volcano_eruption",
		titleFa: "چالش فوران آتشفشان",
		goalFa: "از برخورد سنگ‌های گدازه بدون آسیب جان سالم ببر",
		status: "active",
		dodgedCount: 0,
		hitsTaken: 0,
		rewardCoins: 12,
		rewardXp: 24
	};
	if (kind === "earthquake") return {
		event: "earthquake",
		titleFa: "چالش زلزله جزیره",
		goalFa: "از سقوط تخته سنگ‌ها جاخالی بده و آسیب نبین",
		status: "active",
		dodgedCount: 0,
		hitsTaken: 0,
		rewardCoins: 11,
		rewardXp: 22
	};
	if (kind === "lightning_storm") return {
		event: "lightning_storm",
		titleFa: "چالش توفان صاعقه",
		goalFa: "از دایره‌های صاعقه بدون برخورد عبور کن",
		status: "active",
		dodgedCount: 0,
		hitsTaken: 0,
		rewardCoins: 12,
		rewardXp: 24
	};
	if (kind === "meteor_shower") return {
		event: "meteor_shower",
		titleFa: "چالش بارش شهاب‌سنگ",
		goalFa: "در بارش شهاب‌ها آسیب نبین تا پاداش ویژه بگیری",
		status: "active",
		dodgedCount: 0,
		hitsTaken: 0,
		rewardCoins: 10,
		rewardXp: 20
	};
	if (kind === "cyclone") return {
		event: "cyclone",
		titleFa: "چالش گردباد دریایی",
		goalFa: "از گرداب‌های باد فرار کن و دوام بیاور",
		status: "active",
		dodgedCount: 0,
		hitsTaken: 0,
		rewardCoins: 12,
		rewardXp: 24
	};
	if (kind === "blood_moon") return {
		event: "blood_moon",
		titleFa: "چالش ماه خونین",
		goalFa: "در برابر حمله شکارچیان شب و آدم‌شکار نقاب‌دار دوام بیاور",
		status: "active",
		dodgedCount: 0,
		hitsTaken: 0,
		rewardCoins: 16,
		rewardXp: 32
	};
	if (kind === "solar_flare") return {
		event: "solar_flare",
		titleFa: "چالش شراره خورشیدی",
		goalFa: "از برخورد گوی‌های آتشین شراره جاخالی بده",
		status: "active",
		dodgedCount: 0,
		hitsTaken: 0,
		rewardCoins: 13,
		rewardXp: 26
	};
	return null;
}
function applyWorldEventActiveEffects(state, kind) {
	const challenge = createChallengeForEvent(kind);
	if (challenge) state.disasterChallenge = challenge;
	if (kind === "fish_frenzy") {
		for (const node of state.nodes) if (node.propKind === "fishing") node.cooldownRemaining = 0;
	} else if (kind === "low_tide") {
		state.stashed.shell += 2;
		for (const node of state.nodes) if (node.propKind === "shell") node.cooldownRemaining = 0;
	} else if (kind === "volcano_eruption") {
		state.coins += 6;
		awardXp(state, 15);
	} else if (kind === "meteor_shower") {
		state.coins += 5;
		state.energy = Math.min(state.maxEnergy, state.energy + 15);
		awardXp(state, 18);
	} else if (kind === "earthquake") {
		state.coins += 5;
		awardXp(state, 14);
	} else if (kind === "lightning_storm") {
		state.coins += 5;
		awardXp(state, 15);
	} else if (kind === "cyclone") {
		state.weather = "storm";
		state.weatherTimer = getWorldEventActiveDuration(kind);
		state.coins += 6;
		awardXp(state, 16);
	} else if (kind === "blood_moon") {
		state.coins += 8;
		awardXp(state, 22);
	} else if (kind === "solar_flare") {
		state.coins += 7;
		state.energy = Math.min(state.maxEnergy, state.energy + 10);
		awardXp(state, 18);
	} else if (kind === "autumn_breeze") {
		state.season = "autumn";
		state.coins += 4;
		awardXp(state, 12);
	} else if (kind === "winter_frost") {
		state.season = "winter";
		state.coins += 4;
		awardXp(state, 12);
	}
}
function spendShells(state, cost) {
	if (state.stashed.shell + state.carried.shell < cost) return false;
	let remaining = cost;
	const fromStash = Math.min(state.stashed.shell, remaining);
	state.stashed.shell -= fromStash;
	remaining -= fromStash;
	if (remaining > 0) {
		state.carried.shell = Math.max(0, state.carried.shell - remaining);
		removeFromStack(state.carriedStack, "shell", remaining);
	}
	return true;
}
function activateLandmarkPower(state, landmarkId) {
	if (state.landmarkCooldowns[landmarkId] > 0) return {
		triggered: false,
		label: ""
	};
	state.landmarkCooldowns[landmarkId] = CONFIG.SURVIVAL.LANDMARK_COOLDOWN_SEC;
	if (landmarkId === "ruins") {
		state.timeOfDay = .42;
		state.phase = getDayPhase(state.timeOfDay);
		state.isNight = false;
		state.coins += 5;
		awardXp(state, 15);
		return {
			triggered: true,
			label: "آیین خورشید: روشنایی روز بازگشت (+۵ سکه)"
		};
	}
	if (landmarkId === "volcano") {
		state.hasSpear = true;
		state.unlockedWeapons.spear = true;
		state.hasFireSpear = true;
		if (state.carried.fish > 0) {
			state.cookedFish += state.carried.fish;
			removeFromStack(state.carriedStack, "fish", state.carried.fish);
			state.carried.fish = 0;
		}
		if (state.carried.banana > 0) {
			state.roastedBanana += state.carried.banana;
			removeFromStack(state.carriedStack, "banana", state.carried.banana);
			state.carried.banana = 0;
		}
		if (state.carried.meat > 0) {
			state.cookedMeat += state.carried.meat;
			removeFromStack(state.carriedStack, "meat", state.carried.meat);
			state.carried.meat = 0;
		}
		awardXp(state, 18);
		return {
			triggered: true,
			label: "آهنگری گدازه: نیزه آتشین فعال و غذاها کباب شدند!"
		};
	}
	if (landmarkId === "mushroom") {
		state.energy = state.maxEnergy;
		state.hunger = Math.min(state.maxHunger, state.hunger + 35);
		state.elixirTimer = Math.max(state.elixirTimer, 18);
		for (const node of state.nodes) if (node.cooldownRemaining > 0) node.cooldownRemaining *= .25;
		awardXp(state, 14);
		return {
			triggered: true,
			label: "معجون اسپور: انرژی کامل، +۳۵ سیری و رشد سریع گیاهان!"
		};
	}
	if (landmarkId === "shipwreck") {
		state.coins += 8;
		state.stashed.wood += 3;
		state.stashed.shell += 2;
		awardXp(state, 14);
		return {
			triggered: true,
			label: "محراب معبد مدفون: +۸ سکه، ۳ چوب و ۲ صدف به کمپ رفت!"
		};
	}
	state.energy = state.maxEnergy;
	state.venomTimer = 0;
	state.weather = "clear";
	state.weatherTimer = CONFIG.WEATHER.MAX_DURATION_SEC;
	state.predatorAlert = false;
	awardXp(state, 14);
	return {
		triggered: true,
		label: "چشمه بلورین: انرژی کامل، خنثی‌سازی سم و هوای آفتابی!"
	};
}
function activateLandmarkSpecial(state, landmarkId) {
	if (state.landmarkSpecialCooldowns[landmarkId] > 0) return {
		triggered: false,
		label: ""
	};
	if (landmarkId === "ruins") {
		if (!spendShells(state, 2)) return {
			triggered: false,
			label: "برای پیشکش آفتاب به ۲ صدف نیاز داری"
		};
		state.landmarkSpecialCooldowns.ruins = CONFIG.SURVIVAL.LANDMARK_SPECIAL_COOLDOWN_SEC;
		state.coins += 10;
		state.energy = state.maxEnergy;
		awardXp(state, 18);
		return {
			triggered: true,
			label: "پیشکش معبد آفتاب: +۱۰ سکه و انرژی کامل!"
		};
	}
	if (landmarkId === "volcano") {
		if (!spendWood(state, 2)) return {
			triggered: false,
			label: "برای کوره مذاب به ۲ چوب نیاز داری"
		};
		state.landmarkSpecialCooldowns.volcano = CONFIG.SURVIVAL.LANDMARK_SPECIAL_COOLDOWN_SEC;
		state.coins += 7;
		state.energy = Math.min(state.maxEnergy, state.energy + 20);
		awardXp(state, 12);
		return {
			triggered: true,
			label: "کوره مذاب: طلا گداخته شد (+۷ سکه)!"
		};
	}
	if (landmarkId === "mushroom") {
		state.landmarkSpecialCooldowns.mushroom = CONFIG.SURVIVAL.LANDMARK_SPECIAL_COOLDOWN_SEC;
		const freeSlots = Math.max(0, state.backpackCapacity - getBackpackUsed(state));
		const berryAdd = Math.min(2, freeSlots);
		if (berryAdd > 0) {
			state.carried.berries += berryAdd;
			for (let i = 0; i < berryAdd; i += 1) state.carriedStack.push("berries");
		}
		if ((freeSlots - berryAdd > 0 ? 1 : 0) > 0) {
			state.carried.banana += 1;
			state.carriedStack.push("banana");
		}
		state.coins += 4;
		awardXp(state, 12);
		return {
			triggered: true,
			label: berryAdd > 0 ? "برداشت شهد اسپور: توت جادویی، موز و +۴ سکه!" : "برکت اسپور: +۴ سکه و +۱۲ تجربه (کوله پر بود)"
		};
	}
	if (landmarkId === "shipwreck") {
		if (state.carried.meat > 0) {
			state.carried.meat -= 1;
			removeFromStack(state.carriedStack, "meat", 1);
		} else if (state.carried.fish > 0) {
			state.carried.fish -= 1;
			removeFromStack(state.carriedStack, "fish", 1);
		} else return {
			triggered: false,
			label: "برای پیشکش در معبد مدفون، ۱ گوشت یا ماهی خام بیاور"
		};
		state.landmarkSpecialCooldowns.shipwreck = CONFIG.SURVIVAL.LANDMARK_SPECIAL_COOLDOWN_SEC;
		state.coins += 9;
		awardXp(state, 15);
		return {
			triggered: true,
			label: "پیشکش معبد سنگی مدفون: +۹ سکه و درخشش سنگ‌نوشته‌ها!"
		};
	}
	state.landmarkSpecialCooldowns.spring = CONFIG.SURVIVAL.LANDMARK_SPECIAL_COOLDOWN_SEC;
	state.stashed.shell += 2;
	state.coins += 5;
	awardXp(state, 14);
	return {
		triggered: true,
		label: "آرزوی چشمه بلورین: +۲ صدف درخشان و +۵ سکه!"
	};
}
function eatBestFoodFromInventory(state) {
	if (state.energy >= state.maxEnergy && state.hunger >= state.maxHunger) return {
		ate: false,
		kind: null,
		restored: 0,
		hungerRestored: 0
	};
	const applyFood = (energyGain, hungerGain) => {
		const beforeEnergy = state.energy;
		const beforeHunger = state.hunger;
		state.energy = Math.min(state.maxEnergy, state.energy + energyGain);
		state.hunger = Math.min(state.maxHunger, state.hunger + hungerGain);
		state.lowEnergyBlocked = false;
		return {
			restored: state.energy - beforeEnergy,
			hungerRestored: state.hunger - beforeHunger
		};
	};
	if (state.cookedMeat > 0) {
		state.cookedMeat -= 1;
		return {
			ate: true,
			kind: "cookedMeat",
			...applyFood(CONFIG.SURVIVAL.COOKED_MEAT_ENERGY_RESTORE, CONFIG.SURVIVAL.COOKED_MEAT_HUNGER_RESTORE)
		};
	}
	if (state.roastedBanana > 0) {
		state.roastedBanana -= 1;
		return {
			ate: true,
			kind: "roastedBanana",
			...applyFood(CONFIG.SURVIVAL.ROASTED_BANANA_ENERGY_RESTORE, CONFIG.SURVIVAL.ROASTED_BANANA_HUNGER_RESTORE)
		};
	}
	if (state.cookedFish > 0) {
		state.cookedFish -= 1;
		return {
			ate: true,
			kind: "cookedFish",
			...applyFood(CONFIG.SURVIVAL.COOKED_FISH_ENERGY_RESTORE, CONFIG.SURVIVAL.COOKED_FISH_HUNGER_RESTORE)
		};
	}
	if (state.carried.banana > 0) {
		state.carried.banana -= 1;
		removeFromStack(state.carriedStack, "banana", 1);
		return {
			ate: true,
			kind: "banana",
			...applyFood(CONFIG.SURVIVAL.BANANA_ENERGY_RESTORE, CONFIG.SURVIVAL.BANANA_HUNGER_RESTORE)
		};
	}
	if (state.carried.berries > 0) {
		state.carried.berries -= 1;
		removeFromStack(state.carriedStack, "berries", 1);
		return {
			ate: true,
			kind: "berries",
			...applyFood(CONFIG.SURVIVAL.BERRY_ENERGY_RESTORE, CONFIG.SURVIVAL.BERRY_HUNGER_RESTORE)
		};
	}
	return {
		ate: false,
		kind: null,
		restored: 0,
		hungerRestored: 0
	};
}
function getSurvivalHudView(state, biome) {
	const roundedEnergy = Math.max(0, Math.min(state.maxEnergy, Math.round(state.energy)));
	const roundedHunger = Math.max(0, Math.min(state.maxHunger, Math.round(state.hunger)));
	const bestFoodKind = state.energy < state.maxEnergy || state.hunger < state.maxHunger ? state.cookedMeat > 0 ? "cookedMeat" : state.roastedBanana > 0 ? "roastedBanana" : state.cookedFish > 0 ? "cookedFish" : state.carried.banana > 0 ? "banana" : state.carried.berries > 0 ? "berries" : null : null;
	const totalWood = state.stashed.wood + state.carried.wood;
	const weaponXpToNext = {
		axe: getWeaponXpThreshold(Math.min(CONFIG.SURVIVAL.MAX_WEAPON_LEVEL, state.weaponLevels.axe)),
		spear: getWeaponXpThreshold(Math.min(CONFIG.SURVIVAL.MAX_WEAPON_LEVEL, state.weaponLevels.spear)),
		bow: getWeaponXpThreshold(Math.min(CONFIG.SURVIVAL.MAX_WEAPON_LEVEL, state.weaponLevels.bow)),
		hammer: getWeaponXpThreshold(Math.min(CONFIG.SURVIVAL.MAX_WEAPON_LEVEL, state.weaponLevels.hammer))
	};
	return {
		coins: state.coins,
		wood: totalWood,
		fish: state.carried.fish,
		cookedFish: state.cookedFish,
		banana: state.carried.banana,
		roastedBanana: state.roastedBanana,
		meat: state.carried.meat,
		cookedMeat: state.cookedMeat,
		huntedCount: state.huntedCount,
		berries: state.carried.berries,
		shells: state.carried.shell + state.stashed.shell,
		energy: roundedEnergy,
		maxEnergy: state.maxEnergy,
		hunger: roundedHunger,
		maxHunger: state.maxHunger,
		isHungry: roundedHunger <= CONFIG.SURVIVAL.HUNGER_LOW_THRESHOLD,
		isStarving: state.hunger <= 0,
		backpackUsed: getBackpackUsed(state),
		backpackCapacity: state.backpackCapacity,
		biome,
		timeOfDay: state.timeOfDay,
		dayCount: state.dayCount,
		phase: state.phase,
		isNight: state.isNight,
		weather: state.weather,
		groundWetness: state.groundWetness,
		season: state.season,
		seasonMix: state.seasonMix,
		isSwimming: state.isSwimming,
		activeEvent: state.activeEvent,
		eventPhase: state.eventPhase,
		eventTimer: Math.ceil(state.eventTimer),
		hasSpear: state.hasSpear,
		hasFireSpear: state.hasFireSpear,
		canCraftSpear: !state.hasSpear && totalWood >= CONFIG.SURVIVAL.SPEAR_CRAFT_WOOD_COST,
		equippedWeapon: state.equippedWeapon,
		unlockedWeapons: { ...state.unlockedWeapons },
		weaponLevels: { ...state.weaponLevels },
		weaponXp: { ...state.weaponXp },
		weaponXpToNext,
		fireLit: state.fireLit,
		fireLevel: state.fireLevel,
		canIgniteFire: state.nearCampfire && !state.fireLit && totalWood >= CONFIG.SURVIVAL.FIRE_IGNITE_WOOD_COST,
		canStokeFire: state.nearCampfire && state.fireLit && state.fireLevel < CONFIG.SURVIVAL.MAX_FIRE_LEVEL && totalWood >= CONFIG.SURVIVAL.FIRE_FUEL_WOOD_COST,
		venomTimer: Math.ceil(state.venomTimer),
		antidotes: state.antidotes,
		shellArmorCharges: state.shellArmorCharges,
		elixirTimer: Math.ceil(state.elixirTimer),
		torchTimer: Math.ceil(state.torchTimer),
		baitCharges: state.baitCharges,
		wreckLooted: state.wreckLooted,
		bonesFound: state.inspectedBones.length,
		bonesTotal: state.ancientBoneSites.length,
		templeUnlocked: state.templeUnlocked,
		templeRelicClaimed: state.templeRelicClaimed,
		disasterChallenge: state.disasterChallenge ? { ...state.disasterChallenge } : null,
		xp: state.xp,
		playerLevel: state.playerLevel,
		playerXp: state.playerXp,
		playerXpToNext: state.playerXpToNext,
		skillPoints: state.skillPoints,
		skills: { ...state.skills },
		discoveredAnimals: [...state.wildlife.discoveredSpecies],
		secretsFound: state.discoveredSecrets.length,
		secretsTotal: Math.max(CONFIG.SURVIVAL.SECRETS_COUNT, state.secretSpots.length),
		mysteriesFound: state.discoveredMysteries.length,
		mysteriesTotal: Math.max(CONFIG.SURVIVAL.MYSTERY_SPOTS_COUNT, state.mysterySpots.length),
		canVictoryVoyage: isBoatVictoryReady(state) && state.gameOutcome === "playing",
		gameOutcome: state.gameOutcome,
		nearCampfire: state.nearCampfire,
		backpackFullBlocked: state.backpackFullBlocked,
		lowEnergyBlocked: state.lowEnergyBlocked,
		needSpearBlocked: state.needSpearBlocked,
		needSpearHuntBlocked: state.needSpearHuntBlocked,
		predatorAlert: state.predatorAlert,
		canEatFood: bestFoodKind !== null,
		bestFoodKind,
		activeAction: state.activeAction,
		focusedTarget: state.focusedTarget ? { ...state.focusedTarget } : null,
		buildings: { ...state.buildings },
		nearbyPad: state.nearbyPad ? { ...state.nearbyPad } : null,
		nearbyLandmark: state.nearbyLandmark ? { ...state.nearbyLandmark } : null,
		wildlifeDifficulty: state.wildlifeDifficulty
	};
}
var PAD_NAMES_FA = {
	shelter: "پناهگاه چوبی",
	rack: "ارتقای کوله",
	pier: "اسکله ماهیگیری",
	boat: "کشتی چوبی نجات"
};
function stepSurvivalSystem(state, playerX, playerZ, moved, dt, world, interactPressed = false, isSwimming = false, randomFn = Math.random) {
	const emptyResult = () => ({
		hudChanged: false,
		weaponLevelUps: [],
		hazardStrikes: [],
		predatorStrikes: [],
		damageTaken: 0,
		cookedCount: 0,
		roastedBananaCount: 0,
		cookedMeatCount: 0,
		depositedToCamp: 0,
		earnedCoins: 0,
		discoveredSpecies: []
	});
	if (dt <= 0 || state.gameOutcome !== "playing") return emptyResult();
	state.isSwimming = isSwimming;
	const triggerInteract = interactPressed || state.interactTriggerQueued;
	state.interactTriggerQueued = false;
	const targetRequest = state.queuedTargetInteract;
	state.queuedTargetInteract = null;
	const rangedShot = state.rangedShotTarget;
	state.rangedShotTarget = null;
	const prevRoundedEnergy = Math.round(state.energy);
	const prevRoundedHunger = Math.round(state.hunger);
	const prevStarving = state.hunger <= 0;
	const prevNearCamp = state.nearCampfire;
	const prevFullBlocked = state.backpackFullBlocked;
	const prevLowBlocked = state.lowEnergyBlocked;
	const prevNeedSpear = state.needSpearBlocked;
	const prevNeedSpearHunt = state.needSpearHuntBlocked;
	const prevPredatorAlert = state.predatorAlert;
	const prevAction = state.activeAction;
	const prevNearbyPadId = state.nearbyPad?.id ?? null;
	const prevNearbyLandmarkId = state.nearbyLandmark?.id ?? null;
	const prevFocusedId = state.focusedTarget?.id ?? null;
	const prevFocusedReason = state.focusedTarget?.blockedReason ?? null;
	const prevPhase = state.phase;
	const prevWeather = state.weather;
	const prevEvent = state.activeEvent;
	const prevEventPhase = state.eventPhase;
	const prevSeason = state.season;
	const prevSwimming = state.isSwimming;
	const prevOutcome = state.gameOutcome;
	const prevPlayerLevel = state.playerLevel;
	const prevSecretsFound = state.discoveredSecrets.length;
	const prevMysteriesFound = state.discoveredMysteries.length;
	const prevFireLit = state.fireLit;
	const prevVenomSec = Math.ceil(state.venomTimer);
	const prevAntidotes = state.antidotes;
	const prevShellArmor = state.shellArmorCharges;
	const prevElixirSec = Math.ceil(state.elixirTimer);
	const prevTorchSec = Math.ceil(state.torchTimer);
	const prevBait = state.baitCharges;
	const prevWreckLooted = state.wreckLooted;
	const prevBonesFound = state.inspectedBones.length;
	const prevTempleUnlocked = state.templeUnlocked;
	const prevTempleRelicClaimed = state.templeRelicClaimed;
	const prevChallengeStatus = state.disasterChallenge?.status ?? null;
	const prevChallengeDodged = state.disasterChallenge?.dodgedCount ?? 0;
	const weaponLevelUps = [];
	let playerLevelUp;
	const pushXp = (base) => {
		const lvl = awardXp(state, base);
		if (lvl !== void 0) playerLevelUp = lvl;
	};
	const pushWeaponXp = (wId, amt) => {
		const up = awardWeaponXp(state, wId, amt);
		if (up) weaponLevelUps.push(up);
	};
	if (state.fireStokeAnimTimer > 0) state.fireStokeAnimTimer = Math.max(0, state.fireStokeAnimTimer - dt);
	if (state.hammerSlamCooldown > 0) state.hammerSlamCooldown = Math.max(0, state.hammerSlamCooldown - dt);
	if (state.meleeCombatCooldown > 0) state.meleeCombatCooldown = Math.max(0, state.meleeCombatCooldown - dt);
	if (state.postEventBreatherTimer > 0) state.postEventBreatherTimer = Math.max(0, state.postEventBreatherTimer - dt);
	if (state.combatSwingTimer > 0) state.combatSwingTimer = Math.max(0, state.combatSwingTimer - dt);
	if (state.boatVoyageCooldown > 0) state.boatVoyageCooldown = Math.max(0, state.boatVoyageCooldown - dt);
	if (state.autoFishCooldown > 0) state.autoFishCooldown = Math.max(0, state.autoFishCooldown - dt);
	if (state.tsunamiDamageTimer > 0) state.tsunamiDamageTimer = Math.max(0, state.tsunamiDamageTimer - dt);
	if (state.elixirTimer > 0) {
		state.elixirTimer = Math.max(0, state.elixirTimer - dt);
		state.energy = Math.min(state.maxEnergy, state.energy + dt * 1.2);
	}
	if (state.torchTimer > 0) state.torchTimer = Math.max(0, state.torchTimer - dt);
	const prevT = state.timeOfDay;
	state.timeOfDay = (state.timeOfDay + dt / CONFIG.DAY_NIGHT.CYCLE_DURATION_SEC) % 1;
	if (state.timeOfDay < prevT) state.dayCount += 1;
	state.phase = getDayPhase(state.timeOfDay);
	state.isNight = state.phase === "night";
	state.weatherTimer -= dt;
	if (state.weatherTimer <= 0) {
		state.weatherTick += 1;
		const roll = Math.abs(Math.sin(state.weatherTick * 12.9898 + state.dayCount * 4.14) * 43758.5453) % 1;
		const rawWeather = roll < .42 ? "clear" : roll < .68 ? "rain" : roll < .84 ? "storm" : "fog";
		state.weather = state.postEventBreatherTimer > 0 && rawWeather === "storm" ? "clear" : rawWeather;
		state.weatherTimer = CONFIG.WEATHER.MIN_DURATION_SEC + roll * 7.3 % 1 * (CONFIG.WEATHER.MAX_DURATION_SEC - CONFIG.WEATHER.MIN_DURATION_SEC);
	}
	if (state.weather === "rain" || state.weather === "storm") {
		const wetRate = state.weather === "storm" ? .36 : .22;
		state.groundWetness = Math.min(1, state.groundWetness + dt * wetRate);
	} else state.groundWetness = Math.max(0, state.groundWetness - dt * .08);
	let eventStarted;
	let eventEndedNotice;
	let disasterChallengeOutcome;
	if (state.activeEvent !== "none") {
		state.eventTimer -= dt;
		if (state.eventPhase === "warning" && state.eventTimer <= 0) {
			state.eventPhase = "active";
			state.eventTimer = getWorldEventActiveDuration(state.activeEvent);
			applyWorldEventActiveEffects(state, state.activeEvent);
			eventStarted = {
				kind: state.activeEvent,
				phase: "active",
				notice: getWorldEventNoticeText(state.activeEvent, "active")
			};
		} else if (state.eventPhase === "active" && state.eventTimer <= 0) {
			const ended = state.activeEvent;
			state.activeEvent = "none";
			state.eventPhase = "idle";
			state.eventTimer = 0;
			const evCfg = CONFIG.SURVIVAL.WORLD_EVENTS;
			state.eventTick += 1;
			const intervalRoll = Math.abs(Math.sin(state.eventTick * 9.71) * 43758.5) % 1;
			state.nextEventTimer = evCfg.MIN_INTERVAL_SEC + intervalRoll * (evCfg.MAX_INTERVAL_SEC - evCfg.MIN_INTERVAL_SEC);
			state.postEventBreatherTimer = 30;
			if ((ended === "tsunami" || ended === "volcano_eruption" || ended === "earthquake" || ended === "lightning_storm" || ended === "cyclone") && state.weather === "storm") {
				state.weather = "clear";
				state.weatherTimer = Math.max(state.weatherTimer, 28);
			}
			if (state.disasterChallenge && state.disasterChallenge.event === ended) {
				if (state.disasterChallenge.status === "active") {
					state.disasterChallenge.status = "completed";
					state.coins += state.disasterChallenge.rewardCoins;
					state.skillPoints += 1;
					pushXp(state.disasterChallenge.rewardXp);
					disasterChallengeOutcome = {
						titleFa: state.disasterChallenge.titleFa,
						completed: true,
						rewardCoins: state.disasterChallenge.rewardCoins
					};
				} else disasterChallengeOutcome = {
					titleFa: state.disasterChallenge.titleFa,
					completed: false,
					rewardCoins: 0
				};
				state.disasterChallenge = null;
			}
			if (ended === "tsunami") {
				state.stashed.wood += 3;
				state.stashed.shell += 2;
				eventEndedNotice = "آب سونامی فروکش کرد! موج‌ها ۳ چوب و ۲ صدف به ساحل آوردند";
			} else if (ended === "low_tide") eventEndedNotice = "مد دریا بازگشت و سطح آب عادی شد";
			else if (ended === "volcano_eruption") eventEndedNotice = "فوران آتشفشان آرام گرفت";
			else if (ended === "meteor_shower") eventEndedNotice = "بارش شهاب‌سنگ پایان یافت";
			else if (ended === "fish_frenzy") eventEndedNotice = "موج رونق ماهی‌گیری پایان یافت";
			else if (ended === "autumn_breeze") eventEndedNotice = "نسیم پاییزی فرونشست و تابستان جزیره بازگشت";
			else if (ended === "winter_frost") eventEndedNotice = "برف زمستانی آب شد و گرمای آفتاب بازگشت";
			else if (ended === "earthquake") eventEndedNotice = "لرزش زمین آرام گرفت و جزیره استوار شد";
			else if (ended === "lightning_storm") eventEndedNotice = "توفان صاعقه فروکش کرد و آسمان آرام شد";
			else if (ended === "cyclone") {
				state.stashed.wood += 3;
				eventEndedNotice = "گردباد دریایی فروکش کرد و ۳ چوب رانده‌شده برجای گذاشت";
			} else if (ended === "blood_moon") eventEndedNotice = "طلسم ماه خونین شکست و شکارچیان شب عقب نشستند";
			else if (ended === "solar_flare") eventEndedNotice = "شراره خورشیدی فرونشست و آسمان خنک شد";
		}
	} else {
		state.nextEventTimer -= dt;
		if (state.nextEventTimer <= 0) {
			state.eventTick += 1;
			const evRoll = Math.abs(Math.sin(state.eventTick * 17.31 + state.dayCount * 3.17) * 43758.5453) % 1;
			let chosen;
			if (evRoll < .08) chosen = "low_tide";
			else if (evRoll < .17) chosen = "tsunami";
			else if (evRoll < .26) chosen = "volcano_eruption";
			else if (evRoll < .35) chosen = "meteor_shower";
			else if (evRoll < .43) chosen = "fish_frenzy";
			else if (evRoll < .52) chosen = "earthquake";
			else if (evRoll < .61) chosen = "lightning_storm";
			else if (evRoll < .71) chosen = "cyclone";
			else if (evRoll < .81) chosen = "blood_moon";
			else if (evRoll < .9) chosen = "solar_flare";
			else if (evRoll < .95) chosen = "autumn_breeze";
			else chosen = "winter_frost";
			eventStarted = triggerWorldEvent(state, chosen, false);
		}
	}
	const targetSeason = state.activeEvent === "autumn_breeze" ? "autumn" : state.activeEvent === "winter_frost" ? "winter" : "summer";
	if (targetSeason !== "summer") {
		state.season = targetSeason;
		state.seasonMix = Math.min(1, state.seasonMix + dt * .65);
	} else {
		state.seasonMix = Math.max(0, state.seasonMix - dt * .55);
		if (state.seasonMix <= .04) state.season = "summer";
	}
	const targetSeaOffset = state.eventPhase === "active" && state.activeEvent === "low_tide" ? CONFIG.SURVIVAL.WORLD_EVENTS.LOW_TIDE_OFFSET : state.eventPhase === "active" && state.activeEvent === "tsunami" ? CONFIG.SURVIVAL.WORLD_EVENTS.TSUNAMI_OFFSET : 0;
	state.seaLevelOffset += (targetSeaOffset - state.seaLevelOffset) * Math.min(1, dt * 1.45);
	const hazardStrikes = [];
	let damageTaken = 0;
	let campfireExtinguishedNotice;
	const activeHazardKind = state.eventPhase === "active" && state.activeEvent === "volcano_eruption" ? "lava" : state.eventPhase === "active" && (state.activeEvent === "meteor_shower" || state.activeEvent === "solar_flare") ? "meteor" : state.eventPhase === "active" && state.activeEvent === "earthquake" ? "boulder" : state.eventPhase === "active" && state.activeEvent === "cyclone" ? "whirlwind" : state.eventPhase === "active" && state.activeEvent === "lightning_storm" ? "lightning" : state.weather === "storm" && state.postEventBreatherTimer <= 0 ? "lightning" : null;
	if (activeHazardKind && state.gameOutcome === "playing") {
		state.hazardSpawnTimer -= dt;
		if (state.hazardSpawnTimer <= 0 && state.hazardImpacts.length < 4) {
			state.hazardSpawnTimer = state.activeEvent === "lightning_storm" || state.activeEvent === "cyclone" ? 1.04 : activeHazardKind === "boulder" ? 1.15 : activeHazardKind === "lava" ? 1.25 : activeHazardKind === "meteor" ? 1.18 : 3.1;
			const spawnBatch = state.eventPhase === "active" && (state.activeEvent === "earthquake" || state.activeEvent === "volcano_eruption" || state.activeEvent === "solar_flare") && state.hazardImpacts.length <= 2 ? 2 : 1;
			for (let b = 0; b < spawnBatch; b += 1) {
				const ang = randomFn() * Math.PI * 2;
				const dist = b === 0 ? .6 + randomFn() * 3.8 : 2.6 + randomFn() * 5.4;
				const hx = playerX + Math.cos(ang) * dist;
				const hz = playerZ + Math.sin(ang) * dist;
				const delay = activeHazardKind === "lava" || activeHazardKind === "meteor" ? 1.12 : 1.02;
				state.hazardImpacts.push({
					id: `hz-${Date.now()}-${b}-${Math.floor(randomFn() * 1e4)}`,
					kind: activeHazardKind,
					x: hx,
					z: hz,
					radius: activeHazardKind === "boulder" ? 2.55 : activeHazardKind === "lava" ? 2.45 : activeHazardKind === "whirlwind" ? 2.45 : 2.3,
					delayTimer: delay,
					maxDelay: delay,
					resolved: false,
					resolveTimer: .48
				});
			}
		}
	}
	for (let i = state.hazardImpacts.length - 1; i >= 0; i -= 1) {
		const h = state.hazardImpacts[i];
		if (!h.resolved) {
			h.delayTimer -= dt;
			if (h.delayTimer <= 0) {
				h.resolved = true;
				const hitPlayer = Math.hypot(playerX - h.x, playerZ - h.z) <= h.radius;
				let dmg = hitPlayer ? h.kind === "lava" ? 22 : h.kind === "boulder" ? 19 : h.kind === "lightning" ? 20 : 18 : 0;
				if (hitPlayer) {
					if (state.shellArmorCharges > 0) {
						dmg = Math.ceil(dmg * .5);
						state.shellArmorCharges -= 1;
					}
					state.energy = Math.max(0, state.energy - dmg);
					damageTaken += dmg;
					if (state.disasterChallenge && state.disasterChallenge.status === "active") {
						state.disasterChallenge.hitsTaken += 1;
						state.disasterChallenge.status = "failed";
					}
				} else {
					state.coins += 1;
					pushXp(3);
					if (state.disasterChallenge && state.disasterChallenge.status === "active") state.disasterChallenge.dodgedCount += 1;
				}
				if (h.kind === "lava" && state.activeEvent === "volcano_eruption") {
					if (state.lavaPools.length >= 6) state.lavaPools.shift();
					state.lavaPools.push({
						x: h.x,
						z: h.z,
						radius: 1.65,
						timer: 4
					});
				}
				if (h.kind === "lightning" && state.activeEvent === "lightning_storm" && state.eventPhase === "active" && !state.buildings.shelter && state.fireLit && state.fireLevel <= 2) {
					if (Math.hypot(h.x - CONFIG.ISLAND.CAMPFIRE.CX, h.z - CONFIG.ISLAND.CAMPFIRE.CZ) < 10.5) {
						state.fireLit = false;
						campfireExtinguishedNotice = "توفان صاعقه آتش بدون پناهگاه کمپ را خاموش کرد!";
					}
				}
				hazardStrikes.push({
					id: h.id,
					kind: h.kind,
					x: h.x,
					z: h.z,
					hitPlayer,
					damage: dmg
				});
			}
		} else {
			h.resolveTimer -= dt;
			if (h.resolveTimer <= 0) state.hazardImpacts.splice(i, 1);
		}
	}
	for (let i = state.lavaPools.length - 1; i >= 0; i -= 1) {
		const lp = state.lavaPools[i];
		lp.timer -= dt;
		if (lp.timer <= 0) {
			state.lavaPools.splice(i, 1);
			continue;
		}
		if (Math.hypot(playerX - lp.x, playerZ - lp.z) <= lp.radius) {
			const burn = 9.5 * dt;
			state.energy = Math.max(0, state.energy - burn);
			damageTaken += burn;
			if (state.disasterChallenge && state.disasterChallenge.status === "active") {
				state.disasterChallenge.hitsTaken += 1;
				state.disasterChallenge.status = "failed";
			}
		}
	}
	if (state.eventPhase === "active" && state.activeEvent === "tsunami" && state.seaLevelOffset >= 1.78 && !state.buildings.shelter && state.fireLit) {
		state.fireLit = false;
		state.fireLevel = Math.max(0, state.fireLevel - 1);
		campfireExtinguishedNotice = "موج عظیم سونامی آتش کمپ بی‌سرپناه را خاموش کرد! (پناهگاه از آتش محافظت می‌کند)";
	}
	if (state.eventPhase === "active" && state.activeEvent === "tsunami" && isSwimming) {
		if (state.disasterChallenge?.event === "tsunami" && state.disasterChallenge.status === "active") state.disasterChallenge.status = "failed";
		if (state.tsunamiDamageTimer <= 0) {
			state.tsunamiDamageTimer = .95;
			state.energy = Math.max(0, state.energy - 12);
			damageTaken += 12;
		}
	}
	const seasonFloraMult = state.season === "autumn" ? 1.25 : 1;
	const floraRegrowRate = (state.weather === "storm" ? CONFIG.WEATHER.STORM_REGROW_MULT : state.weather === "rain" ? CONFIG.WEATHER.RAIN_REGROW_MULT : 1) * seasonFloraMult;
	for (const node of state.nodes) if (node.cooldownRemaining > 0) {
		const rate = node.kind === "wood" || node.kind === "berries" || node.kind === "banana" ? floraRegrowRate : 1;
		node.cooldownRemaining = Math.max(0, node.cooldownRemaining - dt * rate);
	}
	for (const key of Object.keys(state.landmarkCooldowns)) {
		if (state.landmarkCooldowns[key] > 0) state.landmarkCooldowns[key] = Math.max(0, state.landmarkCooldowns[key] - dt);
		if (state.landmarkSpecialCooldowns[key] > 0) state.landmarkSpecialCooldowns[key] = Math.max(0, state.landmarkSpecialCooldowns[key] - dt);
	}
	const camp = CONFIG.ISLAND.CAMPFIRE;
	const auraRadius = state.fireLit ? camp.AURA_RADIUS + Math.max(0, state.fireLevel - 1) * 1.1 : camp.AURA_RADIUS;
	const distCamp = Math.hypot(playerX - camp.CX, playerZ - camp.CZ);
	state.nearCampfire = distCamp <= auraRadius;
	let depositedToCamp = 0;
	let earnedCoins = 0;
	let cookedCount = 0;
	let roastedBananaCount = 0;
	let cookedMeatCount = 0;
	if (state.nearCampfire) {
		if (state.fireLit && state.energy < state.maxEnergy) {
			const shelterMult = state.buildings.shelter ? 1.35 : 1;
			const fireMult = state.fireLevel >= 5 ? 2.2 : 1 + Math.max(0, state.fireLevel - 1) * .25 + state.skills.pyromancer * .15;
			state.energy = Math.min(state.maxEnergy, state.energy + CONFIG.SURVIVAL.CAMPFIRE_ENERGY_REGEN_PER_SEC * shelterMult * fireMult * dt);
			if (state.energy >= 12) state.lowEnergyBlocked = false;
		}
		const depositWood = state.carried.wood;
		const depositShell = state.carried.shell;
		const depositAmount = depositWood + depositShell;
		if (depositAmount > 0) {
			state.stashed.wood += depositWood;
			state.stashed.shell += depositShell;
			state.carried.wood = 0;
			state.carried.shell = 0;
			removeFromStack(state.carriedStack, "wood", depositWood);
			removeFromStack(state.carriedStack, "shell", depositShell);
			depositedToCamp = depositAmount;
			const prevBonusCount = Math.floor(state.stashedTotalForCoin / 2);
			state.stashedTotalForCoin += depositAmount;
			const newBonusCount = Math.floor(state.stashedTotalForCoin / 2);
			const depositCoins = Math.max(0, newBonusCount - prevBonusCount);
			earnedCoins += depositCoins;
			state.coins += depositCoins;
		}
		const canRoastBanana = state.fireLit && state.fireLevel >= 2 && state.carried.banana > 0;
		if (state.fireLit && (state.carried.fish > 0 || state.carried.meat > 0 || canRoastBanana)) {
			state.cookProgress += dt / Math.max(.1, CONFIG.SURVIVAL.COOK_DURATION_SEC);
			if (state.cookProgress >= 1) {
				state.cookProgress -= 1;
				if (state.carried.fish > 0) {
					state.carried.fish -= 1;
					removeFromStack(state.carriedStack, "fish", 1);
					state.cookedFish += 1;
					cookedCount += 1;
					earnedCoins += 1;
					state.coins += 1;
					pushXp(5);
				} else if (state.carried.meat > 0) {
					state.carried.meat -= 1;
					removeFromStack(state.carriedStack, "meat", 1);
					state.cookedMeat += 1;
					cookedMeatCount += 1;
					earnedCoins += 2;
					state.coins += 2;
					pushXp(6);
				} else if (canRoastBanana) {
					state.carried.banana -= 1;
					removeFromStack(state.carriedStack, "banana", 1);
					state.roastedBanana += 1;
					roastedBananaCount += 1;
					earnedCoins += 1;
					state.coins += 1;
					pushXp(5);
				}
			}
		} else state.cookProgress = 0;
	} else state.cookProgress = 0;
	if (!state.nearCampfire || !state.fireLit) {
		if (state.energy > 1) {
			let drainRate = 0;
			if (moved) drainRate += isSwimming ? CONFIG.SURVIVAL.SWIM_ENERGY_DRAIN_PER_SEC : CONFIG.SURVIVAL.WALK_ENERGY_DRAIN_PER_SEC;
			if (state.isNight && !state.buildings.shelter) drainRate += CONFIG.SURVIVAL.NIGHT_COLD_DRAIN_PER_SEC * (state.torchTimer > 0 ? .3 : 1);
			if (drainRate > 0) state.energy = Math.max(1, state.energy - drainRate * dt);
		}
	}
	let hungerDrain = CONFIG.SURVIVAL.HUNGER_PASSIVE_DRAIN_PER_SEC;
	if (moved) hungerDrain += isSwimming ? CONFIG.SURVIVAL.HUNGER_SWIM_DRAIN_PER_SEC : CONFIG.SURVIVAL.HUNGER_MOVE_DRAIN_PER_SEC;
	if (state.nearCampfire && state.fireLit && !moved) hungerDrain *= .75;
	state.hunger = Math.max(0, state.hunger - hungerDrain * dt);
	if (state.hunger <= 0) {
		const starveDrain = CONFIG.SURVIVAL.STARVATION_ENERGY_DRAIN_PER_SEC * dt;
		state.energy = Math.max(0, state.energy - starveDrain);
		damageTaken += starveDrain;
	}
	const wildlifeDmgMult = CONFIG.WILDLIFE_DIFFICULTY_MULTIPLIERS[state.wildlifeDifficulty ?? "normal"];
	if (state.venomTimer > 0) {
		const campCleanse = state.nearCampfire && state.fireLit && state.fireLevel >= 3;
		state.venomTimer = Math.max(0, state.venomTimer - dt * (campCleanse ? 2.5 : 1));
		const venomDrain = CONFIG.SURVIVAL.VENOM_DRAIN_PER_SEC * wildlifeDmgMult * dt * (campCleanse ? .25 : 1);
		state.energy = Math.max(0, state.energy - venomDrain);
		damageTaken += venomDrain;
	}
	let discoveredSpecies = [];
	let predatorStrikes = [];
	let poisonedSec;
	if (world) {
		const wRes = stepWildlifeSystem(state.wildlife, dt, state.isNight, playerX, playerZ, state.nearCampfire, state.fireLit ? state.fireLevel : 0, state.hasFireSpear, world, state.activeHuntActorId, state.torchTimer > 0, state.timeOfDay, state.phase, state.activeEvent === "blood_moon" && state.eventPhase === "active");
		discoveredSpecies = wRes.discoveredNew;
		state.predatorAlert = wRes.predatorNearby;
		predatorStrikes = wRes.predatorStrikes;
		for (const ps of wRes.predatorStrikes) {
			let dmg = Math.max(1, Math.round(ps.damage * wildlifeDmgMult));
			if (state.activeEvent === "blood_moon" && state.eventPhase === "active") dmg = Math.ceil(dmg * 1.2);
			if (state.shellArmorCharges > 0) {
				dmg = Math.ceil(dmg * .5);
				state.shellArmorCharges -= 1;
			}
			state.energy = Math.max(0, state.energy - dmg);
			damageTaken += dmg;
			if (state.disasterChallenge?.event === "blood_moon" && state.disasterChallenge.status === "active") {
				state.disasterChallenge.hitsTaken += 1;
				state.disasterChallenge.status = "failed";
			}
			if (ps.venomSec && ps.venomSec > 0) {
				state.venomTimer = Math.max(state.venomTimer, ps.venomSec);
				poisonedSec = Math.max(poisonedSec ?? 0, ps.venomSec);
			}
		}
		if (discoveredSpecies.length > 0) pushXp(discoveredSpecies.length * 4);
	}
	let closestLandmark = null;
	let closestLandmarkDist = 1e400;
	for (const lm of state.landmarkSites) {
		const d = Math.hypot(playerX - lm.x, playerZ - lm.z);
		if (d <= CONFIG.SURVIVAL.HARVEST_RANGE_LANDMARK && d < closestLandmarkDist) {
			closestLandmarkDist = d;
			closestLandmark = lm;
		}
	}
	state.nearbyLandmark = closestLandmark ? {
		id: closestLandmark.id,
		cooldown: Math.ceil(state.landmarkCooldowns[closestLandmark.id]),
		specialCooldown: Math.ceil(state.landmarkSpecialCooldowns[closestLandmark.id])
	} : null;
	const totalWood = state.stashed.wood + state.carried.wood;
	const backpackUsed = getBackpackUsed(state);
	const freeSlots = Math.max(0, state.backpackCapacity - backpackUsed);
	const backpackHasRoom = freeSlots > 0;
	let closestPad = null;
	let closestPadDist = 1e400;
	let builtBoatPad = null;
	for (const pad of state.buildPads) {
		const d = Math.hypot(playerX - pad.x, playerZ - pad.z);
		if (pad.id === "boat" && state.buildings.boat && d <= CONFIG.SURVIVAL.HARVEST_RANGE_BUILD + .4) builtBoatPad = pad;
		if (state.buildings[pad.id]) continue;
		if (d <= CONFIG.SURVIVAL.HARVEST_RANGE_BUILD && d < closestPadDist) {
			closestPadDist = d;
			closestPad = pad;
		}
	}
	state.nearbyPad = closestPad ? {
		id: closestPad.id,
		cost: CONFIG.SURVIVAL.BUILD_COSTS[closestPad.id],
		totalWood,
		lockReasonFa: closestPad.id === "boat" ? getBoatBuildLock(state).reasonFa : void 0
	} : null;
	const getNodeDist = (n) => {
		const dShore = Math.hypot(playerX - n.x, playerZ - n.z);
		if (n.propKind === "fishing" && n.waterX !== void 0 && n.waterZ !== void 0) return Math.min(dShore, Math.hypot(playerX - n.waterX, playerZ - n.waterZ));
		return dShore;
	};
	let bestNode = null;
	let bestNodeDist = 1e400;
	for (const node of state.nodes) {
		if (node.cooldownRemaining > 0) continue;
		const d = getNodeDist(node);
		if (d <= node.range && d < bestNodeDist) {
			bestNodeDist = d;
			bestNode = node;
		}
	}
	let bestPrey = null;
	let bestPreyScore = 1e400;
	const bowEquipped = state.equippedWeapon === "bow" && state.unlockedWeapons.bow;
	const huntRange = bowEquipped ? CONFIG.SURVIVAL.HARVEST_RANGE_BOW : state.hasSpear ? CONFIG.SURVIVAL.HARVEST_RANGE_COMBAT : Math.max(CONFIG.SURVIVAL.HARVEST_RANGE_HUNT, CONFIG.SURVIVAL.HARVEST_RANGE_COMBAT * .92);
	for (const actor of state.wildlife.actors) {
		if (!actor.visible || actor.koTimer > 0 || actor.respawnTimer > 0) continue;
		const spec = getAnimalSpecies(actor.speciesId);
		const hostile = isHostilePredatorActor(actor);
		if (!spec || !spec.huntable && !spec.fishable && !hostile) continue;
		const effRange = spec.fishable ? Math.max(huntRange, CONFIG.SURVIVAL.HARVEST_RANGE_FISHING) : bowEquipped ? huntRange : hostile ? Math.max(huntRange, CONFIG.SURVIVAL.HARVEST_RANGE_COMBAT) : state.hasSpear ? CONFIG.SURVIVAL.HARVEST_RANGE_HUNT : CONFIG.SURVIVAL.HARVEST_RANGE_HUNT * .84;
		const d = Math.hypot(playerX - actor.x, playerZ - actor.z);
		const score = d - (hostile ? d <= CONFIG.SURVIVAL.HARVEST_RANGE_COMBAT ? 2.5 : !backpackHasRoom ? 6 : 1.2 : 0);
		if (d <= effRange && score < bestPreyScore) {
			bestPreyScore = score;
			bestPrey = actor;
		}
	}
	let bestSecret = null;
	let bestSecretDist = 1e400;
	for (const sec of state.secretSpots) {
		if (state.discoveredSecrets.includes(sec.id)) continue;
		const d = Math.hypot(playerX - sec.x, playerZ - sec.z);
		if (d <= CONFIG.SURVIVAL.HARVEST_RANGE_SECRET && d < bestSecretDist) {
			bestSecretDist = d;
			bestSecret = sec;
		}
	}
	let bestMystery = null;
	let bestMysteryDist = 1e400;
	for (const mys of state.mysterySpots) {
		if (state.discoveredMysteries.includes(mys.id)) continue;
		const d = Math.hypot(playerX - mys.x, playerZ - mys.z);
		if (d <= CONFIG.SURVIVAL.HARVEST_RANGE_MYSTERY && d < bestMysteryDist) {
			bestMysteryDist = d;
			bestMystery = mys;
		}
	}
	let bestBone = null;
	let bestBoneDist = 1e400;
	for (const bone of state.ancientBoneSites) {
		if (state.inspectedBones.includes(bone.id)) continue;
		const d = Math.hypot(playerX - bone.x, playerZ - bone.z);
		if (d <= CONFIG.SURVIVAL.HARVEST_RANGE_BONE && d < bestBoneDist) {
			bestBoneDist = d;
			bestBone = bone;
		}
	}
	const nearWreck = !state.wreckLooted && state.wreckSite && Math.hypot(playerX - state.wreckSite.x, playerZ - state.wreckSite.z) <= CONFIG.SURVIVAL.HARVEST_RANGE_WRECK;
	const templeX = CONFIG.ISLAND.SHIPWRECK.HULL_CX;
	const templeZ = CONFIG.ISLAND.SHIPWRECK.HULL_CZ;
	const nearTempleDoor = !state.templeRelicClaimed && Math.hypot(playerX - templeX, playerZ - templeZ) <= CONFIG.SURVIVAL.HARVEST_RANGE_TEMPLE;
	const canIgniteHere = !state.fireLit && distCamp <= camp.COLLIDER_R + 1.95;
	const activeThreatInMelee = Boolean(bestPrey && isHostilePredatorActor(bestPrey) && Math.hypot(playerX - bestPrey.x, playerZ - bestPrey.z) <= CONFIG.SURVIVAL.HARVEST_RANGE_COMBAT && (bestPrey.attackState !== "idle" || Boolean(bestPrey.enraged) || Math.hypot(playerX - bestPrey.x, playerZ - bestPrey.z) <= 2.9));
	let focused = null;
	if (activeThreatInMelee && bestPrey && !bowEquipped) {
		const spec = getAnimalSpecies(bestPrey.speciesId);
		const maxHp = bestPrey.maxHp ?? getSpeciesMaxHp(bestPrey.speciesId);
		const hp = bestPrey.hp ?? maxHp;
		focused = {
			kind: "prey",
			id: bestPrey.id,
			action: "hunt",
			labelFa: hp < maxHp ? `دفاع و نبرد با ${spec?.nameFa ?? "دشمن"} (${hp}/${maxHp})` : `دفاع و نبرد با ${spec?.nameFa ?? "دشمن"}`,
			x: bestPrey.x,
			y: bestPrey.y,
			z: bestPrey.z,
			blockedReason: state.energy < CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT * .5 ? "low_energy" : void 0
		};
	} else if (closestPad) {
		const cost = CONFIG.SURVIVAL.BUILD_COSTS[closestPad.id];
		const boatLock = closestPad.id === "boat" ? getBoatBuildLock(state) : {};
		const blockedReason = closestPad.id === "boat" ? boatLock.blockedReason : totalWood < cost ? "need_wood" : void 0;
		focused = {
			kind: "pad",
			id: closestPad.id,
			action: "build",
			labelFa: closestPad.id === "boat" && boatLock.reasonFa ? boatLock.reasonFa : `ساخت ${PAD_NAMES_FA[closestPad.id]} (${toPersianDigits(cost)} چوب)`,
			x: closestPad.x,
			y: closestPad.y,
			z: closestPad.z,
			blockedReason,
			woodCost: cost
		};
	} else if (bestSecret) focused = {
		kind: "secret",
		id: bestSecret.id,
		action: "secret_open",
		labelFa: `گشودن راز: ${bestSecret.nameFa}`,
		x: bestSecret.x,
		y: bestSecret.y,
		z: bestSecret.z
	};
	else if (bestMystery) focused = {
		kind: "mystery",
		id: bestMystery.id,
		action: "mystery_open",
		labelFa: `بررسی ${bestMystery.nameFa} (پاداش یا خطر!)`,
		x: bestMystery.x,
		y: bestMystery.y,
		z: bestMystery.z
	};
	else if (nearTempleDoor) {
		const totalBones = Math.max(1, state.ancientBoneSites.length);
		const hasAllBones = state.inspectedBones.length >= totalBones;
		focused = {
			kind: "temple_door",
			id: "buried_temple_door",
			action: "temple_open",
			labelFa: hasAllBones ? "گشودن درب معبد سنگی و دریافت آیتم مخفی" : `درب معبد قفل است (${state.inspectedBones.length}/${totalBones} استخوان)`,
			x: templeX,
			y: .4,
			z: templeZ,
			blockedReason: hasAllBones ? void 0 : "need_bones"
		};
	} else if (nearWreck && state.wreckSite) focused = {
		kind: "wreck",
		id: "airplane_wreck",
		action: "salvage",
		labelFa: "جست‌وجوی لاشه هواپیما (+چوب، سکه و پادزهر)",
		x: state.wreckSite.x,
		y: state.wreckSite.y,
		z: state.wreckSite.z
	};
	else if (bestBone) focused = {
		kind: "bone_shrine",
		id: bestBone.id,
		action: "inspect",
		labelFa: `بررسی ${bestBone.nameFa}`,
		x: bestBone.x,
		y: bestBone.y,
		z: bestBone.z
	};
	else if (builtBoatPad) {
		const canWinVoyage = isBoatVictoryReady(state);
		focused = {
			kind: "boat_voyage",
			id: "boat_voyage",
			action: "voyage",
			labelFa: canWinVoyage ? "بادبان بکش! سفر پیروزمندانه به خانه" : state.boatVoyageCooldown > 0 ? `آماده‌سازی سفر دریایی (${toPersianDigits(Math.ceil(state.boatVoyageCooldown))} ث)` : "گشت دریایی با کشتی (+سکه و ماهی)",
			x: builtBoatPad.x,
			y: builtBoatPad.y,
			z: builtBoatPad.z,
			blockedReason: canWinVoyage ? void 0 : state.boatVoyageCooldown > 0 ? "cooldown" : void 0
		};
	} else if (bowEquipped && bestPrey) {
		const spec = getAnimalSpecies(bestPrey.speciesId);
		const isHostile = isHostilePredatorActor(bestPrey);
		focused = {
			kind: "prey",
			id: bestPrey.id,
			action: "bow_hunt",
			labelFa: `${isHostile ? "نبرد با کمان" : "شکار با کمان"}: ${spec?.nameFa ?? "جانور"}`,
			x: bestPrey.x,
			y: bestPrey.y,
			z: bestPrey.z,
			blockedReason: !isHostile && !backpackHasRoom ? "backpack_full" : state.energy < CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT ? "low_energy" : void 0
		};
	} else if (bestPrey && isHostilePredatorActor(bestPrey) && Math.hypot(playerX - bestPrey.x, playerZ - bestPrey.z) <= CONFIG.SURVIVAL.HARVEST_RANGE_COMBAT) {
		const spec = getAnimalSpecies(bestPrey.speciesId);
		const maxHp = bestPrey.maxHp ?? getSpeciesMaxHp(bestPrey.speciesId);
		const hp = bestPrey.hp ?? maxHp;
		focused = {
			kind: "prey",
			id: bestPrey.id,
			action: "hunt",
			labelFa: hp < maxHp ? `نبرد با ${spec?.nameFa ?? "دشمن"} (${hp}/${maxHp})` : `نبرد با ${spec?.nameFa ?? "دشمن"}`,
			x: bestPrey.x,
			y: bestPrey.y,
			z: bestPrey.z,
			blockedReason: state.energy < CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT * .5 ? "low_energy" : void 0
		};
	} else if (bestNode) {
		const fishingAction = state.equippedWeapon === "spear" && state.hasSpear ? "spear_fish" : "cast_fish";
		const action = bestNode.kind === "wood" ? "chop" : bestNode.kind === "banana" ? "climb" : bestNode.kind === "fish" ? fishingAction : "forage";
		const labelFa = bestNode.kind === "wood" ? "قطع درخت با تبر" : bestNode.kind === "banana" ? "بالا رفتن و چیدن موز" : bestNode.kind === "fish" ? action === "spear_fish" ? "صید ماهی با نیزه" : "ماهی‌گیری با قلاب" : bestNode.kind === "shell" ? "جمع‌آوری صدف ساحلی" : "چیدن توت جنگلی";
		focused = {
			kind: "node",
			id: bestNode.id,
			action,
			labelFa,
			x: bestNode.x,
			y: bestNode.y,
			z: bestNode.z,
			blockedReason: !backpackHasRoom ? "backpack_full" : state.energy < bestNode.energyCost ? "low_energy" : void 0
		};
	} else if (bestPrey) {
		const spec = getAnimalSpecies(bestPrey.speciesId);
		const isFishActor = Boolean(spec?.fishable);
		const hostile = isHostilePredatorActor(bestPrey);
		const needsSpear = Boolean(!isFishActor && !hostile && spec?.requiresSpear && !state.hasSpear);
		const fishAct = state.equippedWeapon === "spear" && state.hasSpear ? "spear_fish" : "cast_fish";
		focused = {
			kind: "prey",
			id: bestPrey.id,
			action: isFishActor ? fishAct : "hunt",
			labelFa: isFishActor ? `صید ${spec?.nameFa ?? "ماهی"}` : hostile ? `نبرد با ${spec?.nameFa ?? "شکارچی"}` : `شکار ${spec?.nameFa ?? "جانور"}`,
			x: bestPrey.x,
			y: bestPrey.y,
			z: bestPrey.z,
			blockedReason: !hostile && !backpackHasRoom ? "backpack_full" : needsSpear ? "need_spear" : state.energy < (hostile ? CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT * .5 : CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT) ? "low_energy" : void 0
		};
	} else if (canIgniteHere) {
		const needCost = CONFIG.SURVIVAL.FIRE_IGNITE_WOOD_COST;
		focused = {
			kind: "campfire_ignite",
			id: "campfire_ignite",
			action: "cook",
			labelFa: `روشن کردن آتش کمپ (${needCost} چوب)`,
			x: camp.CX,
			y: 0,
			z: camp.CZ,
			blockedReason: totalWood < needCost ? "need_wood" : void 0,
			woodCost: needCost
		};
	}
	if (targetRequest) {
		if (targetRequest.kind === "node") {
			const n = state.nodes.find((item) => item.id === targetRequest.id && item.cooldownRemaining <= 0);
			if (n && getNodeDist(n) <= n.range + .65) {
				const fishingAction = state.equippedWeapon === "spear" && state.hasSpear ? "spear_fish" : "cast_fish";
				focused = {
					kind: "node",
					id: n.id,
					action: n.kind === "wood" ? "chop" : n.kind === "banana" ? "climb" : n.kind === "fish" ? fishingAction : "forage",
					labelFa: n.kind === "wood" ? "قطع درخت با تبر" : n.kind === "fish" ? "صید ماهی" : "جمع‌آوری منبع",
					x: n.x,
					y: n.y,
					z: n.z,
					blockedReason: !backpackHasRoom ? "backpack_full" : state.energy < n.energyCost ? "low_energy" : void 0
				};
			}
		} else if (targetRequest.kind === "prey") {
			const a = state.wildlife.actors.find((act) => act.id === targetRequest.id && act.visible && act.koTimer <= 0 && act.respawnTimer <= 0);
			const spec = a ? getAnimalSpecies(a.speciesId) : void 0;
			const hostile = a ? isHostilePredatorActor(a) : false;
			const effRange = spec?.fishable ? Math.max(huntRange, CONFIG.SURVIVAL.HARVEST_RANGE_FISHING) : hostile ? Math.max(huntRange, CONFIG.SURVIVAL.HARVEST_RANGE_COMBAT) : huntRange;
			if (a && spec && (spec.huntable || spec.fishable || hostile) && Math.hypot(playerX - a.x, playerZ - a.z) <= effRange + .95) {
				const isFishActor = Boolean(spec.fishable);
				const needsSpear = Boolean(!isFishActor && !hostile && !bowEquipped && spec.requiresSpear && !state.hasSpear);
				const fishAct = state.equippedWeapon === "spear" && state.hasSpear ? "spear_fish" : "cast_fish";
				focused = {
					kind: "prey",
					id: a.id,
					action: isFishActor ? fishAct : bowEquipped ? "bow_hunt" : "hunt",
					labelFa: isFishActor ? `صید ${spec.nameFa}` : hostile ? `نبرد با ${spec.nameFa}` : `شکار ${spec.nameFa}`,
					x: a.x,
					y: a.y,
					z: a.z,
					blockedReason: !hostile && !backpackHasRoom ? "backpack_full" : needsSpear ? "need_spear" : state.energy < (hostile ? CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT * .5 : CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT) ? "low_energy" : void 0
				};
			}
		} else if (targetRequest.kind === "pad") {
			const p = state.buildPads.find((pad) => pad.id === targetRequest.id && !state.buildings[pad.id]);
			if (p && Math.hypot(playerX - p.x, playerZ - p.z) <= CONFIG.SURVIVAL.HARVEST_RANGE_BUILD + .5) {
				const cost = CONFIG.SURVIVAL.BUILD_COSTS[p.id];
				const boatLock = p.id === "boat" ? getBoatBuildLock(state) : {};
				focused = {
					kind: "pad",
					id: p.id,
					action: "build",
					labelFa: p.id === "boat" && boatLock.reasonFa ? boatLock.reasonFa : `ساخت ${PAD_NAMES_FA[p.id]}`,
					x: p.x,
					y: p.y,
					z: p.z,
					blockedReason: p.id === "boat" ? boatLock.blockedReason : totalWood < cost ? "need_wood" : void 0,
					woodCost: cost
				};
			}
		} else if (targetRequest.kind === "secret") {
			const sec = state.secretSpots.find((s) => s.id === targetRequest.id && !state.discoveredSecrets.includes(s.id));
			if (sec && Math.hypot(playerX - sec.x, playerZ - sec.z) <= CONFIG.SURVIVAL.HARVEST_RANGE_SECRET + .5) focused = {
				kind: "secret",
				id: sec.id,
				action: "secret_open",
				labelFa: `گشودن راز: ${sec.nameFa}`,
				x: sec.x,
				y: sec.y,
				z: sec.z
			};
		} else if (targetRequest.kind === "mystery") {
			const mys = state.mysterySpots.find((m) => m.id === targetRequest.id && !state.discoveredMysteries.includes(m.id));
			if (mys && Math.hypot(playerX - mys.x, playerZ - mys.z) <= CONFIG.SURVIVAL.HARVEST_RANGE_MYSTERY + .5) focused = {
				kind: "mystery",
				id: mys.id,
				action: "mystery_open",
				labelFa: `بررسی ${mys.nameFa} (پاداش یا خطر!)`,
				x: mys.x,
				y: mys.y,
				z: mys.z
			};
		} else if (targetRequest.kind === "wreck" && state.wreckSite && !state.wreckLooted) {
			if (Math.hypot(playerX - state.wreckSite.x, playerZ - state.wreckSite.z) <= CONFIG.SURVIVAL.HARVEST_RANGE_WRECK + .8) focused = {
				kind: "wreck",
				id: "airplane_wreck",
				action: "salvage",
				labelFa: "جست‌وجوی لاشه هواپیما",
				x: state.wreckSite.x,
				y: state.wreckSite.y,
				z: state.wreckSite.z
			};
		} else if (targetRequest.kind === "bone_shrine") {
			const b = state.ancientBoneSites.find((site) => site.id === targetRequest.id && !state.inspectedBones.includes(site.id));
			if (b && Math.hypot(playerX - b.x, playerZ - b.z) <= CONFIG.SURVIVAL.HARVEST_RANGE_BONE + .6) focused = {
				kind: "bone_shrine",
				id: b.id,
				action: "inspect",
				labelFa: `بررسی ${b.nameFa}`,
				x: b.x,
				y: b.y,
				z: b.z
			};
		} else if (targetRequest.kind === "temple_door" && !state.templeRelicClaimed) {
			if (Math.hypot(playerX - templeX, playerZ - templeZ) <= CONFIG.SURVIVAL.HARVEST_RANGE_TEMPLE + .85) {
				const totalBones = Math.max(1, state.ancientBoneSites.length);
				const hasAllBones = state.inspectedBones.length >= totalBones;
				focused = {
					kind: "temple_door",
					id: "buried_temple_door",
					action: "temple_open",
					labelFa: hasAllBones ? "گشودن درب معبد سنگی و دریافت آیتم مخفی" : `درب معبد قفل است (${state.inspectedBones.length}/${totalBones} استخوان)`,
					x: templeX,
					y: .4,
					z: templeZ,
					blockedReason: hasAllBones ? void 0 : "need_bones"
				};
			}
		} else if (targetRequest.kind === "campfire_ignite" && !state.fireLit && state.nearCampfire) {
			const needCost = CONFIG.SURVIVAL.FIRE_IGNITE_WOOD_COST;
			focused = {
				kind: "campfire_ignite",
				id: "campfire_ignite",
				action: "cook",
				labelFa: `روشن کردن آتش کمپ (${needCost} چوب)`,
				x: camp.CX,
				y: 0,
				z: camp.CZ,
				blockedReason: totalWood < needCost ? "need_wood" : void 0,
				woodCost: needCost
			};
		}
	}
	state.focusedTarget = focused;
	state.backpackFullBlocked = Boolean(focused && focused.blockedReason === "backpack_full");
	state.needSpearBlocked = false;
	state.needSpearHuntBlocked = Boolean(focused && focused.blockedReason === "need_spear");
	let harvested;
	let fishingMissed;
	let hunted;
	let meleeStrike;
	let builtUpgrade;
	let openedSecret;
	let openedMystery;
	let wreckSalvaged;
	let boneInspected;
	let templeOpened;
	let templeLockedNotice;
	let fireLitNow;
	let arrowShot;
	let hammerSlam;
	let boatVoyageNotice;
	let boatVoyageVictoryReady;
	const grantPreyKillRewards = (preyActor, weaponUsed, isRanged = false) => {
		const preySpec = getAnimalSpecies(preyActor.speciesId);
		const bowLvl = state.weaponLevels.bow;
		const spearLvl = state.weaponLevels.spear;
		const baseYield = (preySpec?.meatYield ?? 1) + (weaponUsed === "bow" && bowLvl >= 3 ? 1 : 0);
		const amount = Math.min(baseYield, Math.max(0, state.backpackCapacity - getBackpackUsed(state)));
		const cookedDrop = state.hasFireSpear || weaponUsed === "bow" && bowLvl >= 4 || weaponUsed === "spear" && state.hasSpear && spearLvl >= 4;
		if (amount > 0) {
			if (cookedDrop) state.cookedMeat += amount;
			else {
				state.carried.meat += amount;
				for (let i = 0; i < amount; i += 1) state.carriedStack.push("meat");
			}
		}
		state.huntedCount += 1;
		const hostile = isHostilePredatorActor(preyActor);
		const bonusCoins = (hostile || preyActor.category === "night_predator" ? 4 : 1) + (state.weaponLevels[weaponUsed] >= 5 ? 2 : 0);
		state.coins += bonusCoins;
		earnedCoins += bonusCoins;
		pushXp(hostile || preyActor.category === "night_predator" ? 14 : 9);
		hunted = {
			actorId: preyActor.id,
			speciesId: preyActor.speciesId,
			amount,
			x: preyActor.x,
			y: preyActor.y,
			z: preyActor.z,
			ranged: isRanged
		};
		return amount;
	};
	if (!moved && !state.activeNodeId && !state.activeBuildId && !state.activeHuntActorId && bestNode?.propKind === "fishing" && bestNode.cooldownRemaining <= 0 && backpackHasRoom && state.energy >= bestNode.energyCost && state.autoFishCooldown <= 0 && bestNode) {
		state.autoFishIdleTimer += dt;
		if (state.autoFishIdleTimer >= .35) {
			state.activeNodeId = bestNode.id;
			state.harvestProgress = 0;
			state.autoFishIdleTimer = 0;
		}
	} else state.autoFishIdleTimer = 0;
	if (rangedShot && bowEquipped) {
		const bowLvl = state.weaponLevels.bow;
		let targetActor = rangedShot.actorId ? state.wildlife.actors.find((a) => a.id === rangedShot.actorId && a.visible && a.koTimer <= 0 && a.respawnTimer <= 0 && Math.hypot(a.x - playerX, a.z - playerZ) <= CONFIG.SURVIVAL.HARVEST_RANGE_BOW + 1.5) : void 0;
		if (!targetActor) {
			let bestDist = 2.6;
			for (const a of state.wildlife.actors) {
				if (!a.visible || a.koTimer > 0 || a.respawnTimer > 0) continue;
				if (!getAnimalSpecies(a.speciesId)?.huntable && !isHostilePredatorActor(a)) continue;
				const distFromClick = Math.hypot(a.x - rangedShot.x, a.z - rangedShot.z);
				if (Math.hypot(a.x - playerX, a.z - playerZ) <= CONFIG.SURVIVAL.HARVEST_RANGE_BOW + 1.5 && distFromClick < bestDist) {
					bestDist = distFromClick;
					targetActor = a;
				}
			}
		}
		arrowShot = {
			fromX: playerX,
			fromY: 1.15,
			fromZ: playerZ,
			toX: targetActor ? targetActor.x : rangedShot.x,
			toY: targetActor ? targetActor.y + .45 : .4,
			toZ: targetActor ? targetActor.z : rangedShot.z
		};
		state.activeAction = "bow_hunt";
		state.actionTargetX = arrowShot.toX;
		state.actionTargetZ = arrowShot.toZ;
		state.actionProgress = 1;
		state.combatSwingTimer = .32;
		pushWeaponXp("bow", targetActor ? 10 : 3);
		if (targetActor) {
			const preySpec = getAnimalSpecies(targetActor.speciesId);
			const bowDmg = 2 + (bowLvl >= 3 ? 1 : 0);
			const hitRes = damageAnimalActor(targetActor, bowDmg, playerX, playerZ, world);
			state.energy = Math.max(1, state.energy - CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT * .75);
			meleeStrike = {
				actorId: targetActor.id,
				speciesId: targetActor.speciesId,
				nameFa: preySpec?.nameFa ?? "جانور",
				damage: bowDmg,
				defeated: hitRes.defeated,
				x: targetActor.x,
				y: targetActor.y,
				z: targetActor.z,
				hp: hitRes.hp,
				maxHp: hitRes.maxHp
			};
			if (hitRes.defeated) grantPreyKillRewards(targetActor, "bow", true);
		}
	} else if (triggerInteract || targetRequest) {
		if (state.equippedWeapon === "hammer" && state.unlockedWeapons.hammer && (!focused || focused.kind === "prey") && state.hammerSlamCooldown <= 0) {
			const hammerLvl = state.weaponLevels.hammer;
			state.hammerSlamCooldown = Math.max(.85, 1.6 - (hammerLvl - 1) * .14);
			const aoeRange = CONFIG.SURVIVAL.HAMMER_AOE_RANGE + (hammerLvl - 1) * .65;
			let stunnedCount = 0;
			const hammerDmg = 2 + (hammerLvl >= 3 ? 2 : 0);
			for (const actor of state.wildlife.actors) {
				if (!actor.visible || actor.koTimer > 0 || actor.respawnTimer > 0) continue;
				if (Math.hypot(actor.x - playerX, actor.z - playerZ) <= aoeRange) {
					stunnedCount += 1;
					if (isHostilePredatorActor(actor)) {
						const preySpec = getAnimalSpecies(actor.speciesId);
						const hitRes = damageAnimalActor(actor, hammerDmg, playerX, playerZ, world);
						if (!meleeStrike) meleeStrike = {
							actorId: actor.id,
							speciesId: actor.speciesId,
							nameFa: preySpec?.nameFa ?? "دشمن",
							damage: hammerDmg,
							defeated: hitRes.defeated,
							x: actor.x,
							y: actor.y,
							z: actor.z,
							hp: hitRes.hp,
							maxHp: hitRes.maxHp
						};
						if (hitRes.defeated) grantPreyKillRewards(actor, "hammer", false);
						else actor.stunTimer = Math.max(actor.stunTimer, CONFIG.SURVIVAL.HAMMER_STUN_SEC + (hammerLvl - 1) * 1.2);
					} else actor.stunTimer = CONFIG.SURVIVAL.HAMMER_STUN_SEC + (hammerLvl - 1) * 1.2;
				}
			}
			state.activeAction = "hammer_slam";
			state.actionProgress = 1;
			state.combatSwingTimer = .36;
			pushXp(stunnedCount > 0 ? 10 : 3);
			pushWeaponXp("hammer", stunnedCount > 0 ? 12 : 5);
			hammerSlam = {
				x: playerX,
				y: 0,
				z: playerZ,
				stunnedCount,
				lightningStrike: hammerLvl >= 3
			};
		} else if (focused && !focused.blockedReason) {
			if (focused.kind === "pad") {
				state.activeBuildId = focused.id;
				state.activeNodeId = null;
				state.activeHuntActorId = null;
				state.harvestProgress = 0;
				state.huntProgress = 0;
			} else if (focused.kind === "secret") {
				const res = openSecretSpot(state, focused.id, playerX, playerZ, randomFn);
				if (res.opened && res.secret) {
					const coinsDelta = res.coinsDelta ?? 0;
					const energyDelta = res.energyDelta ?? 0;
					if (coinsDelta > 0) earnedCoins += coinsDelta;
					if (energyDelta < 0) damageTaken += Math.abs(energyDelta);
					openedSecret = {
						id: res.secret.id,
						nameFa: res.secret.nameFa,
						x: res.secret.x,
						y: res.secret.y,
						z: res.secret.z,
						isTrap: Boolean(res.isTrap),
						energyDelta,
						coinsDelta,
						notice: res.notice ?? res.secret.nameFa
					};
					state.activeAction = "secret_open";
					state.actionProgress = 1;
				}
			} else if (focused.kind === "mystery") {
				const res = inspectMysterySpot(state, focused.id, playerX, playerZ, randomFn);
				if (res.opened && res.mystery) {
					const coinsDelta = res.coinsDelta ?? 0;
					const energyDelta = res.energyDelta ?? 0;
					if (coinsDelta > 0) earnedCoins += coinsDelta;
					if (energyDelta < 0) damageTaken += Math.abs(energyDelta);
					if (res.poisonedSec) poisonedSec = Math.max(poisonedSec ?? 0, res.poisonedSec);
					openedMystery = {
						id: res.mystery.id,
						kind: res.mystery.kind,
						nameFa: res.mystery.nameFa,
						x: res.mystery.x,
						y: res.mystery.y,
						z: res.mystery.z,
						isHarmful: Boolean(res.isHarmful),
						energyDelta,
						coinsDelta,
						poisonedSec: res.poisonedSec,
						notice: res.notice ?? res.mystery.nameFa
					};
					state.activeAction = "mystery_open";
					state.actionProgress = 1;
				}
			} else if (focused.kind === "wreck") {
				if (salvagePlaneWreck(state, playerX, playerZ).salvaged && state.wreckSite) {
					earnedCoins += 8;
					wreckSalvaged = {
						x: state.wreckSite.x,
						y: state.wreckSite.y,
						z: state.wreckSite.z
					};
					state.activeAction = "salvage";
					state.actionProgress = 1;
				}
			} else if (focused.kind === "bone_shrine") {
				const res = inspectAncientBones(state, focused.id, playerX, playerZ);
				if (res.inspected && res.bone) {
					earnedCoins += 5;
					boneInspected = {
						id: res.bone.id,
						nameFa: res.bone.nameFa,
						loreFa: res.bone.loreFa,
						x: res.bone.x,
						y: res.bone.y,
						z: res.bone.z
					};
					state.activeAction = "inspect";
					state.actionProgress = 1;
				}
			} else if (focused.kind === "temple_door") {
				const res = openBuriedTempleDoor(state, playerX, playerZ);
				if (res.opened) {
					earnedCoins += 40;
					templeOpened = {
						x: templeX,
						y: .4,
						z: templeZ,
						notice: res.notice
					};
					state.activeAction = "temple_open";
					state.actionProgress = 1;
				}
			} else if (focused.kind === "campfire_ignite") {
				if (lightCampfire(state)) {
					earnedCoins += 2;
					fireLitNow = true;
					state.activeAction = "cook";
					state.actionProgress = 1;
				}
			} else if (focused.kind === "boat_voyage") {
				if (isBoatVictoryReady(state)) boatVoyageVictoryReady = true;
				else {
					state.boatVoyageCooldown = 20;
					state.coins += 10;
					earnedCoins += 10;
					const bonusFish = Math.min(2, freeSlots);
					if (bonusFish > 0) {
						state.carried.fish += bonusFish;
						for (let i = 0; i < bonusFish; i += 1) state.carriedStack.push("fish");
					}
					state.stashed.shell += 2;
					pushXp(20);
					boatVoyageNotice = "گشت دریایی با کشتی: +۱۰ سکه، +۲ صدف و صید تازه!";
				}
			} else if (focused.kind === "node") {
				state.activeNodeId = focused.id;
				state.activeBuildId = null;
				state.activeHuntActorId = null;
				state.harvestProgress = 0;
				state.huntProgress = 0;
			} else if (focused.kind === "prey") {
				const preyActor = state.wildlife.actors.find((a) => a.id === focused.id);
				const preySpec = preyActor ? getAnimalSpecies(preyActor.speciesId) : void 0;
				if (bowEquipped && preyActor && preySpec) {
					const bowLvl = state.weaponLevels.bow;
					const bowDmg = 2 + (bowLvl >= 3 ? 1 : 0);
					const hitRes = damageAnimalActor(preyActor, bowDmg, playerX, playerZ, world);
					state.energy = Math.max(1, state.energy - CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT * .8);
					pushWeaponXp("bow", 11);
					arrowShot = {
						fromX: playerX,
						fromY: 1.15,
						fromZ: playerZ,
						toX: preyActor.x,
						toY: preyActor.y + .45,
						toZ: preyActor.z
					};
					meleeStrike = {
						actorId: preyActor.id,
						speciesId: preyActor.speciesId,
						nameFa: preySpec.nameFa,
						damage: bowDmg,
						defeated: hitRes.defeated,
						x: preyActor.x,
						y: preyActor.y,
						z: preyActor.z,
						hp: hitRes.hp,
						maxHp: hitRes.maxHp
					};
					if (hitRes.defeated) grantPreyKillRewards(preyActor, "bow", true);
					if (bowLvl >= 3) {
						const secondPrey = state.wildlife.actors.find((a) => a.id !== preyActor.id && a.visible && a.koTimer <= 0 && a.respawnTimer <= 0 && (getAnimalSpecies(a.speciesId)?.huntable || isHostilePredatorActor(a)) && Math.hypot(a.x - preyActor.x, a.z - preyActor.z) <= 4.5);
						if (secondPrey) {
							if (damageAnimalActor(secondPrey, bowDmg, playerX, playerZ, world).defeated) {
								state.huntedCount += 1;
								state.coins += 2;
								earnedCoins += 2;
							}
						}
					}
					state.activeAction = "bow_hunt";
					state.actionTargetX = preyActor.x;
					state.actionTargetZ = preyActor.z;
					state.actionProgress = 1;
					state.combatSwingTimer = .32;
				} else if (preyActor && isHostilePredatorActor(preyActor) && !preySpec?.fishable) {
					if (state.meleeCombatCooldown <= 0) {
						const activeWeapon = state.equippedWeapon === "bow" ? "axe" : state.equippedWeapon;
						const dmg = activeWeapon === "spear" && state.hasSpear ? 2 + (state.hasFireSpear ? 1 : 0) + (state.weaponLevels.spear >= 4 ? 1 : 0) : activeWeapon === "hammer" && state.unlockedWeapons.hammer ? 2 + (state.weaponLevels.hammer >= 3 ? 1 : 0) : 1 + (state.weaponLevels.axe >= 3 ? 1 : 0);
						const hitRes = damageAnimalActor(preyActor, dmg, playerX, playerZ, world);
						state.meleeCombatCooldown = CONFIG.SURVIVAL.MELEE_STRIKE_COOLDOWN_SEC;
						state.energy = Math.max(1, state.energy - CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT * .5);
						state.activeBuildId = null;
						state.activeNodeId = null;
						state.activeHuntActorId = null;
						state.activeAction = "hunt";
						state.actionTargetX = preyActor.x;
						state.actionTargetZ = preyActor.z;
						state.actionProgress = 1;
						state.combatSwingTimer = .32;
						const xpWeapon = activeWeapon === "spear" && state.hasSpear ? "spear" : activeWeapon === "hammer" && state.unlockedWeapons.hammer ? "hammer" : "axe";
						pushWeaponXp(xpWeapon, hitRes.defeated ? 13 : 7);
						meleeStrike = {
							actorId: preyActor.id,
							speciesId: preyActor.speciesId,
							nameFa: preySpec?.nameFa ?? "دشمن",
							damage: dmg,
							defeated: hitRes.defeated,
							x: preyActor.x,
							y: preyActor.y,
							z: preyActor.z,
							hp: hitRes.hp,
							maxHp: hitRes.maxHp
						};
						if (hitRes.defeated) grantPreyKillRewards(preyActor, xpWeapon, false);
					}
				} else {
					if (preyActor && (preyActor.speciesId === "boar" || preyActor.speciesId === "pirate_crab")) enrageAnimal(preyActor);
					state.activeHuntActorId = focused.id;
					state.activeBuildId = null;
					state.activeNodeId = null;
					state.huntProgress = 0;
					state.harvestProgress = 0;
				}
			}
		} else if (focused && focused.blockedReason === "low_energy") state.lowEnergyBlocked = true;
		else if (focused && focused.kind === "temple_door" && focused.blockedReason === "need_bones") templeLockedNotice = openBuriedTempleDoor(state, playerX, playerZ).notice;
	}
	if (state.activeBuildId) {
		const pad = state.buildPads.find((p) => p.id === state.activeBuildId);
		const cost = pad ? CONFIG.SURVIVAL.BUILD_COSTS[pad.id] : 999;
		const boatBlocked = pad?.id === "boat" && Boolean(getBoatBuildLock(state).blockedReason);
		if (!pad || state.buildings[pad.id] || boatBlocked || totalWood < cost || Math.hypot(playerX - pad.x, playerZ - pad.z) > CONFIG.SURVIVAL.HARVEST_RANGE_BUILD + .45) {
			state.activeBuildId = null;
			state.actionProgress = 0;
		}
	}
	if (state.activeNodeId) {
		const node = state.nodes.find((n) => n.id === state.activeNodeId);
		if (!node || node.cooldownRemaining > 0 || !backpackHasRoom || state.energy < node.energyCost || getNodeDist(node) > node.range + .65) {
			state.activeNodeId = null;
			state.harvestProgress = 0;
			state.actionProgress = 0;
		}
	}
	if (state.activeHuntActorId) {
		const prey = state.wildlife.actors.find((a) => a.id === state.activeHuntActorId);
		const spec = prey ? getAnimalSpecies(prey.speciesId) : void 0;
		const effRange = spec?.fishable ? Math.max(huntRange, CONFIG.SURVIVAL.HARVEST_RANGE_FISHING) : huntRange;
		if (!prey || !prey.visible || prey.koTimer > 0 || prey.respawnTimer > 0 || !spec || !backpackHasRoom || !spec.fishable && spec.requiresSpear && !state.hasSpear || state.energy < CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT || Math.hypot(playerX - prey.x, playerZ - prey.z) > effRange + 1) {
			state.activeHuntActorId = null;
			state.huntProgress = 0;
			state.actionProgress = 0;
		}
	}
	if (state.activeBuildId) {
		const pad = state.buildPads.find((p) => p.id === state.activeBuildId);
		const cost = CONFIG.SURVIVAL.BUILD_COSTS[pad.id];
		const hammerBonus = state.equippedWeapon === "hammer" && state.unlockedWeapons.hammer ? 2 + (state.weaponLevels.hammer - 1) * .45 : 1;
		state.activeAction = "build";
		state.actionTargetX = pad.x;
		state.actionTargetZ = pad.z;
		state.buildProgress[pad.id] += dt * hammerBonus / Math.max(.1, CONFIG.SURVIVAL.BUILD_DURATION_SEC);
		state.actionProgress = Math.min(1, state.buildProgress[pad.id]);
		if (state.buildProgress[pad.id] >= 1) {
			spendWood(state, cost);
			state.buildings[pad.id] = true;
			state.buildProgress[pad.id] = 1;
			state.backpackCapacity = recomputeBackpackCapacity(state);
			const reward = pad.id === "boat" ? 12 : 5;
			state.coins += reward;
			earnedCoins += reward;
			pushXp(pad.id === "boat" ? 30 : 20);
			if (state.equippedWeapon === "hammer" && state.unlockedWeapons.hammer) pushWeaponXp("hammer", 12);
			builtUpgrade = {
				id: pad.id,
				x: pad.x,
				y: pad.y,
				z: pad.z
			};
			state.activeBuildId = null;
			state.activeAction = "idle";
			state.actionProgress = 0;
			state.nearbyPad = null;
		}
	} else if (state.activeNodeId) {
		const node = state.nodes.find((n) => n.id === state.activeNodeId);
		state.lowEnergyBlocked = false;
		const isSpearFish = node.propKind === "fishing" && state.equippedWeapon === "spear" && state.hasSpear;
		state.activeAction = node.kind === "wood" ? "chop" : node.kind === "banana" ? "climb" : node.kind === "fish" ? isSpearFish ? "spear_fish" : "cast_fish" : "forage";
		state.actionTargetX = node.propKind === "fishing" && node.waterX !== void 0 ? node.waterX : node.x;
		state.actionTargetZ = node.propKind === "fishing" && node.waterZ !== void 0 ? node.waterZ : node.z;
		let speedMult = 1;
		if (node.kind === "fish") speedMult = getFishingSpeedMultiplier(state) * (isSpearFish ? 1.2 : 1);
		else if (node.kind === "wood") {
			const axeBonus = state.equippedWeapon === "axe" ? 1 + (state.weaponLevels.axe - 1) * .3 : 1;
			speedMult = (1 + state.skills.lumberjack * .25) * axeBonus;
		} else speedMult = 1 + state.skills.lumberjack * .25;
		state.harvestProgress += dt * speedMult / Math.max(.1, node.duration);
		state.actionProgress = Math.min(1, state.harvestProgress);
		if (state.harvestProgress >= 1) {
			if (node.propKind === "fishing" && randomFn() > getFishingCatchChance(state, node)) {
				node.cooldownRemaining = 3;
				state.autoFishCooldown = 2;
				state.energy = Math.max(1, state.energy - node.energyCost * .45);
				fishingMissed = {
					nodeId: node.id,
					x: node.x,
					z: node.z,
					notice: "ماهی قلاب را رها کرد و فرار کرد!"
				};
				if (state.hasSpear) pushWeaponXp("spear", 4);
			} else {
				let rawYield = 1;
				if (node.propKind === "fishing") {
					const rainBonus = state.weather === "rain" || state.weather === "storm" ? 1 : 0;
					const frenzyBonus = state.activeEvent === "fish_frenzy" && state.eventPhase === "active" ? 1 : 0;
					const pierOrFireBonus = state.hasFireSpear || node.id === "fish-spot-0" && state.buildings.pier ? 1 : 0;
					const spearLv3Bonus = state.hasSpear && state.weaponLevels.spear >= 3 ? 1 : 0;
					const baitBonus = state.baitCharges > 0 ? 1 : 0;
					if (state.baitCharges > 0) state.baitCharges -= 1;
					rawYield = 1 + rainBonus + frenzyBonus + pierOrFireBonus + spearLv3Bonus + baitBonus;
					if (rawYield === 1 && state.skills.angler > 0 && (state.dayCount + state.xp) % 2 === 0) rawYield = 2;
					if (state.hasSpear) pushWeaponXp("spear", 9);
					state.autoFishCooldown = 2.2;
				} else if (node.kind === "banana") rawYield = 2;
				else if (node.kind === "wood") {
					const axeLvl = state.weaponLevels.axe;
					if (state.equippedWeapon === "axe" && axeLvl >= 2) rawYield = axeLvl >= 3 ? 2 : state.xp % 2 === 0 ? 2 : 1;
					if (axeLvl >= 5) {
						state.coins += 1;
						earnedCoins += 1;
					}
					pushWeaponXp("axe", 10);
					if (state.equippedWeapon === "axe" && axeLvl >= 3) {
						const adj = state.nodes.find((other) => other.id !== node.id && other.kind === "wood" && other.cooldownRemaining <= 0 && Math.hypot(other.x - node.x, other.z - node.z) <= 3.2);
						if (adj && freeSlots - rawYield > 0) {
							adj.cooldownRemaining = adj.regrowDuration;
							rawYield += 1;
						}
					}
				}
				const amount = Math.min(rawYield, freeSlots);
				state.carried[node.kind] += amount;
				for (let i = 0; i < amount; i += 1) state.carriedStack.push(node.kind);
				state.energy = Math.max(1, state.energy - node.energyCost);
				if (node.kind !== "berries") state.hunger = Math.max(0, state.hunger - CONFIG.SURVIVAL.HUNGER_HARVEST_COST);
				node.cooldownRemaining = node.regrowDuration;
				pushXp(node.kind === "wood" || node.kind === "fish" ? 8 : 6);
				harvested = {
					nodeId: node.id,
					kind: node.kind,
					propKind: node.propKind,
					amount,
					x: node.x,
					y: node.y,
					z: node.z
				};
			}
			state.activeNodeId = null;
			state.harvestProgress = 0;
			state.actionProgress = 0;
			state.activeAction = "idle";
		}
	} else if (state.activeHuntActorId) {
		const prey = state.wildlife.actors.find((a) => a.id === state.activeHuntActorId);
		const spec = getAnimalSpecies(prey.speciesId);
		const isFishActor = Boolean(spec.fishable);
		state.lowEnergyBlocked = false;
		state.activeAction = isFishActor ? state.equippedWeapon === "spear" && state.hasSpear ? "spear_fish" : "cast_fish" : "hunt";
		state.actionTargetX = prey.x;
		state.actionTargetZ = prey.z;
		if (isFishActor) {
			const speedMult = getFishingSpeedMultiplier(state) * (state.equippedWeapon === "spear" && state.hasSpear ? 1.2 : 1);
			state.huntProgress += dt * speedMult / Math.max(.2, CONFIG.SURVIVAL.HARVEST_DURATION_FISHING);
			state.actionProgress = Math.min(1, state.huntProgress);
			if (state.huntProgress >= 1) {
				const rainBonus = state.weather === "rain" || state.weather === "storm" ? 1 : 0;
				const frenzyBonus = state.activeEvent === "fish_frenzy" && state.eventPhase === "active" ? 1 : 0;
				const rawYield = (prey.speciesId === "golden_snapper" ? 2 : 1) + rainBonus + frenzyBonus;
				const amount = Math.min(rawYield, freeSlots);
				state.carried.fish += amount;
				for (let i = 0; i < amount; i += 1) state.carriedStack.push("fish");
				state.energy = Math.max(1, state.energy - CONFIG.SURVIVAL.HARVEST_ENERGY_COST_FISHING);
				state.hunger = Math.max(0, state.hunger - CONFIG.SURVIVAL.HUNGER_HARVEST_COST);
				const fishCoins = prey.speciesId === "golden_snapper" ? 4 : 2;
				state.coins += fishCoins;
				earnedCoins += fishCoins;
				pushXp(10);
				if (state.hasSpear) pushWeaponXp("spear", 10);
				markAnimalHunted(prey);
				harvested = {
					nodeId: prey.id,
					kind: "fish",
					propKind: "fishing",
					amount,
					x: prey.x,
					y: prey.y,
					z: prey.z
				};
				state.activeHuntActorId = null;
				state.huntProgress = 0;
				state.actionProgress = 0;
				state.activeAction = "idle";
			}
		} else {
			const spearLvlBonus = state.hasSpear ? 1 + (state.weaponLevels.spear - 1) * .28 : 1;
			const huntSpeed = (1 + state.skills.angler * .2) * (state.hasFireSpear ? 1.4 : state.hasSpear ? 1.15 : 1) * spearLvlBonus;
			const dur = spec.huntDuration ?? CONFIG.SURVIVAL.HARVEST_DURATION_HUNT;
			state.huntProgress += dt * huntSpeed / Math.max(.15, dur);
			state.actionProgress = Math.min(1, state.huntProgress);
			if (state.huntProgress >= 1) {
				const baseYield = spec.meatYield ?? 1;
				const amount = Math.min(baseYield, freeSlots);
				if (state.hasFireSpear || state.hasSpear && state.weaponLevels.spear >= 4) state.cookedMeat += amount;
				else {
					state.carried.meat += amount;
					for (let i = 0; i < amount; i += 1) state.carriedStack.push("meat");
				}
				state.huntedCount += 1;
				state.energy = Math.max(1, state.energy - CONFIG.SURVIVAL.HARVEST_ENERGY_COST_HUNT);
				state.hunger = Math.max(0, state.hunger - CONFIG.SURVIVAL.HUNGER_HARVEST_COST);
				const bonusCoins = (prey.category === "night_predator" ? 3 : 1) + (state.hasSpear && state.weaponLevels.spear >= 5 ? 2 : 0);
				state.coins += bonusCoins;
				earnedCoins += bonusCoins;
				pushXp(prey.category === "night_predator" ? 14 : 9);
				if (state.equippedWeapon === "spear" && state.hasSpear) pushWeaponXp("spear", 12);
				else pushWeaponXp("axe", 8);
				markAnimalHunted(prey);
				hunted = {
					actorId: prey.id,
					speciesId: prey.speciesId,
					amount,
					x: prey.x,
					y: prey.y,
					z: prey.z
				};
				state.activeHuntActorId = null;
				state.huntProgress = 0;
				state.actionProgress = 0;
				state.activeAction = "idle";
			}
		}
	} else if (state.combatSwingTimer <= 0 && !arrowShot && !hammerSlam && !openedSecret && !openedMystery && !wreckSalvaged && !boneInspected && !templeOpened && !fireLitNow) {
		if (state.nearCampfire && state.fireLit && (state.carried.fish > 0 || state.carried.meat > 0 || state.fireLevel >= 2 && state.carried.banana > 0)) {
			state.activeAction = "cook";
			state.actionTargetX = camp.CX;
			state.actionTargetZ = camp.CZ;
			state.actionProgress = state.cookProgress;
		} else {
			state.activeAction = "idle";
			state.actionProgress = 0;
		}
		state.lowEnergyBlocked = state.energy <= 1 && moved;
	}
	if (state.energy <= 0) {
		state.energy = 0;
		state.gameOutcome = "defeat";
	}
	return {
		hudChanged: Boolean(harvested) || Boolean(fishingMissed) || Boolean(hunted) || Boolean(meleeStrike) || Boolean(builtUpgrade) || Boolean(openedSecret) || Boolean(openedMystery) || Boolean(wreckSalvaged) || Boolean(boneInspected) || Boolean(templeOpened) || Boolean(templeLockedNotice) || Boolean(fireLitNow) || Boolean(poisonedSec) || Boolean(disasterChallengeOutcome) || Boolean(arrowShot) || Boolean(hammerSlam) || Boolean(eventStarted) || Boolean(eventEndedNotice) || Boolean(campfireExtinguishedNotice) || Boolean(boatVoyageNotice) || weaponLevelUps.length > 0 || playerLevelUp !== void 0 || hazardStrikes.length > 0 || predatorStrikes.length > 0 || cookedCount > 0 || roastedBananaCount > 0 || cookedMeatCount > 0 || depositedToCamp > 0 || discoveredSpecies.length > 0 || Math.round(state.energy) !== prevRoundedEnergy || Math.round(state.hunger) !== prevRoundedHunger || state.hunger <= 0 !== prevStarving || state.nearCampfire !== prevNearCamp || state.fireLit !== prevFireLit || Math.ceil(state.venomTimer) !== prevVenomSec || state.antidotes !== prevAntidotes || state.shellArmorCharges !== prevShellArmor || Math.ceil(state.elixirTimer) !== prevElixirSec || Math.ceil(state.torchTimer) !== prevTorchSec || state.baitCharges !== prevBait || state.wreckLooted !== prevWreckLooted || state.inspectedBones.length !== prevBonesFound || state.templeUnlocked !== prevTempleUnlocked || state.templeRelicClaimed !== prevTempleRelicClaimed || (state.disasterChallenge?.status ?? null) !== prevChallengeStatus || (state.disasterChallenge?.dodgedCount ?? 0) !== prevChallengeDodged || state.backpackFullBlocked !== prevFullBlocked || state.lowEnergyBlocked !== prevLowBlocked || state.needSpearBlocked !== prevNeedSpear || state.needSpearHuntBlocked !== prevNeedSpearHunt || state.predatorAlert !== prevPredatorAlert || state.activeAction !== prevAction || state.phase !== prevPhase || state.weather !== prevWeather || state.activeEvent !== prevEvent || state.eventPhase !== prevEventPhase || state.season !== prevSeason || state.isSwimming !== prevSwimming || state.gameOutcome !== prevOutcome || state.playerLevel !== prevPlayerLevel || state.discoveredSecrets.length !== prevSecretsFound || state.discoveredMysteries.length !== prevMysteriesFound || (state.nearbyPad?.id ?? null) !== prevNearbyPadId || (state.nearbyLandmark?.id ?? null) !== prevNearbyLandmarkId || (state.focusedTarget?.id ?? null) !== prevFocusedId || (state.focusedTarget?.blockedReason ?? null) !== prevFocusedReason,
		harvested,
		fishingMissed,
		hunted,
		meleeStrike,
		arrowShot,
		hammerSlam,
		builtUpgrade,
		openedSecret,
		openedMystery,
		wreckSalvaged,
		boneInspected,
		templeOpened,
		templeLockedNotice,
		fireLitNow,
		poisonedSec,
		disasterChallengeOutcome,
		eventStarted,
		eventEndedNotice,
		campfireExtinguishedNotice,
		boatVoyageNotice,
		boatVoyageVictoryReady,
		weaponLevelUps,
		playerLevelUp,
		hazardStrikes,
		predatorStrikes,
		damageTaken,
		cookedCount,
		roastedBananaCount,
		cookedMeatCount,
		depositedToCamp,
		earnedCoins,
		discoveredSpecies
	};
}
function exportSavedRunSnapshot(state, player, mode, seed) {
	const nodeCooldowns = {};
	for (const node of state.nodes) if (node.cooldownRemaining > .2) nodeCooldowns[node.id] = Number(node.cooldownRemaining.toFixed(2));
	return {
		version: 1,
		savedAt: Date.now(),
		mode,
		seed,
		player: {
			x: Number(player.x.toFixed(3)),
			y: Number(player.y.toFixed(3)),
			z: Number(player.z.toFixed(3)),
			yaw: Number(player.yaw.toFixed(3))
		},
		state: {
			carried: { ...state.carried },
			carriedStack: [...state.carriedStack],
			stashed: { ...state.stashed },
			cookedFish: state.cookedFish,
			roastedBanana: state.roastedBanana,
			cookedMeat: state.cookedMeat,
			huntedCount: state.huntedCount,
			coins: state.coins,
			energy: Number(state.energy.toFixed(2)),
			hunger: Number(state.hunger.toFixed(2)),
			hasSpear: state.hasSpear,
			hasFireSpear: state.hasFireSpear,
			equippedWeapon: state.equippedWeapon,
			unlockedWeapons: { ...state.unlockedWeapons },
			weaponLevels: { ...state.weaponLevels },
			weaponXp: { ...state.weaponXp },
			fireLit: state.fireLit,
			fireLevel: state.fireLevel,
			fireStokedCount: state.fireStokedCount,
			venomTimer: state.venomTimer,
			antidotes: state.antidotes,
			shellArmorCharges: state.shellArmorCharges,
			elixirTimer: state.elixirTimer,
			torchTimer: state.torchTimer,
			baitCharges: state.baitCharges,
			xp: state.xp,
			playerLevel: state.playerLevel,
			playerXp: state.playerXp,
			playerXpToNext: state.playerXpToNext,
			skillPoints: state.skillPoints,
			skills: { ...state.skills },
			timeOfDay: state.timeOfDay,
			dayCount: state.dayCount,
			weather: state.weather,
			weatherTimer: state.weatherTimer,
			groundWetness: state.groundWetness,
			discoveredSecrets: [...state.discoveredSecrets],
			discoveredMysteries: [...state.discoveredMysteries],
			inspectedBones: [...state.inspectedBones],
			wreckLooted: state.wreckLooted,
			templeUnlocked: state.templeUnlocked,
			templeRelicClaimed: state.templeRelicClaimed,
			buildings: { ...state.buildings },
			discoveredAnimals: [...state.wildlife.discoveredSpecies],
			nodeCooldowns
		}
	};
}
function restoreSavedRunSnapshot(snapshot, world) {
	if (!snapshot || typeof snapshot !== "object") return null;
	const snap = snapshot;
	if (snap.version !== 1 || !snap.state || !snap.player || typeof snap.seed !== "string") return null;
	const saved = snap.state;
	const state = createSurvivalState(world, typeof saved.timeOfDay === "number" ? saved.timeOfDay : .38);
	if (saved.carried) state.carried = {
		wood: Math.max(0, Number(saved.carried.wood) || 0),
		fish: Math.max(0, Number(saved.carried.fish) || 0),
		berries: Math.max(0, Number(saved.carried.berries) || 0),
		shell: Math.max(0, Number(saved.carried.shell) || 0),
		banana: Math.max(0, Number(saved.carried.banana) || 0),
		meat: Math.max(0, Number(saved.carried.meat) || 0)
	};
	if (Array.isArray(saved.carriedStack)) state.carriedStack = saved.carriedStack.filter((k) => k === "wood" || k === "fish" || k === "berries" || k === "shell" || k === "banana" || k === "meat");
	if (saved.stashed) state.stashed = {
		wood: Math.max(0, Number(saved.stashed.wood) || 0),
		shell: Math.max(0, Number(saved.stashed.shell) || 0)
	};
	state.cookedFish = Math.max(0, Number(saved.cookedFish) || 0);
	state.roastedBanana = Math.max(0, Number(saved.roastedBanana) || 0);
	state.cookedMeat = Math.max(0, Number(saved.cookedMeat) || 0);
	state.huntedCount = Math.max(0, Number(saved.huntedCount) || 0);
	state.coins = Math.max(0, Number(saved.coins) || 0);
	state.hasSpear = Boolean(saved.hasSpear);
	state.hasFireSpear = Boolean(saved.hasFireSpear);
	if (saved.unlockedWeapons) state.unlockedWeapons = {
		axe: true,
		spear: Boolean(saved.unlockedWeapons.spear),
		bow: Boolean(saved.unlockedWeapons.bow),
		hammer: Boolean(saved.unlockedWeapons.hammer)
	};
	if (saved.weaponLevels) state.weaponLevels = {
		axe: Math.max(1, Number(saved.weaponLevels.axe) || 1),
		spear: Math.max(1, Number(saved.weaponLevels.spear) || 1),
		bow: Math.max(1, Number(saved.weaponLevels.bow) || 1),
		hammer: Math.max(1, Number(saved.weaponLevels.hammer) || 1)
	};
	if (saved.weaponXp) state.weaponXp = {
		axe: Math.max(0, Number(saved.weaponXp.axe) || 0),
		spear: Math.max(0, Number(saved.weaponXp.spear) || 0),
		bow: Math.max(0, Number(saved.weaponXp.bow) || 0),
		hammer: Math.max(0, Number(saved.weaponXp.hammer) || 0)
	};
	if (saved.equippedWeapon && state.unlockedWeapons[saved.equippedWeapon]) state.equippedWeapon = saved.equippedWeapon;
	state.fireLit = Boolean(saved.fireLit);
	state.fireLevel = state.fireLit ? Math.max(1, Number(saved.fireLevel) || 1) : 0;
	state.fireStokedCount = Math.max(0, Number(saved.fireStokedCount) || 0);
	state.venomTimer = Math.max(0, Number(saved.venomTimer) || 0);
	state.antidotes = Math.max(0, Number(saved.antidotes) || 0);
	state.shellArmorCharges = Math.max(0, Number(saved.shellArmorCharges) || 0);
	state.elixirTimer = Math.max(0, Number(saved.elixirTimer) || 0);
	state.torchTimer = Math.max(0, Number(saved.torchTimer) || 0);
	state.baitCharges = Math.max(0, Number(saved.baitCharges) || 0);
	state.xp = Math.max(0, Number(saved.xp) || 0);
	state.playerLevel = Math.max(1, Math.min(CONFIG.PLAYER.MAX_LEVEL, Number(saved.playerLevel) || 1));
	state.playerXp = Math.max(0, Number(saved.playerXp) || 0);
	state.playerXpToNext = state.playerLevel >= CONFIG.PLAYER.MAX_LEVEL ? getPlayerXpThreshold(CONFIG.PLAYER.MAX_LEVEL - 1) : getPlayerXpThreshold(state.playerLevel);
	state.skillPoints = Math.max(0, Number(saved.skillPoints) || 0);
	if (saved.skills) state.skills = {
		lumberjack: Math.max(0, Number(saved.skills.lumberjack) || 0),
		backpacker: Math.max(0, Number(saved.skills.backpacker) || 0),
		pathfinder: Math.max(0, Number(saved.skills.pathfinder) || 0),
		angler: Math.max(0, Number(saved.skills.angler) || 0),
		pyromancer: Math.max(0, Number(saved.skills.pyromancer) || 0)
	};
	if (saved.buildings) {
		state.buildings = {
			shelter: Boolean(saved.buildings.shelter),
			rack: Boolean(saved.buildings.rack),
			pier: Boolean(saved.buildings.pier),
			boat: Boolean(saved.buildings.boat)
		};
		state.buildProgress = {
			shelter: state.buildings.shelter ? 1 : 0,
			rack: state.buildings.rack ? 1 : 0,
			pier: state.buildings.pier ? 1 : 0,
			boat: state.buildings.boat ? 1 : 0
		};
	}
	state.maxEnergy = recomputeMaxEnergy(state);
	state.backpackCapacity = recomputeBackpackCapacity(state);
	state.energy = typeof saved.energy === "number" && Number.isFinite(saved.energy) ? Math.max(1, Math.min(state.maxEnergy, saved.energy)) : state.maxEnergy;
	state.hunger = typeof saved.hunger === "number" && Number.isFinite(saved.hunger) ? Math.max(0, Math.min(state.maxHunger, saved.hunger)) : state.maxHunger;
	state.dayCount = Math.max(1, Number(saved.dayCount) || 1);
	if (saved.weather === "clear" || saved.weather === "rain" || saved.weather === "storm" || saved.weather === "fog") state.weather = saved.weather;
	if (typeof saved.weatherTimer === "number") state.weatherTimer = Math.max(2, saved.weatherTimer);
	if (typeof saved.groundWetness === "number") state.groundWetness = Math.max(0, Math.min(1, saved.groundWetness));
	if (Array.isArray(saved.discoveredSecrets)) state.discoveredSecrets = saved.discoveredSecrets.filter((id) => state.secretSpots.some((s) => s.id === id));
	if (Array.isArray(saved.discoveredMysteries)) state.discoveredMysteries = saved.discoveredMysteries.filter((id) => state.mysterySpots.some((m) => m.id === id));
	if (Array.isArray(saved.inspectedBones)) state.inspectedBones = saved.inspectedBones.filter((id) => state.ancientBoneSites.some((b) => b.id === id));
	state.wreckLooted = Boolean(saved.wreckLooted);
	state.templeUnlocked = Boolean(saved.templeUnlocked);
	state.templeRelicClaimed = Boolean(saved.templeRelicClaimed);
	state.templeDoorProgress = state.templeUnlocked ? 1 : 0;
	if (Array.isArray(saved.discoveredAnimals)) {
		for (const sp of saved.discoveredAnimals) if (!state.wildlife.discoveredSpecies.includes(sp)) state.wildlife.discoveredSpecies.push(sp);
	}
	if (saved.nodeCooldowns && typeof saved.nodeCooldowns === "object") for (const node of state.nodes) {
		const cd = saved.nodeCooldowns[node.id];
		if (typeof cd === "number" && cd > 0) node.cooldownRemaining = cd;
	}
	return {
		state,
		player: {
			x: Number.isFinite(snap.player.x) ? snap.player.x : CONFIG.WORLD.SPAWN_X,
			y: Number.isFinite(snap.player.y) ? snap.player.y : 1.9,
			z: Number.isFinite(snap.player.z) ? snap.player.z : CONFIG.WORLD.SPAWN_Z,
			yaw: Number.isFinite(snap.player.yaw) ? snap.player.yaw : 0
		}
	};
}
// src/game/textures.ts
function makeCanvas(size) {
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	return [canvas, canvas.getContext("2d")];
}
function wrapDraw(size, draw) {
	for (const ox of [
		-size,
		0,
		size
	]) for (const oy of [
		-size,
		0,
		size
	]) draw(ox, oy);
}
function drawSoftMottle(ctx, size, cx, cy, radius, innerRgba, outerRgba) {
	wrapDraw(size, (ox, oy) => {
		const x = cx + ox;
		const y = cy + oy;
		if (x + radius < 0 || x - radius > size || y + radius < 0 || y - radius > size) return;
		const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
		grad.addColorStop(0, innerRgba);
		grad.addColorStop(1, outerRgba);
		ctx.fillStyle = grad;
		ctx.beginPath();
		ctx.arc(x, y, radius, 0, Math.PI * 2);
		ctx.fill();
	});
}
function toTexture(canvas, repeatX, repeatY, isColor = true) {
	const tex = new CanvasTexture(canvas);
	tex.wrapS = RepeatWrapping;
	tex.wrapT = RepeatWrapping;
	tex.repeat.set(repeatX, repeatY);
	if (isColor) tex.colorSpace = SRGBColorSpace;
	return tex;
}
function createProceduralTextureSet() {
	const all = [];
	const [terrC, terrCtx] = makeCanvas(512);
	const [terrBC, terrBCtx] = makeCanvas(512);
	if (terrCtx && terrBCtx) {
		terrCtx.fillStyle = "#f6f6f6";
		terrCtx.fillRect(0, 0, 512, 512);
		terrBCtx.fillStyle = "#808080";
		terrBCtx.fillRect(0, 0, 512, 512);
		for (let i = 0; i < 320; i += 1) {
			const x = (i * 173 + i % 7 * 29) % 512;
			const y = (i * 251 + i % 11 * 19) % 512;
			const r = 8 + i % 6 * 4;
			const bright = i % 2 === 0;
			drawSoftMottle(terrCtx, 512, x, y, r, bright ? "rgba(255, 255, 255, 0.2)" : "rgba(214, 214, 214, 0.18)", bright ? "rgba(255, 255, 255, 0)" : "rgba(214, 214, 214, 0)");
			drawSoftMottle(terrBCtx, 512, x, y, r * .9, bright ? "rgba(176, 176, 176, 0.24)" : "rgba(84, 84, 84, 0.24)", bright ? "rgba(176, 176, 176, 0)" : "rgba(84, 84, 84, 0)");
		}
		for (let i = 0; i < 1650; i += 1) {
			const x = (i * 97 + i % 13 * 17) % 512;
			const y = (i * 199 + i % 17 * 23) % 512;
			const w = 1 + i % 2;
			const h = 2 + i % 4;
			terrCtx.fillStyle = i % 3 === 0 ? "rgba(198, 198, 198, 0.44)" : "rgba(255, 255, 255, 0.52)";
			terrBCtx.fillStyle = i % 3 === 0 ? "rgba(54, 54, 54, 0.5)" : "rgba(216, 216, 216, 0.46)";
			wrapDraw(512, (ox, oy) => {
				if (x + ox < -4 || x + ox > 516 || y + oy < -4 || y + oy > 516) return;
				terrCtx.fillRect(x + ox, y + oy, w, h);
				terrBCtx.fillRect(x + ox, y + oy, w, h);
			});
		}
	}
	const terrainDetailDiffuse = toTexture(terrC, 38, 38, true);
	const terrainDetailBump = toTexture(terrBC, 38, 38, false);
	all.push(terrainDetailDiffuse, terrainDetailBump);
	const [stC, stCtx] = makeCanvas(256);
	const [stBC, stBCtx] = makeCanvas(256);
	if (stCtx && stBCtx) {
		stCtx.fillStyle = "#9aa3ad";
		stCtx.fillRect(0, 0, 256, 256);
		stBCtx.fillStyle = "#9a9a9a";
		stBCtx.fillRect(0, 0, 256, 256);
		const tile = 64;
		for (let row = 0; row < 4; row += 1) {
			const offset = row % 2 * 32;
			for (let col = -1; col < 5; col += 1) {
				const bx = col * tile + offset;
				const by = row * tile;
				stCtx.fillStyle = (row + col) % 2 === 0 ? "#b4bdc8" : "#8f9aa6";
				stCtx.fillRect(bx + 2, by + 2, 60, 60);
				stCtx.strokeStyle = "#4c6252";
				stCtx.lineWidth = 3;
				stCtx.strokeRect(bx + 1, by + 1, 62, 62);
				stBCtx.fillStyle = "#dcdcdc";
				stBCtx.fillRect(bx + 3, by + 3, 58, 58);
				stBCtx.strokeStyle = "#303030";
				stBCtx.lineWidth = 3;
				stBCtx.strokeRect(bx + 1, by + 1, 62, 62);
			}
		}
	}
	const stoneColumnDiffuse = toTexture(stC, 2, 2, true);
	const stoneColumnBump = toTexture(stBC, 2, 2, false);
	all.push(stoneColumnDiffuse, stoneColumnBump);
	const [woodC, woodCtx] = makeCanvas(256);
	const [woodBC, woodBCtx] = makeCanvas(256);
	if (woodCtx && woodBCtx) {
		woodCtx.fillStyle = "#a86b38";
		woodCtx.fillRect(0, 0, 256, 256);
		woodBCtx.fillStyle = "#969696";
		woodBCtx.fillRect(0, 0, 256, 256);
		for (let i = 0; i < 8; i += 1) {
			const y = i * 32;
			woodCtx.fillStyle = i % 2 === 0 ? "#bc7b42" : "#9c5f2e";
			woodCtx.fillRect(0, y + 1, 256, 30);
			woodCtx.fillStyle = "#4d280e";
			woodCtx.fillRect(0, y, 256, 2);
			woodBCtx.fillStyle = "#c4c4c4";
			woodBCtx.fillRect(0, y + 2, 256, 28);
			woodBCtx.fillStyle = "#2e2e2e";
			woodBCtx.fillRect(0, y, 256, 2);
		}
		for (let i = 0; i < 68; i += 1) {
			const y = (i * 19 + 7) % 256;
			const x = i * 47 % 210;
			woodCtx.fillStyle = "rgba(64, 30, 8, 0.25)";
			woodCtx.fillRect(x, y, 42, 2);
			woodBCtx.fillStyle = "rgba(40, 40, 40, 0.28)";
			woodBCtx.fillRect(x, y, 42, 2);
		}
	}
	const woodDiffuse = toTexture(woodC, 1, 1, true);
	const woodBump = toTexture(woodBC, 1, 1, false);
	all.push(woodDiffuse, woodBump);
	return {
		terrainDetailDiffuse,
		terrainDetailBump,
		stoneColumnDiffuse,
		stoneColumnBump,
		woodDiffuse,
		woodBump,
		disposeAll: () => {
			for (const tex of all) tex.dispose();
		}
	};
}
// src/game/threeScene.ts
function buildSkyDome() {
	const geo = new SphereGeometry(420, 28, 18);
	const mat = new ShaderMaterial({
		side: 1,
		depthWrite: false,
		uniforms: {
			topColor: { value: new Color(CONFIG.COLORS.SKY_ZENITH) },
			horizonColor: { value: new Color(CONFIG.COLORS.SKY_HORIZON) },
			sunDir: { value: new Vector3(.55, .55, .4).normalize() },
			starMix: { value: 0 },
			sunsetMix: { value: 0 },
			uTime: { value: 0 }
		},
		vertexShader: `
      varying vec3 vDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vDir = normalize(worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
		fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 sunDir;
      uniform float starMix;
      uniform float sunsetMix;
      uniform float uTime;
      varying vec3 vDir;

      float starHash(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = max(dir.y, 0.0);
        float t = smoothstep(0.0, 0.58, h);
        vec3 sky = mix(horizonColor, topColor, t);

        // Warm Sunset / Dawn Horizon Band
        float horizonBand = pow(1.0 - smoothstep(0.0, 0.36, h), 1.8) * sunsetMix;
        sky = mix(sky, vec3(1.0, 0.46, 0.22), horizonBand * 0.52);

        // Glowing Solar Disc & Mie Sunset Halo
        float sunAmt = max(dot(dir, normalize(sunDir)), 0.0);
        float visSun = smoothstep(-0.08, 0.06, sunDir.y);
        float sunHalo = pow(sunAmt, 7.0) * (0.28 + sunsetMix * 0.62);
        float sunCore = smoothstep(0.9962, 0.9991, sunAmt);
        vec3 sunGlowCol = mix(vec3(1.0, 0.93, 0.74), vec3(1.0, 0.55, 0.24), sunsetMix);
        sky += sunGlowCol * sunHalo * visSun * (1.0 - starMix * 0.75);
        sky += mix(vec3(1.0, 0.97, 0.88), vec3(1.0, 0.74, 0.36), sunsetMix) * sunCore * visSun * 0.92;

        if (starMix > 0.02 && dir.y > 0.04) {
          vec3 grid = floor(dir * 95.0);
          float n = starHash(grid);
          if (n > 0.978) {
            float twinkle = 0.65 + 0.35 * sin(uTime * 3.2 + n * 120.0);
            sky += vec3(0.85, 0.94, 1.0) * starMix * twinkle * smoothstep(0.04, 0.25, dir.y);
          }
        }
        gl_FragColor = vec4(sky, 1.0);
      }
    `
	});
	return {
		mesh: new Mesh(geo, mat),
		mat,
		dispose: () => {
			geo.dispose();
			mat.dispose();
		}
	};
}
function buildOceanDepthTexture(world) {
	const N = 192;
	const data = /* @__PURE__ */ new Uint8Array(147456);
	const size = CONFIG.WORLD.TERRAIN_SIZE;
	for (let iz = 0; iz < N; iz += 1) {
		const wz = (iz / 191 - .5) * size;
		for (let ix = 0; ix < N; ix += 1) {
			const h = groundHeightAt((ix / 191 - .5) * size, wz, world);
			const norm = MathUtils.clamp((h + 3.5) / 8, 0, 1);
			const val = Math.round(norm * 255);
			const idx = (iz * N + ix) * 4;
			data[idx] = val;
			data[idx + 1] = val;
			data[idx + 2] = val;
			data[idx + 3] = 255;
		}
	}
	const tex = new DataTexture(data, N, N, RGBAFormat);
	tex.magFilter = LinearFilter;
	tex.minFilter = LinearFilter;
	tex.wrapS = ClampToEdgeWrapping;
	tex.wrapT = ClampToEdgeWrapping;
	tex.needsUpdate = true;
	return tex;
}
function buildCartoonSurvivor(clayMat, shadowMat, stackGeos) {
	const root = new Group();
	const rigDisposables = [];
	const shadowDisc = new Mesh(new CircleGeometry(.55, 22), shadowMat);
	shadowDisc.rotation.x = -Math.PI / 2;
	shadowDisc.position.y = .03;
	root.add(shadowDisc);
	const bodyPivot = new Group();
	root.add(bodyPivot);
	const skinMat = clayMat(CONFIG.COLORS.SKIN, .76);
	const hairMat = clayMat(CONFIG.COLORS.HAIR, .88);
	const shirtMat = clayMat(CONFIG.COLORS.SHIRT, .8);
	const shortsMat = clayMat(CONFIG.COLORS.SHORTS, .84);
	const bootsMat = clayMat(CONFIG.COLORS.BOOTS, .86);
	const capMat = clayMat(CONFIG.COLORS.CAP, .8);
	const packMat = clayMat(CONFIG.COLORS.BACKPACK, .84);
	const cheekMat = clayMat(CONFIG.COLORS.CHEEK, .8);
	const eyeMat = new MeshStandardMaterial({
		color: 1976635,
		roughness: .2,
		metalness: .05
	});
	const eyeHighlightMat = new MeshBasicMaterial({ color: 0xffffff });
	rigDisposables.push(eyeMat, eyeHighlightMat);
	const buildLeg = (xOffset) => {
		const legPivot = new Group();
		legPivot.position.set(xOffset, .45, 0);
		const thigh = new Mesh(new CapsuleGeometry(.105, .14, 5, 10), shortsMat);
		thigh.position.y = -.1;
		thigh.castShadow = true;
		legPivot.add(thigh);
		const shin = new Mesh(new CapsuleGeometry(.078, .1, 4, 10), skinMat);
		shin.position.y = -.25;
		legPivot.add(shin);
		const boot = new Mesh(new SphereGeometry(.118, 12, 10), bootsMat);
		boot.scale.set(1, .78, 1.32);
		boot.position.set(0, -.36, .04);
		boot.castShadow = true;
		legPivot.add(boot);
		return legPivot;
	};
	const leftLeg = buildLeg(-.14);
	const rightLeg = buildLeg(.14);
	bodyPivot.add(leftLeg, rightLeg);
	const pelvis = new Mesh(new SphereGeometry(.27, 14, 10), shortsMat);
	pelvis.scale.set(1.04, .72, .96);
	pelvis.position.y = .5;
	pelvis.castShadow = true;
	bodyPivot.add(pelvis);
	const torso = new Mesh(new CapsuleGeometry(.245, .28, 6, 14), shirtMat);
	torso.scale.set(1.04, 1, .94);
	torso.position.y = .78;
	torso.castShadow = true;
	bodyPivot.add(torso);
	const collar = new Mesh(new TorusGeometry(.18, .045, 8, 16), clayMat(0xffffff, .8));
	collar.rotation.x = Math.PI / 2;
	collar.position.y = 1.01;
	bodyPivot.add(collar);
	const packGeo = buildSculptedBoulderGeometry(.24, 3.1, false);
	packGeo.scale(1.02, 1.08, .72);
	const pack = new Mesh(packGeo, packMat);
	pack.position.set(0, .78, -.24);
	pack.castShadow = true;
	bodyPivot.add(pack);
	const bedroll = new Mesh(new CapsuleGeometry(.082, .26, 5, 10), capMat);
	bedroll.rotation.z = Math.PI / 2;
	bedroll.position.set(0, 1.02, -.24);
	bedroll.castShadow = true;
	bodyPivot.add(bedroll);
	const backStackGroup = new Group();
	backStackGroup.position.set(0, .64, -.44);
	bodyPivot.add(backStackGroup);
	const backStackSlots = [];
	for (let i = 0; i < 32; i += 1) {
		const slotGroup = new Group();
		const row = Math.floor(i / 2);
		const col = i % 2;
		slotGroup.position.set((col - .5) * .22, row * .13, -(row % 2) * .03);
		slotGroup.rotation.y = (col === 0 ? .08 : -.08) + row % 2 * .05;
		slotGroup.visible = false;
		const wood = new Mesh(stackGeos.woodGeo, stackGeos.stackMat);
		wood.scale.setScalar(.85);
		wood.visible = false;
		const fish = new Mesh(stackGeos.fishGeo, stackGeos.stackMat);
		fish.rotation.y = Math.PI * .5;
		fish.scale.setScalar(.75);
		fish.visible = false;
		const berries = new Mesh(stackGeos.berryGeo, stackGeos.berryMat);
		berries.scale.setScalar(1.25);
		berries.visible = false;
		const shell = new Mesh(stackGeos.shellGeo, stackGeos.stackMat);
		shell.rotation.x = Math.PI * .45;
		shell.scale.setScalar(.65);
		shell.visible = false;
		const banana = new Mesh(stackGeos.bananaGeo, stackGeos.stackMat);
		banana.scale.setScalar(1.1);
		banana.visible = false;
		const meat = new Mesh(stackGeos.meatGeo, stackGeos.stackMat);
		meat.scale.setScalar(.95);
		meat.visible = false;
		slotGroup.add(wood, fish, berries, shell, banana, meat);
		backStackGroup.add(slotGroup);
		backStackSlots.push({
			group: slotGroup,
			wood,
			fish,
			berries,
			shell,
			banana,
			meat
		});
	}
	const buildArm = (xOffset) => {
		const armPivot = new Group();
		armPivot.position.set(xOffset, .94, 0);
		const sleeve = new Mesh(new CapsuleGeometry(.09, .14, 5, 10), shirtMat);
		sleeve.position.y = -.11;
		sleeve.castShadow = true;
		armPivot.add(sleeve);
		const hand = new Mesh(new SphereGeometry(.092, 10, 8), skinMat);
		hand.position.y = -.25;
		hand.castShadow = true;
		armPivot.add(hand);
		return armPivot;
	};
	const leftArm = buildArm(-.32);
	const rightArm = buildArm(.32);
	bodyPivot.add(leftArm, rightArm);
	const makeToolMat = () => new MeshStandardMaterial({
		color: 0xffffff,
		roughness: .34,
		metalness: .28,
		vertexColors: true
	});
	const axeMat = makeToolMat();
	const spearMat = makeToolMat();
	const fireSpearMat = new MeshStandardMaterial({
		roughness: .32,
		metalness: .26,
		vertexColors: true,
		emissive: new Color(0xff4d0a),
		emissiveIntensity: .48
	});
	const bowMat = makeToolMat();
	const hammerMat = makeToolMat();
	const rodMat = makeToolMat();
	const axeGeo = buildAxeToolGeometry();
	const spearGeo = buildSpearToolGeometry(false);
	const fireSpearGeo = buildSpearToolGeometry(true);
	const bowGeo = buildBowToolGeometry();
	const hammerGeo = buildHammerToolGeometry();
	const rodGeo = buildFishingRodPoleGeometry();
	rigDisposables.push(axeMat, spearMat, fireSpearMat, bowMat, hammerMat, rodMat, axeGeo, spearGeo, fireSpearGeo, bowGeo, hammerGeo, rodGeo, packGeo);
	const axeMesh = new Mesh(axeGeo, axeMat);
	axeMesh.position.set(0, -.24, .05);
	axeMesh.rotation.x = Math.PI * .42;
	axeMesh.castShadow = true;
	axeMesh.visible = false;
	rightArm.add(axeMesh);
	const spearMesh = new Mesh(spearGeo, spearMat);
	spearMesh.position.set(0, -.24, .05);
	spearMesh.rotation.x = Math.PI * .48;
	spearMesh.castShadow = true;
	spearMesh.visible = false;
	rightArm.add(spearMesh);
	const fireSpearMesh = new Mesh(fireSpearGeo, fireSpearMat);
	fireSpearMesh.position.set(0, -.24, .05);
	fireSpearMesh.rotation.x = Math.PI * .48;
	fireSpearMesh.castShadow = true;
	fireSpearMesh.visible = false;
	rightArm.add(fireSpearMesh);
	const bowMesh = new Mesh(bowGeo, bowMat);
	bowMesh.position.set(0, -.24, .08);
	bowMesh.rotation.z = .15;
	bowMesh.castShadow = true;
	bowMesh.visible = false;
	leftArm.add(bowMesh);
	const hammerMesh = new Mesh(hammerGeo, hammerMat);
	hammerMesh.position.set(0, -.24, .05);
	hammerMesh.rotation.x = Math.PI * .42;
	hammerMesh.castShadow = true;
	hammerMesh.visible = false;
	rightArm.add(hammerMesh);
	const rodGroup = new Group();
	rodGroup.position.set(0, -.24, .05);
	rodGroup.rotation.x = Math.PI * .28;
	rodGroup.visible = false;
	const rodPole = new Mesh(rodGeo, rodMat);
	rodPole.castShadow = true;
	rodGroup.add(rodPole);
	rightArm.add(rodGroup);
	const headGroup = new Group();
	headGroup.position.set(0, 1.26, .02);
	bodyPivot.add(headGroup);
	const head = new Mesh(new SphereGeometry(.34, 18, 16), skinMat);
	head.scale.set(1.02, .98, .98);
	head.castShadow = true;
	headGroup.add(head);
	const hairCap = new Mesh(new SphereGeometry(.35, 16, 12, 0, Math.PI * 2, 0, Math.PI * .56), hairMat);
	hairCap.rotation.x = -.22;
	hairCap.position.set(0, .02, -.02);
	hairCap.castShadow = true;
	headGroup.add(hairCap);
	const capDome = new Mesh(new SphereGeometry(.36, 16, 12, 0, Math.PI * 2, 0, Math.PI * .45), capMat);
	capDome.rotation.x = -.35;
	capDome.position.set(0, .06, -.03);
	capDome.castShadow = true;
	headGroup.add(capDome);
	const capVisor = new Mesh(new SphereGeometry(.24, 12, 8), capMat);
	capVisor.scale.set(1.12, .22, .95);
	capVisor.position.set(0, .21, .24);
	capVisor.rotation.x = -.18;
	capVisor.castShadow = true;
	headGroup.add(capVisor);
	const nose = new Mesh(new SphereGeometry(.052, 8, 8), skinMat);
	nose.position.set(0, -.02, .33);
	headGroup.add(nose);
	for (const side of [-1, 1]) {
		const eye = new Mesh(new SphereGeometry(.046, 10, 8), eyeMat);
		eye.position.set(side * .12, .03, .3);
		headGroup.add(eye);
		const glint = new Mesh(new SphereGeometry(.016, 6, 6), eyeHighlightMat);
		glint.position.set(side * .12 + .015, .046, .34);
		headGroup.add(glint);
		const cheek = new Mesh(new SphereGeometry(.048, 8, 6), cheekMat);
		cheek.scale.set(1.2, .72, .55);
		cheek.position.set(side * .19, -.05, .26);
		headGroup.add(cheek);
	}
	return {
		root,
		bodyPivot,
		headGroup,
		leftArm,
		rightArm,
		leftLeg,
		rightLeg,
		axeMesh,
		spearMesh,
		fireSpearMesh,
		bowMesh,
		hammerMesh,
		rodGroup,
		toolMats: {
			axe: axeMat,
			spear: spearMat,
			fireSpear: fireSpearMat,
			bow: bowMat,
			hammer: hammerMat
		},
		rodTipLocal: new Vector3(0, 1.48, .86),
		backStackSlots,
		dispose: () => {
			for (const d of rigDisposables) d.dispose();
		}
	};
}
function createThreeIslandGame(container, callbacks, initialMode = "normal", autostart = false) {
	const width = Math.max(1, container.clientWidth);
	const height = Math.max(1, container.clientHeight);
	const renderer = new WebGLRenderer({
		antialias: true,
		powerPreference: "high-performance"
	});
	const gl = renderer.getContext();
	const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
	const glRendererStr = debugInfo ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)) : "";
	const isSoftwareGl = /SwiftShader|llvmpipe|Software/i.test(glRendererStr);
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, CONFIG.RENDER.MAX_PIXEL_RATIO));
	renderer.setSize(width, height);
	renderer.shadowMap.enabled = !isSoftwareGl;
	renderer.shadowMap.type = 2;
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.toneMapping = 4;
	renderer.toneMappingExposure = 1.1;
	renderer.domElement.style.width = "100%";
	renderer.domElement.style.height = "100%";
	renderer.domElement.style.display = "block";
	container.appendChild(renderer.domElement);
	const scene = new Scene();
	scene.background = new Color(CONFIG.COLORS.SKY_HORIZON);
	scene.fog = new FogExp2(CONFIG.COLORS.FOG, CONFIG.RENDER.FOG_DENSITY);
	const pmrem = new PMREMGenerator(renderer);
	const envTex = pmrem.fromScene(new RoomEnvironment(), .04).texture;
	scene.environment = envTex;
	scene.environmentIntensity = .42;
	const skyDome = buildSkyDome();
	scene.add(skyDome.mesh);
	const camera = new PerspectiveCamera(CONFIG.CAMERA.FOV_DEG, width / height, .5, 560);
	const hemiLight = new HemisphereLight(0xdef5ff, 7772764, .86);
	scene.add(hemiLight);
	const fillLight = new DirectionalLight(0xa3e2ff, .4);
	fillLight.position.set(-28, 18, -22);
	scene.add(fillLight);
	const sunLight = new DirectionalLight(0xfff1d4, 1.85);
	sunLight.position.set(22, 30, 14);
	sunLight.castShadow = !isSoftwareGl;
	sunLight.shadow.mapSize.set(CONFIG.RENDER.SHADOW_MAP_SIZE, CONFIG.RENDER.SHADOW_MAP_SIZE);
	const frustum = CONFIG.RENDER.SHADOW_FRUSTUM_HALF;
	sunLight.shadow.camera.left = -frustum;
	sunLight.shadow.camera.right = frustum;
	sunLight.shadow.camera.top = frustum;
	sunLight.shadow.camera.bottom = -frustum;
	sunLight.shadow.camera.near = 2;
	sunLight.shadow.camera.far = 96;
	sunLight.shadow.bias = -4e-4;
	sunLight.shadow.normalBias = .035;
	scene.add(sunLight);
	scene.add(sunLight.target);
	const moonOrbGeo = new SphereGeometry(7.5, 16, 12);
	const moonOrbMat = new MeshBasicMaterial({ color: 0xe6f2ff });
	const moonOrb = new Mesh(moonOrbGeo, moonOrbMat);
	scene.add(moonOrb);
	const campPointLight = new PointLight(0xff8c32, 2.2, 24, 1.4);
	campPointLight.position.set(CONFIG.ISLAND.CAMPFIRE.CX, 3.2, CONFIG.ISLAND.CAMPFIRE.CZ);
	scene.add(campPointLight);
	const rainCount = 240;
	const rainDropGeo = new CapsuleGeometry(.016, .45, 3, 5);
	const rainDropMat = new MeshBasicMaterial({
		color: 0xd4f0ff,
		transparent: true,
		opacity: .58,
		depthWrite: false
	});
	const rainInst = new InstancedMesh(rainDropGeo, rainDropMat, rainCount);
	rainInst.frustumCulled = false;
	rainInst.visible = false;
	scene.add(rainInst);
	const rainOffsets = [];
	for (let i = 0; i < rainCount; i += 1) rainOffsets.push({
		x: Math.sin(i * 19.3) * .5 * 44,
		y: i * .37 % 1 * 18,
		z: Math.cos(i * 27.7) * .5 * 38,
		spd: 18 + i % 5 * 2.4
	});
	const rainDummy = new Object3D();
	const rippleCount = 24;
	const rainRippleGeo = new RingGeometry(.18, .25, 16);
	rainRippleGeo.rotateX(-Math.PI / 2);
	const rainRippleMat = new MeshBasicMaterial({
		color: 0xdaf4ff,
		transparent: true,
		opacity: .42,
		depthWrite: false,
		side: 2
	});
	const rainRippleInst = new InstancedMesh(rainRippleGeo, rainRippleMat, rippleCount);
	rainRippleInst.frustumCulled = false;
	rainRippleInst.visible = false;
	scene.add(rainRippleInst);
	const ripplePool = [];
	for (let i = 0; i < rippleCount; i += 1) ripplePool.push({
		x: 0,
		y: 0,
		z: 0,
		age: i / rippleCount * .7,
		life: .65
	});
	const textures = createProceduralTextureSet();
	const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
	textures.terrainDetailDiffuse.anisotropy = maxAniso;
	textures.terrainDetailBump.anisotropy = maxAniso;
	const disposables = [
		pmrem,
		envTex,
		skyDome,
		moonOrbGeo,
		moonOrbMat,
		rainDropGeo,
		rainDropMat,
		rainRippleGeo,
		rainRippleMat,
		{ dispose: () => textures.disposeAll() }
	];
	const materialCache = /* @__PURE__ */ new Map();
	const getPbrMat = (color, roughness = .86, map, bumpMap, bumpScale = .04) => {
		const key = `${color}-${roughness}-${map ? map.uuid : "none"}-${bumpMap ? bumpMap.uuid : "none"}`;
		const cached = materialCache.get(key);
		if (cached) return cached;
		const mat = new MeshStandardMaterial({
			color,
			roughness,
			metalness: .02,
			map: map ?? null,
			bumpMap: bumpMap ?? null,
			bumpScale: bumpMap ? bumpScale : 0
		});
		materialCache.set(key, mat);
		disposables.push(mat);
		return mat;
	};
	const shadowDiscMat = new MeshBasicMaterial({
		color: 994840,
		transparent: true,
		opacity: .22,
		depthWrite: false
	});
	disposables.push(shadowDiscMat);
	let heightTex = null;
	const oceanMat = new ShaderMaterial({
		transparent: true,
		uniforms: {
			uTime: { value: 0 },
			uSeaLevel: { value: 0 },
			uHeightTex: { value: null },
			uTerrainSize: { value: CONFIG.WORLD.TERRAIN_SIZE },
			uDeepColor: { value: new Color(CONFIG.COLORS.SEA_DEEP) },
			uShallowColor: { value: new Color(CONFIG.COLORS.SEA_SHALLOW) },
			uFoamColor: { value: new Color(CONFIG.COLORS.SEA_FOAM) },
			uFogColor: { value: new Color(CONFIG.COLORS.FOG) },
			uFogDensity: { value: CONFIG.RENDER.FOG_DENSITY },
			uSunDir: { value: new Vector3(.55, .65, .35).normalize() },
			uSunTint: { value: new Color(1, .97, .88) }
		},
		vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
		fragmentShader: `
      uniform float uTime;
      uniform float uSeaLevel;
      uniform sampler2D uHeightTex;
      uniform float uTerrainSize;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uFoamColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uSunDir;
      uniform vec3 uSunTint;
      varying vec3 vWorldPos;

      float wavePattern(vec2 p, float t) {
        float w1 = sin(p.x * 0.55 + t * 1.3 + sin(p.y * 0.42 - t * 0.8));
        float w2 = cos(p.y * 0.65 - t * 1.1 + sin(p.x * 0.38 + t * 0.9));
        return (w1 + w2) * 0.5;
      }

      void main() {
        vec2 uv = vWorldPos.xz / uTerrainSize + 0.5;
        float terrainH = -3.5;
        if (uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0) {
          terrainH = texture2D(uHeightTex, uv).r * 8.0 - 3.5;
        }
        float waterDepth = max(0.0, uSeaLevel - terrainH);

        float shallowMask = exp(-waterDepth * 0.72);
        vec3 col = mix(uDeepColor, uShallowColor, shallowMask);

        float ripple = wavePattern(vWorldPos.xz * 1.15, uTime);
        float swellRipple = wavePattern(vWorldPos.xz * 0.42 + vec2(uTime * 0.18, -uTime * 0.14), uTime * 0.72);
        float causticA = smoothstep(0.30, 0.90, wavePattern(vWorldPos.xz * 0.76 + vec2(uTime * 0.25, -uTime * 0.18), uTime * 1.25));
        float causticB = smoothstep(0.42, 0.94, wavePattern(vWorldPos.xz * 1.18 - vec2(uTime * 0.14, uTime * 0.22), uTime * 0.9));
        col += vec3(0.14, 0.28, 0.31) * (causticA * 0.78 + causticB * 0.48) * (0.38 + 0.62 * shallowMask);

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 waveN = normalize(vec3((ripple + swellRipple * 0.45) * 0.1, 1.0, wavePattern(vWorldPos.xz * 1.35 + 4.2, -uTime) * 0.1));
        vec3 halfVec = normalize(uSunDir + viewDir);
        float spec = pow(max(dot(waveN, halfVec), 0.0), 48.0);
        float glint = pow(max(dot(waveN, halfVec), 0.0), 14.0) * 0.18;
        col += uSunTint * (spec * 0.85 + glint);

        float foamZone = 1.0 - smoothstep(0.02, 1.16, waterDepth);
        float surfWave = sin(waterDepth * 21.0 - uTime * 2.8 + ripple * 2.1);
        float shoreLine = 1.0 - smoothstep(0.0, 0.24, waterDepth);
        float foamAmt = clamp(shoreLine * 0.94 + foamZone * smoothstep(0.26, 0.82, surfWave) * 0.76, 0.0, 1.0);
        col = mix(col, uFoamColor, foamAmt * 0.92);

        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 2.5);
        col = mix(col, mix(uFogColor, uShallowColor * 1.25, 0.25), fresnel * 0.42);

        float dist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        float alpha = mix(0.95, 0.66, shallowMask * (1.0 - foamAmt * 0.54));
        gl_FragColor = vec4(col, alpha);
      }
    `
	});
	const oceanGeo = new PlaneGeometry(860, 860);
	oceanGeo.rotateX(-Math.PI / 2);
	const oceanMesh = new Mesh(oceanGeo, oceanMat);
	oceanMesh.position.y = 0;
	oceanMesh.renderOrder = 1;
	scene.add(oceanMesh);
	disposables.push(oceanMat, oceanGeo);
	const cloudGroup = new Group();
	const cloudPuffGeo = new SphereGeometry(2.6, 10, 8);
	const cloudMat = new MeshStandardMaterial({
		color: 0xffffff,
		roughness: .95,
		metalness: 0,
		transparent: true,
		opacity: .92
	});
	disposables.push(cloudPuffGeo, cloudMat);
	for (let i = 0; i < 12; i += 1) {
		const cg = new Group();
		const a = i / 12 * Math.PI * 2;
		const r = 72 + i % 3 * 28;
		cg.position.set(Math.cos(a) * r, 26 + i % 4 * 3.2, Math.sin(a) * r);
		cg.rotation.y = a;
		cg.scale.set(1.3, .55, .95);
		for (const [px, py, pz, ps] of [
			[
				0,
				0,
				0,
				1.15
			],
			[
				-2.1,
				-.3,
				.4,
				.85
			],
			[
				2.2,
				-.25,
				-.3,
				.9
			],
			[
				.4,
				.35,
				1.3,
				.72
			]
		]) {
			const m = new Mesh(cloudPuffGeo, cloudMat);
			m.position.set(px, py, pz);
			m.scale.setScalar(ps);
			cg.add(m);
		}
		cloudGroup.add(cg);
	}
	scene.add(cloudGroup);
	const birdGroup = new Group();
	const gullBodyGeo = buildBirdTorsoGeometry();
	const gullTailGeo = buildFeatherPlumeGeometry();
	const wingGeoR = buildCurvedGullWingGeometry(1);
	const wingGeoL = buildCurvedGullWingGeometry(-1);
	const birdMat = new MeshStandardMaterial({
		color: 0xfffaf0,
		roughness: .68,
		vertexColors: true
	});
	const gullBodyMat = new MeshStandardMaterial({
		color: 0xfffaf0,
		roughness: .68
	});
	disposables.push(gullBodyGeo, gullTailGeo, wingGeoR, wingGeoL, birdMat, gullBodyMat);
	for (let i = 0; i < 6; i += 1) {
		const bg = new Group();
		const a = i / 6 * Math.PI * 2;
		const r = 24 + i % 3 * 14;
		bg.position.set(Math.cos(a) * r, 16 + i % 2 * 2.5, Math.sin(a) * r);
		bg.rotation.y = -a;
		bg.scale.setScalar(1.22);
		const wl = new Mesh(wingGeoL, birdMat);
		wl.position.set(-.08, .02, .03);
		const wr = new Mesh(wingGeoR, birdMat);
		wr.position.set(.08, .02, .03);
		const body = new Mesh(gullBodyGeo, gullBodyMat);
		body.scale.setScalar(.86);
		const tail = new Mesh(gullTailGeo, gullBodyMat);
		tail.position.set(0, .02, -.24);
		tail.scale.set(1.3, .7, .9);
		bg.add(wl, wr, body, tail);
		birdGroup.add(bg);
	}
	scene.add(birdGroup);
	const islandGroup = new Group();
	scene.add(islandGroup);
	const harvestRingMat = new ShaderMaterial({
		transparent: true,
		depthWrite: false,
		uniforms: {
			uProgress: { value: 0 },
			uColor: { value: new Color(0xffe14d) }
		},
		vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
		fragmentShader: `
      uniform float uProgress;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        float ring = smoothstep(0.62, 0.72, r) * (1.0 - smoothstep(0.9, 1.0, r));
        float angle = (atan(vUv.y, vUv.x) + 3.14159265) / 6.2831853;
        float fill = step(angle, clamp(uProgress, 0.0, 1.0));
        vec3 col = mix(vec3(1.0), uColor, fill);
        float alpha = ring * mix(0.28, 0.95, fill);
        gl_FragColor = vec4(col, alpha);
      }
    `
	});
	const harvestRingGeo = new PlaneGeometry(2.8, 2.8);
	harvestRingGeo.rotateX(-Math.PI / 2);
	const harvestRingMesh = new Mesh(harvestRingGeo, harvestRingMat);
	harvestRingMesh.visible = false;
	harvestRingMesh.renderOrder = 3;
	scene.add(harvestRingMesh);
	const focusRingGeo = new RingGeometry(.95, 1.24, 32);
	focusRingGeo.rotateX(-Math.PI / 2);
	const focusRingMat = new MeshBasicMaterial({
		color: 5436159,
		transparent: true,
		opacity: .72,
		side: 2,
		depthWrite: false
	});
	const focusRingMesh = new Mesh(focusRingGeo, focusRingMat);
	focusRingMesh.visible = false;
	focusRingMesh.renderOrder = 3;
	scene.add(focusRingMesh);
	const hammerRingGeo = new RingGeometry(.65, 1, 36);
	hammerRingGeo.rotateX(-Math.PI / 2);
	const hammerRingMat = new MeshBasicMaterial({
		color: 0xffd24d,
		transparent: true,
		opacity: .85,
		side: 2,
		depthWrite: false
	});
	const hammerRingMesh = new Mesh(hammerRingGeo, hammerRingMat);
	hammerRingMesh.visible = false;
	hammerRingMesh.renderOrder = 4;
	scene.add(hammerRingMesh);
	let hammerWaveAge = -1;
	const arrowGeoProj = buildArrowGeometry();
	const arrowProjMat = new MeshStandardMaterial({
		color: 0xffffff,
		roughness: .35,
		vertexColors: true
	});
	const arrowPool = [];
	for (let i = 0; i < 6; i += 1) {
		const mesh = new Mesh(arrowGeoProj, arrowProjMat);
		mesh.visible = false;
		scene.add(mesh);
		arrowPool.push({
			mesh,
			active: false,
			age: 0,
			duration: .24,
			start: new Vector3(),
			end: new Vector3()
		});
	}
	const eventProjGeo = new SphereGeometry(.28, 10, 8);
	const lavaBombMat = new MeshBasicMaterial({ color: 0xff6a1f });
	const meteorMat = new MeshBasicMaterial({ color: 0x9ef8ff });
	const eventProjPool = [];
	for (let i = 0; i < 10; i += 1) {
		const mesh = new Mesh(eventProjGeo, lavaBombMat);
		mesh.visible = false;
		scene.add(mesh);
		eventProjPool.push({
			mesh,
			active: false,
			age: 0,
			life: 1.4,
			vx: 0,
			vy: 0,
			vz: 0,
			gravity: 9.8
		});
	}
	const clickRingGeo = new RingGeometry(.45, .72, 24);
	clickRingGeo.rotateX(-Math.PI / 2);
	const clickRingMat = new MeshBasicMaterial({
		color: 6486271,
		transparent: true,
		opacity: .82,
		side: 2,
		depthWrite: false
	});
	const clickRingMesh = new Mesh(clickRingGeo, clickRingMat);
	clickRingMesh.visible = false;
	clickRingMesh.renderOrder = 4;
	scene.add(clickRingMesh);
	const hazardRingGeo = new RingGeometry(.84, 1, 28);
	hazardRingGeo.rotateX(-Math.PI / 2);
	const hazardDiscGeo = new CircleGeometry(.92, 24);
	hazardDiscGeo.rotateX(-Math.PI / 2);
	const hazardMeteorGeo = new SphereGeometry(.45, 10, 8);
	const whirlwindGeo = new CylinderGeometry(1.15, .22, 4.8, 16, 4, true);
	whirlwindGeo.translate(0, 2.4, 0);
	const hazardVisPool = [];
	for (let i = 0; i < 10; i += 1) {
		const ringMat = new MeshBasicMaterial({
			color: 0xff3b2f,
			transparent: true,
			opacity: .9,
			side: 2,
			depthWrite: false
		});
		const discMat = new MeshBasicMaterial({
			color: 0xff6230,
			transparent: true,
			opacity: .28,
			side: 2,
			depthWrite: false
		});
		const projMat = new MeshBasicMaterial({ color: 0xffa62b });
		const whirlwindMat = new MeshBasicMaterial({
			color: 0x9ef6ff,
			transparent: true,
			opacity: .52,
			side: 2,
			depthWrite: false,
			wireframe: false
		});
		const ring = new Mesh(hazardRingGeo, ringMat);
		const disc = new Mesh(hazardDiscGeo, discMat);
		const proj = new Mesh(hazardMeteorGeo, projMat);
		const whirlwind = new Mesh(whirlwindGeo, whirlwindMat);
		ring.visible = false;
		disc.visible = false;
		proj.visible = false;
		whirlwind.visible = false;
		ring.renderOrder = 4;
		disc.renderOrder = 4;
		whirlwind.renderOrder = 4;
		scene.add(ring, disc, proj, whirlwind);
		disposables.push(ringMat, discMat, projMat, whirlwindMat);
		hazardVisPool.push({
			ring,
			disc,
			proj,
			whirlwind,
			ringMat,
			discMat,
			projMat,
			whirlwindMat
		});
	}
	const boltGeo = buildLightningBoltGeometry();
	const boltMat = new MeshBasicMaterial({
		color: 0xbef6ff,
		transparent: true,
		opacity: .95,
		vertexColors: true
	});
	const boltPool = [];
	for (let i = 0; i < 4; i += 1) {
		const mesh = new Mesh(boltGeo, boltMat);
		mesh.visible = false;
		scene.add(mesh);
		boltPool.push({
			mesh,
			age: 0,
			active: false
		});
	}
	const clawSlashGeo = buildClawSlashGeometry();
	const clawSlashPool = [];
	for (let i = 0; i < 4; i += 1) {
		const mat = new MeshBasicMaterial({
			color: 0xffffff,
			transparent: true,
			opacity: .95,
			vertexColors: true
		});
		const mesh = new Mesh(clawSlashGeo, mat);
		mesh.visible = false;
		mesh.renderOrder = 5;
		scene.add(mesh);
		disposables.push(mat);
		clawSlashPool.push({
			mesh,
			mat,
			age: 0,
			active: false
		});
	}
	const predWarnRingGeo = new RingGeometry(.75, 1.02, 24);
	predWarnRingGeo.rotateX(-Math.PI / 2);
	const predWarnRingMat = new MeshBasicMaterial({
		color: 0xff2b2b,
		transparent: true,
		opacity: .85,
		side: 2,
		depthWrite: false
	});
	const predWarnPool = [];
	for (let i = 0; i < 6; i += 1) {
		const m = new Mesh(predWarnRingGeo, predWarnRingMat);
		m.visible = false;
		m.renderOrder = 4;
		scene.add(m);
		predWarnPool.push(m);
	}
	const seasonParticleCount = 120;
	const leafSnowGeo = buildLeafSnowQuadGeometry();
	const leafSnowMat = new MeshBasicMaterial({
		color: 0xffffff,
		side: 2,
		transparent: true,
		opacity: .92
	});
	const leafSnowInst = new InstancedMesh(leafSnowGeo, leafSnowMat, seasonParticleCount);
	leafSnowInst.frustumCulled = false;
	leafSnowInst.visible = false;
	scene.add(leafSnowInst);
	const seasonParticleData = [];
	for (let i = 0; i < seasonParticleCount; i += 1) seasonParticleData.push({
		x: Math.sin(i * 17.7) * 20,
		y: i * .43 % 1 * 14,
		z: Math.cos(i * 23.1) * 18,
		spd: 1.6 + i % 5 * .42,
		phase: i * .71,
		spin: (i % 2 === 0 ? 1 : -1) * (1.8 + i % 4 * .5),
		tintIdx: i % 4
	});
	const autumnPalette = [
		new Color(0xff7b1c),
		new Color(0xffa62b),
		new Color(0xe3451e),
		new Color(0xffcf40)
	];
	const winterColor = new Color(0xf4fbff);
	const seasonDummy = new Object3D();
	disposables.push(harvestRingGeo, harvestRingMat, focusRingGeo, focusRingMat, hammerRingGeo, hammerRingMat, arrowGeoProj, arrowProjMat, eventProjGeo, lavaBombMat, meteorMat, clickRingGeo, clickRingMat, hazardRingGeo, hazardDiscGeo, hazardMeteorGeo, boltGeo, boltMat, clawSlashGeo, predWarnRingGeo, predWarnRingMat, leafSnowGeo, leafSnowMat);
	const tsunamiWaveGeo = new TorusGeometry(1, .085, 10, 56);
	tsunamiWaveGeo.rotateX(Math.PI / 2);
	const tsunamiWaveMat = new MeshStandardMaterial({
		color: 2009287,
		emissive: 5105407,
		emissiveIntensity: .45,
		roughness: .22,
		transparent: true,
		opacity: .82
	});
	const tsunamiFoamGeo = new TorusGeometry(.985, .042, 8, 56);
	tsunamiFoamGeo.rotateX(Math.PI / 2);
	const tsunamiFoamMat = new MeshBasicMaterial({
		color: 0xf4fcff,
		transparent: true,
		opacity: .9
	});
	const tsunamiWaveGroup = new Group();
	const tsunamiWaveRing = new Mesh(tsunamiWaveGeo, tsunamiWaveMat);
	const tsunamiFoamRing = new Mesh(tsunamiFoamGeo, tsunamiFoamMat);
	tsunamiFoamRing.position.y = 1.65;
	tsunamiWaveRing.scale.set(1, 22, 1);
	tsunamiWaveGroup.add(tsunamiWaveRing, tsunamiFoamRing);
	tsunamiWaveGroup.visible = false;
	scene.add(tsunamiWaveGroup);
	const lavaPoolVisualGeo = new CircleGeometry(1, 20);
	lavaPoolVisualGeo.rotateX(-Math.PI / 2);
	const lavaPoolMeshes = [];
	for (let i = 0; i < 8; i += 1) {
		const mat = new MeshBasicMaterial({
			color: 0xff5a1f,
			transparent: true,
			opacity: .82,
			depthWrite: false
		});
		const mesh = new Mesh(lavaPoolVisualGeo, mat);
		mesh.visible = false;
		mesh.renderOrder = 3;
		scene.add(mesh);
		disposables.push(mat);
		lavaPoolMeshes.push({
			mesh,
			mat
		});
	}
	const duskFireflyCount = 42;
	const duskFireflyGeo = new SphereGeometry(.085, 6, 5);
	const duskFireflyMat = new MeshBasicMaterial({
		color: 0xffd166,
		transparent: true,
		opacity: .85
	});
	const duskFireflyInst = new InstancedMesh(duskFireflyGeo, duskFireflyMat, duskFireflyCount);
	duskFireflyInst.frustumCulled = false;
	duskFireflyInst.visible = false;
	scene.add(duskFireflyInst);
	const duskFireflySeeds = [];
	for (let i = 0; i < duskFireflyCount; i += 1) duskFireflySeeds.push({
		a: i * 1.73,
		r: 4 + i % 11 * 3.8,
		y: .8 + i % 5 * .65,
		spd: .35 + i % 4 * .14,
		ph: i * .91
	});
	const sunPollenCount = 44;
	const sunPollenGeo = new SphereGeometry(.055, 5, 4);
	const sunPollenMat = new MeshBasicMaterial({
		color: 0xfff0a8,
		transparent: true,
		opacity: .56
	});
	const sunPollenInst = new InstancedMesh(sunPollenGeo, sunPollenMat, sunPollenCount);
	sunPollenInst.frustumCulled = false;
	sunPollenInst.visible = false;
	scene.add(sunPollenInst);
	const sunPollenSeeds = [];
	for (let i = 0; i < sunPollenCount; i += 1) sunPollenSeeds.push({
		ox: Math.sin(i * 11.7) * 18,
		oz: Math.cos(i * 15.3) * 18,
		y: .6 + i % 6 * .55,
		spd: .45 + i % 4 * .18,
		ph: i * 1.17
	});
	disposables.push(tsunamiWaveGeo, tsunamiWaveMat, tsunamiFoamGeo, tsunamiFoamMat, lavaPoolVisualGeo, whirlwindGeo, duskFireflyGeo, duskFireflyMat, sunPollenGeo, sunPollenMat);
	let quakeStumbleCooldown = 0;
	let quakeDustCooldown = 0;
	let volcanoAshCooldown = 0;
	let obeliskCrystal = null;
	let obeliskHalo = null;
	let obeliskHaloInner = null;
	let ruinSunBeam = null;
	let ruinShards = [];
	let lavaPoolMesh = null;
	let springWaterMesh = null;
	let springHaloRing = null;
	let springPrismShards = [];
	let waterfallMat = null;
	let beaconFlameMesh = null;
	let beaconBeamMesh = null;
	let fireflyGroup = null;
	let mushroomHaloRing = null;
	let skullMistRing = null;
	let templeDoorMesh = null;
	let templeRelicMesh = null;
	let templeSealOrbs = [];
	let templeDoorAnim = 0;
	let wreckGroup = null;
	let wreckRingMesh = null;
	let campFlames = [];
	let campFlameMats = [];
	let campAuraRing = null;
	let campCoalBed = null;
	let campGlowDisc = null;
	let campEmberInst = null;
	let campFlamePoints = null;
	let campFlamePointGeo = null;
	let campFlamePointMat = null;
	const CAMP_PARTICLE_COUNT = 150;
	const campParticlePos = /* @__PURE__ */ new Float32Array(450);
	const campParticleCol = /* @__PURE__ */ new Float32Array(450);
	const campParticleSize = new Float32Array(CAMP_PARTICLE_COUNT);
	const campParticleAlpha = new Float32Array(CAMP_PARTICLE_COUNT);
	const campParticleSeeds = [];
	for (let i = 0; i < CAMP_PARTICLE_COUNT; i += 1) {
		const isSpark = i % 3 === 2;
		campParticleSeeds.push({
			ang: i / CAMP_PARTICLE_COUNT * Math.PI * 2 * 5 + i % 7 * .41,
			rad: isSpark ? .18 + i % 6 * .08 : .06 + i % 5 * .085,
			spd: isSpark ? .85 + i % 5 * .22 : .95 + i % 4 * .24,
			phase: (i / CAMP_PARTICLE_COUNT + i % 9 * .07) % 1,
			size: isSpark ? .24 + i % 3 * .09 : .56 + i % 4 * .16,
			swirl: (i % 2 === 0 ? 1 : -1) * (1.8 + i % 5 * .55),
			isSpark
		});
	}
	const campEmberSeeds = [];
	for (let i = 0; i < 48; i += 1) campEmberSeeds.push({
		ang: i / 48 * Math.PI * 2 * 3,
		rad: .14 + i % 5 * .11,
		spd: .7 + i % 4 * .25,
		phase: i / 48 * 1
	});
	let windUniformTime = null;
	const seasonUniformMix = { value: 0 };
	const seasonUniformKind = { value: 0 };
	let activeTerrainMesh = null;
	let activeTerrainMat = null;
	let activeRockMainMat = null;
	let activeRockLightMat = null;
	let activePebbleMat = null;
	let islandDisposables = [];
	const bushNodeVisuals = /* @__PURE__ */ new Map();
	const shellNodeVisuals = /* @__PURE__ */ new Map();
	const fishingVisuals = /* @__PURE__ */ new Map();
	const buildPadVisuals = /* @__PURE__ */ new Map();
	const landmarkRingVisuals = /* @__PURE__ */ new Map();
	const secretSpotVisuals = /* @__PURE__ */ new Map();
	const mysterySpotVisuals = /* @__PURE__ */ new Map();
	const boneShrineVisuals = /* @__PURE__ */ new Map();
	const treeNodeVisuals = /* @__PURE__ */ new Map();
	const bananaBunchVisuals = /* @__PURE__ */ new Map();
	const animalGeoLib = createAnimalGeometryLibrary();
	const animalRigBindings = /* @__PURE__ */ new Map();
	let campRoastGroup = null;
	let campRoastFish = null;
	let campRoastBanana = null;
	let campRoastMeat = null;
	const stackWoodGeo = buildWoodLogGeometry(.085, .52);
	const stackFishGeo = buildFishGeometry();
	const stackBerryGeo = new SphereGeometry(.09, 8, 7);
	const stackShellGeo = buildSeashellGeometry();
	const stackBananaGeo = buildBananaItemGeometry(1);
	const stackMeatGeo = buildMeatCutGeometry();
	const stackVertexMat = new MeshStandardMaterial({
		color: 0xffffff,
		roughness: .72,
		metalness: .04,
		vertexColors: true
	});
	const stackBerryMat = getPbrMat(CONFIG.COLORS.BERRY_RED, .28);
	disposables.push(stackWoodGeo, stackFishGeo, stackBerryGeo, stackShellGeo, stackBananaGeo, stackMeatGeo, stackVertexMat, animalGeoLib);
	const survivor = buildCartoonSurvivor((color, roughness) => getPbrMat(color, roughness), shadowDiscMat, {
		woodGeo: stackWoodGeo,
		fishGeo: stackFishGeo,
		berryGeo: stackBerryGeo,
		shellGeo: stackShellGeo,
		bananaGeo: stackBananaGeo,
		meatGeo: stackMeatGeo,
		stackMat: stackVertexMat,
		berryMat: stackBerryMat
	});
	scene.add(survivor.root);
	disposables.push(survivor);
	const planeFuselageGeo = buildAirplaneFuselageWingGeo();
	const planePropellerGeo = buildAirplanePropellerGeo();
	const parachuteGeo = buildParachuteCanopyGeo();
	const planeMat = new MeshStandardMaterial({
		color: 0xffffff,
		roughness: .45,
		metalness: .18,
		vertexColors: true
	});
	const cutscenePlaneGroup = new Group();
	const cutscenePlaneBody = new Mesh(planeFuselageGeo, planeMat);
	cutscenePlaneBody.castShadow = true;
	const cutscenePropeller = new Mesh(planePropellerGeo, planeMat);
	cutscenePropeller.position.set(0, -.02, 1.96);
	cutscenePlaneGroup.add(cutscenePlaneBody, cutscenePropeller);
	cutscenePlaneGroup.visible = false;
	scene.add(cutscenePlaneGroup);
	const cutsceneParachuteMesh = new Mesh(parachuteGeo, planeMat);
	cutsceneParachuteMesh.position.set(0, .9, 0);
	cutsceneParachuteMesh.castShadow = true;
	cutsceneParachuteMesh.visible = false;
	survivor.root.add(cutsceneParachuteMesh);
	disposables.push(planeFuselageGeo, planePropellerGeo, parachuteGeo, planeMat);
	const endingBoatGroup = new Group();
	endingBoatGroup.visible = false;
	const endSlabGeo = buildSculptedStoneSlabGeometry(1, 1, 1, 3.1);
	const endPlankGeo = new BoxGeometry(1, 1, 1);
	const endPoleGeo = new CylinderGeometry(.46, .5, 1, 8);
	const endSailGeo = new CylinderGeometry(1.15, 1.15, 1.35, 10, 1, true, -.55, 1.1);
	const endOarBladeGeo = new BoxGeometry(.46, .05, .18);
	const endSphereGeo = new SphereGeometry(.15, 9, 8);
	const endHullMat = getPbrMat(0xc98c4d, .78, textures.woodDiffuse, textures.woodBump, .03);
	const endDarkWoodMat = getPbrMat(8539170, .84, textures.woodDiffuse, textures.woodBump, .03);
	const endLightPlankMat = getPbrMat(0xe5b87e, .75, textures.woodDiffuse, textures.woodBump, .03);
	const endSailMat = new MeshStandardMaterial({
		color: 0xfbf2d4,
		roughness: .68,
		side: 2
	});
	const endLanternMat = new MeshStandardMaterial({
		color: 0xffe478,
		emissive: 0xffb326,
		emissiveIntensity: 1.1,
		roughness: .25
	});
	disposables.push(endSlabGeo, endPlankGeo, endPoleGeo, endSailGeo, endOarBladeGeo, endSphereGeo, endSailMat, endLanternMat);
	const endKeel = new Mesh(endPlankGeo, endDarkWoodMat);
	endKeel.position.set(0, .24, 0);
	endKeel.scale.set(.22, .16, 3.05);
	endKeel.castShadow = true;
	endingBoatGroup.add(endKeel);
	for (let b = 0; b < 3; b += 1) {
		const fl = new Mesh(endPlankGeo, b % 2 === 0 ? endLightPlankMat : endHullMat);
		fl.position.set(-.24 + b * .24, .34, 0);
		fl.scale.set(.22, .08, 2.55);
		endingBoatGroup.add(fl);
	}
	for (let i = 0; i < 5; i += 1) {
		const zOff = -1.08 + i * .54;
		const taper = 1 - Math.pow(Math.abs(zOff) / 1.48, 1.75) * .52;
		const sheer = Math.pow(Math.abs(zOff) / 1.38, 1.7) * .12;
		const zSign = zOff >= 0 ? 1 : -1;
		for (const side of [-1, 1]) {
			const plank = new Mesh(endPlankGeo, (i + (side > 0 ? 1 : 0)) % 2 === 0 ? endHullMat : endLightPlankMat);
			plank.position.set(side * .72 * taper, .62 + sheer, zOff);
			plank.rotation.set(0, side * -zSign * .25, side * -.3);
			plank.scale.set(.11, .56, .62);
			plank.castShadow = true;
			endingBoatGroup.add(plank);
		}
	}
	for (const side of [-1, 1]) {
		const rail = new Mesh(endPoleGeo, endDarkWoodMat);
		rail.position.set(side * .68, .9, 0);
		rail.rotation.set(Math.PI * .5, 0, 0);
		rail.scale.set(.1, 2.45, .1);
		rail.castShadow = true;
		endingBoatGroup.add(rail);
	}
	for (const zSeat of [-.28, .42]) {
		const bench = new Mesh(endPlankGeo, endLightPlankMat);
		bench.position.set(0, .68, zSeat);
		bench.scale.set(1.12, .09, .3);
		bench.castShadow = true;
		endingBoatGroup.add(bench);
	}
	const endMast = new Mesh(endPoleGeo, endDarkWoodMat);
	endMast.position.set(0, 1.72, .78);
	endMast.scale.set(.11, 1.95, .11);
	endMast.castShadow = true;
	const endBoom = new Mesh(endPoleGeo, endDarkWoodMat);
	endBoom.position.set(0, 2.38, .8);
	endBoom.rotation.z = Math.PI * .5;
	endBoom.scale.set(.08, 1.15, .08);
	const endSail = new Mesh(endSailGeo, endSailMat);
	endSail.position.set(0, 1.76, .88);
	endSail.rotation.y = 0;
	endSail.scale.set(.52, .86, .3);
	endSail.castShadow = true;
	const endLantern = new Mesh(endSphereGeo, endLanternMat);
	endLantern.position.set(0, 1.04, 1.44);
	endingBoatGroup.add(endMast, endBoom, endSail, endLantern);
	const buildEndingOarPivot = (side) => {
		const pivot = new Group();
		pivot.position.set(side * .72, .9, -.08);
		const shaft = new Mesh(endPoleGeo, endLightPlankMat);
		shaft.rotation.z = Math.PI * .5;
		shaft.scale.set(.065, 1.55, .065);
		shaft.position.set(side * .55, 0, 0);
		shaft.castShadow = true;
		const blade = new Mesh(endOarBladeGeo, endHullMat);
		blade.position.set(side * 1.42, 0, 0);
		blade.rotation.x = .25;
		blade.castShadow = true;
		pivot.add(shaft, blade);
		return pivot;
	};
	const endingOarL = buildEndingOarPivot(-1);
	const endingOarR = buildEndingOarPivot(1);
	endingBoatGroup.add(endingOarL, endingOarR);
	scene.add(endingBoatGroup);
	const bobberGeo = new SphereGeometry(.11, 10, 8);
	const bobberMat = new MeshStandardMaterial({
		color: 0xff3b47,
		roughness: .35
	});
	const bobberMesh = new Mesh(bobberGeo, bobberMat);
	bobberMesh.visible = false;
	scene.add(bobberMesh);
	const linePositions = /* @__PURE__ */ new Float32Array(36);
	const fishingLineGeo = new BufferGeometry();
	fishingLineGeo.setAttribute("position", new BufferAttribute(linePositions, 3));
	const fishingLineMat = new LineBasicMaterial({
		color: 0xf4fcff,
		transparent: true,
		opacity: .85
	});
	const fishingLine = new Line(fishingLineGeo, fishingLineMat);
	fishingLine.visible = false;
	scene.add(fishingLine);
	disposables.push(bobberGeo, bobberMat, fishingLineGeo, fishingLineMat);
	const flyingArcPool = [];
	for (let i = 0; i < 8; i += 1) {
		const mesh = new Mesh(stackWoodGeo, stackVertexMat);
		mesh.visible = false;
		mesh.castShadow = true;
		scene.add(mesh);
		flyingArcPool.push({
			mesh,
			active: false,
			age: 0,
			duration: .38,
			start: new Vector3()
		});
	}
	const puffGeo = new SphereGeometry(.16, 8, 7);
	const dustMat = new MeshBasicMaterial({
		color: 0xffffff,
		transparent: true,
		opacity: .62,
		depthWrite: false
	});
	const steamMat = new MeshBasicMaterial({
		color: 0xffe4cc,
		transparent: true,
		opacity: .52,
		depthWrite: false
	});
	const chipWoodMat = new MeshBasicMaterial({ color: 0xd99248 });
	const chipLeafMat = new MeshBasicMaterial({ color: 7137368 });
	const chipWaterMat = new MeshBasicMaterial({ color: 9369855 });
	const chipBerryMat = new MeshBasicMaterial({ color: 0xff4764 });
	const chipShellMat = new MeshBasicMaterial({ color: 0xffb3c7 });
	const chipMeatMat = new MeshBasicMaterial({ color: 15091e3 });
	const emberMat = new MeshBasicMaterial({ color: 0xffa62b });
	disposables.push(puffGeo, dustMat, steamMat, chipWoodMat, chipLeafMat, chipWaterMat, chipBerryMat, chipShellMat, chipMeatMat, emberMat);
	const dustPool = [];
	for (let i = 0; i < 8; i += 1) {
		const mesh = new Mesh(puffGeo, dustMat);
		mesh.visible = false;
		scene.add(mesh);
		dustPool.push({
			mesh,
			active: false,
			age: 0,
			life: .36,
			vx: 0,
			vy: 0,
			vz: 0,
			baseScale: 1
		});
	}
	const steamPool = [];
	for (let i = 0; i < 10; i += 1) {
		const mesh = new Mesh(puffGeo, steamMat);
		mesh.visible = false;
		scene.add(mesh);
		steamPool.push({
			mesh,
			active: false,
			age: 0,
			life: 1.5,
			vx: 0,
			vy: 0,
			vz: 0,
			baseScale: 2.2
		});
	}
	const harvestChipPool = [];
	for (let i = 0; i < 20; i += 1) {
		const mesh = new Mesh(puffGeo, chipLeafMat);
		mesh.visible = false;
		scene.add(mesh);
		harvestChipPool.push({
			mesh,
			active: false,
			age: 0,
			life: .55,
			vx: 0,
			vy: 0,
			vz: 0,
			baseScale: .65
		});
	}
	let dustTimer = 0;
	let steamTimer = 0;
	let emberTimer = 0;
	let chopSwingChipCooldown = 0;
	let flyEventSeq = 1;
	let lastStackSignature = "";
	let currentMode = initialMode;
	let currentSeed = getSeedForMode(currentMode);
	let worldData = generateIslandWorld(currentSeed);
	let survivalState = createSurvivalState(worldData);
	let screenState = autostart ? "playing" : "title";
	let currentBiome = "center";
	const playerState = {
		x: CONFIG.WORLD.SPAWN_X,
		y: 1.9,
		z: CONFIG.WORLD.SPAWN_Z,
		yaw: 0,
		walkPhase: 0
	};
	let lastFootstepHalf = 0;
	const joystickInput = {
		dx: 0,
		dy: 0
	};
	const activeKeys = /* @__PURE__ */ new Set();
	const camLookAt = new Vector3(playerState.x, playerState.y + CONFIG.CAMERA.LOOK_HEIGHT, playerState.z);
	const targetLookAt = new Vector3();
	const desiredCamPos = new Vector3();
	const pitchRad = MathUtils.degToRad(CONFIG.CAMERA.PITCH_DEG);
	const camHeightOffset = Math.sin(pitchRad) * CONFIG.CAMERA.DISTANCE;
	const camDepthOffset = Math.cos(pitchRad) * CONFIG.CAMERA.DISTANCE;
	const disposeIslandMeshes = () => {
		while (islandGroup.children.length > 0) islandGroup.remove(islandGroup.children[0]);
		for (const item of islandDisposables) item.dispose();
		islandDisposables = [];
		bushNodeVisuals.clear();
		shellNodeVisuals.clear();
		fishingVisuals.clear();
		buildPadVisuals.clear();
		landmarkRingVisuals.clear();
		secretSpotVisuals.clear();
		mysterySpotVisuals.clear();
		boneShrineVisuals.clear();
		treeNodeVisuals.clear();
		bananaBunchVisuals.clear();
		for (const rig of animalRigBindings.values()) rig.dispose();
		animalRigBindings.clear();
		if (heightTex) {
			heightTex.dispose();
			heightTex = null;
		}
		obeliskCrystal = null;
		obeliskHalo = null;
		obeliskHaloInner = null;
		ruinSunBeam = null;
		ruinShards = [];
		lavaPoolMesh = null;
		springWaterMesh = null;
		springHaloRing = null;
		springPrismShards = [];
		waterfallMat = null;
		beaconFlameMesh = null;
		beaconBeamMesh = null;
		fireflyGroup = null;
		mushroomHaloRing = null;
		skullMistRing = null;
		templeDoorMesh = null;
		templeRelicMesh = null;
		templeSealOrbs = [];
		templeDoorAnim = 0;
		wreckGroup = null;
		wreckRingMesh = null;
		campFlames = [];
		campFlameMats = [];
		campAuraRing = null;
		campCoalBed = null;
		campGlowDisc = null;
		campEmberInst = null;
		campFlamePoints = null;
		campFlamePointGeo = null;
		campFlamePointMat = null;
		campRoastGroup = null;
		campRoastFish = null;
		campRoastBanana = null;
		campRoastMeat = null;
		activeTerrainMesh = null;
		activeTerrainMat = null;
		activeRockMainMat = null;
		activeRockLightMat = null;
		activePebbleMat = null;
	};
	const buildWeirdLandmarks = (world) => {
		const { RUINS, VOLCANO, MUSHROOM, SHIPWRECK, SPRING, CAMPFIRE } = CONFIG.ISLAND;
		const stoneMat = getPbrMat(0xffffff, .85, textures.stoneColumnDiffuse, textures.stoneColumnBump, .05);
		const stoneDarkMat = getPbrMat(6055538, .9);
		const basaltMat = getPbrMat(3880258, .92);
		const woodMat = getPbrMat(0xffffff, .84, textures.woodDiffuse, textures.woodBump, .03);
		const woodDarkMat = getPbrMat(CONFIG.COLORS.WOOD_DARK, .88);
		const boneMat = getPbrMat(0xf4ecd8, .78);
		const campY = groundHeightAt(CAMPFIRE.CX, CAMPFIRE.CZ, world);
		const campGroup = new Group();
		campGroup.position.set(CAMPFIRE.CX, campY - .04, CAMPFIRE.CZ);
		const campStoneGeo = buildSculptedBoulderGeometry(.24, 5.2);
		const campLogsGeo = buildCampfireLogsGeometry();
		const campFlameGeo = buildFlameTongueGeometry();
		const campChestGeo = buildRoundedChestGeometry();
		const auraGeo = new RingGeometry(CAMPFIRE.AURA_RADIUS - .22, CAMPFIRE.AURA_RADIUS, 44);
		auraGeo.rotateX(-Math.PI / 2);
		const flameOuterMat = new MeshStandardMaterial({
			color: 0xff7718,
			emissive: 0xff5a0a,
			emissiveIntensity: 1.3,
			roughness: .25
		});
		const flameInnerMat = new MeshStandardMaterial({
			color: 0xffe45e,
			emissive: 0xffc425,
			emissiveIntensity: 1.5,
			roughness: .2
		});
		const auraMat = new MeshBasicMaterial({
			color: 0xffcf5c,
			transparent: true,
			opacity: .36,
			depthWrite: false,
			side: 2
		});
		islandDisposables.push(campStoneGeo, campLogsGeo, campFlameGeo, campChestGeo, auraGeo, flameOuterMat, flameInnerMat, auraMat);
		for (let i = 0; i < 9; i += 1) {
			const a = i / 9 * Math.PI * 2;
			const st = new Mesh(campStoneGeo, i % 2 === 0 ? stoneMat : stoneDarkMat);
			st.position.set(Math.cos(a) * .82, .14, Math.sin(a) * .82);
			st.scale.set(1.15, .72, .95);
			st.rotation.y = a;
			st.castShadow = true;
			campGroup.add(st);
		}
		const logs = new Mesh(campLogsGeo, woodDarkMat);
		logs.castShadow = true;
		campGroup.add(logs);
		const coalBedGeo = new CircleGeometry(.64, 16);
		coalBedGeo.rotateX(-Math.PI / 2);
		const coalBedMat = new MeshStandardMaterial({
			color: 0xff5a12,
			emissive: 0xff4200,
			emissiveIntensity: 1.5,
			roughness: .4
		});
		campCoalBed = new Mesh(coalBedGeo, coalBedMat);
		campCoalBed.position.y = .05;
		campGroup.add(campCoalBed);
		const flameWhiteCoreMat = new MeshStandardMaterial({
			color: 0xfff8d6,
			emissive: 0xffea88,
			emissiveIntensity: 1.85,
			roughness: .15
		});
		const campEmberGeo = new SphereGeometry(.05, 6, 5);
		const campEmberMat = new MeshBasicMaterial({ color: 0xffbc42 });
		campEmberInst = new InstancedMesh(campEmberGeo, campEmberMat, campEmberSeeds.length);
		campEmberInst.frustumCulled = false;
		campGroup.add(campEmberInst);
		const campGlowGeo = new CircleGeometry(2.6, 28);
		campGlowGeo.rotateX(-Math.PI / 2);
		const campGlowMat = new ShaderMaterial({
			uniforms: {
				uColor: { value: new Color(0xff8424) },
				uIntensity: { value: .55 }
			},
			vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
			fragmentShader: `
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - vec2(0.5)) * 2.0;
          float falloff = pow(max(0.0, 1.0 - d), 2.2);
          gl_FragColor = vec4(uColor * uIntensity, falloff * 0.65 * uIntensity);
        }
      `,
			transparent: true,
			depthWrite: false,
			blending: 2
		});
		campGlowDisc = new Mesh(campGlowGeo, campGlowMat);
		campGlowDisc.position.y = .065;
		campGroup.add(campGlowDisc);
		campFlamePointGeo = new BufferGeometry();
		campFlamePointGeo.setAttribute("position", new BufferAttribute(campParticlePos, 3));
		campFlamePointGeo.setAttribute("aColor", new BufferAttribute(campParticleCol, 3));
		campFlamePointGeo.setAttribute("aSize", new BufferAttribute(campParticleSize, 1));
		campFlamePointGeo.setAttribute("aAlpha", new BufferAttribute(campParticleAlpha, 1));
		campFlamePointMat = new ShaderMaterial({
			uniforms: { uPixelRatio: { value: renderer.getPixelRatio() } },
			vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = clamp(aSize * uPixelRatio * (240.0 / max(1.0, -mvPosition.z)), 2.0, 96.0);
        }
      `,
			fragmentShader: `
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          if (vAlpha <= 0.005) discard;
          vec2 centered = gl_PointCoord - vec2(0.5);
          float d = length(centered);
          float glow = smoothstep(0.5, 0.06, d);
          float hotCore = smoothstep(0.24, 0.0, d);
          vec3 col = vColor * (0.95 + hotCore * 0.65);
          gl_FragColor = vec4(col, glow * vAlpha);
        }
      `,
			transparent: true,
			depthWrite: false,
			blending: 2
		});
		campFlamePoints = new Points(campFlamePointGeo, campFlamePointMat);
		campFlamePoints.position.y = .06;
		campFlamePoints.frustumCulled = false;
		campGroup.add(campFlamePoints);
		islandDisposables.push(coalBedGeo, coalBedMat, flameWhiteCoreMat, campEmberGeo, campEmberMat, campGlowGeo, campGlowMat, campFlamePointGeo, campFlamePointMat);
		const flameMain = new Mesh(campFlameGeo, flameOuterMat);
		flameMain.position.y = .2;
		flameMain.scale.set(1.05, 1.15, 1.05);
		const flameCore = new Mesh(campFlameGeo, flameInnerMat);
		flameCore.position.y = .24;
		flameCore.scale.set(.68, .88, .68);
		const flameTip = new Mesh(campFlameGeo, flameWhiteCoreMat);
		flameTip.position.y = .28;
		flameTip.scale.set(.38, .56, .38);
		const flameSide = new Mesh(campFlameGeo, flameOuterMat);
		flameSide.position.set(.18, .19, -.09);
		flameSide.rotation.z = -.22;
		flameSide.scale.set(.58, .72, .58);
		const flameSideL = new Mesh(campFlameGeo, flameInnerMat);
		flameSideL.position.set(-.17, .2, .1);
		flameSideL.rotation.z = .2;
		flameSideL.scale.set(.52, .66, .52);
		campFlames = [
			flameMain,
			flameCore,
			flameSide,
			flameSideL,
			flameTip
		];
		campFlameMats = [
			flameOuterMat,
			flameInnerMat,
			flameWhiteCoreMat
		];
		campGroup.add(flameMain, flameCore, flameTip, flameSide, flameSideL);
		const campChest = new Mesh(campChestGeo, woodMat);
		campChest.position.set(1.25, .02, -.75);
		campChest.rotation.y = -.55;
		campChest.castShadow = true;
		campGroup.add(campChest);
		campAuraRing = new Mesh(auraGeo, auraMat);
		campAuraRing.position.y = .08;
		campGroup.add(campAuraRing);
		campRoastGroup = new Group();
		const spitPostGeo = new CapsuleGeometry(.038, .92, 4, 6);
		const spitBarGeo = new CapsuleGeometry(.024, 1.35, 4, 6);
		spitBarGeo.rotateZ(Math.PI / 2);
		islandDisposables.push(spitPostGeo, spitBarGeo);
		const postL = new Mesh(spitPostGeo, woodDarkMat);
		postL.position.set(-.62, .45, 0);
		const postR = new Mesh(spitPostGeo, woodDarkMat);
		postR.position.set(.62, .45, 0);
		const crossbar = new Mesh(spitBarGeo, woodMat);
		crossbar.position.set(0, .88, 0);
		campRoastFish = new Mesh(stackFishGeo, stackVertexMat);
		campRoastFish.position.set(0, .86, 0);
		campRoastFish.scale.setScalar(1.35);
		campRoastFish.rotation.y = Math.PI * .5;
		campRoastBanana = new Mesh(stackBananaGeo, stackVertexMat);
		campRoastBanana.position.set(0, .86, 0);
		campRoastBanana.scale.setScalar(1.45);
		campRoastBanana.visible = false;
		campRoastMeat = new Mesh(stackMeatGeo, stackVertexMat);
		campRoastMeat.position.set(0, .86, 0);
		campRoastMeat.scale.setScalar(1.42);
		campRoastMeat.visible = false;
		campRoastGroup.add(postL, postR, crossbar, campRoastFish, campRoastBanana, campRoastMeat);
		campRoastGroup.visible = false;
		campGroup.add(campRoastGroup);
		islandGroup.add(campGroup);
		const padRingGeo = new RingGeometry(1.15, 1.45, 32);
		padRingGeo.rotateX(-Math.PI / 2);
		const padMarkerGeo = new CapsuleGeometry(.08, .72, 4, 7);
		const padRingMat = new MeshBasicMaterial({
			color: 8254882,
			transparent: true,
			opacity: .65,
			side: 2,
			depthWrite: false
		});
		const plankLightMat = getPbrMat(0xe5b87e, .76, textures.woodDiffuse, textures.woodBump, .03);
		const plankMidMat = getPbrMat(0xc98c4d, .79, textures.woodDiffuse, textures.woodBump, .03);
		const thatchMat = getPbrMat(0xd9bf5c, .86);
		const rugMat = getPbrMat(0xdfad64, .88);
		const sailMat = new MeshStandardMaterial({
			color: 0xfbf2d4,
			roughness: .68,
			side: 2
		});
		const lanternMat = new MeshStandardMaterial({
			color: 0xffe478,
			emissive: 0xffb326,
			emissiveIntensity: 1.05,
			roughness: .25
		});
		const pieceSlabGeo = new BoxGeometry(1, 1, 1);
		const pieceLogGeo = buildWoodLogGeometry(.095, .78);
		const piecePoleGeo = new CylinderGeometry(.46, .5, 1, 8);
		const pieceSphereGeo = new SphereGeometry(.5, 10, 8);
		const pieceSailGeo = new CylinderGeometry(1.15, 1.15, 1.45, 10, 1, true, -.55, 1.1);
		islandDisposables.push(padRingGeo, padMarkerGeo, padRingMat, sailMat, lanternMat, pieceSlabGeo, pieceLogGeo, piecePoleGeo, pieceSphereGeo, pieceSailGeo);
		const pushPiece = (pieces, builtGroup, geo, mat, finalPos, finalRot, finalScale, startOffset, startRotOffset, startAt, endAt) => {
			const mesh = new Mesh(geo, mat);
			mesh.castShadow = true;
			mesh.receiveShadow = true;
			mesh.visible = false;
			builtGroup.add(mesh);
			pieces.push({
				mesh,
				finalPos,
				finalRot,
				finalScale,
				startOffset,
				startRotOffset,
				startAt,
				endAt,
				locked: false
			});
		};
		for (const pad of world.buildPads) {
			const padGroup = new Group();
			padGroup.position.set(pad.x, pad.y + .05, pad.z);
			padGroup.rotation.y = pad.rotationY;
			const padRing = new Mesh(padRingGeo, padRingMat);
			const stakeA = new Mesh(padMarkerGeo, woodMat);
			stakeA.position.set(-.35, .32, 0);
			stakeA.rotation.z = -.28;
			stakeA.castShadow = true;
			const stakeB = new Mesh(padMarkerGeo, woodMat);
			stakeB.position.set(.35, .32, 0);
			stakeB.rotation.z = .28;
			stakeB.castShadow = true;
			padGroup.add(padRing, stakeA, stakeB);
			islandGroup.add(padGroup);
			const builtGroup = new Group();
			builtGroup.position.set(pad.x, pad.y - .05, pad.z);
			builtGroup.rotation.y = pad.rotationY;
			builtGroup.visible = false;
			const pieces = [];
			if (pad.id === "shelter") {
				for (let i = 0; i < 5; i += 1) {
					const zOff = -.95 + i * .48;
					const sideIn = i % 2 === 0 ? -1 : 1;
					pushPiece(pieces, builtGroup, pieceSlabGeo, i % 2 === 0 ? plankLightMat : plankMidMat, new Vector3(0, .08, zOff), new Euler(0, 0, 0), new Vector3(2.45, .11, .42), new Vector3(sideIn * 1.45, 1.35, .2), new Euler(.35, .4 * sideIn, .25), i * .04, .18 + i * .04);
				}
				pushPiece(pieces, builtGroup, pieceSphereGeo, rugMat, new Vector3(0, .16, 0), new Euler(0, 0, 0), new Vector3(2.15, .1, 2.35), new Vector3(0, 1.75, 0), new Euler(0, .3, 0), .22, .36);
				for (let aIdx = 0; aIdx < 2; aIdx += 1) {
					const zPos = aIdx === 0 ? -1.18 : 1.18;
					for (const side of [-1, 1]) pushPiece(pieces, builtGroup, piecePoleGeo, woodDarkMat, new Vector3(side * .66, 1.06, zPos), new Euler(0, 0, side * .54), new Vector3(.22, 1.95, .22), new Vector3(side * 1.3, 1.8, zPos * .4), new Euler(.2, 0, side * -.5), .28 + aIdx * .06, .44 + aIdx * .06);
				}
				pushPiece(pieces, builtGroup, piecePoleGeo, woodDarkMat, new Vector3(0, 2.08, 0), new Euler(Math.PI * .5, 0, 0), new Vector3(.2, 2.35, .2), new Vector3(0, 2.4, -.8), new Euler(.4, 0, 0), .42, .56);
				let rIdx = 0;
				for (let row = 0; row < 4; row += 1) {
					const zOff = -1.05 + row * .7;
					for (const side of [-1, 1]) {
						pushPiece(pieces, builtGroup, pieceSlabGeo, row % 2 === 0 ? thatchMat : plankLightMat, new Vector3(side * .7, 1.38, zOff), new Euler(0, 0, side * -.78), new Vector3(1.62, .1, .62), new Vector3(side * 1.75, 1.75, .25), new Euler(.2, side * .35, side * .45), .48 + rIdx * .048, .66 + rIdx * .048);
						rIdx += 1;
					}
				}
				pushPiece(pieces, builtGroup, pieceSphereGeo, lanternMat, new Vector3(0, 1.72, 1.15), new Euler(0, 0, 0), new Vector3(.36, .38, .36), new Vector3(0, 1.3, .9), new Euler(0, 0, 0), .86, 1);
			} else if (pad.id === "rack") {
				for (let p = 0; p < 2; p += 1) {
					const xPos = p === 0 ? -.72 : .72;
					pushPiece(pieces, builtGroup, piecePoleGeo, woodDarkMat, new Vector3(xPos, .82, -.15), new Euler(-.18, 0, 0), new Vector3(.2, 1.35, .2), new Vector3(xPos * .6, 2, 0), new Euler(.3, 0, p === 0 ? -.4 : .4), p * .08, .22 + p * .08);
				}
				for (let b = 0; b < 2; b += 1) pushPiece(pieces, builtGroup, piecePoleGeo, plankMidMat, new Vector3(0, b === 0 ? .55 : 1.15, -.1), new Euler(0, 0, Math.PI * .5), new Vector3(.15, 1.48, .15), new Vector3(0, 1.6, .4), new Euler(0, .4, 0), .22 + b * .08, .38 + b * .08);
				for (let i = 0; i < 4; i += 1) pushPiece(pieces, builtGroup, pieceLogGeo, stackVertexMat, new Vector3(-.35 + i * .23, .7, -.1), new Euler(0, Math.PI * .5, 0), new Vector3(1, 1, 1), new Vector3(-.6 + i * .4, 1.65, .65), new Euler(.35, .5, .25), .4 + i * .085, .6 + i * .085);
				pushPiece(pieces, builtGroup, pieceSlabGeo, plankLightMat, new Vector3(-.26, 1.24, -.08), new Euler(0, .1, 0), new Vector3(.75, .1, .46), new Vector3(-.8, 1.6, .3), new Euler(.2, .5, .2), .74, .9);
				pushPiece(pieces, builtGroup, pieceSphereGeo, rugMat, new Vector3(.28, 1.38, -.05), new Euler(0, 0, 0), new Vector3(.62, .52, .62), new Vector3(.6, 1.8, .2), new Euler(0, .4, 0), .82, 1);
			} else if (pad.id === "pier") {
				[
					[-.95, .8],
					[.95, .8],
					[-.95, 3.6],
					[.95, 3.6]
				].forEach(([px, pz], idx) => {
					pushPiece(pieces, builtGroup, piecePoleGeo, woodDarkMat, new Vector3(px, .22, pz), new Euler(0, 0, 0), new Vector3(.26, 1.6, .26), new Vector3(0, 2.2, 0), new Euler(.15 * (idx % 2 === 0 ? 1 : -1), 0, .1), idx * .05, .2 + idx * .05);
				});
				for (let i = 0; i < 9; i += 1) {
					const sideIn = i % 2 === 0 ? -1 : 1;
					pushPiece(pieces, builtGroup, pieceSlabGeo, i % 2 === 0 ? plankMidMat : plankLightMat, new Vector3(0, .62, .2 + i * .46), new Euler(0, 0, 0), new Vector3(2.35, .16, .42), new Vector3(sideIn * 1.55, 1.45, -.25), new Euler(.28, .42 * sideIn, .3 * sideIn), .22 + i * .068, .4 + i * .068);
				}
				pushPiece(pieces, builtGroup, pieceSphereGeo, lanternMat, new Vector3(.95, 1.38, 3.6), new Euler(0, 0, 0), new Vector3(.34, .36, .34), new Vector3(.3, 1.8, .2), new Euler(0, 0, 0), .85, 1);
			} else {
				for (let c = 0; c < 2; c += 1) pushPiece(pieces, builtGroup, pieceSlabGeo, woodDarkMat, new Vector3(0, .14, c === 0 ? -.85 : .85), new Euler(0, 0, 0), new Vector3(1.35, .22, .28), new Vector3(c === 0 ? -1.1 : 1.1, 1.2, 0), new Euler(.2, .4, 0), c * .04, .12 + c * .04);
				pushPiece(pieces, builtGroup, pieceSlabGeo, woodDarkMat, new Vector3(0, .34, 0), new Euler(0, 0, 0), new Vector3(.22, .18, 3.3), new Vector3(0, 1.75, -.5), new Euler(.25, .1, 0), .08, .22);
				for (let r = 0; r < 5; r += 1) {
					const zOff = -1.12 + r * .56;
					const taper = 1 - Math.pow(Math.abs(zOff) / 1.5, 1.7) * .52;
					pushPiece(pieces, builtGroup, pieceSlabGeo, plankMidMat, new Vector3(0, .4, zOff), new Euler(0, 0, 0), new Vector3(1.36 * taper, .11, .16), new Vector3(0, 1.5, (r - 2) * .18), new Euler(.15, .35, .25), .15 + r * .04, .29 + r * .04);
				}
				let pIdx = 0;
				for (let s = 0; s < 5; s += 1) {
					const zOff = -1.16 + s * .58;
					const taper = 1 - Math.pow(Math.abs(zOff) / 1.5, 1.7) * .54;
					const sheer = Math.pow(Math.abs(zOff) / 1.4, 1.7) * .14;
					const zSign = zOff >= 0 ? 1 : -1;
					for (const side of [-1, 1]) {
						pushPiece(pieces, builtGroup, pieceSlabGeo, (s + (side > 0 ? 1 : 0)) % 2 === 0 ? plankMidMat : plankLightMat, new Vector3(side * .72 * taper, .64 + sheer, zOff), new Euler(0, side * -zSign * .26, side * -.34), new Vector3(.11, .54, .62), new Vector3(side * 1.65, 1.45, .22 * zSign), new Euler(.3, side * .55, side * .45), .27 + pIdx * .036, .43 + pIdx * .036);
						pIdx += 1;
					}
				}
				for (let b = 0; b < 2; b += 1) pushPiece(pieces, builtGroup, pieceSlabGeo, plankLightMat, new Vector3(0, .78, b === 0 ? -.42 : .38), new Euler(0, 0, 0), new Vector3(1.12, .1, .28), new Vector3(b === 0 ? -1.1 : 1.1, 1.55, 0), new Euler(.2, .35, .2), .6 + b * .06, .74 + b * .06);
				for (const side of [-1, 1]) pushPiece(pieces, builtGroup, piecePoleGeo, woodDarkMat, new Vector3(side * .68, .96, 0), new Euler(Math.PI * .5, 0, 0), new Vector3(.11, 2.65, .11), new Vector3(side * 1.35, 1.5, 0), new Euler(0, .25 * side, .35 * side), .68, .82);
				pushPiece(pieces, builtGroup, piecePoleGeo, woodDarkMat, new Vector3(0, 1.78, .45), new Euler(0, 0, 0), new Vector3(.13, 2.15, .13), new Vector3(0, 2.3, -.5), new Euler(.45, 0, .2), .76, .9);
				pushPiece(pieces, builtGroup, piecePoleGeo, plankMidMat, new Vector3(0, 2.52, .48), new Euler(0, 0, Math.PI * .5), new Vector3(.085, 1.35, .085), new Vector3(.8, 2.2, 0), new Euler(0, .4, 0), .81, .93);
				pushPiece(pieces, builtGroup, pieceSailGeo, sailMat, new Vector3(0, 1.84, .56), new Euler(0, 0, 0), new Vector3(.56, .95, .34), new Vector3(0, 1.6, .4), new Euler(-.3, 0, 0), .84, .96);
				pushPiece(pieces, builtGroup, pieceSphereGeo, lanternMat, new Vector3(0, 1.15, 1.52), new Euler(0, 0, 0), new Vector3(.3, .32, .3), new Vector3(0, 1.2, .7), new Euler(0, 0, 0), .88, .98);
				for (const side of [-1, 1]) pushPiece(pieces, builtGroup, piecePoleGeo, plankLightMat, new Vector3(side * .54, .9, -.2), new Euler(Math.PI * .45, 0, side * .18), new Vector3(.06, 1.25, .06), new Vector3(side * 1.1, 1.3, -.4), new Euler(.3, .3, .3), .88, 1);
			}
			islandGroup.add(builtGroup);
			buildPadVisuals.set(pad.id, {
				padGroup,
				builtGroup,
				pieces,
				visualProgress: 0,
				pieceSoundCooldown: 0
			});
		}
		const shrineRingGeo = new RingGeometry(1.75, 2.15, 36);
		shrineRingGeo.rotateX(-Math.PI / 2);
		islandDisposables.push(shrineRingGeo);
		const shrineColors = {
			ruins: 5109247,
			volcano: 0xff6d2e,
			mushroom: 0xd966ff,
			shipwreck: 0xffcb45,
			spring: 7534591
		};
		for (const lm of world.landmarkSites) {
			const lmMat = new MeshBasicMaterial({
				color: shrineColors[lm.id],
				transparent: true,
				opacity: .68,
				side: 2,
				depthWrite: false
			});
			const lmRing = new Mesh(shrineRingGeo, lmMat);
			lmRing.position.set(lm.x, lm.y + .08, lm.z);
			islandGroup.add(lmRing);
			islandDisposables.push(lmMat);
			landmarkRingVisuals.set(lm.id, lmRing);
		}
		if (world.secretSpots && world.secretSpots.length > 0) {
			const secretBaseGeo = buildSecretChestBaseGeometry();
			const secretLidGeo = buildSecretChestLidGeometry();
			const secretMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .5,
				metalness: .18,
				vertexColors: true
			});
			const secretGlowGeo = new RingGeometry(.95, 1.32, 28);
			secretGlowGeo.rotateX(-Math.PI / 2);
			const secretSparkGeo = new SphereGeometry(.08, 7, 6);
			const secretSparkMat = new MeshBasicMaterial({ color: 0xffea75 });
			islandDisposables.push(secretBaseGeo, secretLidGeo, secretMat, secretGlowGeo, secretSparkGeo, secretSparkMat);
			for (const sec of world.secretSpots) {
				const sGroup = new Group();
				sGroup.position.set(sec.x, sec.y - .03, sec.z);
				sGroup.rotation.y = Math.atan2(-sec.x, -sec.z);
				const baseMesh = new Mesh(secretBaseGeo, secretMat);
				baseMesh.castShadow = true;
				baseMesh.receiveShadow = true;
				sGroup.add(baseMesh);
				const lidMesh = new Mesh(secretLidGeo, secretMat);
				lidMesh.position.set(0, .66, -.32);
				lidMesh.castShadow = true;
				sGroup.add(lidMesh);
				const glowMat = new MeshBasicMaterial({
					color: 0xffd24d,
					transparent: true,
					opacity: .72,
					side: 2,
					depthWrite: false
				});
				const glowRing = new Mesh(secretGlowGeo, glowMat);
				glowRing.position.y = .08;
				sGroup.add(glowRing);
				islandDisposables.push(glowMat);
				const sparkles = [];
				for (let k = 0; k < 3; k += 1) {
					const sp = new Mesh(secretSparkGeo, secretSparkMat);
					const ang = k / 3 * Math.PI * 2;
					sp.position.set(Math.cos(ang) * .75, 1.05 + k * .14, Math.sin(ang) * .75);
					sGroup.add(sp);
					sparkles.push(sp);
				}
				islandGroup.add(sGroup);
				secretSpotVisuals.set(sec.id, {
					group: sGroup,
					lid: lidMesh,
					glowRing,
					sparkles,
					openAnim: 0
				});
			}
		}
		if (world.mysterySpots.length > 0) {
			const mRingGeo = new RingGeometry(.75, 1.08, 24);
			mRingGeo.rotateX(-Math.PI / 2);
			const mWispGeo = new SphereGeometry(.075, 7, 6);
			const mUrnGeo = new CylinderGeometry(.28, .38, .72, 10);
			const mNeckGeo = new CylinderGeometry(.18, .24, .18, 10);
			const mBottleGeo = new CylinderGeometry(.11, .16, .54, 9);
			const mTotemGeo = new BoxGeometry(.46, 1.25, .46);
			const mCrystalGeo = new OctahedronGeometry(.42, 0);
			const mPoolGeo = new CircleGeometry(.72, 18);
			mPoolGeo.rotateX(-Math.PI / 2);
			const mShroomCapGeo = new SphereGeometry(.48, 12, 8, 0, Math.PI * 2, 0, Math.PI * .55);
			const mShroomStemGeo = new CylinderGeometry(.14, .2, .52, 8);
			const mCasketGeo = new BoxGeometry(.78, .44, .54);
			const mUrnMat = getPbrMat(0xc46b3b, .75);
			const mBottleMat = new MeshStandardMaterial({
				color: 7137494,
				emissive: 2002816,
				emissiveIntensity: .45,
				roughness: .2,
				transparent: true,
				opacity: .88
			});
			const mTotemMat = getPbrMat(7166543, .88);
			const mCrystalMat = new MeshStandardMaterial({
				color: 0xff5436,
				emissive: 0xd9260a,
				emissiveIntensity: .85,
				roughness: .18
			});
			const mPoolMat = new MeshStandardMaterial({
				color: 3874142,
				emissive: 6038169,
				emissiveIntensity: .65,
				roughness: .12
			});
			const mShroomMat = new MeshStandardMaterial({
				color: 0x9b5de5,
				emissive: 7024601,
				emissiveIntensity: .72,
				roughness: .3
			});
			const mCasketMat = getPbrMat(4863304, .72);
			const mWispMat = new MeshBasicMaterial({ color: 0x9ef7ff });
			islandDisposables.push(mRingGeo, mWispGeo, mUrnGeo, mNeckGeo, mBottleGeo, mTotemGeo, mCrystalGeo, mPoolGeo, mShroomCapGeo, mShroomStemGeo, mCasketGeo, mBottleMat, mCrystalMat, mPoolMat, mShroomMat, mWispMat);
			for (const mys of world.mysterySpots) {
				const mGroup = new Group();
				mGroup.position.set(mys.x, mys.y - .02, mys.z);
				const core = new Group();
				let ringColor = 8254975;
				if (mys.kind === "mystery_urn") {
					const body = new Mesh(mUrnGeo, mUrnMat);
					body.position.y = .36;
					body.castShadow = true;
					const neck = new Mesh(mNeckGeo, mUrnMat);
					neck.position.y = .76;
					core.add(body, neck);
					ringColor = 0xf5b84c;
				} else if (mys.kind === "message_bottle") {
					const bottle = new Mesh(mBottleGeo, mBottleMat);
					bottle.position.y = .24;
					bottle.rotation.z = .82;
					bottle.castShadow = true;
					core.add(bottle);
					ringColor = 6157014;
				} else if (mys.kind === "glowing_shroom") {
					const stem = new Mesh(mShroomStemGeo, boneMat);
					stem.position.y = .26;
					const cap = new Mesh(mShroomCapGeo, mShroomMat);
					cap.position.y = .48;
					cap.castShadow = true;
					core.add(stem, cap);
					ringColor = 0xc77dff;
				} else if (mys.kind === "ancient_totem") {
					const totem = new Mesh(mTotemGeo, mTotemMat);
					totem.position.y = .62;
					totem.castShadow = true;
					const eye = new Mesh(mCrystalGeo, mCrystalMat);
					eye.scale.setScalar(.35);
					eye.position.set(0, .92, .24);
					core.add(totem, eye);
					ringColor = 0xff9f43;
				} else if (mys.kind === "unstable_crystal") {
					const cr = new Mesh(mCrystalGeo, mCrystalMat);
					cr.position.y = .56;
					cr.scale.set(.95, 1.35, .95);
					cr.castShadow = true;
					core.add(cr);
					ringColor = 0xff5a36;
				} else if (mys.kind === "shadow_pool") {
					const pool = new Mesh(mPoolGeo, mPoolMat);
					pool.position.y = .06;
					core.add(pool);
					ringColor = 0xa855f7;
				} else {
					const casket = new Mesh(mCasketGeo, mCasketMat);
					casket.position.y = .24;
					casket.castShadow = true;
					const clasp = new Mesh(mCrystalGeo, mCrystalMat);
					clasp.scale.setScalar(.26);
					clasp.position.set(0, .44, .26);
					core.add(casket, clasp);
					ringColor = 0xf43f5e;
				}
				mGroup.add(core);
				const rMat = new MeshBasicMaterial({
					color: ringColor,
					transparent: true,
					opacity: .66,
					side: 2,
					depthWrite: false
				});
				const ring = new Mesh(mRingGeo, rMat);
				ring.position.y = .07;
				mGroup.add(ring);
				islandDisposables.push(rMat);
				const wisps = [];
				for (let w = 0; w < 2; w += 1) {
					const wMesh = new Mesh(mWispGeo, mWispMat);
					wMesh.position.set(w === 0 ? .55 : -.55, .85, 0);
					mGroup.add(wMesh);
					wisps.push(wMesh);
				}
				islandGroup.add(mGroup);
				mysterySpotVisuals.set(mys.id, {
					group: mGroup,
					core,
					ring,
					wisps,
					kind: mys.kind
				});
			}
		}
		const ruinsBaseY = groundHeightAt(RUINS.CX, RUINS.CZ, world);
		const ruinsGroup = new Group();
		ruinsGroup.position.set(RUINS.CX, ruinsBaseY - .08, RUINS.CZ);
		const altarBaseGeo = buildSculptedBoulderGeometry(2.6, 1.2, false);
		altarBaseGeo.scale(1.05, .19, 1.05);
		const altarTopGeo = buildSculptedBoulderGeometry(1.75, 2.7, false);
		altarTopGeo.scale(1, .2, 1);
		const obeliskGeo = buildSculptedSunCrystalGeometry();
		const haloGeo = new TorusGeometry(1.85, .085, 10, 36);
		const haloInnerGeo = new TorusGeometry(1.25, .055, 8, 28);
		const sunDialRingGeo = new RingGeometry(2.45, 2.72, 36);
		sunDialRingGeo.rotateX(-Math.PI / 2);
		const brazierGeo = buildBrazierGeometry();
		const brazierFlameGeo = buildFlameTongueGeometry();
		const archPillarGeo = buildSculptedStoneSlabGeometry(1.05, 3.6, 1.05, 1.5);
		const archLintelGeo = buildSculptedStoneSlabGeometry(5.6, .92, 1.2, 2.8);
		const obeliskMat = new MeshStandardMaterial({
			color: CONFIG.COLORS.OBELISK_GLOW,
			emissive: CONFIG.COLORS.OBELISK_GLOW,
			emissiveIntensity: .92,
			roughness: .16,
			metalness: .25
		});
		const haloMat = new MeshBasicMaterial({
			color: 0xa2faff,
			transparent: true,
			opacity: .8
		});
		const sunGoldMat = new MeshStandardMaterial({
			color: 0xffd24d,
			emissive: 0xffaa1c,
			emissiveIntensity: .65,
			roughness: .25,
			metalness: .45,
			side: 2
		});
		const brazierFlameMat = new MeshStandardMaterial({
			color: 0xffb838,
			emissive: 0xff6a00,
			emissiveIntensity: 1.45,
			roughness: .15
		});
		islandDisposables.push(altarBaseGeo, altarTopGeo, obeliskGeo, haloGeo, haloInnerGeo, sunDialRingGeo, brazierGeo, brazierFlameGeo, archPillarGeo, archLintelGeo, obeliskMat, haloMat, sunGoldMat, brazierFlameMat);
		const altarBase = new Mesh(altarBaseGeo, stoneDarkMat);
		altarBase.position.y = .18;
		altarBase.receiveShadow = true;
		altarBase.castShadow = true;
		const altarTop = new Mesh(altarTopGeo, stoneMat);
		altarTop.position.y = .48;
		altarTop.castShadow = true;
		const sunDialRing = new Mesh(sunDialRingGeo, sunGoldMat);
		sunDialRing.position.y = .14;
		obeliskCrystal = new Mesh(obeliskGeo, obeliskMat);
		obeliskCrystal.position.y = 2.85;
		obeliskCrystal.castShadow = true;
		obeliskHalo = new Mesh(haloGeo, haloMat);
		obeliskHalo.rotation.x = Math.PI / 2;
		obeliskHalo.position.y = 1.75;
		obeliskHaloInner = new Mesh(haloInnerGeo, sunGoldMat);
		obeliskHaloInner.rotation.x = Math.PI * .36;
		obeliskHaloInner.position.y = 2.55;
		for (let b = 0; b < 4; b += 1) {
			const ba = b / 4 * Math.PI * 2 + Math.PI * .25;
			const brazier = new Mesh(brazierGeo, stoneDarkMat);
			brazier.position.set(Math.cos(ba) * 3.85, .08, Math.sin(ba) * 3.85);
			brazier.castShadow = true;
			const bFlame = new Mesh(brazierFlameGeo, brazierFlameMat);
			bFlame.position.set(Math.cos(ba) * 3.85, .96, Math.sin(ba) * 3.85);
			bFlame.scale.setScalar(.68);
			ruinsGroup.add(brazier, bFlame);
		}
		const archL = new Mesh(archPillarGeo, stoneMat);
		archL.position.set(-2.1, 1.75, -5.2);
		archL.castShadow = true;
		const archR = new Mesh(archPillarGeo, stoneMat);
		archR.position.set(2.1, 1.75, -5.2);
		archR.castShadow = true;
		const archTop = new Mesh(archLintelGeo, stoneDarkMat);
		archTop.position.set(0, 3.85, -5.2);
		archTop.rotation.z = .04;
		archTop.castShadow = true;
		const sunBeamGeo = new CylinderGeometry(.45, 1.55, 8.2, 16, 1, true);
		const sunBeamMat = new MeshBasicMaterial({
			color: 0xfff0a3,
			transparent: true,
			opacity: .14,
			side: 2,
			depthWrite: false
		});
		ruinSunBeam = new Mesh(sunBeamGeo, sunBeamMat);
		ruinSunBeam.position.set(0, 4.3, 0);
		const ruinShardGeo = new OctahedronGeometry(.28, 0);
		ruinShards = [];
		for (let rs = 0; rs < 3; rs += 1) {
			const shard = new Mesh(ruinShardGeo, obeliskMat);
			const ang = rs / 3 * Math.PI * 2;
			shard.position.set(Math.cos(ang) * 2.25, 2.9, Math.sin(ang) * 2.25);
			ruinsGroup.add(shard);
			ruinShards.push(shard);
		}
		islandDisposables.push(sunBeamGeo, sunBeamMat, ruinShardGeo);
		ruinsGroup.add(altarBase, altarTop, sunDialRing, obeliskCrystal, obeliskHalo, obeliskHaloInner, ruinSunBeam, archL, archR, archTop);
		islandGroup.add(ruinsGroup);
		const colBaseGeo = buildSculptedBoulderGeometry(.56, 6.2, false);
		colBaseGeo.scale(1, .36, 1);
		const colShaftGeo = buildWeatheredRuinsPillarGeometry();
		const runeBandGeo = new TorusGeometry(.39, .045, 8, 18);
		runeBandGeo.rotateX(Math.PI / 2);
		const runeMat = new MeshBasicMaterial({ color: 6026495 });
		islandDisposables.push(colBaseGeo, colShaftGeo, runeBandGeo, runeMat);
		for (const p of world.props.filter((pr) => pr.kind === "column")) {
			const cg = new Group();
			cg.position.set(p.x, p.y - .08, p.z);
			cg.rotation.y = p.rotationY;
			cg.scale.setScalar(p.scale);
			const cb = new Mesh(colBaseGeo, stoneDarkMat);
			cb.position.y = .14;
			cb.castShadow = true;
			cg.add(cb);
			const shaft = new Mesh(colShaftGeo, stoneMat);
			shaft.position.y = .18;
			if (p.variant === 1) shaft.scale.y = .62;
			else if (p.variant === 2) shaft.rotation.z = .22;
			shaft.castShadow = true;
			cg.add(shaft);
			if (p.id.startsWith("monolith-")) {
				const band = new Mesh(runeBandGeo, runeMat);
				band.position.y = 1.48;
				cg.add(band);
			}
			islandGroup.add(cg);
		}
		const pitGroundY = groundHeightAt(VOLCANO.CX, VOLCANO.CZ, world);
		const rimLevel = groundHeightAt(VOLCANO.CX + 5.3, VOLCANO.CZ, world);
		const volcGroup = new Group();
		volcGroup.position.set(VOLCANO.CX, pitGroundY + .52, VOLCANO.CZ);
		const lavaGeo = new CircleGeometry(3.55, 28);
		lavaGeo.rotateX(-Math.PI / 2);
		const lavaMat = new ShaderMaterial({
			uniforms: { uTime: { value: 0 } },
			vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv * 2.0 - 1.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
			fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float r = length(vUv);
          float angle = atan(vUv.y, vUv.x);
          float swirl = sin(r * 10.0 - uTime * 2.2 + sin(angle * 3.0 + uTime * 0.9)) * 0.5 + 0.5;
          float cells = cos(vUv.x * 7.5 + uTime * 1.1) * sin(vUv.y * 7.5 - uTime * 1.3);
          float heat = clamp(0.65 - r * 0.35 + swirl * 0.38 + cells * 0.18, 0.0, 1.0);
          vec3 crust = vec3(0.24, 0.07, 0.04);
          vec3 magma = vec3(1.0, 0.32, 0.05);
          vec3 core = vec3(1.0, 0.9, 0.35);
          vec3 col = mix(crust, magma, smoothstep(0.15, 0.55, heat));
          col = mix(col, core, smoothstep(0.62, 0.96, heat));
          gl_FragColor = vec4(col, 1.0);
        }
      `
		});
		const spireOuterGeo = buildOrganicBasaltCragGeometry(.95, 2.75, 2.3);
		const spireCoreGeo = buildOrganicBasaltCragGeometry(.46, 2.1, 5.1);
		const anvilGeo = buildAnvilGeometry();
		const anvilMat = getPbrMat(2764086, .45);
		const spireMat = new MeshStandardMaterial({
			color: 0xff6d2e,
			emissive: 0xff4512,
			emissiveIntensity: .78,
			roughness: .2
		});
		islandDisposables.push(lavaGeo, lavaMat, spireOuterGeo, spireCoreGeo, anvilGeo, spireMat);
		lavaPoolMesh = new Mesh(lavaGeo, lavaMat);
		volcGroup.add(lavaPoolMesh);
		const craterGlowRingGeo = new RingGeometry(3.65, 4.25, 28);
		craterGlowRingGeo.rotateX(-Math.PI / 2);
		const craterGlowRingMat = new MeshBasicMaterial({
			color: 0xff5a18,
			transparent: true,
			opacity: .45,
			side: 2,
			depthWrite: false
		});
		const craterGlowRing = new Mesh(craterGlowRingGeo, craterGlowRingMat);
		craterGlowRing.position.y = .04;
		volcGroup.add(craterGlowRing);
		islandDisposables.push(craterGlowRingGeo, craterGlowRingMat);
		islandGroup.add(volcGroup);
		const forgeX = VOLCANO.CX - 6.8;
		const forgeZ = VOLCANO.CZ + 2.5;
		const forgeY = groundHeightAt(forgeX, forgeZ, world);
		const anvilMesh = new Mesh(anvilGeo, anvilMat);
		anvilMesh.position.set(forgeX, forgeY - .05, forgeZ);
		anvilMesh.rotation.y = .65;
		anvilMesh.scale.setScalar(1.18);
		anvilMesh.castShadow = true;
		islandGroup.add(anvilMesh);
		const forgeGlow = new Mesh(brazierFlameGeo, spireMat);
		forgeGlow.position.set(forgeX + .1, forgeY + .94, forgeZ);
		forgeGlow.scale.setScalar(.36);
		islandGroup.add(forgeGlow);
		for (let i = 0; i < 6; i += 1) {
			const a = i / 6 * Math.PI * 2 + .35;
			const sx = VOLCANO.CX + Math.cos(a) * 5.25;
			const sz = VOLCANO.CZ + Math.sin(a) * 5.25;
			const sy = groundHeightAt(sx, sz, world);
			const baseY = Math.max(sy, rimLevel - .25);
			const sg = new Group();
			sg.position.set(sx, baseY - .22, sz);
			sg.rotation.y = a;
			sg.scale.setScalar(.85 + i % 3 * .22);
			const obsRock = new Mesh(spireOuterGeo, basaltMat);
			obsRock.rotation.set(.12, .4, .14);
			obsRock.castShadow = true;
			const magmaCrystal = new Mesh(spireCoreGeo, spireMat);
			magmaCrystal.position.set(.22, .28, .12);
			magmaCrystal.rotation.set(-.18, .2, -.22);
			magmaCrystal.castShadow = true;
			sg.add(obsRock, magmaCrystal);
			islandGroup.add(sg);
		}
		const springGroundY = groundHeightAt(SPRING.CX, SPRING.CZ, world);
		const springPoolGeo = new CircleGeometry(4.55, 32);
		springPoolGeo.rotateX(-Math.PI / 2);
		const springPoolMat = new ShaderMaterial({
			transparent: true,
			uniforms: { uTime: { value: 0 } },
			vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv * 2.0 - 1.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
			fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float r = length(vUv);
          float pulse = sin(r * 16.0 - uTime * 2.6) * 0.5 + 0.5;
          float shimmer = sin(vUv.x * 12.0 + uTime * 1.8) * cos(vUv.y * 12.0 - uTime * 1.5);
          vec3 deepPool = vec3(0.06, 0.56, 0.72);
          vec3 glowPool = vec3(0.32, 0.96, 1.0);
          vec3 col = mix(deepPool, glowPool, clamp((1.0 - r * 0.6) * 0.65 + pulse * 0.25 + shimmer * 0.1, 0.0, 1.0));
          float alpha = mix(0.95, 0.74, smoothstep(0.6, 1.0, r));
          gl_FragColor = vec4(col, alpha);
        }
      `
		});
		const wfRockGeo = buildSculptedBoulderGeometry(1.75, 4.4);
		wfRockGeo.scale(1.35, 1.45, .95);
		const waterfallGeo = new PlaneGeometry(2.1, 3.2, 6, 10);
		waterfallMat = new ShaderMaterial({
			transparent: true,
			side: 2,
			uniforms: { uTime: { value: 0 } },
			vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
			fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float streak = sin(vUv.x * 22.0) * 0.5 + 0.5;
          float flow = sin(vUv.y * 18.0 + uTime * 7.5 + streak * 2.0) * 0.5 + 0.5;
          float foamEdge = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
          vec3 waterCol = mix(vec3(0.28, 0.9, 1.0), vec3(0.94, 1.0, 1.0), flow * 0.65 + (1.0 - foamEdge) * 0.45);
          gl_FragColor = vec4(waterCol, 0.84);
        }
      `
		});
		const springSpireGeo = buildCrystalClusterGeometry();
		const springSpireMat = new MeshStandardMaterial({
			color: 7534591,
			emissive: 4122111,
			emissiveIntensity: .55,
			roughness: .18,
			metalness: .18
		});
		const wfSpoutGeo = buildSculptedStoneSlabGeometry(1.4, .36, .85, 2.2);
		const wfFoamGeo = new TorusGeometry(.95, .22, 6, 16);
		wfFoamGeo.rotateX(Math.PI / 2);
		const wfFoamMat = new MeshStandardMaterial({
			color: 0xe6ffff,
			emissive: 9369599,
			emissiveIntensity: .35,
			roughness: .25,
			transparent: true,
			opacity: .85
		});
		islandDisposables.push(springPoolGeo, springPoolMat, wfRockGeo, waterfallGeo, waterfallMat, wfSpoutGeo, wfFoamGeo, wfFoamMat, springSpireGeo, springSpireMat);
		springWaterMesh = new Mesh(springPoolGeo, springPoolMat);
		springWaterMesh.position.set(SPRING.CX, springGroundY + .5, SPRING.CZ);
		islandGroup.add(springWaterMesh);
		const wfRock = new Mesh(wfRockGeo, stoneDarkMat);
		wfRock.position.set(SPRING.CX, springGroundY + 1.45, SPRING.CZ - 5.95);
		wfRock.castShadow = true;
		const wfSpout = new Mesh(wfSpoutGeo, stoneMat);
		wfSpout.position.set(SPRING.CX, springGroundY + 2.75, SPRING.CZ - 4.45);
		wfSpout.castShadow = true;
		const wfSheet = new Mesh(waterfallGeo, waterfallMat);
		wfSheet.position.set(SPRING.CX, springGroundY + 1.72, SPRING.CZ - 3.74);
		wfSheet.rotation.x = -.18;
		const wfFoam = new Mesh(wfFoamGeo, wfFoamMat);
		wfFoam.position.set(SPRING.CX, springGroundY + .56, SPRING.CZ - 3.42);
		wfFoam.scale.set(1.25, .45, .72);
		islandGroup.add(wfRock, wfSpout, wfSheet, wfFoam);
		for (let i = 0; i < 4; i += 1) {
			const sa = i / 4 * Math.PI * 2 + .65;
			const spire = new Mesh(springSpireGeo, springSpireMat);
			spire.position.set(SPRING.CX + Math.cos(sa) * 4.85, springGroundY + .1, SPRING.CZ + Math.sin(sa) * 4.85);
			spire.scale.setScalar(1.25 + i % 2 * .35);
			spire.rotation.y = sa;
			islandGroup.add(spire);
		}
		const springHaloGeo = new RingGeometry(4.35, 4.75, 36);
		springHaloGeo.rotateX(-Math.PI / 2);
		const springHaloMat = new MeshBasicMaterial({
			color: 7534591,
			transparent: true,
			opacity: .42,
			side: 2,
			depthWrite: false
		});
		springHaloRing = new Mesh(springHaloGeo, springHaloMat);
		springHaloRing.position.set(SPRING.CX, springGroundY + .56, SPRING.CZ);
		islandGroup.add(springHaloRing);
		const prismShardGeo = new OctahedronGeometry(.24, 0);
		springPrismShards = [];
		for (let ps = 0; ps < 4; ps += 1) {
			const ang = ps / 4 * Math.PI * 2;
			const sh = new Mesh(prismShardGeo, springSpireMat);
			sh.position.set(SPRING.CX + Math.cos(ang) * 2.6, springGroundY + 1.85, SPRING.CZ + Math.sin(ang) * 2.6);
			islandGroup.add(sh);
			springPrismShards.push(sh);
		}
		islandDisposables.push(springHaloGeo, springHaloMat, prismShardGeo);
		const stemMat = getPbrMat(CONFIG.COLORS.MUSHROOM_STEM, .82);
		const gillMat = getPbrMat(0xd6b5c8, .86);
		const capMatA = getPbrMat(CONFIG.COLORS.MUSHROOM_CAP_A, .58);
		const capMatB = getPbrMat(CONFIG.COLORS.MUSHROOM_CAP_B, .58);
		const spotMat = new MeshStandardMaterial({
			color: CONFIG.COLORS.MUSHROOM_SPOT,
			emissive: CONFIG.COLORS.MUSHROOM_SPOT,
			emissiveIntensity: .95,
			roughness: .2
		});
		const stemGeo = new CapsuleGeometry(.28, 1.65, 6, 12);
		const capGeo = new SphereGeometry(1.18, 22, 16, 0, Math.PI * 2, 0, Math.PI * .58);
		const gillConeGeo = new SphereGeometry(1.12, 18, 10, 0, Math.PI * 2, Math.PI * .5, Math.PI * .5);
		const gillRingGeo = new TorusGeometry(.42, .08, 8, 16);
		gillRingGeo.rotateX(Math.PI / 2);
		const spotGeo = new SphereGeometry(.17, 12, 10);
		const sporeOrbGeo = new SphereGeometry(.13, 8, 7);
		const sporeOrbMat = new MeshStandardMaterial({
			color: 0xffa8f5,
			emissive: 0xd966ff,
			emissiveIntensity: 1.1,
			roughness: .2
		});
		islandDisposables.push(spotMat, stemGeo, capGeo, gillConeGeo, gillRingGeo, spotGeo, sporeOrbGeo, sporeOrbMat);
		for (const mush of world.props.filter((p) => p.kind === "mushroom")) {
			const mg = new Group();
			mg.position.set(mush.x, mush.y - .1, mush.z);
			mg.rotation.y = mush.rotationY;
			mg.scale.setScalar(mush.scale * 1.15);
			const stem = new Mesh(stemGeo, stemMat);
			stem.position.y = 1.05;
			stem.rotation.z = .07;
			stem.castShadow = true;
			mg.add(stem);
			const collar = new Mesh(gillRingGeo, stemMat);
			collar.position.set(-.04, 1.56, 0);
			mg.add(collar);
			const gill = new Mesh(gillConeGeo, gillMat);
			gill.position.set(-.08, 1.98, 0);
			gill.scale.set(1.06, .28, 1.06);
			mg.add(gill);
			const capMat = mush.variant === 0 ? capMatA : capMatB;
			const cap = new Mesh(capGeo, capMat);
			cap.position.set(-.08, 1.98, 0);
			cap.scale.set(1.12, .84, 1.12);
			cap.castShadow = true;
			mg.add(cap);
			const capCenterX = -.08;
			const capCenterY = 1.98;
			const rx = 1.3216;
			const ry = 1.18 * .84;
			for (const [phi, theta] of [
				[0, .08],
				[.45, .35],
				[1.7, .42],
				[2.9, .38],
				[4.1, .45],
				[5.3, .36]
			]) {
				const sp = new Mesh(spotGeo, spotMat);
				const sx = capCenterX + Math.sin(theta) * Math.cos(phi) * rx * .97;
				const sy = capCenterY + Math.cos(theta) * ry * .97;
				const sz = Math.sin(theta) * Math.sin(phi) * rx * .97;
				sp.position.set(sx, sy, sz);
				sp.lookAt(capCenterX, capCenterY, 0);
				sp.scale.set(.95, .95, .35);
				mg.add(sp);
			}
			for (let h = 0; h < 3; h += 1) {
				const ha = h / 3 * Math.PI * 2 + .5;
				const orb = new Mesh(sporeOrbGeo, h % 2 === 0 ? spotMat : sporeOrbMat);
				orb.position.set(capCenterX + Math.cos(ha) * 1.02, 1.62 - h % 2 * .18, Math.sin(ha) * 1.02);
				mg.add(orb);
			}
			const miniStem = new Mesh(stemGeo, stemMat);
			miniStem.position.set(.46, .34, .36);
			miniStem.scale.setScalar(.32);
			const miniCap = new Mesh(capGeo, capMat);
			miniCap.position.set(.46, .64, .36);
			miniCap.scale.set(.36, .28, .36);
			mg.add(miniStem, miniCap);
			islandGroup.add(mg);
		}
		fireflyGroup = new Group();
		fireflyGroup.position.set(MUSHROOM.CX, groundHeightAt(MUSHROOM.CX, MUSHROOM.CZ, world) + 1.5, MUSHROOM.CZ);
		const ffGeo = new SphereGeometry(.11, 6, 6);
		const ffMat = new MeshBasicMaterial({ color: 9371391 });
		islandDisposables.push(ffGeo, ffMat);
		for (let i = 0; i < 30; i += 1) {
			const ff = new Mesh(ffGeo, ffMat);
			const a = i / 30 * Math.PI * 2;
			const dist = 2.2 + i % 6 * 2;
			ff.position.set(Math.cos(a) * dist, i % 4 * .55, Math.sin(a) * dist);
			fireflyGroup.add(ff);
		}
		islandGroup.add(fireflyGroup);
		const mushHaloGeo = new RingGeometry(2.6, 3.1, 32);
		mushHaloGeo.rotateX(-Math.PI / 2);
		const mushHaloMat = new MeshBasicMaterial({
			color: 0xd966ff,
			transparent: true,
			opacity: .32,
			side: 2,
			depthWrite: false
		});
		mushroomHaloRing = new Mesh(mushHaloGeo, mushHaloMat);
		mushroomHaloRing.position.set(MUSHROOM.CX, groundHeightAt(MUSHROOM.CX, MUSHROOM.CZ, world) + .12, MUSHROOM.CZ);
		islandGroup.add(mushroomHaloRing);
		islandDisposables.push(mushHaloGeo, mushHaloMat);
		const coveGroundY = groundHeightAt(SHIPWRECK.HULL_CX, SHIPWRECK.HULL_CZ, world);
		const buriedTempleGroup = new Group();
		buriedTempleGroup.position.set(SHIPWRECK.HULL_CX, coveGroundY - .06, SHIPWRECK.HULL_CZ);
		buriedTempleGroup.rotation.y = -.52;
		const templeBodyGeo = buildBuriedStoneTempleGeo();
		const templeDoorGeo = buildTempleDoorSlabGeo();
		const templeRelicGeo = buildTempleRelicCrownGeo();
		const humanSkullGeo = buildHumanSkullGeometry();
		const femurBoneGeo = buildFemurBoneGeometry();
		const templeStoneMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .78,
			metalness: .06,
			vertexColors: true
		});
		const altarSkullMat = new MeshStandardMaterial({
			color: 0xf7efe0,
			roughness: .68,
			metalness: .04,
			vertexColors: true
		});
		const templeRelicMat = new MeshStandardMaterial({
			color: 0xffe066,
			emissive: 0xd97706,
			emissiveIntensity: .75,
			roughness: .24,
			metalness: .35,
			vertexColors: true
		});
		const eyeGlowMat = new MeshStandardMaterial({
			color: 0xffb336,
			emissive: 0xff6b12,
			emissiveIntensity: 1.45,
			roughness: .25
		});
		const sealOrbGeo = new SphereGeometry(.14, 10, 8);
		const skullMistGeo = new RingGeometry(1.55, 2.15, 32);
		skullMistGeo.rotateX(-Math.PI / 2);
		const skullMistMat = new MeshBasicMaterial({
			color: 3003583,
			transparent: true,
			opacity: .34,
			side: 2,
			depthWrite: false
		});
		const ribGeo = new TorusGeometry(2.35, .2, 10, 16, Math.PI * .82);
		islandDisposables.push(templeBodyGeo, templeDoorGeo, templeRelicGeo, humanSkullGeo, femurBoneGeo, templeStoneMat, altarSkullMat, templeRelicMat, eyeGlowMat, sealOrbGeo, skullMistGeo, skullMistMat, ribGeo);
		const templeBodyMesh = new Mesh(templeBodyGeo, templeStoneMat);
		templeBodyMesh.castShadow = true;
		templeBodyMesh.receiveShadow = true;
		buriedTempleGroup.add(templeBodyMesh);
		templeDoorMesh = new Mesh(templeDoorGeo, templeStoneMat);
		templeDoorMesh.position.set(0, 0, 1.38);
		templeDoorMesh.castShadow = true;
		templeDoorMesh.receiveShadow = true;
		buriedTempleGroup.add(templeDoorMesh);
		templeRelicMesh = new Mesh(templeRelicGeo, templeRelicMat);
		templeRelicMesh.position.set(0, 1.15, -.45);
		templeRelicMesh.scale.setScalar(1.25);
		templeRelicMesh.castShadow = true;
		buriedTempleGroup.add(templeRelicMesh);
		templeSealOrbs = [];
		for (const sx of [
			-1.02,
			-.34,
			.34,
			1.02
		]) {
			const orbMat = new MeshStandardMaterial({
				color: 4674921,
				emissive: 0xf766e,
				emissiveIntensity: .15,
				roughness: .35,
				metalness: .2
			});
			islandDisposables.push(orbMat);
			const orb = new Mesh(sealOrbGeo, orbMat);
			orb.position.set(sx, 2.52, 1.62);
			buriedTempleGroup.add(orb);
			templeSealOrbs.push(orb);
		}
		for (const side of [-1, 1]) {
			const templeBrazier = new Mesh(brazierGeo, stoneDarkMat);
			templeBrazier.position.set(side * 2.25, .08, 1.95);
			templeBrazier.castShadow = true;
			const templeFlame = new Mesh(brazierFlameGeo, eyeGlowMat);
			templeFlame.position.set(side * 2.25, .94, 1.95);
			templeFlame.scale.setScalar(.68);
			buriedTempleGroup.add(templeBrazier, templeFlame);
		}
		skullMistRing = new Mesh(skullMistGeo, skullMistMat);
		skullMistRing.position.set(0, .15, 2.05);
		buriedTempleGroup.add(skullMistRing);
		islandGroup.add(buriedTempleGroup);
		const boneRng = createSeededRandom(`${world.seed}-human-bones`);
		const skullMatrices = [];
		const femurMatrices = [];
		const boneDummy = new Object3D();
		const addSkeletonCluster = (cx, cz, skullScale, withRibs = false) => {
			const cy = groundHeightAt(cx, cz, world);
			if (cy < .08) return;
			boneDummy.position.set(cx, cy + .01, cz);
			boneDummy.rotation.set((boneRng() - .5) * .28, boneRng() * Math.PI * 2, (boneRng() - .5) * .35);
			boneDummy.scale.setScalar(skullScale);
			boneDummy.updateMatrix();
			skullMatrices.push(boneDummy.matrix.clone());
			const boneCount = 2 + Math.floor(boneRng() * 3);
			for (let b = 0; b < boneCount; b += 1) {
				const ang = boneRng() * Math.PI * 2;
				const dist = .28 + boneRng() * .72;
				const bx = cx + Math.cos(ang) * dist;
				const bz = cz + Math.sin(ang) * dist;
				const by = groundHeightAt(bx, bz, world);
				if (by < .04) continue;
				boneDummy.position.set(bx, by + .035, bz);
				boneDummy.rotation.set((boneRng() - .5) * .2, boneRng() * Math.PI * 2, (boneRng() - .5) * .16);
				boneDummy.scale.setScalar(.82 + boneRng() * .45);
				boneDummy.updateMatrix();
				femurMatrices.push(boneDummy.matrix.clone());
			}
			if (withRibs) {
				const rb = new Mesh(ribGeo, boneMat);
				rb.position.set(cx + .35, cy - .08, cz - .25);
				rb.rotation.set(.25, boneRng() * Math.PI * 2, -.3);
				rb.scale.setScalar(.32 + boneRng() * .14);
				rb.castShadow = true;
				islandGroup.add(rb);
			}
		};
		for (let i = 0; i < 8; i += 1) {
			const a = boneRng() * Math.PI * 2;
			const r = 3.2 + boneRng() * 8.5;
			addSkeletonCluster(SHIPWRECK.HULL_CX + Math.cos(a) * r, SHIPWRECK.HULL_CZ + Math.sin(a) * r, .85 + boneRng() * .35, i % 3 === 0);
		}
		for (let i = 0; i < 6; i += 1) {
			const a = boneRng() * Math.PI * 2;
			const r = 4.5 + boneRng() * 9;
			addSkeletonCluster(RUINS.CX + Math.cos(a) * r, RUINS.CZ + Math.sin(a) * r, .8 + boneRng() * .3);
		}
		for (let i = 0; i < 6; i += 1) {
			const a = boneRng() * Math.PI * 2;
			const r = 9 + boneRng() * 7.5;
			addSkeletonCluster(VOLCANO.CX + Math.cos(a) * r, VOLCANO.CZ + Math.sin(a) * r, .82 + boneRng() * .32);
		}
		for (const sec of world.secretSpots) addSkeletonCluster(sec.x + (boneRng() - .5) * 2.2, sec.z + (boneRng() - .5) * 2.2, .88);
		for (let i = 0; i < 7; i += 1) {
			const a = boneRng() * Math.PI * 2;
			const r = 16 + boneRng() * 34;
			addSkeletonCluster(Math.cos(a) * r, Math.sin(a) * r * .85, .8 + boneRng() * .28);
		}
		if (skullMatrices.length > 0) {
			const skullInst = new InstancedMesh(humanSkullGeo, altarSkullMat, skullMatrices.length);
			skullInst.castShadow = !isSoftwareGl;
			skullMatrices.forEach((m, idx) => skullInst.setMatrixAt(idx, m));
			skullInst.instanceMatrix.needsUpdate = true;
			skullInst.computeBoundingSphere();
			islandGroup.add(skullInst);
		}
		if (femurMatrices.length > 0) {
			const femurInst = new InstancedMesh(femurBoneGeo, altarSkullMat, femurMatrices.length);
			femurInst.castShadow = !isSoftwareGl;
			femurMatrices.forEach((m, idx) => femurInst.setMatrixAt(idx, m));
			femurInst.instanceMatrix.needsUpdate = true;
			femurInst.computeBoundingSphere();
			islandGroup.add(femurInst);
		}
		if (world.wreckSite) {
			const ws = world.wreckSite;
			wreckGroup = new Group();
			wreckGroup.position.set(ws.x, ws.y + .35, ws.z);
			wreckGroup.rotation.set(.14, ws.rotationY, -.22);
			const wreckHull = new Mesh(planeFuselageGeo, planeMat);
			wreckHull.castShadow = true;
			wreckHull.receiveShadow = true;
			const wreckProp = new Mesh(planePropellerGeo, planeMat);
			wreckProp.position.set(0, -.02, 1.96);
			wreckProp.rotation.z = .72;
			wreckProp.rotation.x = .35;
			const furrowGeo = buildSculptedBoulderGeometry(2.3, 1.9, false);
			furrowGeo.scale(1.2, .24, 1.75);
			const furrowMat = getPbrMat(6047282, .94);
			const furrow = new Mesh(furrowGeo, furrowMat);
			furrow.position.set(0, -.45, .25);
			furrow.receiveShadow = true;
			const wreckRingGeo = new RingGeometry(2.75, 3.18, 36);
			wreckRingGeo.rotateX(-Math.PI / 2);
			const wreckRingMat = new MeshBasicMaterial({
				color: 0xf59e0b,
				transparent: true,
				opacity: .72,
				side: 2,
				depthWrite: false
			});
			wreckRingMesh = new Mesh(wreckRingGeo, wreckRingMat);
			wreckRingMesh.position.set(0, -.22, 0);
			wreckRingMesh.rotation.set(-.14, 0, .22);
			islandDisposables.push(furrowGeo, wreckRingGeo, wreckRingMat);
			wreckGroup.add(wreckHull, wreckProp, furrow, wreckRingMesh);
			islandGroup.add(wreckGroup);
		}
		if (world.ancientBoneSites && world.ancientBoneSites.length > 0) {
			const shrineGeo = buildAncientBoneShrineGeo();
			const shrineMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .72,
				metalness: .04,
				vertexColors: true
			});
			const shrineGlowGeo = new RingGeometry(.95, 1.24, 28);
			shrineGlowGeo.rotateX(-Math.PI / 2);
			islandDisposables.push(shrineGeo, shrineMat, shrineGlowGeo);
			for (const bone of world.ancientBoneSites) {
				const bg = new Group();
				bg.position.set(bone.x, bone.y - .03, bone.z);
				bg.rotation.y = Math.atan2(-bone.x, -bone.z);
				const shrineMesh = new Mesh(shrineGeo, shrineMat);
				shrineMesh.scale.setScalar(1.32);
				shrineMesh.castShadow = true;
				shrineMesh.receiveShadow = true;
				bg.add(shrineMesh);
				const ringMat = new MeshBasicMaterial({
					color: 3003583,
					transparent: true,
					opacity: .68,
					side: 2,
					depthWrite: false
				});
				const ring = new Mesh(shrineGlowGeo, ringMat);
				ring.position.y = .08;
				bg.add(ring);
				islandDisposables.push(ringMat);
				islandGroup.add(bg);
				boneShrineVisuals.set(bone.id, {
					group: bg,
					ring
				});
			}
		}
		const lhGroundY = groundHeightAt(SHIPWRECK.LIGHTHOUSE_CX, SHIPWRECK.LIGHTHOUSE_CZ, world);
		const beaconGroup = new Group();
		beaconGroup.position.set(SHIPWRECK.LIGHTHOUSE_CX, lhGroundY - .15, SHIPWRECK.LIGHTHOUSE_CZ);
		const towerPts = [
			new Vector2(1.08, 0),
			new Vector2(.96, 1.4),
			new Vector2(.8, 2.8),
			new Vector2(.72, 3.6),
			new Vector2(.96, 3.74),
			new Vector2(.82, 3.9)
		];
		const towerGeo = new LatheGeometry(towerPts, 16);
		const strutGeo = new CapsuleGeometry(.055, .88, 4, 6);
		const lanternCapGeo = new SphereGeometry(.92, 16, 12, 0, Math.PI * 2, 0, Math.PI * .55);
		const flameGeo = new SphereGeometry(.54, 14, 12);
		const beamGeo = new ConeGeometry(2.1, 11.5, 16, 1, true);
		beamGeo.translate(0, -5.75, 0);
		beamGeo.rotateX(Math.PI * .5);
		const flameMat = new MeshStandardMaterial({
			color: 0xffe878,
			emissive: 0xffa81c,
			emissiveIntensity: 1.15,
			roughness: .15
		});
		const beamMat = new MeshBasicMaterial({
			color: 0xfff3a8,
			transparent: true,
			opacity: .18,
			depthWrite: false,
			side: 2
		});
		islandDisposables.push(towerGeo, strutGeo, lanternCapGeo, flameGeo, beamGeo, flameMat, beamMat);
		const tower = new Mesh(towerGeo, stoneMat);
		tower.castShadow = true;
		const cap = new Mesh(lanternCapGeo, stoneDarkMat);
		cap.position.y = 4.65;
		cap.scale.set(1, .85, 1);
		beaconFlameMesh = new Mesh(flameGeo, flameMat);
		beaconFlameMesh.position.y = 4.25;
		beaconBeamMesh = new Mesh(beamGeo, beamMat);
		beaconBeamMesh.position.y = 4.25;
		for (let i = 0; i < 4; i += 1) {
			const a = i / 4 * Math.PI * 2 + .4;
			const strut = new Mesh(strutGeo, stoneDarkMat);
			strut.position.set(Math.cos(a) * .68, 4.25, Math.sin(a) * .68);
			beaconGroup.add(strut);
		}
		beaconGroup.add(tower, cap, beaconFlameMesh, beaconBeamMesh);
		islandGroup.add(beaconGroup);
		const stackRng = createSeededRandom(`${world.seed}-stacks`);
		for (let i = 0; i < CONFIG.PROPS.SEA_STACK_COUNT; i += 1) {
			const a = i / CONFIG.PROPS.SEA_STACK_COUNT * Math.PI * 2 + .32;
			const dist = 104 + stackRng() * 22;
			const sx = Math.cos(a) * dist;
			const sz = Math.sin(a) * dist * .85;
			const stackH = 2.8 + stackRng() * 3.8;
			const stackGeo = buildSculptedBoulderGeometry(2.3, i * 3.7, false);
			stackGeo.scale(1, stackH * .58, .92);
			islandDisposables.push(stackGeo);
			const rockMesh = new Mesh(stackGeo, i % 2 === 0 ? basaltMat : stoneDarkMat);
			rockMesh.position.set(sx, stackH * .32, sz);
			rockMesh.castShadow = true;
			rockMesh.receiveShadow = true;
			islandGroup.add(rockMesh);
		}
	};
	const buildContinuousIslandScene = (world) => {
		disposeIslandMeshes();
		heightTex = buildOceanDepthTexture(world);
		oceanMat.uniforms.uHeightTex.value = heightTex;
		const size = CONFIG.WORLD.TERRAIN_SIZE;
		const segs = CONFIG.WORLD.TERRAIN_SEGMENTS;
		const terrainGeo = new PlaneGeometry(size, size, segs, segs);
		terrainGeo.rotateX(-Math.PI / 2);
		const pos = terrainGeo.attributes.position;
		for (let i = 0; i < pos.count; i += 1) {
			const vx = pos.getX(i);
			const vz = pos.getZ(i);
			pos.setY(i, groundHeightAt(vx, vz, world));
		}
		terrainGeo.computeVertexNormals();
		const normAttr = terrainGeo.attributes.normal;
		const colors = new Float32Array(pos.count * 3);
		const tmpColor = new Color();
		for (let i = 0; i < pos.count; i += 1) {
			const rgb = computeTerrainVertexColor(pos.getX(i), pos.getY(i), pos.getZ(i), normAttr.getY(i), world);
			tmpColor.setRGB(rgb.r, rgb.g, rgb.b, SRGBColorSpace);
			colors[i * 3] = tmpColor.r;
			colors[i * 3 + 1] = tmpColor.g;
			colors[i * 3 + 2] = tmpColor.b;
		}
		terrainGeo.setAttribute("color", new BufferAttribute(colors, 3));
		windUniformTime = { value: 0 };
		const applySeasonAndWind = (mat, mode, minY = 0, ampScale = 0) => {
			const timeRef = windUniformTime;
			const mixRef = seasonUniformMix;
			const kindRef = seasonUniformKind;
			mat.customProgramCacheKey = () => `tropical-season-wind-v3-${mode}-${minY}-${ampScale}`;
			mat.onBeforeCompile = (shader) => {
				shader.uniforms.uWindTime = timeRef;
				shader.uniforms.uSeasonMix = mixRef;
				shader.uniforms.uSeasonKind = kindRef;
				const windCode = ampScale > 0 ? `
             #ifdef USE_INSTANCING
               vec3 instPos = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
               float hWeight = max(0.0, transformed.y - float(${minY.toFixed(2)}));
               float sway = sin(uWindTime * 2.1 + instPos.x * 0.35 + instPos.z * 0.28) * ${Number(.095 * ampScale).toFixed(4)};
               transformed.x += sway * hWeight;
               transformed.z += cos(uWindTime * 1.65 + instPos.z * 0.3) * ${Number(.05 * ampScale).toFixed(4)} * hWeight;
             #endif` : "";
				shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
             uniform float uWindTime;
             varying vec3 vSeasonWPos;
             varying vec3 vSeasonWNorm;`).replace("#include <begin_vertex>", `#include <begin_vertex>
             ${windCode}
             vec4 sWPos = modelMatrix * vec4(transformed, 1.0);
             #ifdef USE_INSTANCING
               sWPos = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
             #endif
             vSeasonWPos = sWPos.xyz;
             vSeasonWNorm = normalize(mat3(modelMatrix) * objectNormal);`);
				const fragSeasonCode = mode === "terrain" ? `
             if (uSeasonMix > 0.01) {
               if (uSeasonKind > 0.5 && uSeasonKind < 1.5) {
                 float grassBand = smoothstep(0.95, 1.8, vSeasonWPos.y) * smoothstep(0.45, 0.9, vSeasonWNorm.y);
                 float autumnHue = 0.5 + 0.5 * sin(vSeasonWPos.x * 0.14 + vSeasonWPos.z * 0.16);
                 vec3 autumnGround = mix(vec3(0.74, 0.48, 0.14), vec3(0.84, 0.34, 0.12), autumnHue);
                 diffuseColor.rgb = mix(diffuseColor.rgb, autumnGround, uSeasonMix * grassBand * 0.62);
               } else if (uSeasonKind >= 1.5) {
                 float snowMask = smoothstep(1.25, 3.8, vSeasonWPos.y) * smoothstep(0.32, 0.85, vSeasonWNorm.y);
                 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.97, 1.0), uSeasonMix * (0.28 + snowMask * 0.68));
               }
             }` : `
             if (uSeasonMix > 0.01) {
               if (uSeasonKind > 0.5 && uSeasonKind < 1.5) {
                 float leafMix = 0.5 + 0.5 * sin(vSeasonWPos.x * 0.32 - vSeasonWPos.z * 0.27);
                 vec3 autumnCol = mix(vec3(0.96, 0.45, 0.08), vec3(0.82, 0.22, 0.08), leafMix);
                 diffuseColor.rgb = mix(diffuseColor.rgb, autumnCol, uSeasonMix * 0.86);
               } else if (uSeasonKind >= 1.5) {
                 float topFrost = smoothstep(-0.1, 0.78, vSeasonWNorm.y);
                 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.95, 1.0), uSeasonMix * (0.38 + topFrost * 0.48));
               }
             }`;
				shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
             uniform float uSeasonMix;
             uniform float uSeasonKind;
             varying vec3 vSeasonWPos;
             varying vec3 vSeasonWNorm;`).replace("#include <color_fragment>", `#include <color_fragment>
             ${fragSeasonCode}`);
			};
		};
		const terrainMat = new MeshStandardMaterial({
			color: 0xffffff,
			map: textures.terrainDetailDiffuse,
			bumpMap: textures.terrainDetailBump,
			bumpScale: .055,
			roughness: .88,
			metalness: .02,
			vertexColors: true
		});
		applySeasonAndWind(terrainMat, "terrain", 0, 0);
		activeTerrainMat = terrainMat;
		const terrainMesh = new Mesh(terrainGeo, terrainMat);
		terrainMesh.receiveShadow = true;
		activeTerrainMesh = terrainMesh;
		islandGroup.add(terrainMesh);
		islandDisposables.push(terrainGeo, terrainMat);
		buildWeirdLandmarks(world);
		const treeStumpGeo = buildTreeStumpGeometry();
		const treeStumpMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .88,
			metalness: .02,
			vertexColors: true
		});
		islandDisposables.push(treeStumpGeo, treeStumpMat);
		const hideDummy = new Object3D();
		hideDummy.scale.setScalar(0);
		hideDummy.updateMatrix();
		const palmProps = world.props.filter((p) => p.kind === "palm");
		if (palmProps.length > 0) {
			const trunkGeo = buildCurvedPalmTrunkGeometry();
			const frondGeo = buildPalmCanopyGeometry();
			const coconutGeo = buildCoconutClusterGeometry();
			const palmShadowGeo = new CircleGeometry(1.32, 16);
			palmShadowGeo.rotateX(-Math.PI / 2);
			const trunkMat = getPbrMat(CONFIG.COLORS.PALM_TRUNK, .88);
			const frondMat = new MeshStandardMaterial({
				color: CONFIG.COLORS.PALM_FROND,
				roughness: .72,
				metalness: .02,
				side: 2,
				vertexColors: true
			});
			applySeasonAndWind(frondMat, "foliage", 2, .25);
			const coconutMat = getPbrMat(CONFIG.COLORS.COCONUT, .82);
			const trunkInst = new InstancedMesh(trunkGeo, trunkMat, palmProps.length);
			const frondInst = new InstancedMesh(frondGeo, frondMat, palmProps.length);
			const coconutInst = new InstancedMesh(coconutGeo, coconutMat, palmProps.length);
			const shadowInst = new InstancedMesh(palmShadowGeo, shadowDiscMat, palmProps.length);
			const stumpInst = new InstancedMesh(treeStumpGeo, treeStumpMat, palmProps.length);
			trunkInst.castShadow = !isSoftwareGl;
			frondInst.castShadow = !isSoftwareGl;
			const dummy = new Object3D();
			palmProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .14, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				trunkInst.setMatrixAt(idx, dummy.matrix);
				frondInst.setMatrixAt(idx, dummy.matrix);
				coconutInst.setMatrixAt(idx, dummy.matrix);
				stumpInst.setMatrixAt(idx, hideDummy.matrix);
				treeNodeVisuals.set(p.id, {
					instMesh: trunkInst,
					extraMeshes: [frondInst, coconutInst],
					shadowMesh: shadowInst,
					shadowOffsetX: .4,
					shadowOffsetZ: .15,
					stumpMesh: stumpInst,
					stumpIndex: idx,
					index: idx,
					prop: p,
					wobble: 0,
					fallDirAngle: p.rotationY + .8,
					dirty: false
				});
				dummy.position.set(p.x + .4 * p.scale, p.y + .05, p.z + .15 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				shadowInst.setMatrixAt(idx, dummy.matrix);
			});
			trunkInst.instanceMatrix.needsUpdate = true;
			frondInst.instanceMatrix.needsUpdate = true;
			coconutInst.instanceMatrix.needsUpdate = true;
			shadowInst.instanceMatrix.needsUpdate = true;
			stumpInst.instanceMatrix.needsUpdate = true;
			trunkInst.computeBoundingSphere();
			frondInst.computeBoundingSphere();
			coconutInst.computeBoundingSphere();
			shadowInst.computeBoundingSphere();
			stumpInst.computeBoundingSphere();
			islandGroup.add(shadowInst, stumpInst, trunkInst, frondInst, coconutInst);
			islandDisposables.push(frondMat, trunkGeo, frondGeo, coconutGeo, palmShadowGeo);
		}
		const applyWindSway = (mat, minY = 0, ampScale = 1) => {
			applySeasonAndWind(mat, "foliage", minY, ampScale);
		};
		const jungleProps = world.props.filter((p) => p.kind === "jungle");
		if (jungleProps.length > 0) {
			const jTrunkGeo = buildJungleTrunkGeometry();
			const jCanopyGeoA = buildJungleCanopyGeometry();
			const jCanopyGeoB = buildJungleCanopyVariantBGeometry();
			const jBlossomGeo = buildCanopyBlossomsGeometry();
			const jShadowGeo = new CircleGeometry(1.5, 16);
			jShadowGeo.rotateX(-Math.PI / 2);
			const jTrunkMat = getPbrMat(8145703, .9);
			const jCanopyMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .78,
				metalness: .02,
				side: 2,
				vertexColors: true
			});
			applyWindSway(jCanopyMat, 2, .35);
			const jBlossomMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .52,
				metalness: .02,
				side: 2,
				vertexColors: true
			});
			applyWindSway(jBlossomMat, 2, .35);
			const jTrunkInst = new InstancedMesh(jTrunkGeo, jTrunkMat, jungleProps.length);
			const jCanopyInstA = new InstancedMesh(jCanopyGeoA, jCanopyMat, jungleProps.length);
			const jCanopyInstB = new InstancedMesh(jCanopyGeoB, jCanopyMat, jungleProps.length);
			const jBlossomInst = new InstancedMesh(jBlossomGeo, jBlossomMat, jungleProps.length);
			const jShadowInst = new InstancedMesh(jShadowGeo, shadowDiscMat, jungleProps.length);
			const jStumpInst = new InstancedMesh(treeStumpGeo, treeStumpMat, jungleProps.length);
			jTrunkInst.castShadow = !isSoftwareGl;
			jCanopyInstA.castShadow = !isSoftwareGl;
			jCanopyInstB.castShadow = !isSoftwareGl;
			const palette = [
				new Color(8972408),
				new Color(0x9ff27a),
				new Color(7393154),
				new Color(0xb2f574),
				new Color(8315026)
			];
			const dummy = new Object3D();
			jungleProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .14, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				jTrunkInst.setMatrixAt(idx, dummy.matrix);
				const useB = p.variant % 2 === 1;
				jCanopyInstA.setMatrixAt(idx, useB ? hideDummy.matrix : dummy.matrix);
				jCanopyInstB.setMatrixAt(idx, useB ? dummy.matrix : hideDummy.matrix);
				jCanopyInstA.setColorAt(idx, palette[p.variant % palette.length]);
				jCanopyInstB.setColorAt(idx, palette[p.variant % palette.length]);
				jStumpInst.setMatrixAt(idx, hideDummy.matrix);
				if (p.variant >= 2) jBlossomInst.setMatrixAt(idx, dummy.matrix);
				else jBlossomInst.setMatrixAt(idx, hideDummy.matrix);
				const canopyMesh = useB ? jCanopyInstB : jCanopyInstA;
				treeNodeVisuals.set(p.id, {
					instMesh: jTrunkInst,
					extraMeshes: p.variant >= 2 ? [canopyMesh, jBlossomInst] : [canopyMesh],
					shadowMesh: jShadowInst,
					shadowOffsetX: .25,
					shadowOffsetZ: .1,
					stumpMesh: jStumpInst,
					stumpIndex: idx,
					index: idx,
					prop: p,
					wobble: 0,
					fallDirAngle: p.rotationY + 1.1,
					dirty: false
				});
				dummy.position.set(p.x + .25 * p.scale, p.y + .05, p.z + .1 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				jShadowInst.setMatrixAt(idx, dummy.matrix);
			});
			jTrunkInst.instanceMatrix.needsUpdate = true;
			jCanopyInstA.instanceMatrix.needsUpdate = true;
			jCanopyInstB.instanceMatrix.needsUpdate = true;
			jBlossomInst.instanceMatrix.needsUpdate = true;
			jStumpInst.instanceMatrix.needsUpdate = true;
			if (jCanopyInstA.instanceColor) jCanopyInstA.instanceColor.needsUpdate = true;
			if (jCanopyInstB.instanceColor) jCanopyInstB.instanceColor.needsUpdate = true;
			jShadowInst.instanceMatrix.needsUpdate = true;
			jTrunkInst.computeBoundingSphere();
			jCanopyInstA.computeBoundingSphere();
			jCanopyInstB.computeBoundingSphere();
			jBlossomInst.computeBoundingSphere();
			jShadowInst.computeBoundingSphere();
			jStumpInst.computeBoundingSphere();
			islandGroup.add(jShadowInst, jStumpInst, jTrunkInst, jCanopyInstA, jCanopyInstB, jBlossomInst);
			islandDisposables.push(jCanopyMat, jBlossomMat, jTrunkGeo, jCanopyGeoA, jCanopyGeoB, jBlossomGeo, jShadowGeo);
		}
		const pineProps = world.props.filter((p) => p.kind === "pine");
		if (pineProps.length > 0) {
			const pTrunkGeo = buildPineTrunkGeometry();
			const pCanopyGeo = buildPineCanopyGeometry();
			const pShadowGeo = new CircleGeometry(1.35, 14);
			pShadowGeo.rotateX(-Math.PI / 2);
			const pTrunkMat = getPbrMat(7028255, .9);
			const pCanopyMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .8,
				metalness: .02,
				vertexColors: true
			});
			applySeasonAndWind(pCanopyMat, "foliage", 2, .2);
			const pTrunkInst = new InstancedMesh(pTrunkGeo, pTrunkMat, pineProps.length);
			const pCanopyInst = new InstancedMesh(pCanopyGeo, pCanopyMat, pineProps.length);
			const pShadowInst = new InstancedMesh(pShadowGeo, shadowDiscMat, pineProps.length);
			const pStumpInst = new InstancedMesh(treeStumpGeo, treeStumpMat, pineProps.length);
			pTrunkInst.castShadow = !isSoftwareGl;
			pCanopyInst.castShadow = !isSoftwareGl;
			const pinePalette = [
				new Color(0xdcf7df),
				new Color(0xc8f0cb),
				new Color(0xe5fad0)
			];
			const dummy = new Object3D();
			pineProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .14, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				pTrunkInst.setMatrixAt(idx, dummy.matrix);
				pCanopyInst.setMatrixAt(idx, dummy.matrix);
				pCanopyInst.setColorAt(idx, pinePalette[p.variant % pinePalette.length]);
				pStumpInst.setMatrixAt(idx, hideDummy.matrix);
				treeNodeVisuals.set(p.id, {
					instMesh: pTrunkInst,
					extraMeshes: [pCanopyInst],
					shadowMesh: pShadowInst,
					shadowOffsetX: .2,
					shadowOffsetZ: .1,
					stumpMesh: pStumpInst,
					stumpIndex: idx,
					index: idx,
					prop: p,
					wobble: 0,
					fallDirAngle: p.rotationY - .9,
					dirty: false
				});
				dummy.position.set(p.x + .2 * p.scale, p.y + .05, p.z + .1 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				pShadowInst.setMatrixAt(idx, dummy.matrix);
			});
			pTrunkInst.instanceMatrix.needsUpdate = true;
			pCanopyInst.instanceMatrix.needsUpdate = true;
			pStumpInst.instanceMatrix.needsUpdate = true;
			if (pCanopyInst.instanceColor) pCanopyInst.instanceColor.needsUpdate = true;
			pShadowInst.instanceMatrix.needsUpdate = true;
			pTrunkInst.computeBoundingSphere();
			pCanopyInst.computeBoundingSphere();
			pShadowInst.computeBoundingSphere();
			pStumpInst.computeBoundingSphere();
			islandGroup.add(pShadowInst, pStumpInst, pTrunkInst, pCanopyInst);
			islandDisposables.push(pCanopyMat, pTrunkGeo, pCanopyGeo, pShadowGeo);
		}
		const bananaProps = world.props.filter((p) => p.kind === "banana");
		if (bananaProps.length > 0) {
			const baTrunkGeo = buildBananaTrunkGeometry();
			const baCanopyGeo = buildBananaCanopyGeometry();
			const baBunchGeo = buildBananaBunchGeometry();
			const baShadowGeo = new CircleGeometry(1.22, 14);
			baShadowGeo.rotateX(-Math.PI / 2);
			const baTrunkMat = getPbrMat(7243063, .86);
			const baCanopyMat = new MeshStandardMaterial({
				color: 4569161,
				roughness: .72,
				metalness: .02,
				side: 2,
				vertexColors: true
			});
			const baBunchMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .42,
				metalness: .04,
				vertexColors: true
			});
			const baTrunkInst = new InstancedMesh(baTrunkGeo, baTrunkMat, bananaProps.length);
			const baCanopyInst = new InstancedMesh(baCanopyGeo, baCanopyMat, bananaProps.length);
			const baBunchInst = new InstancedMesh(baBunchGeo, baBunchMat, bananaProps.length);
			const baShadowInst = new InstancedMesh(baShadowGeo, shadowDiscMat, bananaProps.length);
			baTrunkInst.castShadow = !isSoftwareGl;
			baCanopyInst.castShadow = !isSoftwareGl;
			const dummy = new Object3D();
			bananaProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .14, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				baTrunkInst.setMatrixAt(idx, dummy.matrix);
				baCanopyInst.setMatrixAt(idx, dummy.matrix);
				baBunchInst.setMatrixAt(idx, dummy.matrix);
				bananaBunchVisuals.set(p.id, {
					trunkMesh: baTrunkInst,
					canopyMesh: baCanopyInst,
					bunchMesh: baBunchInst,
					index: idx,
					prop: p
				});
				dummy.position.set(p.x + .2 * p.scale, p.y + .05, p.z + .1 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				baShadowInst.setMatrixAt(idx, dummy.matrix);
			});
			baTrunkInst.instanceMatrix.needsUpdate = true;
			baCanopyInst.instanceMatrix.needsUpdate = true;
			baBunchInst.instanceMatrix.needsUpdate = true;
			baShadowInst.instanceMatrix.needsUpdate = true;
			baTrunkInst.computeBoundingSphere();
			baCanopyInst.computeBoundingSphere();
			baBunchInst.computeBoundingSphere();
			baShadowInst.computeBoundingSphere();
			islandGroup.add(baShadowInst, baTrunkInst, baCanopyInst, baBunchInst);
			islandDisposables.push(baCanopyMat, baBunchMat, baTrunkGeo, baCanopyGeo, baBunchGeo, baShadowGeo);
		}
		const banyanProps = world.props.filter((p) => p.kind === "banyan");
		if (banyanProps.length > 0) {
			const byTrunkGeo = buildBanyanTrunkGeometry();
			const byCanopyGeo = buildBanyanCanopyGeometry();
			const byShadowGeo = new CircleGeometry(1.75, 16);
			byShadowGeo.rotateX(-Math.PI / 2);
			const byTrunkMat = getPbrMat(7030056, .9);
			const byCanopyMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .78,
				metalness: .02,
				vertexColors: true
			});
			applySeasonAndWind(byCanopyMat, "foliage", 2, .2);
			const byTrunkInst = new InstancedMesh(byTrunkGeo, byTrunkMat, banyanProps.length);
			const byCanopyInst = new InstancedMesh(byCanopyGeo, byCanopyMat, banyanProps.length);
			const byShadowInst = new InstancedMesh(byShadowGeo, shadowDiscMat, banyanProps.length);
			const byStumpInst = new InstancedMesh(treeStumpGeo, treeStumpMat, banyanProps.length);
			byTrunkInst.castShadow = !isSoftwareGl;
			byCanopyInst.castShadow = !isSoftwareGl;
			const byPalette = [
				new Color(3052612),
				new Color(3975234),
				new Color(2652742)
			];
			const dummy = new Object3D();
			banyanProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .14, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				byTrunkInst.setMatrixAt(idx, dummy.matrix);
				byCanopyInst.setMatrixAt(idx, dummy.matrix);
				byCanopyInst.setColorAt(idx, byPalette[p.variant % byPalette.length]);
				byStumpInst.setMatrixAt(idx, hideDummy.matrix);
				treeNodeVisuals.set(p.id, {
					instMesh: byTrunkInst,
					extraMeshes: [byCanopyInst],
					shadowMesh: byShadowInst,
					shadowOffsetX: .28,
					shadowOffsetZ: .12,
					stumpMesh: byStumpInst,
					stumpIndex: idx,
					index: idx,
					prop: p,
					wobble: 0,
					fallDirAngle: p.rotationY + .6,
					dirty: false
				});
				dummy.position.set(p.x + .28 * p.scale, p.y + .05, p.z + .12 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				byShadowInst.setMatrixAt(idx, dummy.matrix);
			});
			byTrunkInst.instanceMatrix.needsUpdate = true;
			byCanopyInst.instanceMatrix.needsUpdate = true;
			byStumpInst.instanceMatrix.needsUpdate = true;
			if (byCanopyInst.instanceColor) byCanopyInst.instanceColor.needsUpdate = true;
			byShadowInst.instanceMatrix.needsUpdate = true;
			byTrunkInst.computeBoundingSphere();
			byCanopyInst.computeBoundingSphere();
			byShadowInst.computeBoundingSphere();
			byStumpInst.computeBoundingSphere();
			islandGroup.add(byShadowInst, byStumpInst, byTrunkInst, byCanopyInst);
			islandDisposables.push(byCanopyMat, byTrunkGeo, byCanopyGeo, byShadowGeo);
		}
		const willowProps = world.props.filter((p) => p.kind === "willow");
		if (willowProps.length > 0) {
			const wTrunkGeo = buildWillowTrunkGeometry();
			const wCanopyGeo = buildWillowCanopyGeometry();
			const wShadowGeo = new CircleGeometry(1.4, 14);
			wShadowGeo.rotateX(-Math.PI / 2);
			const wTrunkMat = getPbrMat(5981278, .88);
			const wCanopyMat = new MeshStandardMaterial({
				color: 0xffffff,
				emissive: 1465940,
				emissiveIntensity: .25,
				roughness: .72,
				side: 2,
				vertexColors: true
			});
			applySeasonAndWind(wCanopyMat, "foliage", 1.8, .3);
			const wTrunkInst = new InstancedMesh(wTrunkGeo, wTrunkMat, willowProps.length);
			const wCanopyInst = new InstancedMesh(wCanopyGeo, wCanopyMat, willowProps.length);
			const wShadowInst = new InstancedMesh(wShadowGeo, shadowDiscMat, willowProps.length);
			const wStumpInst = new InstancedMesh(treeStumpGeo, treeStumpMat, willowProps.length);
			const dummy = new Object3D();
			willowProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .14, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				wTrunkInst.setMatrixAt(idx, dummy.matrix);
				wCanopyInst.setMatrixAt(idx, dummy.matrix);
				wStumpInst.setMatrixAt(idx, hideDummy.matrix);
				treeNodeVisuals.set(p.id, {
					instMesh: wTrunkInst,
					extraMeshes: [wCanopyInst],
					shadowMesh: wShadowInst,
					shadowOffsetX: .2,
					shadowOffsetZ: .1,
					stumpMesh: wStumpInst,
					stumpIndex: idx,
					index: idx,
					prop: p,
					wobble: 0,
					fallDirAngle: p.rotationY - .5,
					dirty: false
				});
				dummy.position.set(p.x + .2 * p.scale, p.y + .05, p.z + .1 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				wShadowInst.setMatrixAt(idx, dummy.matrix);
			});
			wTrunkInst.instanceMatrix.needsUpdate = true;
			wCanopyInst.instanceMatrix.needsUpdate = true;
			wStumpInst.instanceMatrix.needsUpdate = true;
			wShadowInst.instanceMatrix.needsUpdate = true;
			wTrunkInst.computeBoundingSphere();
			wCanopyInst.computeBoundingSphere();
			wShadowInst.computeBoundingSphere();
			wStumpInst.computeBoundingSphere();
			islandGroup.add(wShadowInst, wStumpInst, wTrunkInst, wCanopyInst);
			islandDisposables.push(wCanopyMat, wTrunkGeo, wCanopyGeo, wShadowGeo);
		}
		const baobabProps = world.props.filter((p) => p.kind === "baobab");
		if (baobabProps.length > 0) {
			const bbTrunkGeo = buildBaobabTrunkGeometry();
			const bbCanopyGeo = buildBaobabCanopyGeometry();
			const bbShadowGeo = new CircleGeometry(1.75, 14);
			bbShadowGeo.rotateX(-Math.PI / 2);
			const bbTrunkMat = getPbrMat(8149574, .9);
			const bbCanopyMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .8,
				vertexColors: true
			});
			applySeasonAndWind(bbCanopyMat, "foliage", 2.8, .22);
			const bbTrunkInst = new InstancedMesh(bbTrunkGeo, bbTrunkMat, baobabProps.length);
			const bbCanopyInst = new InstancedMesh(bbCanopyGeo, bbCanopyMat, baobabProps.length);
			const bbShadowInst = new InstancedMesh(bbShadowGeo, shadowDiscMat, baobabProps.length);
			const bbStumpInst = new InstancedMesh(treeStumpGeo, treeStumpMat, baobabProps.length);
			bbTrunkInst.castShadow = !isSoftwareGl;
			bbCanopyInst.castShadow = !isSoftwareGl;
			const bbPalette = [
				new Color(8370236),
				new Color(6595374),
				new Color(9356357)
			];
			const dummy = new Object3D();
			baobabProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .14, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				bbTrunkInst.setMatrixAt(idx, dummy.matrix);
				bbCanopyInst.setMatrixAt(idx, dummy.matrix);
				bbCanopyInst.setColorAt(idx, bbPalette[idx % bbPalette.length]);
				bbStumpInst.setMatrixAt(idx, hideDummy.matrix);
				treeNodeVisuals.set(p.id, {
					instMesh: bbTrunkInst,
					extraMeshes: [bbCanopyInst],
					shadowMesh: bbShadowInst,
					shadowOffsetX: .25,
					shadowOffsetZ: .14,
					stumpMesh: bbStumpInst,
					stumpIndex: idx,
					index: idx,
					prop: p,
					wobble: 0,
					fallDirAngle: p.rotationY + .55,
					dirty: false
				});
				dummy.position.set(p.x + .25 * p.scale, p.y + .05, p.z + .14 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				bbShadowInst.setMatrixAt(idx, dummy.matrix);
			});
			bbTrunkInst.instanceMatrix.needsUpdate = true;
			bbCanopyInst.instanceMatrix.needsUpdate = true;
			bbStumpInst.instanceMatrix.needsUpdate = true;
			if (bbCanopyInst.instanceColor) bbCanopyInst.instanceColor.needsUpdate = true;
			bbShadowInst.instanceMatrix.needsUpdate = true;
			bbTrunkInst.computeBoundingSphere();
			bbCanopyInst.computeBoundingSphere();
			bbShadowInst.computeBoundingSphere();
			bbStumpInst.computeBoundingSphere();
			islandGroup.add(bbShadowInst, bbStumpInst, bbTrunkInst, bbCanopyInst);
			islandDisposables.push(bbCanopyMat, bbTrunkGeo, bbCanopyGeo, bbShadowGeo);
		}
		const bambooProps = world.props.filter((p) => p.kind === "bamboo");
		if (bambooProps.length > 0) {
			const bmTrunkGeo = buildBambooTrunkGeometry();
			const bmCanopyGeo = buildBambooCanopyGeometry();
			const bmShadowGeo = new CircleGeometry(1.05, 12);
			bmShadowGeo.rotateX(-Math.PI / 2);
			const bmTrunkMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .52,
				vertexColors: true
			});
			const bmCanopyMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .72,
				side: 2,
				vertexColors: true
			});
			applySeasonAndWind(bmTrunkMat, "foliage", .4, .18);
			applySeasonAndWind(bmCanopyMat, "foliage", 1.8, .34);
			const bmTrunkInst = new InstancedMesh(bmTrunkGeo, bmTrunkMat, bambooProps.length);
			const bmCanopyInst = new InstancedMesh(bmCanopyGeo, bmCanopyMat, bambooProps.length);
			const bmShadowInst = new InstancedMesh(bmShadowGeo, shadowDiscMat, bambooProps.length);
			const bmStumpInst = new InstancedMesh(treeStumpGeo, treeStumpMat, bambooProps.length);
			const bmPalette = [
				new Color(5424197),
				new Color(7066706),
				new Color(3909174)
			];
			const dummy = new Object3D();
			bambooProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .12, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				bmTrunkInst.setMatrixAt(idx, dummy.matrix);
				bmCanopyInst.setMatrixAt(idx, dummy.matrix);
				bmCanopyInst.setColorAt(idx, bmPalette[idx % bmPalette.length]);
				bmStumpInst.setMatrixAt(idx, hideDummy.matrix);
				treeNodeVisuals.set(p.id, {
					instMesh: bmTrunkInst,
					extraMeshes: [bmCanopyInst],
					shadowMesh: bmShadowInst,
					shadowOffsetX: .14,
					shadowOffsetZ: .08,
					stumpMesh: bmStumpInst,
					stumpIndex: idx,
					index: idx,
					prop: p,
					wobble: 0,
					fallDirAngle: p.rotationY + .35,
					dirty: false
				});
				dummy.position.set(p.x + .14 * p.scale, p.y + .05, p.z + .08 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				bmShadowInst.setMatrixAt(idx, dummy.matrix);
			});
			bmTrunkInst.instanceMatrix.needsUpdate = true;
			bmCanopyInst.instanceMatrix.needsUpdate = true;
			bmStumpInst.instanceMatrix.needsUpdate = true;
			if (bmCanopyInst.instanceColor) bmCanopyInst.instanceColor.needsUpdate = true;
			bmShadowInst.instanceMatrix.needsUpdate = true;
			bmTrunkInst.computeBoundingSphere();
			bmCanopyInst.computeBoundingSphere();
			bmShadowInst.computeBoundingSphere();
			bmStumpInst.computeBoundingSphere();
			islandGroup.add(bmShadowInst, bmStumpInst, bmTrunkInst, bmCanopyInst);
			islandDisposables.push(bmTrunkMat, bmCanopyMat, bmTrunkGeo, bmCanopyGeo, bmShadowGeo);
		}
		const mangroveProps = world.props.filter((p) => p.kind === "mangrove");
		if (mangroveProps.length > 0) {
			const mgTrunkGeo = buildMangroveTrunkGeometry();
			const mgCanopyGeo = buildMangroveCanopyGeometry();
			const mgShadowGeo = new CircleGeometry(1.45, 14);
			mgShadowGeo.rotateX(-Math.PI / 2);
			const mgTrunkMat = getPbrMat(6177326, .88);
			const mgCanopyMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .78,
				vertexColors: true
			});
			applySeasonAndWind(mgCanopyMat, "foliage", 1.8, .25);
			const mgTrunkInst = new InstancedMesh(mgTrunkGeo, mgTrunkMat, mangroveProps.length);
			const mgCanopyInst = new InstancedMesh(mgCanopyGeo, mgCanopyMat, mangroveProps.length);
			const mgShadowInst = new InstancedMesh(mgShadowGeo, shadowDiscMat, mangroveProps.length);
			const mgStumpInst = new InstancedMesh(treeStumpGeo, treeStumpMat, mangroveProps.length);
			const mgPalette = [
				new Color(2660680),
				new Color(3583316),
				new Color(2064961)
			];
			const dummy = new Object3D();
			mangroveProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .14, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				mgTrunkInst.setMatrixAt(idx, dummy.matrix);
				mgCanopyInst.setMatrixAt(idx, dummy.matrix);
				mgCanopyInst.setColorAt(idx, mgPalette[idx % mgPalette.length]);
				mgStumpInst.setMatrixAt(idx, hideDummy.matrix);
				treeNodeVisuals.set(p.id, {
					instMesh: mgTrunkInst,
					extraMeshes: [mgCanopyInst],
					shadowMesh: mgShadowInst,
					shadowOffsetX: .22,
					shadowOffsetZ: .1,
					stumpMesh: mgStumpInst,
					stumpIndex: idx,
					index: idx,
					prop: p,
					wobble: 0,
					fallDirAngle: p.rotationY - .4,
					dirty: false
				});
				dummy.position.set(p.x + .22 * p.scale, p.y + .05, p.z + .1 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				mgShadowInst.setMatrixAt(idx, dummy.matrix);
			});
			mgTrunkInst.instanceMatrix.needsUpdate = true;
			mgCanopyInst.instanceMatrix.needsUpdate = true;
			mgStumpInst.instanceMatrix.needsUpdate = true;
			if (mgCanopyInst.instanceColor) mgCanopyInst.instanceColor.needsUpdate = true;
			mgShadowInst.instanceMatrix.needsUpdate = true;
			mgTrunkInst.computeBoundingSphere();
			mgCanopyInst.computeBoundingSphere();
			mgShadowInst.computeBoundingSphere();
			mgStumpInst.computeBoundingSphere();
			islandGroup.add(mgShadowInst, mgStumpInst, mgTrunkInst, mgCanopyInst);
			islandDisposables.push(mgCanopyMat, mgTrunkGeo, mgCanopyGeo, mgShadowGeo);
		}
		const mapleProps = world.props.filter((p) => p.kind === "maple");
		if (mapleProps.length > 0) {
			const mpTrunkGeo = buildMapleTrunkGeometry();
			const mpCanopyGeo = buildMapleCanopyGeometry();
			const mpShadowGeo = new CircleGeometry(1.42, 14);
			mpShadowGeo.rotateX(-Math.PI / 2);
			const mpTrunkMat = getPbrMat(6111276, .88);
			const mpCanopyMat = new MeshStandardMaterial({
				color: 0xffffff,
				roughness: .76,
				vertexColors: true
			});
			applySeasonAndWind(mpCanopyMat, "foliage", 2, .26);
			const mpTrunkInst = new InstancedMesh(mpTrunkGeo, mpTrunkMat, mapleProps.length);
			const mpCanopyInst = new InstancedMesh(mpCanopyGeo, mpCanopyMat, mapleProps.length);
			const mpShadowInst = new InstancedMesh(mpShadowGeo, shadowDiscMat, mapleProps.length);
			const mpStumpInst = new InstancedMesh(treeStumpGeo, treeStumpMat, mapleProps.length);
			mpTrunkInst.castShadow = !isSoftwareGl;
			const mpPalette = [
				new Color(0xf26422),
				new Color(0xe6452e),
				new Color(0xf59220),
				new Color(0xd93829)
			];
			const dummy = new Object3D();
			mapleProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .14, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				mpTrunkInst.setMatrixAt(idx, dummy.matrix);
				mpCanopyInst.setMatrixAt(idx, dummy.matrix);
				mpCanopyInst.setColorAt(idx, mpPalette[idx % mpPalette.length]);
				mpStumpInst.setMatrixAt(idx, hideDummy.matrix);
				treeNodeVisuals.set(p.id, {
					instMesh: mpTrunkInst,
					extraMeshes: [mpCanopyInst],
					shadowMesh: mpShadowInst,
					shadowOffsetX: .22,
					shadowOffsetZ: .12,
					stumpMesh: mpStumpInst,
					stumpIndex: idx,
					index: idx,
					prop: p,
					wobble: 0,
					fallDirAngle: p.rotationY + .7,
					dirty: false
				});
				dummy.position.set(p.x + .22 * p.scale, p.y + .05, p.z + .12 * p.scale);
				dummy.rotation.set(0, 0, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				mpShadowInst.setMatrixAt(idx, dummy.matrix);
			});
			mpTrunkInst.instanceMatrix.needsUpdate = true;
			mpCanopyInst.instanceMatrix.needsUpdate = true;
			mpStumpInst.instanceMatrix.needsUpdate = true;
			if (mpCanopyInst.instanceColor) mpCanopyInst.instanceColor.needsUpdate = true;
			mpShadowInst.instanceMatrix.needsUpdate = true;
			mpTrunkInst.computeBoundingSphere();
			mpCanopyInst.computeBoundingSphere();
			mpShadowInst.computeBoundingSphere();
			mpStumpInst.computeBoundingSphere();
			islandGroup.add(mpShadowInst, mpStumpInst, mpTrunkInst, mpCanopyInst);
			islandDisposables.push(mpCanopyMat, mpTrunkGeo, mpCanopyGeo, mpShadowGeo);
		}
		const crystalProps = world.props.filter((p) => p.kind === "crystal");
		if (crystalProps.length > 0) {
			const cGeo = buildCrystalClusterGeometry();
			const cMat = new MeshStandardMaterial({
				color: 0xffffff,
				emissive: 3525119,
				emissiveIntensity: .45,
				roughness: .2,
				metalness: .18
			});
			const cInst = new InstancedMesh(cGeo, cMat, crystalProps.length);
			cInst.castShadow = !isSoftwareGl;
			const cPalette = [new Color(5436159), new Color(0xc27aff)];
			const dummy = new Object3D();
			crystalProps.forEach((p, idx) => {
				dummy.position.set(p.x, p.y - .1, p.z);
				dummy.rotation.set(0, p.rotationY, 0);
				dummy.scale.setScalar(p.scale);
				dummy.updateMatrix();
				cInst.setMatrixAt(idx, dummy.matrix);
				cInst.setColorAt(idx, cPalette[p.variant % cPalette.length]);
			});
			cInst.instanceMatrix.needsUpdate = true;
			if (cInst.instanceColor) cInst.instanceColor.needsUpdate = true;
			cInst.computeBoundingSphere();
			islandGroup.add(cInst);
			islandDisposables.push(cGeo, cMat);
		}
		const rockMainMat = new MeshStandardMaterial({
			color: CONFIG.COLORS.ROCK_MAIN,
			roughness: .92,
			metalness: .02,
			vertexColors: true
		});
		const rockLightMat = new MeshStandardMaterial({
			color: CONFIG.COLORS.ROCK_LIGHT,
			roughness: .88,
			metalness: .02,
			vertexColors: true
		});
		activeRockMainMat = rockMainMat;
		activeRockLightMat = rockLightMat;
		const rockGeoA = buildSculptedBoulderGeometry(.74, 1.3);
		const rockGeoB = buildSculptedBoulderGeometry(.45, 4.7);
		const rockGeoC = buildSculptedBoulderGeometry(.28, 7.9);
		const propShadowGeo = new CircleGeometry(.9, 16);
		propShadowGeo.rotateX(-Math.PI / 2);
		islandDisposables.push(rockMainMat, rockLightMat, rockGeoA, rockGeoB, rockGeoC, propShadowGeo);
		for (const rock of world.props.filter((p) => p.kind === "rock")) {
			const group = new Group();
			group.position.set(rock.x, rock.y - .12, rock.z);
			group.rotation.y = rock.rotationY;
			group.scale.setScalar(rock.scale);
			const shadow = new Mesh(propShadowGeo, shadowDiscMat);
			shadow.position.y = .06;
			group.add(shadow);
			const mainBoulder = new Mesh(rockGeoA, rockMainMat);
			mainBoulder.scale.set(1.12, .78, .96);
			mainBoulder.position.set(-.08, .4, 0);
			mainBoulder.castShadow = true;
			mainBoulder.receiveShadow = true;
			group.add(mainBoulder);
			const sideBoulder = new Mesh(rockGeoB, rockLightMat);
			sideBoulder.position.set(.48, .26, .22);
			sideBoulder.castShadow = true;
			group.add(sideBoulder);
			const pebble = new Mesh(rockGeoC, rockMainMat);
			pebble.position.set(-.46, .16, .42);
			group.add(pebble);
			islandGroup.add(group);
		}
		const shellGeo = buildSeashellGeometry();
		const shellMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .36,
			metalness: .08,
			vertexColors: true
		});
		islandDisposables.push(shellGeo, shellMat);
		for (const sh of world.props.filter((p) => p.kind === "shell")) {
			const mesh = new Mesh(shellGeo, shellMat);
			mesh.position.set(sh.x, sh.y + .01, sh.z);
			mesh.rotation.y = sh.rotationY;
			mesh.scale.setScalar(sh.scale * 1.15);
			mesh.castShadow = true;
			islandGroup.add(mesh);
			shellNodeVisuals.set(sh.id, {
				mesh,
				baseScale: sh.scale * 1.15
			});
		}
		const fishSpotMarkerGeo = new CapsuleGeometry(.055, .52, 4, 6);
		const fishRippleGeo = new RingGeometry(.55, .78, 24);
		fishRippleGeo.rotateX(-Math.PI / 2);
		const fishRippleMat = new MeshBasicMaterial({
			color: 0xe6fbff,
			transparent: true,
			opacity: .55,
			side: 2,
			depthWrite: false
		});
		const fishMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .32,
			metalness: .05,
			vertexColors: true
		});
		const spotWoodMat = getPbrMat(CONFIG.COLORS.WOOD_DARK, .88);
		islandDisposables.push(fishSpotMarkerGeo, fishRippleGeo, fishRippleMat, fishMat);
		for (const spot of world.fishingSpots) {
			const stake = new Mesh(fishSpotMarkerGeo, spotWoodMat);
			stake.position.set(spot.x, spot.y + .24, spot.z);
			stake.rotation.z = .08;
			stake.castShadow = true;
			islandGroup.add(stake);
			const ripple = new Mesh(fishRippleGeo, fishRippleMat);
			ripple.position.set(spot.waterX, .05, spot.waterZ);
			islandGroup.add(ripple);
			const fishA = new Mesh(stackFishGeo, fishMat);
			fishA.position.set(spot.waterX + .4, .02, spot.waterZ);
			fishA.scale.setScalar(1.1);
			const fishB = new Mesh(stackFishGeo, fishMat);
			fishB.position.set(spot.waterX - .4, -.02, spot.waterZ + .3);
			fishB.scale.setScalar(.88);
			islandGroup.add(fishA, fishB);
			fishingVisuals.set(spot.id, {
				fishA,
				fishB,
				ripple,
				waterX: spot.waterX,
				waterZ: spot.waterZ
			});
		}
		const bushLeafMat = new MeshStandardMaterial({
			color: CONFIG.COLORS.BUSH_LEAF,
			roughness: .84,
			metalness: .02,
			vertexColors: true
		});
		const bushTopMat = new MeshStandardMaterial({
			color: CONFIG.COLORS.PALM_FROND,
			roughness: .82,
			metalness: .02,
			vertexColors: true
		});
		const berryMat = new MeshStandardMaterial({
			color: CONFIG.COLORS.BERRY_RED,
			roughness: .24,
			metalness: .05
		});
		const bushGeo = buildSculptedBoulderGeometry(.48, 2.5);
		const berryGeo = new SphereGeometry(.11, 8, 8);
		islandDisposables.push(bushLeafMat, bushTopMat, berryMat, bushGeo, berryGeo);
		for (const bush of world.props.filter((p) => p.kind === "bush")) {
			const group = new Group();
			group.position.set(bush.x, bush.y - .1, bush.z);
			group.rotation.y = bush.rotationY;
			group.scale.setScalar(bush.scale);
			const shadow = new Mesh(propShadowGeo, shadowDiscMat);
			shadow.scale.setScalar(.86);
			shadow.position.y = .05;
			group.add(shadow);
			const puffOffsets = [
				{
					x: 0,
					y: .44,
					z: 0,
					s: 1.05,
					m: bushTopMat
				},
				{
					x: -.32,
					y: .3,
					z: .18,
					s: .78,
					m: bushLeafMat
				},
				{
					x: .34,
					y: .32,
					z: .12,
					s: .76,
					m: bushLeafMat
				},
				{
					x: .05,
					y: .34,
					z: -.32,
					s: .8,
					m: bushLeafMat
				}
			];
			for (const puff of puffOffsets) {
				const mesh = new Mesh(bushGeo, puff.m);
				mesh.position.set(puff.x, puff.y, puff.z);
				mesh.scale.setScalar(puff.s);
				mesh.castShadow = true;
				mesh.receiveShadow = true;
				group.add(mesh);
			}
			const berryOffsets = [
				[
					.18,
					.56,
					.4
				],
				[
					-.22,
					.48,
					.44
				],
				[
					.42,
					.38,
					.28
				],
				[
					-.38,
					.35,
					-.05
				],
				[
					.08,
					.72,
					.15
				]
			];
			const berries = [];
			for (const [bx, by, bz] of berryOffsets) {
				const berry = new Mesh(berryGeo, berryMat);
				berry.position.set(bx, by, bz);
				group.add(berry);
				berries.push(berry);
			}
			islandGroup.add(group);
			bushNodeVisuals.set(bush.id, {
				group,
				berries,
				baseScale: bush.scale
			});
		}
		const dummy = new Object3D();
		const floraRng = createSeededRandom(`${world.seed}-dense-flora`);
		const isClearOfStructures = (fx, fz) => {
			if (Math.hypot(fx - CONFIG.ISLAND.CAMPFIRE.CX, fz - CONFIG.ISLAND.CAMPFIRE.CZ) < 3.4) return false;
			for (const pad of world.buildPads) if (Math.hypot(fx - pad.x, fz - pad.z) < 2.2) return false;
			if (Math.hypot(fx - CONFIG.ISLAND.RUINS.CX, fz - CONFIG.ISLAND.RUINS.CZ) < 11.5) return false;
			if (Math.hypot(fx - CONFIG.ISLAND.SPRING.CX, fz - CONFIG.ISLAND.SPRING.CZ) < 5.6) return false;
			if (Math.hypot(fx - CONFIG.ISLAND.VOLCANO.CX, fz - CONFIG.ISLAND.VOLCANO.CZ) < 14) return false;
			if (Math.hypot(fx - CONFIG.ISLAND.SHIPWRECK.HULL_CX, fz - CONFIG.ISLAND.SHIPWRECK.HULL_CZ) < 4.5) return false;
			return true;
		};
		const fernGeo = buildFernTuftGeometry();
		const fernMat = new MeshStandardMaterial({
			color: 5093444,
			roughness: .85,
			metalness: .02,
			side: 2,
			vertexColors: true
		});
		const fernMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.FERN_TUFT_COUNT; i += 1) {
			const phi = floraRng() * Math.PI * 2;
			const rad = Math.sqrt(floraRng());
			const fx = Math.cos(phi) * 80 * rad;
			const fz = Math.sin(phi) * 66 * rad;
			const fy = groundHeightAt(fx, fz, world);
			if (fy < 1.3 || fy > 4.4 || !isClearOfStructures(fx, fz)) continue;
			dummy.position.set(fx, fy - .04, fz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .85);
			dummy.updateMatrix();
			fernMatrices.push(dummy.matrix.clone());
		}
		if (fernMatrices.length > 0) {
			const fernInst = new InstancedMesh(fernGeo, fernMat, fernMatrices.length);
			fernMatrices.forEach((m, idx) => fernInst.setMatrixAt(idx, m));
			fernInst.instanceMatrix.needsUpdate = true;
			fernInst.computeBoundingSphere();
			islandGroup.add(fernInst);
		}
		islandDisposables.push(fernMat, fernGeo);
		const grassGeo = buildGrassClumpGeometry();
		const grassMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .84,
			metalness: .02,
			side: 2,
			vertexColors: true
		});
		applyWindSway(grassMat, 0, 1);
		const grassMatrices = [];
		const grassColors = [];
		const grassPalette = [
			new Color(0x9ff08a),
			new Color(0xb4f584),
			new Color(8969348),
			new Color(0xa6ea96)
		];
		for (let i = 0; i < CONFIG.PROPS.GRASS_TUFT_COUNT; i += 1) {
			const phi = floraRng() * Math.PI * 2;
			const rad = Math.sqrt(floraRng());
			const gx = Math.cos(phi) * 84 * rad;
			const gz = Math.sin(phi) * 70 * rad;
			const gy = groundHeightAt(gx, gz, world);
			if (gy < 1.2 || gy > 4.6 || !isClearOfStructures(gx, gz)) continue;
			dummy.position.set(gx, gy - .04, gz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.82 + floraRng() * .88);
			dummy.updateMatrix();
			grassMatrices.push(dummy.matrix.clone());
			grassColors.push(grassPalette[i % grassPalette.length]);
		}
		if (grassMatrices.length > 0) {
			const grassInst = new InstancedMesh(grassGeo, grassMat, grassMatrices.length);
			grassMatrices.forEach((m, idx) => {
				grassInst.setMatrixAt(idx, m);
				grassInst.setColorAt(idx, grassColors[idx]);
			});
			grassInst.instanceMatrix.needsUpdate = true;
			if (grassInst.instanceColor) grassInst.instanceColor.needsUpdate = true;
			grassInst.computeBoundingSphere();
			islandGroup.add(grassInst);
		}
		islandDisposables.push(grassMat, grassGeo);
		const cloverGeo = buildCloverPatchGeometry();
		const cloverMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .82,
			metalness: .02,
			side: 2,
			vertexColors: true
		});
		const cloverMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.CLOVER_PATCH_COUNT; i += 1) {
			const phi = floraRng() * Math.PI * 2;
			const rad = Math.sqrt(floraRng());
			const cx = Math.cos(phi) * 78 * rad;
			const cz = Math.sin(phi) * 64 * rad;
			const cy = groundHeightAt(cx, cz, world);
			if (cy < 1.35 || cy > 4.2 || !isClearOfStructures(cx, cz)) continue;
			dummy.position.set(cx, cy - .02, cz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.9 + floraRng() * .9);
			dummy.updateMatrix();
			cloverMatrices.push(dummy.matrix.clone());
		}
		if (cloverMatrices.length > 0) {
			const cloverInst = new InstancedMesh(cloverGeo, cloverMat, cloverMatrices.length);
			cloverMatrices.forEach((m, idx) => cloverInst.setMatrixAt(idx, m));
			cloverInst.instanceMatrix.needsUpdate = true;
			cloverInst.computeBoundingSphere();
			islandGroup.add(cloverInst);
		}
		islandDisposables.push(cloverMat, cloverGeo);
		const plumeGeo = buildSavannaPlumeGrassGeometry();
		const plumeMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .8,
			metalness: .02,
			side: 2,
			vertexColors: true
		});
		applyWindSway(plumeMat, 0, 1.35);
		const plumeMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.PLUME_GRASS_COUNT; i += 1) {
			const phi = floraRng() * Math.PI * 2;
			const rad = .28 + floraRng() * .65;
			const px = Math.cos(phi) * 82 * rad;
			const pz = Math.sin(phi) * 68 * rad;
			const py = groundHeightAt(px, pz, world);
			if (py < 1.1 || py > 4.5 || !isClearOfStructures(px, pz)) continue;
			dummy.position.set(px, py - .04, pz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .7);
			dummy.updateMatrix();
			plumeMatrices.push(dummy.matrix.clone());
		}
		if (plumeMatrices.length > 0) {
			const plumeInst = new InstancedMesh(plumeGeo, plumeMat, plumeMatrices.length);
			plumeMatrices.forEach((m, idx) => plumeInst.setMatrixAt(idx, m));
			plumeInst.instanceMatrix.needsUpdate = true;
			plumeInst.computeBoundingSphere();
			islandGroup.add(plumeInst);
		}
		islandDisposables.push(plumeMat, plumeGeo);
		const flowerGeo = buildWildflowerGeometry();
		const flowerMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .72,
			metalness: .02,
			side: 2,
			vertexColors: true
		});
		applyWindSway(flowerMat, 0, 1);
		const flowerPalette = [
			new Color(0xff6b8b),
			new Color(0xffd447),
			new Color(0xfff5e8),
			new Color(0xc58aff),
			new Color(0xff8e42)
		];
		const flowerMatrices = [];
		const flowerColors = [];
		for (let i = 0; i < CONFIG.PROPS.FLOWER_COUNT; i += 1) {
			const phi = floraRng() * Math.PI * 2;
			const rad = Math.sqrt(floraRng());
			const fx = Math.cos(phi) * 80 * rad;
			const fz = Math.sin(phi) * 66 * rad;
			const fy = groundHeightAt(fx, fz, world);
			if (fy < 1.3 || fy > 4.3 || !isClearOfStructures(fx, fz)) continue;
			dummy.position.set(fx, fy - .03, fz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .7);
			dummy.updateMatrix();
			flowerMatrices.push(dummy.matrix.clone());
			flowerColors.push(flowerPalette[i % flowerPalette.length]);
		}
		if (flowerMatrices.length > 0) {
			const flowerInst = new InstancedMesh(flowerGeo, flowerMat, flowerMatrices.length);
			flowerMatrices.forEach((m, idx) => {
				flowerInst.setMatrixAt(idx, m);
				flowerInst.setColorAt(idx, flowerColors[idx]);
			});
			flowerInst.instanceMatrix.needsUpdate = true;
			if (flowerInst.instanceColor) flowerInst.instanceColor.needsUpdate = true;
			flowerInst.computeBoundingSphere();
			islandGroup.add(flowerInst);
		}
		islandDisposables.push(flowerMat, flowerGeo);
		const hibiscusGeo = buildTropicalHibiscusGeometry();
		const hibiscusMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .65,
			metalness: .02,
			side: 2,
			vertexColors: true
		});
		applyWindSway(hibiscusMat, 0, 1);
		const hibiscusPalette = [
			new Color(0xff3864),
			new Color(0xff729f),
			new Color(0xff9f2e),
			new Color(0xff4d4d)
		];
		const hibiscusMatrices = [];
		const hibiscusColors = [];
		for (let i = 0; i < CONFIG.PROPS.HIBISCUS_FLOWER_COUNT; i += 1) {
			const phi = floraRng() * Math.PI * 2;
			const rad = Math.sqrt(floraRng());
			const hx = Math.cos(phi) * 76 * rad;
			const hz = Math.sin(phi) * 62 * rad;
			const hy = groundHeightAt(hx, hz, world);
			if (hy < 1.2 || hy > 3.9 || !isClearOfStructures(hx, hz)) continue;
			dummy.position.set(hx, hy - .03, hz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.9 + floraRng() * .65);
			dummy.updateMatrix();
			hibiscusMatrices.push(dummy.matrix.clone());
			hibiscusColors.push(hibiscusPalette[i % hibiscusPalette.length]);
		}
		if (hibiscusMatrices.length > 0) {
			const hibInst = new InstancedMesh(hibiscusGeo, hibiscusMat, hibiscusMatrices.length);
			hibiscusMatrices.forEach((m, idx) => {
				hibInst.setMatrixAt(idx, m);
				hibInst.setColorAt(idx, hibiscusColors[idx]);
			});
			hibInst.instanceMatrix.needsUpdate = true;
			if (hibInst.instanceColor) hibInst.instanceColor.needsUpdate = true;
			hibInst.computeBoundingSphere();
			islandGroup.add(hibInst);
		}
		islandDisposables.push(hibiscusMat, hibiscusGeo);
		const bellGeo = buildBellflowerSpikeGeometry();
		const bellMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .68,
			metalness: .02,
			side: 2,
			vertexColors: true
		});
		applyWindSway(bellMat, 0, 1.15);
		const bellPalette = [
			new Color(0x9d7eff),
			new Color(6538751),
			new Color(0xf49eff),
			new Color(0xfff1a8)
		];
		const bellMatrices = [];
		const bellColors = [];
		for (let i = 0; i < CONFIG.PROPS.BELLFLOWER_COUNT; i += 1) {
			const phi = floraRng() * Math.PI * 2;
			const rad = Math.sqrt(floraRng());
			const bx = Math.cos(phi) * 78 * rad;
			const bz = Math.sin(phi) * 64 * rad;
			const by = groundHeightAt(bx, bz, world);
			if (by < 1.35 || by > 4.4 || !isClearOfStructures(bx, bz)) continue;
			dummy.position.set(bx, by - .03, bz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .7);
			dummy.updateMatrix();
			bellMatrices.push(dummy.matrix.clone());
			bellColors.push(bellPalette[i % bellPalette.length]);
		}
		if (bellMatrices.length > 0) {
			const bellInst = new InstancedMesh(bellGeo, bellMat, bellMatrices.length);
			bellMatrices.forEach((m, idx) => {
				bellInst.setMatrixAt(idx, m);
				bellInst.setColorAt(idx, bellColors[idx]);
			});
			bellInst.instanceMatrix.needsUpdate = true;
			if (bellInst.instanceColor) bellInst.instanceColor.needsUpdate = true;
			bellInst.computeBoundingSphere();
			islandGroup.add(bellInst);
		}
		islandDisposables.push(bellMat, bellGeo);
		const sporeBloomGeo = buildSporeBloomGeometry();
		const sporeBloomMat = new MeshStandardMaterial({
			color: 0xffffff,
			emissive: 2536652,
			emissiveIntensity: .42,
			roughness: .55,
			side: 2,
			vertexColors: true
		});
		const sporeMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.SPORE_BLOOM_COUNT; i += 1) {
			const a = floraRng() * Math.PI * 2;
			const r = Math.sqrt(floraRng()) * CONFIG.ISLAND.MUSHROOM.RADIUS * 1.15;
			const sx = CONFIG.ISLAND.MUSHROOM.CX + Math.cos(a) * r;
			const sz = CONFIG.ISLAND.MUSHROOM.CZ + Math.sin(a) * r;
			const sy = groundHeightAt(sx, sz, world);
			if (sy < 1.1 || sy > 3.8) continue;
			dummy.position.set(sx, sy - .02, sz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.9 + floraRng() * .75);
			dummy.updateMatrix();
			sporeMatrices.push(dummy.matrix.clone());
		}
		if (sporeMatrices.length > 0) {
			const sporeInst = new InstancedMesh(sporeBloomGeo, sporeBloomMat, sporeMatrices.length);
			sporeMatrices.forEach((m, idx) => sporeInst.setMatrixAt(idx, m));
			sporeInst.instanceMatrix.needsUpdate = true;
			sporeInst.computeBoundingSphere();
			islandGroup.add(sporeInst);
		}
		islandDisposables.push(sporeBloomMat, sporeBloomGeo);
		const lotusGeo = buildLotusBloomGeometry();
		const lotusMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .48,
			metalness: .02,
			side: 2,
			vertexColors: true
		});
		const lotusMatrices = [];
		const springSurfY = groundHeightAt(CONFIG.ISLAND.SPRING.CX, CONFIG.ISLAND.SPRING.CZ, world) + .52;
		for (let i = 0; i < CONFIG.PROPS.LOTUS_COUNT; i += 1) {
			if (i < 12) {
				const a = i / 12 * Math.PI * 2 + floraRng() * .3;
				const r = 1.4 + floraRng() * 2.5;
				dummy.position.set(CONFIG.ISLAND.SPRING.CX + Math.cos(a) * r, springSurfY, CONFIG.ISLAND.SPRING.CZ + Math.sin(a) * r);
			} else {
				const a = floraRng() * Math.PI * 2;
				const lx = Math.cos(a) * (CONFIG.WORLD.ISLAND_RX * .94);
				const lz = Math.sin(a) * (CONFIG.WORLD.ISLAND_RZ * .94);
				const ly = groundHeightAt(lx, lz, world);
				if (ly > -.25 || ly < -1.1) continue;
				dummy.position.set(lx, .04, lz);
			}
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .45);
			dummy.updateMatrix();
			lotusMatrices.push(dummy.matrix.clone());
		}
		if (lotusMatrices.length > 0) {
			const lotusInst = new InstancedMesh(lotusGeo, lotusMat, lotusMatrices.length);
			lotusMatrices.forEach((m, idx) => lotusInst.setMatrixAt(idx, m));
			lotusInst.instanceMatrix.needsUpdate = true;
			lotusInst.computeBoundingSphere();
			islandGroup.add(lotusInst);
		}
		islandDisposables.push(lotusMat, lotusGeo);
		const monsteraGeo = buildMonsteraPlantGeometry();
		const monsteraMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .74,
			side: 2,
			vertexColors: true
		});
		applySeasonAndWind(monsteraMat, "foliage", .08, .26);
		const monsteraMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.MONSTERA_COUNT; i += 1) {
			const a = floraRng() * Math.PI * 2;
			const r = (.1 + Math.sqrt(floraRng()) * .72) * CONFIG.WORLD.ISLAND_RX;
			const mx = Math.cos(a) * r;
			const mz = Math.sin(a) * (r * (CONFIG.WORLD.ISLAND_RZ / CONFIG.WORLD.ISLAND_RX));
			const my = groundHeightAt(mx, mz, world);
			if (my < .72 || my > 4.2) continue;
			dummy.position.set(mx, my - .04, mz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.8 + floraRng() * .65);
			dummy.updateMatrix();
			monsteraMatrices.push(dummy.matrix.clone());
		}
		if (monsteraMatrices.length > 0) {
			const mInst = new InstancedMesh(monsteraGeo, monsteraMat, monsteraMatrices.length);
			monsteraMatrices.forEach((m, idx) => mInst.setMatrixAt(idx, m));
			mInst.instanceMatrix.needsUpdate = true;
			mInst.computeBoundingSphere();
			islandGroup.add(mInst);
		}
		islandDisposables.push(monsteraMat, monsteraGeo);
		const agaveGeo = buildAgaveSucculentGeometry();
		const agaveMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .62,
			vertexColors: true
		});
		const agaveMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.AGAVE_COUNT; i += 1) {
			const a = floraRng() * Math.PI * 2;
			const r = (.64 + floraRng() * .28) * CONFIG.WORLD.ISLAND_RX;
			const ax = Math.cos(a) * r;
			const az = Math.sin(a) * (r * (CONFIG.WORLD.ISLAND_RZ / CONFIG.WORLD.ISLAND_RX));
			const ay = groundHeightAt(ax, az, world);
			if (ay < .35 || ay > 4.5) continue;
			dummy.position.set(ax, ay - .04, az);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.75 + floraRng() * .65);
			dummy.updateMatrix();
			agaveMatrices.push(dummy.matrix.clone());
		}
		if (agaveMatrices.length > 0) {
			const agInst = new InstancedMesh(agaveGeo, agaveMat, agaveMatrices.length);
			agaveMatrices.forEach((m, idx) => agInst.setMatrixAt(idx, m));
			agInst.instanceMatrix.needsUpdate = true;
			agInst.computeBoundingSphere();
			islandGroup.add(agInst);
		}
		islandDisposables.push(agaveMat, agaveGeo);
		const orchidGeo = buildOrchidBloomGeometry();
		const orchidMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .45,
			side: 2,
			vertexColors: true
		});
		applySeasonAndWind(orchidMat, "foliage", .08, .2);
		const orchidMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.ORCHID_COUNT; i += 1) {
			const a = floraRng() * Math.PI * 2;
			const r = (.12 + Math.sqrt(floraRng()) * .68) * CONFIG.WORLD.ISLAND_RX;
			const ox = Math.cos(a) * r;
			const oz = Math.sin(a) * (r * (CONFIG.WORLD.ISLAND_RZ / CONFIG.WORLD.ISLAND_RX));
			const oy = groundHeightAt(ox, oz, world);
			if (oy < .78 || oy > 4.1) continue;
			dummy.position.set(ox, oy - .03, oz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .65);
			dummy.updateMatrix();
			orchidMatrices.push(dummy.matrix.clone());
		}
		if (orchidMatrices.length > 0) {
			const orInst = new InstancedMesh(orchidGeo, orchidMat, orchidMatrices.length);
			orchidMatrices.forEach((m, idx) => orInst.setMatrixAt(idx, m));
			orInst.instanceMatrix.needsUpdate = true;
			orInst.computeBoundingSphere();
			islandGroup.add(orInst);
		}
		islandDisposables.push(orchidMat, orchidGeo);
		const nightBloomGeo = buildNightBloomGeometry();
		const nightBloomMat = new MeshStandardMaterial({
			color: 0xffffff,
			emissive: 3900150,
			emissiveIntensity: .55,
			roughness: .4,
			side: 2,
			vertexColors: true
		});
		const nightBloomMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.NIGHT_BLOOM_COUNT; i += 1) {
			const a = floraRng() * Math.PI * 2;
			let nx = 0;
			let nz = 0;
			if (i % 3 === 0) {
				const r = 3 + floraRng() * CONFIG.ISLAND.MUSHROOM.RADIUS * 1.15;
				nx = CONFIG.ISLAND.MUSHROOM.CX + Math.cos(a) * r;
				nz = CONFIG.ISLAND.MUSHROOM.CZ + Math.sin(a) * r;
			} else if (i % 3 === 1) {
				const r = 3 + floraRng() * 16;
				nx = CONFIG.ISLAND.RUINS.CX + Math.cos(a) * r;
				nz = CONFIG.ISLAND.RUINS.CZ + Math.sin(a) * r;
			} else {
				const r = (.2 + Math.sqrt(floraRng()) * .65) * CONFIG.WORLD.ISLAND_RX;
				nx = Math.cos(a) * r;
				nz = Math.sin(a) * (r * (CONFIG.WORLD.ISLAND_RZ / CONFIG.WORLD.ISLAND_RX));
			}
			const ny = groundHeightAt(nx, nz, world);
			if (ny < .9 || ny > 4.2) continue;
			dummy.position.set(nx, ny - .03, nz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .6);
			dummy.updateMatrix();
			nightBloomMatrices.push(dummy.matrix.clone());
		}
		if (nightBloomMatrices.length > 0) {
			const nbInst = new InstancedMesh(nightBloomGeo, nightBloomMat, nightBloomMatrices.length);
			nightBloomMatrices.forEach((m, idx) => nbInst.setMatrixAt(idx, m));
			nbInst.instanceMatrix.needsUpdate = true;
			nbInst.computeBoundingSphere();
			islandGroup.add(nbInst);
		}
		islandDisposables.push(nightBloomMat, nightBloomGeo);
		const reedGeo = buildCoastalReedGeometry();
		const reedMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .85,
			vertexColors: true
		});
		const reedMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.REED_COUNT; i += 1) {
			let rx = 0;
			let rz = 0;
			if (i < 34) {
				const a = floraRng() * Math.PI * 2;
				const r = 4.6 + floraRng() * 2.2;
				rx = CONFIG.ISLAND.SPRING.CX + Math.cos(a) * r;
				rz = CONFIG.ISLAND.SPRING.CZ + Math.sin(a) * r;
			} else {
				const a = floraRng() * Math.PI * 2;
				const r = .78 + floraRng() * .16;
				rx = Math.cos(a) * CONFIG.WORLD.ISLAND_RX * r;
				rz = Math.sin(a) * CONFIG.WORLD.ISLAND_RZ * r;
			}
			const ry = groundHeightAt(rx, rz, world);
			if (ry < .08 || ry > 2.4) continue;
			dummy.position.set(rx, ry - .06, rz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .55);
			dummy.updateMatrix();
			reedMatrices.push(dummy.matrix.clone());
		}
		if (reedMatrices.length > 0) {
			const reedInst = new InstancedMesh(reedGeo, reedMat, reedMatrices.length);
			reedMatrices.forEach((m, idx) => reedInst.setMatrixAt(idx, m));
			reedInst.instanceMatrix.needsUpdate = true;
			reedInst.computeBoundingSphere();
			islandGroup.add(reedInst);
		}
		islandDisposables.push(reedMat, reedGeo);
		const miniMushGeo = buildTinyMushroomGeometry();
		const miniMushMat = new MeshStandardMaterial({
			color: 0xffffff,
			emissive: 2267576,
			emissiveIntensity: .35,
			roughness: .5,
			vertexColors: true
		});
		const miniMushMatrices = [];
		for (let i = 0; i < 140; i += 1) {
			const a = floraRng() * Math.PI * 2;
			const r = Math.sqrt(floraRng()) * CONFIG.ISLAND.MUSHROOM.RADIUS * 1.15;
			const mx = CONFIG.ISLAND.MUSHROOM.CX + Math.cos(a) * r;
			const mz = CONFIG.ISLAND.MUSHROOM.CZ + Math.sin(a) * r;
			const my = groundHeightAt(mx, mz, world);
			if (my < 1.2 || my > 3.6) continue;
			dummy.position.set(mx, my - .03, mz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .85);
			dummy.updateMatrix();
			miniMushMatrices.push(dummy.matrix.clone());
		}
		if (miniMushMatrices.length > 0) {
			const mmInst = new InstancedMesh(miniMushGeo, miniMushMat, miniMushMatrices.length);
			miniMushMatrices.forEach((m, idx) => mmInst.setMatrixAt(idx, m));
			mmInst.instanceMatrix.needsUpdate = true;
			mmInst.computeBoundingSphere();
			islandGroup.add(mmInst);
		}
		islandDisposables.push(miniMushMat, miniMushGeo);
		const pebbleGeo = buildSculptedBoulderGeometry(.18, 9.2);
		pebbleGeo.scale(1.25, .58, 1);
		const pebbleMat = new MeshStandardMaterial({
			color: 0x9aa4b0,
			roughness: .88,
			vertexColors: true
		});
		activePebbleMat = pebbleMat;
		const pebbleMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.PEBBLE_COUNT; i += 1) {
			const a = floraRng() * Math.PI * 2;
			const r = .72 + floraRng() * .24;
			const px = Math.cos(a) * CONFIG.WORLD.ISLAND_RX * r;
			const pz = Math.sin(a) * CONFIG.WORLD.ISLAND_RZ * r;
			const py = groundHeightAt(px, pz, world);
			if (py < .02 || py > 1.3) continue;
			dummy.position.set(px, py - .03, pz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.75 + floraRng() * .9);
			dummy.updateMatrix();
			pebbleMatrices.push(dummy.matrix.clone());
		}
		if (pebbleMatrices.length > 0) {
			const pebInst = new InstancedMesh(pebbleGeo, pebbleMat, pebbleMatrices.length);
			pebbleMatrices.forEach((m, idx) => pebInst.setMatrixAt(idx, m));
			pebInst.instanceMatrix.needsUpdate = true;
			pebInst.computeBoundingSphere();
			islandGroup.add(pebInst);
		}
		islandDisposables.push(pebbleMat, pebbleGeo);
		const driftwoodGeo = buildDriftwoodLogGeometry(1.5);
		const driftwoodMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .85,
			metalness: .02,
			vertexColors: true
		});
		const driftwoodMatrices = [];
		for (let i = 0; i < CONFIG.PROPS.DRIFTWOOD_COUNT; i += 1) {
			const a = floraRng() * Math.PI * 2;
			const r = .76 + floraRng() * .19;
			const dx = Math.cos(a) * CONFIG.WORLD.ISLAND_RX * r;
			const dz = Math.sin(a) * CONFIG.WORLD.ISLAND_RZ * r;
			const dy = groundHeightAt(dx, dz, world);
			if (dy < .1 || dy > 1.05 || !isClearOfStructures(dx, dz)) continue;
			dummy.position.set(dx, dy - .02, dz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.85 + floraRng() * .55);
			dummy.updateMatrix();
			driftwoodMatrices.push(dummy.matrix.clone());
		}
		if (driftwoodMatrices.length > 0) {
			const dwInst = new InstancedMesh(driftwoodGeo, driftwoodMat, driftwoodMatrices.length);
			driftwoodMatrices.forEach((m, idx) => dwInst.setMatrixAt(idx, m));
			dwInst.instanceMatrix.needsUpdate = true;
			dwInst.computeBoundingSphere();
			islandGroup.add(dwInst);
		}
		islandDisposables.push(driftwoodGeo, driftwoodMat);
		const starfishGeo = buildBeachStarfishGeometry();
		const starfishMat = new MeshStandardMaterial({
			color: 0xffffff,
			roughness: .48,
			metalness: .04
		});
		const starfishPalette = [
			new Color(0xff7256),
			new Color(0xff9f3f),
			new Color(0xff5978),
			new Color(0xffc84a)
		];
		const starfishMatrices = [];
		const starfishColors = [];
		for (let i = 0; i < CONFIG.PROPS.STARFISH_PROP_COUNT; i += 1) {
			const a = floraRng() * Math.PI * 2;
			const r = .79 + floraRng() * .18;
			const sx = Math.cos(a) * CONFIG.WORLD.ISLAND_RX * r;
			const sz = Math.sin(a) * CONFIG.WORLD.ISLAND_RZ * r;
			const sy = groundHeightAt(sx, sz, world);
			if (sy < .05 || sy > .78) continue;
			dummy.position.set(sx, sy + .015, sz);
			dummy.rotation.set(0, floraRng() * Math.PI * 2, 0);
			dummy.scale.setScalar(.75 + floraRng() * .55);
			dummy.updateMatrix();
			starfishMatrices.push(dummy.matrix.clone());
			starfishColors.push(starfishPalette[i % starfishPalette.length]);
		}
		if (starfishMatrices.length > 0) {
			const sfInst = new InstancedMesh(starfishGeo, starfishMat, starfishMatrices.length);
			starfishMatrices.forEach((m, idx) => {
				sfInst.setMatrixAt(idx, m);
				sfInst.setColorAt(idx, starfishColors[idx]);
			});
			sfInst.instanceMatrix.needsUpdate = true;
			if (sfInst.instanceColor) sfInst.instanceColor.needsUpdate = true;
			sfInst.computeBoundingSphere();
			islandGroup.add(sfInst);
		}
		islandDisposables.push(starfishGeo, starfishMat);
		for (const actor of survivalState.wildlife.actors) {
			const spec = getAnimalSpecies(actor.speciesId);
			if (!spec) continue;
			const rig = buildSculptedAnimalRig(spec, animalGeoLib, shadowDiscMat);
			rig.group.position.set(actor.x, actor.y, actor.z);
			rig.group.rotation.y = actor.yaw;
			rig.group.visible = actor.visible;
			islandGroup.add(rig.group);
			animalRigBindings.set(actor.id, rig);
		}
	};
	let compassPinMode = "auto";
	let compassEmitTimer = 0;
	let lastCompassSignature = "";
	const emitCompass = (force = false) => {
		if (!callbacks.onCompassUpdate) return;
		const boatPad = worldData.buildPads.find((p) => p.id === "boat");
		const southFishing = worldData.fishingSpots[0];
		const snap = computeCompassSnapshot({
			playerX: playerState.x,
			playerZ: playerState.z,
			playerYaw: playerState.yaw,
			pinMode: compassPinMode,
			boatX: boatPad?.x,
			boatZ: boatPad?.z,
			fishingX: southFishing?.x,
			fishingZ: southFishing?.z,
			isNight: survivalState.isNight,
			nearCampfire: survivalState.nearCampfire,
			energy: survivalState.energy,
			fireLevel: survivalState.fireLevel,
			playerLevel: survivalState.playerLevel,
			boatBuilt: survivalState.buildings.boat,
			bonesFound: survivalState.inspectedBones.length,
			bonesTotal: survivalState.ancientBoneSites.length,
			templeRelicClaimed: survivalState.templeRelicClaimed
		});
		const sig = `${snap.headingDeg}|${snap.pinMode}|${snap.activeTarget.id}:${snap.activeTarget.bearingDeg}:${snap.activeTarget.distanceM}`;
		if (!force && sig === lastCompassSignature) return;
		lastCompassSignature = sig;
		callbacks.onCompassUpdate(snap);
	};
	const emitHud = (biome = currentBiome) => {
		callbacks.onHudUpdate(getSurvivalHudView(survivalState, biome));
		emitCompass(true);
	};
	const resetPlayerToSpawn = () => {
		const biomeParam = (typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null)?.get("biome");
		let sx = CONFIG.WORLD.SPAWN_X;
		let sz = CONFIG.WORLD.SPAWN_Z;
		if (biomeParam === "ruins") {
			sx = CONFIG.ISLAND.RUINS.CX + 3.2;
			sz = CONFIG.ISLAND.RUINS.CZ + 3;
		} else if (biomeParam === "volcano") {
			sx = CONFIG.ISLAND.VOLCANO.CX - 7.5;
			sz = CONFIG.ISLAND.VOLCANO.CZ + 5.5;
		} else if (biomeParam === "mushroom") {
			sx = CONFIG.ISLAND.MUSHROOM.CX + 2.5;
			sz = CONFIG.ISLAND.MUSHROOM.CZ - 2.5;
		} else if (biomeParam === "shipwreck") {
			sx = CONFIG.ISLAND.SHIPWRECK.CX - 1.5;
			sz = CONFIG.ISLAND.SHIPWRECK.CZ - 2;
		} else if (biomeParam === "spring") {
			sx = CONFIG.ISLAND.SPRING.CX + 2.2;
			sz = CONFIG.ISLAND.SPRING.CZ + 6.2;
		} else if (biomeParam === "fishing" && worldData.fishingSpots.length > 0) {
			sx = worldData.fishingSpots[0].x;
			sz = worldData.fishingSpots[0].z;
		} else if (biomeParam === "banana") {
			const bt = worldData.props.find((p) => p.kind === "banana");
			if (bt) {
				sx = bt.x - 1.4;
				sz = bt.z + 1.2;
			}
		} else if (biomeParam === "beach") {
			sx = -28;
			sz = 58;
			for (let a = 0; a < 24; a += 1) {
				const ang = .55 + a * .22;
				const tx = Math.cos(ang) * CONFIG.WORLD.ISLAND_RX * .84;
				const tz = Math.sin(ang) * CONFIG.WORLD.ISLAND_RZ * .84;
				const hy = groundHeightAt(tx, tz, worldData);
				if (hy >= .3 && hy <= .85) {
					sx = tx;
					sz = tz;
					break;
				}
			}
		}
		playerState.x = sx;
		playerState.z = sz;
		playerState.y = groundHeightAt(playerState.x, playerState.z, worldData);
		playerState.yaw = 0;
		playerState.walkPhase = 0;
		currentBiome = detectBiomeAt(playerState.x, playerState.z, worldData);
		survivor.root.position.set(playerState.x, playerState.y, playerState.z);
		survivor.root.rotation.y = 0;
		survivor.axeMesh.visible = false;
		survivor.spearMesh.visible = false;
		survivor.fireSpearMesh.visible = false;
		survivor.bowMesh.visible = false;
		survivor.hammerMesh.visible = false;
		survivor.rodGroup.visible = false;
		bobberMesh.visible = false;
		fishingLine.visible = false;
		endingBoatGroup.visible = false;
		actorHitFlash.clear();
		combatLungeTimer = 0;
		templeDoorAnim = 0;
		hammerWaveAge = -1;
		hammerRingMesh.visible = false;
		lightningFlash = 0;
		tsunamiWaveGroup.visible = false;
		dotDamageAccum = 0;
		dotDamageFxTimer = 0;
		for (const lpm of lavaPoolMeshes) lpm.mesh.visible = false;
		for (const hv of hazardVisPool) {
			hv.ring.visible = false;
			hv.disc.visible = false;
			hv.proj.visible = false;
		}
		for (const p of arrowPool) {
			p.active = false;
			p.mesh.visible = false;
		}
		for (const bp of boltPool) {
			bp.active = false;
			bp.mesh.visible = false;
		}
		for (const ep of eventProjPool) {
			ep.active = false;
			ep.mesh.visible = false;
		}
		for (const cs of clawSlashPool) {
			cs.active = false;
			cs.mesh.visible = false;
		}
		for (const treeBind of treeNodeVisuals.values()) {
			treeBind.wobble = 0;
			treeBind.dirty = true;
		}
		for (const pVis of buildPadVisuals.values()) {
			pVis.padGroup.visible = true;
			pVis.builtGroup.visible = false;
			pVis.visualProgress = 0;
			pVis.pieceSoundCooldown = 0;
			for (const pc of pVis.pieces) {
				pc.locked = false;
				pc.mesh.visible = false;
			}
		}
		camLookAt.set(playerState.x, playerState.y + CONFIG.CAMERA.LOOK_HEIGHT, playerState.z);
		harvestRingMesh.visible = false;
		focusRingMesh.visible = false;
	};
	const loadSeedWorld = (seed) => {
		currentSeed = seed;
		worldData = generateIslandWorld(seed);
		const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
		const timeParam = params?.get("time");
		survivalState = createSurvivalState(worldData, timeParam === "night" ? .88 : timeParam === "dusk" ? .72 : timeParam === "dawn" ? .22 : .38);
		setWildlifeDifficulty(survivalState, currentWildlifeDifficulty);
		const weatherParam = params?.get("weather");
		if (weatherParam === "rain" || weatherParam === "storm" || weatherParam === "fog" || weatherParam === "clear") {
			survivalState.weather = weatherParam;
			survivalState.weatherTimer = 30;
			if (weatherParam === "rain" || weatherParam === "storm") survivalState.groundWetness = .92;
		}
		const eventParam = params?.get("event");
		if (eventParam === "low_tide" || eventParam === "tsunami" || eventParam === "volcano_eruption" || eventParam === "meteor_shower" || eventParam === "fish_frenzy" || eventParam === "autumn_breeze" || eventParam === "winter_frost" || eventParam === "earthquake" || eventParam === "lightning_storm" || eventParam === "cyclone" || eventParam === "blood_moon" || eventParam === "solar_flare") {
			triggerWorldEvent(survivalState, eventParam, true);
			if (eventParam === "low_tide") survivalState.seaLevelOffset = CONFIG.SURVIVAL.WORLD_EVENTS.LOW_TIDE_OFFSET;
			else if (eventParam === "tsunami") survivalState.seaLevelOffset = CONFIG.SURVIVAL.WORLD_EVENTS.TSUNAMI_OFFSET;
			else if (eventParam === "autumn_breeze" || eventParam === "winter_frost") survivalState.seasonMix = 1;
		}
		const seasonParam = params?.get("season");
		if (seasonParam === "autumn" || seasonParam === "winter") triggerSeasonEvent(survivalState, seasonParam);
		buildContinuousIslandScene(worldData);
		resetPlayerToSpawn();
	};
	const savedDiff = safeStorageGet(CONFIG.STORAGE_KEYS.WILDLIFE_DIFFICULTY, "normal");
	let currentWildlifeDifficulty = savedDiff === "easy" || savedDiff === "hard" || savedDiff === "normal" ? savedDiff : "normal";
	let cutsceneTimer = 0;
	let cutsceneCrashFxDone = false;
	let endingCutsceneTimer = 0;
	let endingCutsceneSplashDone = false;
	let endingRowSplashCooldown = 0;
	let endingShoreX = 5;
	let endingShoreStartZ = 49;
	let endingWaterZ = 59;
	let wreckSmokeTimer = 0;
	let poisonChipTimer = 0;
	const knockbackVel = {
		x: 0,
		z: 0
	};
	const actorHitFlash = /* @__PURE__ */ new Map();
	let combatLungeTimer = 0;
	let hitShakeTimer = 0;
	let recoilTimer = 0;
	let dotDamageAccum = 0;
	let dotDamageFxTimer = 0;
	let lightningFlash = 0;
	let nextLightningTimer = 4.5;
	let eventProjSpawnTimer = 0;
	let castRodSoundQueued = false;
	loadSeedWorld(currentSeed);
	emitHud(currentBiome);
	if (autostart) callbacks.onScreenChange("playing", {
		mode: currentMode,
		seed: currentSeed
	});
	else callbacks.onScreenChange("title", {
		mode: currentMode,
		seed: currentSeed
	});
	let clickWalkTarget = null;
	let lastNotifiedOutcome = "playing";
	let prevWindupIds = /* @__PURE__ */ new Set();
	let isPaused = false;
	const clearAllInputs = () => {
		activeKeys.clear();
		joystickInput.dx = 0;
		joystickInput.dy = 0;
		clickWalkTarget = null;
		clickRingMesh.visible = false;
	};
	const onKeyDown = (e) => {
		if (isPaused) return;
		activeKeys.add(e.code);
		soundEngine.unlockAndStartAmbience();
		if (screenState === "playing" && survivalState.gameOutcome === "playing") {
			if (e.code === "KeyF" || e.code === "Space") {
				if (e.code === "Space") e.preventDefault();
				requestPlayerInteract(survivalState);
			} else if (e.code === "Digit1") {
				if (selectWeapon(survivalState, "axe")) emitHud(currentBiome);
			} else if (e.code === "Digit2") {
				if (selectWeapon(survivalState, "spear")) emitHud(currentBiome);
			} else if (e.code === "Digit3") {
				if (selectWeapon(survivalState, "bow")) emitHud(currentBiome);
			} else if (e.code === "Digit4") {
				if (selectWeapon(survivalState, "hammer")) emitHud(currentBiome);
			}
		}
	};
	const onKeyUp = (e) => {
		activeKeys.delete(e.code);
	};
	const onWindowBlur = () => {
		clearAllInputs();
	};
	window.addEventListener("keydown", onKeyDown);
	window.addEventListener("keyup", onKeyUp);
	window.addEventListener("blur", onWindowBlur);
	const raycaster = new Raycaster();
	const ndcVec = new Vector2();
	const fallbackPlane = new Plane(new Vector3(0, 1, 0), 0);
	const planeHitVec = new Vector3();
	let pointerDownX = 0;
	let pointerDownY = 0;
	let pointerDownValid = false;
	const onCanvasPointerDown = (e) => {
		if (isPaused || e.button !== 0) {
			pointerDownValid = false;
			return;
		}
		pointerDownValid = true;
		pointerDownX = e.clientX;
		pointerDownY = e.clientY;
		soundEngine.unlockAndStartAmbience();
	};
	const onPointerCancel = () => {
		pointerDownValid = false;
	};
	const onCanvasPointerUp = (e) => {
		if (!pointerDownValid || isPaused || e.button !== 0) {
			pointerDownValid = false;
			return;
		}
		pointerDownValid = false;
		if (screenState !== "playing" || survivalState.gameOutcome !== "playing") return;
		if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) >= 9) return;
		const rect = renderer.domElement.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;
		const clickPx = e.clientX - rect.left;
		const clickPy = e.clientY - rect.top;
		ndcVec.x = clickPx / rect.width * 2 - 1;
		ndcVec.y = -(clickPy / rect.height) * 2 + 1;
		raycaster.setFromCamera(ndcVec, camera);
		let hx = playerState.x;
		let hz = playerState.z;
		let gotHit = false;
		if (activeTerrainMesh) {
			const hits = raycaster.intersectObject(activeTerrainMesh, false);
			if (hits.length > 0) {
				hx = hits[0].point.x;
				hz = hits[0].point.z;
				gotHit = true;
			}
		}
		if (!gotHit) {
			if (raycaster.ray.intersectPlane(fallbackPlane, planeHitVec)) {
				hx = planeHitVec.x;
				hz = planeHitVec.z;
				gotHit = true;
			}
		}
		if (!gotHit) return;
		let picked = null;
		const consider = (kind, id, tx, ty, tz, range, maxClickDist, screenRadiusPx, priorityBias = 0, walkX = tx, walkZ = tz) => {
			const dGround = Math.hypot(tx - hx, tz - hz);
			const pt = projectWorldToViewport(tx, ty, tz);
			const dScreen = Math.hypot(pt.x - clickPx, pt.y - clickPy);
			if (dGround <= maxClickDist || dScreen <= screenRadiusPx) {
				const normGround = dGround <= maxClickDist ? dGround / maxClickDist : 1.5;
				const normScreen = dScreen <= screenRadiusPx ? dScreen / screenRadiusPx : 1.5;
				const score = Math.min(normGround, normScreen) - priorityBias;
				if (!picked || score < picked.score) picked = {
					kind,
					id,
					x: walkX,
					z: walkZ,
					altX: tx,
					altZ: tz,
					range,
					score
				};
			}
		};
		for (const sec of survivalState.secretSpots) {
			if (survivalState.discoveredSecrets.includes(sec.id)) continue;
			consider("secret", sec.id, sec.x, sec.y + .65, sec.z, CONFIG.SURVIVAL.HARVEST_RANGE_SECRET, 2.6, 44, .22);
		}
		for (const mys of survivalState.mysterySpots) {
			if (survivalState.discoveredMysteries.includes(mys.id)) continue;
			consider("mystery", mys.id, mys.x, mys.y + .6, mys.z, CONFIG.SURVIVAL.HARVEST_RANGE_MYSTERY, 2.6, 44, .21);
		}
		if (worldData.wreckSite && !survivalState.wreckLooted) {
			const ws = worldData.wreckSite;
			consider("wreck", "plane-wreck", ws.x, ws.y + .85, ws.z, CONFIG.SURVIVAL.HARVEST_RANGE_WRECK, 3.4, 58, .25);
		}
		for (const bone of worldData.ancientBoneSites) {
			if (survivalState.inspectedBones.includes(bone.id)) continue;
			consider("bone_shrine", bone.id, bone.x, bone.y + .45, bone.z, CONFIG.SURVIVAL.HARVEST_RANGE_BONE, 2.5, 44, .18);
		}
		if (!survivalState.templeRelicClaimed) {
			const templeY = groundHeightAt(CONFIG.ISLAND.SHIPWRECK.HULL_CX, CONFIG.ISLAND.SHIPWRECK.HULL_CZ, worldData);
			const frontX = CONFIG.ISLAND.SHIPWRECK.HULL_CX + Math.sin(-.52) * 2.2;
			const frontZ = CONFIG.ISLAND.SHIPWRECK.HULL_CZ + Math.cos(-.52) * 2.2;
			consider("temple_door", "buried-temple-door", CONFIG.ISLAND.SHIPWRECK.HULL_CX, templeY + 1.35, CONFIG.ISLAND.SHIPWRECK.HULL_CZ, CONFIG.SURVIVAL.HARVEST_RANGE_TEMPLE, 3.5, 58, .26, frontX, frontZ);
		}
		if (!survivalState.fireLit) {
			const campY = groundHeightAt(CONFIG.ISLAND.CAMPFIRE.CX, CONFIG.ISLAND.CAMPFIRE.CZ, worldData);
			consider("campfire_ignite", "campfire", CONFIG.ISLAND.CAMPFIRE.CX, campY + .45, CONFIG.ISLAND.CAMPFIRE.CZ, CONFIG.ISLAND.CAMPFIRE.AURA_RADIUS, 2.6, 46, .24);
		}
		for (const pad of survivalState.buildPads) {
			if (survivalState.buildings[pad.id]) continue;
			consider("pad", pad.id, pad.x, pad.y + .65, pad.z, CONFIG.SURVIVAL.HARVEST_RANGE_BUILD, 2.6, 44, .18);
		}
		for (const act of survivalState.wildlife.actors) {
			if (!act.visible || act.koTimer > 0 || act.respawnTimer > 0) continue;
			const spec = getAnimalSpecies(act.speciesId);
			const hostile = isHostilePredatorActor(act);
			if (!spec?.huntable && !spec?.fishable && !hostile) continue;
			const actRange = spec?.fishable ? Math.max(CONFIG.SURVIVAL.HARVEST_RANGE_HUNT, CONFIG.SURVIVAL.HARVEST_RANGE_FISHING) : hostile ? Math.max(CONFIG.SURVIVAL.HARVEST_RANGE_HUNT, CONFIG.SURVIVAL.HARVEST_RANGE_COMBAT) : CONFIG.SURVIVAL.HARVEST_RANGE_HUNT;
			consider("prey", act.id, act.x, act.y + .55, act.z, actRange, 2.7, 46, hostile ? .32 : .2);
		}
		for (const node of survivalState.nodes) {
			if (node.cooldownRemaining > 0) continue;
			if (node.kind === "wood") {
				consider("node", node.id, node.x, node.y + 1.1, node.z, node.range, 2.6, 42, .08);
				consider("node", node.id, node.x, node.y + 3, node.z, node.range, 2.6, 46, .06);
			} else if (node.kind === "banana") consider("node", node.id, node.x, node.y + 1.6, node.z, node.range, 2.5, 44, .08);
			else if (node.propKind === "fishing") {
				consider("node", node.id, node.x, node.y + .35, node.z, node.range, 2.7, 46, .14);
				if (node.waterX !== void 0 && node.waterZ !== void 0) consider("node", node.id, node.waterX, .05, node.waterZ, node.range, 3, 50, .14, node.x, node.z);
			} else consider("node", node.id, node.x, node.y + .45, node.z, node.range, 2.2, 38, .05);
		}
		if (survivalState.equippedWeapon === "bow" && survivalState.unlockedWeapons.bow && (!picked || picked.kind === "prey")) {
			const targetPreyId = picked && picked.kind === "prey" ? picked.id : void 0;
			requestBowShotAt(survivalState, hx, hz, targetPreyId);
			clickRingMesh.position.set(hx, Math.max(.06, groundHeightAt(hx, hz, worldData) + .08), hz);
			clickRingMesh.visible = true;
			clickWalkTarget = {
				x: playerState.x,
				z: playerState.z,
				range: 99,
				markerTimer: .45
			};
			return;
		}
		const hammerEquipped = survivalState.equippedWeapon === "hammer" && survivalState.unlockedWeapons.hammer;
		const distFromPlayer = Math.hypot(hx - playerState.x, hz - playerState.z);
		if (hammerEquipped && !picked && distFromPlayer < 3.2) {
			requestPlayerInteract(survivalState);
			return;
		}
		if (picked) {
			const p = picked;
			const distPrimary = Math.hypot(p.x - playerState.x, p.z - playerState.z);
			const distAlt = p.altX !== void 0 && p.altZ !== void 0 ? Math.hypot(p.altX - playerState.x, p.altZ - playerState.z) : distPrimary;
			if (Math.min(distPrimary, distAlt) <= p.range + .5) {
				requestTargetInteract(survivalState, p.kind, p.id);
				clickWalkTarget = null;
			} else clickWalkTarget = {
				x: p.x,
				z: p.z,
				kind: p.kind,
				id: p.id,
				range: Math.max(.6, p.range - .1),
				markerTimer: .9
			};
			const rx = p.altX ?? p.x;
			const rz = p.altZ ?? p.z;
			clickRingMesh.position.set(rx, Math.max(.06, groundHeightAt(rx, rz, worldData) + .08), rz);
			clickRingMesh.visible = true;
		} else if (distFromPlayer >= 1.15) {
			clickWalkTarget = {
				x: hx,
				z: hz,
				range: .48,
				markerTimer: .7
			};
			clickRingMesh.position.set(hx, Math.max(.06, groundHeightAt(hx, hz, worldData) + .08), hz);
			clickRingMesh.visible = true;
		}
	};
	renderer.domElement.addEventListener("pointerdown", onCanvasPointerDown);
	renderer.domElement.addEventListener("pointerup", onCanvasPointerUp);
	renderer.domElement.addEventListener("pointercancel", onPointerCancel);
	const onResize = () => {
		const w = Math.max(1, container.clientWidth);
		const h = Math.max(1, container.clientHeight);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
		renderer.setSize(w, h);
		renderer.render(scene, camera);
	};
	window.addEventListener("resize", onResize);
	const resizeObserver = new ResizeObserver(onResize);
	resizeObserver.observe(container);
	const onContextLost = (event) => {
		event.preventDefault();
	};
	renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);
	let disposed = false;
	let elapsedTime = 0;
	let lastTimeMs = performance.now();
	let rafId = 0;
	const projVec = new Vector3();
	const treeDummy = new Object3D();
	const projectWorldToViewport = (wx, wy, wz) => {
		projVec.set(wx, wy, wz).project(camera);
		const w = Math.max(1, container.clientWidth);
		const h = Math.max(1, container.clientHeight);
		return {
			x: (projVec.x * .5 + .5) * w,
			y: (-projVec.y * .5 + .5) * h
		};
	};
	const tipWorldVec = new Vector3();
	const stackWorldVec = new Vector3();
	const spawnBurstChips = (wx, wy, wz, kind) => {
		const mat = kind === "wood" ? chipLeafMat : kind === "chipWood" ? chipWoodMat : kind === "fish" ? chipWaterMat : kind === "berries" ? chipBerryMat : kind === "banana" ? emberMat : kind === "shell" ? chipShellMat : kind === "meat" ? chipMeatMat : emberMat;
		const count = kind === "ember" ? 1 : kind === "chipWood" ? 3 : 5;
		let spawned = 0;
		for (const p of harvestChipPool) {
			if (p.active) continue;
			p.active = true;
			p.age = 0;
			p.life = kind === "ember" ? 1.1 : .48;
			const a = Math.random() * Math.PI * 2;
			const spd = kind === "ember" ? .35 : 1.6 + Math.random() * 1.4;
			p.vx = Math.cos(a) * spd;
			p.vy = kind === "ember" ? 1.4 + Math.random() * .8 : 2.6 + Math.random() * 1.4;
			p.vz = Math.sin(a) * spd;
			p.baseScale = kind === "ember" ? .38 : .65;
			p.mesh.material = mat;
			p.mesh.position.set(wx, wy + (kind === "ember" ? .35 : .75), wz);
			p.mesh.scale.setScalar(p.baseScale);
			p.mesh.visible = true;
			spawned += 1;
			if (spawned >= count) break;
		}
	};
	const spawnFlyingPropToBack = (kind, wx, wy, wz) => {
		for (const arc of flyingArcPool) {
			if (arc.active) continue;
			arc.active = true;
			arc.age = 0;
			arc.duration = .38;
			arc.start.set(wx, wy + .65, wz);
			arc.mesh.geometry = kind === "wood" ? stackWoodGeo : kind === "fish" ? stackFishGeo : kind === "shell" ? stackShellGeo : kind === "banana" ? stackBananaGeo : kind === "meat" ? stackMeatGeo : stackBerryGeo;
			arc.mesh.material = kind === "berries" ? stackBerryMat : stackVertexMat;
			arc.mesh.scale.setScalar(kind === "berries" ? 1.3 : 1);
			arc.mesh.position.copy(arc.start);
			arc.mesh.visible = true;
			break;
		}
	};
	const syncSurvivorBackStack = () => {
		const sig = survivalState.carriedStack.join(",");
		if (sig === lastStackSignature) return;
		lastStackSignature = sig;
		for (let i = 0; i < survivor.backStackSlots.length; i += 1) {
			const slot = survivor.backStackSlots[i];
			const item = survivalState.carriedStack[i];
			if (!item) {
				slot.group.visible = false;
				slot.wood.visible = false;
				slot.fish.visible = false;
				slot.berries.visible = false;
				slot.shell.visible = false;
				slot.banana.visible = false;
				slot.meat.visible = false;
			} else {
				slot.group.visible = true;
				slot.wood.visible = item === "wood";
				slot.fish.visible = item === "fish";
				slot.berries.visible = item === "berries";
				slot.shell.visible = item === "shell";
				slot.banana.visible = item === "banana";
				slot.meat.visible = item === "meat";
			}
		}
	};
	const spawnDustPuff = (x, y, z) => {
		for (const puff of dustPool) if (!puff.active) {
			puff.active = true;
			puff.age = 0;
			puff.life = .36;
			puff.vx = (Math.random() - .5) * .65;
			puff.vy = .65 + Math.random() * .35;
			puff.vz = (Math.random() - .5) * .65;
			puff.mesh.position.set(x, y + .12, z);
			puff.mesh.scale.setScalar(.95);
			puff.mesh.visible = true;
			break;
		}
	};
	const spawnVolcanoSteam = () => {
		const { VOLCANO } = CONFIG.ISLAND;
		const baseLavaY = groundHeightAt(VOLCANO.CX, VOLCANO.CZ, worldData) + .9;
		for (const puff of steamPool) if (!puff.active) {
			puff.active = true;
			puff.age = 0;
			puff.life = 1.5;
			puff.vx = (Math.random() - .5) * .55;
			puff.vy = 1.85 + Math.random() * .7;
			puff.vz = (Math.random() - .5) * .55;
			puff.mesh.position.set(VOLCANO.CX + (Math.random() - .5) * 2.4, baseLavaY, VOLCANO.CZ + (Math.random() - .5) * 2.4);
			puff.mesh.scale.setScalar(2.2);
			puff.mesh.visible = true;
			break;
		}
	};
	const updateFrame = (nowMs) => {
		const rawDt = (nowMs - lastTimeMs) * .001;
		lastTimeMs = nowMs;
		const dt = Math.min(Math.max(rawDt, .001), .05);
		const cineDt = Math.min(Math.max(rawDt, .001), .45);
		elapsedTime += dt;
		oceanMat.uniforms.uTime.value = elapsedTime;
		if (windUniformTime) windUniformTime.value = elapsedTime;
		cloudGroup.rotation.y += dt * (survivalState.weather === "storm" ? .032 : .009);
		birdGroup.rotation.y += dt * .16;
		birdGroup.children.forEach((bg, idx) => {
			const flap = (elapsedTime * 1.15 + idx * 1.37) % (Math.PI * 2) > Math.PI * 1.2 ? .14 + Math.sin(elapsedTime * 1.8 + idx) * .03 : Math.sin(elapsedTime * 8.4 + idx * 1.7) * .48;
			bg.position.y = 16.8 + idx % 2 * 2.8 + Math.sin(elapsedTime * .85 + idx * 1.1) * .95;
			bg.rotation.z = .24 + Math.sin(elapsedTime * .6 + idx) * .08;
			bg.rotation.x = Math.cos(elapsedTime * .85 + idx * 1.1) * .14;
			if (bg.children[0]) bg.children[0].rotation.z = -flap;
			if (bg.children[1]) bg.children[1].rotation.z = flap;
		});
		if (obeliskCrystal) {
			obeliskCrystal.rotation.y += dt * .85;
			obeliskCrystal.position.y = 2.85 + Math.sin(elapsedTime * 2.1) * .24;
		}
		if (obeliskHalo) {
			obeliskHalo.rotation.z -= dt * 1.1;
			obeliskHalo.scale.setScalar(1 + Math.sin(elapsedTime * 2.6) * .06);
		}
		if (obeliskHaloInner) {
			obeliskHaloInner.rotation.z += dt * 1.45;
			obeliskHaloInner.rotation.y += dt * .6;
		}
		if (ruinSunBeam) {
			const m = ruinSunBeam.material;
			m.opacity = .1 + Math.sin(elapsedTime * 2.2) * .04;
		}
		ruinShards.forEach((sh, idx) => {
			const ang = elapsedTime * 1.2 + idx / 3 * Math.PI * 2;
			sh.position.set(Math.cos(ang) * 2.25, 2.9 + Math.sin(elapsedTime * 2.4 + idx) * .25, Math.sin(ang) * 2.25);
			sh.rotation.y += dt * 1.8;
		});
		if (lavaPoolMesh) {
			const m = lavaPoolMesh.material;
			m.uniforms.uTime.value = elapsedTime;
		}
		if (springWaterMesh) {
			const m = springWaterMesh.material;
			m.uniforms.uTime.value = elapsedTime;
		}
		if (springHaloRing) {
			const m = springHaloRing.material;
			m.opacity = .32 + Math.sin(elapsedTime * 2.4) * .12;
			springHaloRing.scale.setScalar(1 + Math.sin(elapsedTime * 1.8) * .03);
		}
		springPrismShards.forEach((sh, idx) => {
			const ang = elapsedTime * .9 + idx / 4 * Math.PI * 2;
			const baseH = groundHeightAt(CONFIG.ISLAND.SPRING.CX, CONFIG.ISLAND.SPRING.CZ, worldData) + 1.85;
			sh.position.set(CONFIG.ISLAND.SPRING.CX + Math.cos(ang) * 2.6, baseH + Math.sin(elapsedTime * 2.3 + idx) * .24, CONFIG.ISLAND.SPRING.CZ + Math.sin(ang) * 2.6);
			sh.rotation.y += dt * 1.4;
		});
		if (waterfallMat) waterfallMat.uniforms.uTime.value = elapsedTime;
		if (beaconFlameMesh) {
			const m = beaconFlameMesh.material;
			m.emissiveIntensity = .9 + Math.sin(elapsedTime * 5) * .28;
			beaconFlameMesh.scale.setScalar(1 + Math.sin(elapsedTime * 6.5) * .08);
		}
		if (beaconBeamMesh) beaconBeamMesh.rotation.y += dt * .85;
		if (fireflyGroup) {
			fireflyGroup.rotation.y += dt * .22;
			fireflyGroup.position.y = groundHeightAt(CONFIG.ISLAND.MUSHROOM.CX, CONFIG.ISLAND.MUSHROOM.CZ, worldData) + 1.5 + Math.sin(elapsedTime * 1.8) * .22;
		}
		if (mushroomHaloRing) {
			const m = mushroomHaloRing.material;
			m.opacity = .24 + Math.sin(elapsedTime * 2.8) * .1;
		}
		if (skullMistRing) {
			const m = skullMistRing.material;
			const bonesReady = survivalState.inspectedBones.length >= worldData.ancientBoneSites.length;
			m.color.setHex(survivalState.templeRelicClaimed ? 6583435 : bonesReady ? 0xfbbf24 : 3003583);
			m.opacity = survivalState.templeRelicClaimed ? .12 : .24 + Math.sin(elapsedTime * 2.6) * .12;
			skullMistRing.rotation.z += dt * .45;
		}
		if (templeDoorMesh) {
			const targetOpen = survivalState.templeUnlocked ? 1 : 0;
			templeDoorAnim = MathUtils.lerp(templeDoorAnim, targetOpen, Math.min(1, dt * 2.8));
			templeDoorMesh.visible = templeDoorAnim < .985;
			templeDoorMesh.position.y = -templeDoorAnim * 2.15;
			templeDoorMesh.position.x = templeDoorAnim * 1.45;
		}
		if (templeRelicMesh) {
			templeRelicMesh.visible = !survivalState.templeRelicClaimed;
			if (templeRelicMesh.visible) {
				templeRelicMesh.rotation.y = elapsedTime * 1.35;
				templeRelicMesh.position.y = 1.15 + Math.sin(elapsedTime * 2.4) * .14;
			}
		}
		for (let i = 0; i < templeSealOrbs.length; i += 1) {
			const orbMat = templeSealOrbs[i].material;
			const lit = i < survivalState.inspectedBones.length;
			orbMat.color.setHex(lit ? 6220500 : 4674921);
			orbMat.emissive.setHex(lit ? 1357990 : 988970);
			orbMat.emissiveIntensity = lit ? 1.45 + Math.sin(elapsedTime * 3.5 + i) * .28 : .12;
		}
		if (wreckRingMesh) {
			wreckRingMesh.visible = !survivalState.wreckLooted;
			if (wreckRingMesh.visible) {
				const m = wreckRingMesh.material;
				m.opacity = .54 + Math.sin(elapsedTime * 3.4) * .2;
			}
		}
		if (wreckGroup && wreckGroup.visible) {
			wreckSmokeTimer -= dt;
			if (wreckSmokeTimer <= 0) {
				wreckSmokeTimer = .55;
				for (const puff of steamPool) if (!puff.active) {
					puff.active = true;
					puff.age = 0;
					puff.life = 1.65;
					puff.vx = (Math.random() - .5) * .45;
					puff.vy = 1.35 + Math.random() * .5;
					puff.vz = (Math.random() - .5) * .45;
					puff.mesh.position.set(wreckGroup.position.x + (Math.random() - .5) * .8, wreckGroup.position.y + .65, wreckGroup.position.z + (Math.random() - .5) * .8);
					puff.baseScale = 1.45;
					puff.mesh.scale.setScalar(1.45);
					puff.mesh.visible = true;
					break;
				}
			}
		}
		for (const [bId, bVis] of boneShrineVisuals.entries()) {
			const inspected = survivalState.inspectedBones.includes(bId);
			const rMat = bVis.ring.material;
			rMat.opacity = inspected ? .16 : .56 + Math.sin(elapsedTime * 3.2) * .2;
			rMat.color.setHex(inspected ? 6583435 : 3003583);
		}
		const fireLv = Math.max(1, survivalState.fireLevel);
		const fireLevelBoost = Math.max(0, fireLv - 1);
		const fireScaleCap = Math.min(3.15, 1 + fireLevelBoost * .34);
		if (!survivalState.fireLit) {
			campFlames.forEach((flame) => {
				flame.visible = false;
			});
			if (campFlamePoints) campFlamePoints.visible = false;
			if (campGlowDisc) campGlowDisc.visible = false;
			if (campEmberInst) campEmberInst.visible = false;
			if (campCoalBed) {
				const coalMat = campCoalBed.material;
				coalMat.color.setHex(2630690);
				coalMat.emissiveIntensity = .04;
			}
			if (campAuraRing) {
				const mat = campAuraRing.material;
				mat.opacity = survivalState.nearCampfire ? .36 + Math.sin(elapsedTime * 4) * .1 : .16;
				mat.color.setHex(9741240);
				campAuraRing.scale.setScalar(1);
			}
			if (campRoastGroup) campRoastGroup.visible = false;
		} else {
			campFlames.forEach((flame, idx) => {
				flame.visible = true;
				const flicker = 1 + Math.sin(elapsedTime * (7.5 + idx * 2.1) + idx) * .15;
				const baseXZ = idx === 0 ? 1.08 : idx === 4 ? .42 : .62;
				const baseY = idx === 4 ? .62 : idx === 1 ? .94 : 1.14;
				flame.scale.set(baseXZ * fireScaleCap, baseY * flicker * fireScaleCap * (1 + fireLevelBoost * .06), baseXZ * fireScaleCap);
				flame.rotation.y = elapsedTime * (idx % 2 === 0 ? 1.4 : -1.8);
			});
			if (campFlameMats.length >= 3) {
				const pulse = Math.sin(elapsedTime * 8.2) * .16;
				campFlameMats[0].emissiveIntensity = 1.25 + fireLevelBoost * .38 + pulse;
				campFlameMats[1].emissiveIntensity = 1.5 + fireLevelBoost * .44 + pulse * 1.1;
				campFlameMats[2].emissiveIntensity = 1.85 + fireLevelBoost * .55 + pulse * 1.2;
			}
			if (campFlamePoints && campFlamePointGeo && campFlamePointMat) {
				campFlamePoints.visible = true;
				campFlamePointMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
				const activeParticles = Math.min(CAMP_PARTICLE_COUNT, 48 + fireLevelBoost * 24);
				const plumeHeight = 1.45 + fireLevelBoost * .55;
				const plumeSpread = .9 + fireLevelBoost * .24;
				const sizeBoost = 1 + fireLevelBoost * .22;
				const lumBoost = Math.min(1.6, .95 + fireLevelBoost * .15);
				for (let i = 0; i < CAMP_PARTICLE_COUNT; i += 1) {
					const i3 = i * 3;
					if (i >= activeParticles) {
						campParticleAlpha[i] = 0;
						campParticleSize[i] = 0;
						continue;
					}
					const ps = campParticleSeeds[i];
					const speedScale = ps.spd * (1 + fireLevelBoost * .12);
					const life = (elapsedTime * speedScale + ps.phase) % 1;
					const riseY = life * plumeHeight * (ps.isSpark ? 1.48 : 1);
					const coneTaper = ps.isSpark ? .8 + life * 1.35 : Math.max(.18, 1 - life * .72);
					const angle = ps.ang + elapsedTime * ps.swirl + life * 2.4;
					const r = ps.rad * plumeSpread * coneTaper;
					campParticlePos[i3] = Math.cos(angle) * r + Math.sin(elapsedTime * 3.1 + i) * .05 * life;
					campParticlePos[i3 + 1] = .08 + riseY;
					campParticlePos[i3 + 2] = Math.sin(angle) * r + Math.cos(elapsedTime * 2.7 + i) * .05 * life;
					if (ps.isSpark) {
						if (fireLv >= 5 && i % 6 === 5) {
							campParticleCol[i3] = .55 * lumBoost;
							campParticleCol[i3 + 1] = .94 * lumBoost;
							campParticleCol[i3 + 2] = 1 * lumBoost;
						} else {
							campParticleCol[i3] = 1 * lumBoost;
							campParticleCol[i3 + 1] = (.85 - life * .45) * lumBoost;
							campParticleCol[i3 + 2] = (.35 - life * .25) * lumBoost;
						}
						campParticleSize[i] = ps.size * sizeBoost * (1.05 - life * .55);
						campParticleAlpha[i] = Math.sin(life * Math.PI) * Math.min(1, .75 + fireLevelBoost * .08);
					} else {
						campParticleCol[i3] = 1 * lumBoost;
						campParticleCol[i3 + 1] = Math.max(.22, .92 - life * .68) * lumBoost;
						campParticleCol[i3 + 2] = Math.max(.04, (.58 - life * .56) * (1 + fireLevelBoost * .12)) * lumBoost;
						const swell = Math.sin(life * Math.PI);
						campParticleSize[i] = ps.size * sizeBoost * (.65 + swell * .75);
						campParticleAlpha[i] = swell * Math.min(.95, .48 + fireLevelBoost * .1);
					}
				}
				campFlamePointGeo.attributes.position.needsUpdate = true;
				campFlamePointGeo.attributes.aColor.needsUpdate = true;
				campFlamePointGeo.attributes.aSize.needsUpdate = true;
				campFlamePointGeo.attributes.aAlpha.needsUpdate = true;
			}
			if (campGlowDisc) {
				campGlowDisc.visible = true;
				const glowMat = campGlowDisc.material;
				const glowFlicker = 1 + Math.sin(elapsedTime * 7.8) * .1;
				campGlowDisc.scale.setScalar((.88 + fireLevelBoost * .34) * glowFlicker);
				glowMat.uniforms.uIntensity.value = Math.min(1.8, (.52 + fireLevelBoost * .26) * glowFlicker);
				glowMat.uniforms.uColor.value.setHex(fireLv >= 5 ? 0xffc66e : 0xff8424);
			}
			if (campCoalBed) {
				const coalMat = campCoalBed.material;
				coalMat.color.setHex(0xff5a12);
				coalMat.emissiveIntensity = 1.25 + Math.sin(elapsedTime * 6.5) * .35 + fireLevelBoost * .28;
			}
			if (campEmberInst) {
				campEmberInst.visible = true;
				const activeEmbers = Math.min(campEmberSeeds.length, 16 + fireLv * 5);
				for (let i = 0; i < campEmberSeeds.length; i += 1) {
					if (i >= activeEmbers) seasonDummy.scale.setScalar(0);
					else {
						const es = campEmberSeeds[i];
						const prog = (elapsedTime * es.spd + es.phase) % 1;
						const swirl = es.ang + prog * 4.2;
						const rad = es.rad * (1 + prog * .9) * Math.min(1.85, .9 + fireLv * .12);
						seasonDummy.position.set(Math.cos(swirl) * rad, .2 + prog * (1.85 + fireLv * .34), Math.sin(swirl) * rad);
						seasonDummy.scale.setScalar(Math.max(.05, (1 - prog) * (1.1 + fireLevelBoost * .14)));
					}
					seasonDummy.rotation.set(0, 0, 0);
					seasonDummy.updateMatrix();
					campEmberInst.setMatrixAt(i, seasonDummy.matrix);
				}
				campEmberInst.instanceMatrix.needsUpdate = true;
			}
			if (campAuraRing) {
				const mat = campAuraRing.material;
				mat.opacity = survivalState.nearCampfire ? .56 + Math.sin(elapsedTime * 4) * .14 : .24;
				mat.color.setHex(survivalState.fireLevel >= 5 ? 6486271 : 0xffcf5c);
				campAuraRing.scale.setScalar(1 + Math.min(6, Math.max(0, survivalState.fireLevel - 1)) * .2);
			}
			if (campRoastGroup && campRoastFish && campRoastBanana && campRoastMeat) {
				const roastFish = survivalState.nearCampfire && survivalState.carried.fish > 0;
				const roastMeat = !roastFish && survivalState.nearCampfire && survivalState.carried.meat > 0;
				const roastBanana = !roastFish && !roastMeat && survivalState.nearCampfire && survivalState.fireLevel >= 2 && survivalState.carried.banana > 0;
				campRoastGroup.visible = roastFish || roastMeat || roastBanana;
				campRoastFish.visible = roastFish;
				campRoastMeat.visible = roastMeat;
				campRoastBanana.visible = roastBanana;
				if (roastFish) campRoastFish.rotation.x = elapsedTime * 2.6;
				if (roastMeat) campRoastMeat.rotation.x = elapsedTime * 2.5;
				if (roastBanana) campRoastBanana.rotation.x = elapsedTime * 2.4;
			}
		}
		for (const [lmId, lmRing] of landmarkRingVisuals.entries()) {
			const ready = survivalState.landmarkCooldowns[lmId] <= 0;
			const mat = lmRing.material;
			mat.opacity = ready ? .55 + Math.sin(elapsedTime * 3.5) * .22 : .18;
			lmRing.scale.setScalar(ready ? 1 + Math.sin(elapsedTime * 2.8) * .06 : .9);
		}
		let fIdx = 0;
		for (const [spotId, fVis] of fishingVisuals.entries()) {
			const node = survivalState.nodes.find((n) => n.id === spotId);
			const ready = !node || node.cooldownRemaining <= 0;
			fVis.fishA.visible = ready;
			fVis.fishB.visible = ready;
			fVis.ripple.visible = ready;
			if (ready) {
				const angA = elapsedTime * 1.65 + fIdx * 1.3;
				const angB = -elapsedTime * 1.3 + fIdx * 2.1;
				fVis.fishA.position.set(fVis.waterX + Math.cos(angA) * .55, .02, fVis.waterZ + Math.sin(angA) * .42);
				fVis.fishA.rotation.y = -angA;
				fVis.fishB.position.set(fVis.waterX + Math.cos(angB) * .35, -.02, fVis.waterZ + Math.sin(angB) * .55);
				fVis.fishB.rotation.y = -angB + Math.PI;
				const pulse = 1 + Math.sin(elapsedTime * 3.2 + fIdx) * .16;
				fVis.ripple.scale.setScalar(pulse);
			}
			fIdx += 1;
		}
		oceanMat.uniforms.uSeaLevel.value = survivalState.seaLevelOffset;
		oceanMesh.position.y = survivalState.seaLevelOffset;
		const sunAngle = (survivalState.timeOfDay - .25) * Math.PI * 2;
		const sunElev = Math.sin(sunAngle);
		const sunHoriz = Math.cos(sunAngle);
		const dayAmount = MathUtils.smoothstep(sunElev, -.18, .28);
		const sunsetPeak = Math.exp(-Math.pow((sunElev - .04) / .2, 2));
		const twilightAmount = MathUtils.clamp(sunsetPeak * (survivalState.phase === "dusk" ? 1.05 : .82), 0, 1);
		const nightAmount = 1 - dayAmount;
		const skyTopDay = new Color(CONFIG.COLORS.SKY_ZENITH);
		const skyTopDusk = new Color(4140654);
		const skyTopNight = new Color(726579);
		const skyHorDay = new Color(CONFIG.COLORS.SKY_HORIZON);
		const skyHorDusk = new Color(0xff773d);
		const skyHorNight = new Color(1452362);
		const skyTop = skyTopNight.clone().lerp(skyTopDay, dayAmount).lerp(skyTopDusk, twilightAmount * .78);
		const skyHor = skyHorNight.clone().lerp(skyHorDay, dayAmount).lerp(skyHorDusk, twilightAmount * .92);
		const isRain = survivalState.weather === "rain";
		const isStorm = survivalState.weather === "storm" || survivalState.activeEvent === "lightning_storm" || survivalState.activeEvent === "cyclone";
		const isPrecipitation = isRain || isStorm;
		const isFog = survivalState.weather === "fog";
		const isVolcanoActive = survivalState.activeEvent === "volcano_eruption" && survivalState.eventPhase === "active";
		const isCycloneActive = survivalState.activeEvent === "cyclone";
		const isBloodMoonActive = survivalState.activeEvent === "blood_moon";
		const isSolarFlareActive = survivalState.activeEvent === "solar_flare";
		if (isBloodMoonActive) {
			skyTop.lerp(new Color(2623248), .86);
			skyHor.lerp(new Color(8918054), .82);
		} else if (isSolarFlareActive) {
			skyTop.lerp(new Color(0xb84c14), .65);
			skyHor.lerp(new Color(0xffaa38), .72);
		} else if (isCycloneActive) {
			skyTop.lerp(new Color(1452344), .84);
			skyHor.lerp(new Color(3826808), .82);
		} else if (isStorm) {
			skyTop.lerp(new Color(1647414), .82);
			skyHor.lerp(new Color(3820385), .82);
			nextLightningTimer -= dt;
			if (nextLightningTimer <= 0) {
				nextLightningTimer = survivalState.activeEvent === "lightning_storm" ? 1.8 + Math.random() * 2.5 : 4.5 + Math.random() * 6.5;
				lightningFlash = 1;
				if (screenState === "playing") soundEngine.playThunder();
			}
		} else if (isVolcanoActive) {
			skyTop.lerp(new Color(4006684), .56);
			skyHor.lerp(new Color(0x9c4522), .54);
		} else if (isRain) {
			skyTop.lerp(new Color(3821414), .55);
			skyHor.lerp(new Color(7045785), .62);
		} else if (isFog) {
			skyTop.lerp(new Color(0x9fb8c9), .48);
			skyHor.lerp(new Color(0xd2e6ef), .68);
		}
		if (lightningFlash > 0) {
			lightningFlash = Math.max(0, lightningFlash - dt * 3.8);
			skyTop.lerp(new Color(0xdcefff), lightningFlash * .65);
			skyHor.lerp(new Color(0xeef7ff), lightningFlash * .65);
		}
		skyDome.mat.uniforms.topColor.value.copy(skyTop);
		skyDome.mat.uniforms.horizonColor.value.copy(skyHor);
		skyDome.mat.uniforms.sunDir.value.set(sunHoriz, Math.max(-.2, sunElev), .35).normalize();
		skyDome.mat.uniforms.starMix.value = isBloodMoonActive ? .85 : nightAmount * (isPrecipitation || isFog ? .15 : 1);
		skyDome.mat.uniforms.sunsetMix.value = isSolarFlareActive ? .95 : twilightAmount * (isStorm ? .2 : 1);
		skyDome.mat.uniforms.uTime.value = elapsedTime;
		cloudMat.color.setHex(0xffffff).lerp(new Color(0xffb47a), twilightAmount * .85).lerp(new Color(2636377), nightAmount * .72).lerp(new Color(5200747), isStorm ? .75 : 0).lerp(new Color(9185336), isBloodMoonActive ? .78 : 0);
		gullBodyMat.color.setHex(0xfffaf0).lerp(new Color(0xffcaa0), twilightAmount * .65);
		const moonAngle = isBloodMoonActive ? Math.PI * .36 : sunAngle + Math.PI;
		moonOrb.position.set(Math.cos(moonAngle) * 240, Math.sin(moonAngle) * 210, -90);
		moonOrb.visible = isBloodMoonActive || nightAmount > .15;
		if (isBloodMoonActive) {
			moonOrbMat.color.setHex(0xff2b3a);
			moonOrb.scale.setScalar(1.42 + Math.sin(elapsedTime * 2.2) * .06);
		} else {
			moonOrbMat.color.setHex(0xe6f2ff);
			moonOrb.scale.setScalar(1);
		}
		scene.background = skyHor;
		const targetFogDensity = isFog ? .0115 : isCycloneActive ? .0112 : isBloodMoonActive ? .0098 : isStorm || isVolcanoActive ? .0074 : isRain ? .0054 : nightAmount > .5 ? .0042 : CONFIG.RENDER.FOG_DENSITY;
		const expFog = scene.fog;
		expFog.color.copy(skyHor);
		expFog.density = MathUtils.lerp(expFog.density, targetFogDensity, Math.min(1, dt * 1.8));
		oceanMat.uniforms.uFogColor.value.copy(skyHor);
		oceanMat.uniforms.uFogDensity.value = expFog.density;
		oceanMat.uniforms.uSunDir.value.copy(skyDome.mat.uniforms.sunDir.value);
		oceanMat.uniforms.uSunTint.value.setRGB(1, .97, .88).lerp(new Color(0xff8e42), Math.max(twilightAmount * .9, isSolarFlareActive ? .85 : 0)).lerp(new Color(0xff384c), isBloodMoonActive ? .85 : 0);
		oceanMat.uniforms.uDeepColor.value.setHex(335931).lerp(new Color(CONFIG.COLORS.SEA_DEEP), dayAmount).lerp(new Color(2632010), twilightAmount * .35).lerp(new Color(3803926), isBloodMoonActive ? .85 : 0);
		oceanMat.uniforms.uShallowColor.value.setHex(1268085).lerp(new Color(CONFIG.COLORS.SEA_SHALLOW), dayAmount).lerp(new Color(7231854), twilightAmount * .28).lerp(new Color(8199726), isBloodMoonActive ? .82 : 0);
		const weatherDim = isCycloneActive ? .44 : isStorm ? .52 : isRain ? .72 : isFog ? .82 : 1;
		if (isBloodMoonActive) {
			scene.environmentIntensity = .16;
			sunLight.color.setHex(0xff3b4d);
			sunLight.intensity = .88 + Math.sin(elapsedTime * 2.5) * .08;
			hemiLight.color.setHex(0x9c1e34);
			hemiLight.groundColor.setHex(3871259);
			hemiLight.intensity = .52;
			fillLight.color.setHex(0xc92642);
			fillLight.intensity = .32;
		} else {
			scene.environmentIntensity = (.1 + dayAmount * .32) * weatherDim + lightningFlash * .35;
			sunLight.color.setHex(8167167).lerp(new Color(0xfff1d4), dayAmount).lerp(new Color(0xff8c42), Math.max(twilightAmount * .85, isSolarFlareActive ? .8 : 0)).lerp(new Color(8168120), isCycloneActive ? .72 : 0);
			sunLight.intensity = (isSolarFlareActive ? 2.15 : .28 + dayAmount * 1.72) * weatherDim + lightningFlash * 2.4;
			hemiLight.color.setHex(2638712).lerp(new Color(0xdef5ff), dayAmount).lerp(new Color(0xd17fb8), twilightAmount * .55).lerp(new Color(5403530), isCycloneActive ? .7 : 0);
			hemiLight.groundColor.setHex(1648688).lerp(new Color(7772764), dayAmount).lerp(new Color(9200450), twilightAmount * .45);
			hemiLight.intensity = (.28 + dayAmount * .64) * weatherDim;
			fillLight.color.setHex(0xa3e2ff).lerp(new Color(0xb874e8), twilightAmount * .65);
			fillLight.intensity = .1 + dayAmount * .32 + twilightAmount * .14;
		}
		const fireflyWeight = MathUtils.clamp(twilightAmount * .9 + nightAmount * .5 + (isBloodMoonActive ? .8 : 0), 0, 1);
		duskFireflyInst.visible = fireflyWeight > .15 && !isStorm;
		if (duskFireflyInst.visible) {
			duskFireflyMat.color.setHex(isBloodMoonActive ? 0xff4252 : 0xffd166);
			duskFireflyMat.opacity = fireflyWeight * .88;
			for (let i = 0; i < duskFireflyCount; i += 1) {
				const fs = duskFireflySeeds[i];
				const a = fs.a + elapsedTime * fs.spd * .25;
				const fx = Math.cos(a) * fs.r + Math.sin(elapsedTime * .9 + fs.ph) * 1.4;
				const fz = Math.sin(a) * fs.r + Math.cos(elapsedTime * .8 + fs.ph) * 1.4;
				const gy = groundHeightAt(fx, fz, worldData);
				const fy = Math.max(.6, gy) + fs.y + Math.sin(elapsedTime * 2.2 + fs.ph) * .35;
				const pulse = .6 + .5 * Math.sin(elapsedTime * 4.5 + fs.ph * 2);
				seasonDummy.position.set(fx, fy, fz);
				seasonDummy.rotation.set(0, 0, 0);
				seasonDummy.scale.setScalar(pulse * fireflyWeight);
				seasonDummy.updateMatrix();
				duskFireflyInst.setMatrixAt(i, seasonDummy.matrix);
			}
			duskFireflyInst.instanceMatrix.needsUpdate = true;
		}
		const showPollen = dayAmount > .35 && !isPrecipitation && !isBloodMoonActive;
		sunPollenInst.visible = showPollen;
		if (showPollen) {
			sunPollenMat.opacity = .52 * dayAmount;
			for (let i = 0; i < sunPollenCount; i += 1) {
				const sp = sunPollenSeeds[i];
				const px = playerState.x + sp.ox + Math.sin(elapsedTime * sp.spd + sp.ph) * 1.6;
				const pz = playerState.z + sp.oz + Math.cos(elapsedTime * sp.spd * .85 + sp.ph) * 1.6;
				const py = Math.max(.5, groundHeightAt(px, pz, worldData)) + sp.y + Math.sin(elapsedTime * 1.4 + sp.ph) * .4;
				seasonDummy.position.set(px, py, pz);
				seasonDummy.rotation.set(0, 0, 0);
				seasonDummy.scale.setScalar(.75 + .35 * Math.sin(elapsedTime * 2.5 + sp.ph));
				seasonDummy.updateMatrix();
				sunPollenInst.setMatrixAt(i, seasonDummy.matrix);
			}
			sunPollenInst.instanceMatrix.needsUpdate = true;
		}
		if (survivalState.activeEvent === "tsunami") {
			tsunamiWaveGroup.visible = true;
			const evDur = CONFIG.SURVIVAL.WORLD_EVENTS.TSUNAMI_DURATION_SEC;
			const waveRadius = survivalState.eventPhase === "warning" ? 122 - (1 - survivalState.eventTimer / CONFIG.SURVIVAL.WORLD_EVENTS.WARNING_SEC) * 18 : 104 - Math.sin((1 - survivalState.eventTimer / evDur) * Math.PI) * 34;
			tsunamiWaveGroup.scale.set(waveRadius, 1, waveRadius * .86);
			tsunamiWaveGroup.position.y = Math.max(.15, survivalState.seaLevelOffset * .72);
		} else tsunamiWaveGroup.visible = false;
		if (survivalState.activeEvent === "volcano_eruption") {
			volcanoAshCooldown -= dt;
			if (volcanoAshCooldown <= 0) {
				volcanoAshCooldown = survivalState.eventPhase === "active" ? .14 : .35;
				spawnVolcanoSteam();
			}
		}
		campPointLight.intensity = !survivalState.fireLit ? 0 : (1.9 + (nightAmount + twilightAmount * .5) * 8.2) * (1 + fireLevelBoost * .54) + Math.sin(elapsedTime * 9) * (.35 + fireLevelBoost * .12);
		campPointLight.distance = 24 + fireLv * 7.5;
		campPointLight.color.setHex(0xff7e26).lerp(new Color(0xffcc68), Math.min(1, fireLevelBoost * .22));
		const wet = survivalState.groundWetness;
		if (activeTerrainMat) {
			activeTerrainMat.roughness = MathUtils.lerp(.88, .24, wet);
			activeTerrainMat.metalness = MathUtils.lerp(.02, .14, wet);
			const dryShade = MathUtils.lerp(1, .78, wet);
			activeTerrainMat.color.setRGB(dryShade * .98, dryShade, dryShade * 1.04);
		}
		if (activeRockMainMat) {
			activeRockMainMat.roughness = MathUtils.lerp(.92, .26, wet);
			activeRockMainMat.color.setHex(CONFIG.COLORS.ROCK_MAIN).multiplyScalar(MathUtils.lerp(1, .74, wet));
		}
		if (activeRockLightMat) {
			activeRockLightMat.roughness = MathUtils.lerp(.88, .28, wet);
			activeRockLightMat.color.setHex(CONFIG.COLORS.ROCK_LIGHT).multiplyScalar(MathUtils.lerp(1, .76, wet));
		}
		if (activePebbleMat) activePebbleMat.roughness = MathUtils.lerp(.88, .22, wet);
		rainInst.visible = isPrecipitation;
		rainRippleInst.visible = isPrecipitation || wet > .35;
		if (isPrecipitation) {
			const spdMult = isStorm ? 1.55 : 1;
			const slant = survivalState.activeEvent === "lightning_storm" ? .44 : isStorm ? .28 : .1;
			for (let i = 0; i < rainCount; i += 1) {
				const ro = rainOffsets[i];
				ro.y -= ro.spd * spdMult * dt;
				if (ro.y < 0) ro.y = 18;
				rainDummy.position.set(playerState.x + ro.x, playerState.y + ro.y, playerState.z + ro.z);
				rainDummy.rotation.set(slant, 0, slant * 1.15);
				rainDummy.scale.set(1, isStorm ? 1.4 : 1, 1);
				rainDummy.updateMatrix();
				rainInst.setMatrixAt(i, rainDummy.matrix);
			}
			rainInst.instanceMatrix.needsUpdate = true;
		}
		if (rainRippleInst.visible) {
			for (let i = 0; i < rippleCount; i += 1) {
				const rp = ripplePool[i];
				rp.age += dt;
				if (rp.age >= rp.life) {
					rp.age = 0;
					const a = Math.random() * Math.PI * 2;
					const rad = 1.2 + Math.random() * 14;
					rp.x = playerState.x + Math.cos(a) * rad;
					rp.z = playerState.z + Math.sin(a) * rad;
					rp.y = Math.max(survivalState.seaLevelOffset + .04, groundHeightAt(rp.x, rp.z, worldData) + .04);
				}
				const t = rp.age / rp.life;
				rainDummy.position.set(rp.x, rp.y, rp.z);
				rainDummy.rotation.set(0, 0, 0);
				rainDummy.scale.setScalar(.35 + t * 1.5);
				rainDummy.updateMatrix();
				rainRippleInst.setMatrixAt(i, rainDummy.matrix);
			}
			rainRippleInst.instanceMatrix.needsUpdate = true;
			rainRippleMat.opacity = isPrecipitation ? .44 : wet * .24;
		}
		let minPredDist = 999;
		let activePredThreat = false;
		for (const actor of survivalState.wildlife.actors) {
			if (!actor.visible || actor.koTimer > 0) continue;
			if (!isHostilePredatorActor(actor)) continue;
			const d = Math.hypot(actor.x - playerState.x, actor.z - playerState.z);
			if (d < minPredDist) minPredDist = d;
			if (actor.attackState === "windup" || actor.attackState === "strike" || d < 12) activePredThreat = true;
		}
		const distVolcano = Math.hypot(playerState.x - CONFIG.ISLAND.VOLCANO.CX, playerState.z - CONFIG.ISLAND.VOLCANO.CZ);
		const hazardEventDanger = survivalState.activeEvent === "tsunami" || survivalState.activeEvent === "volcano_eruption" || survivalState.activeEvent === "earthquake" || survivalState.activeEvent === "lightning_storm" || survivalState.activeEvent === "cyclone" || survivalState.activeEvent === "blood_moon" || survivalState.activeEvent === "solar_flare" ? .58 : 0;
		const predDanger = activePredThreat || survivalState.predatorAlert ? Math.max(.35, 1 - Math.min(18, minPredDist) / 18) : 0;
		const dangerLevel = Math.min(1, Math.max(predDanger, hazardEventDanger, distVolcano < 14 ? (14 - distVolcano) / 16 : 0, survivalState.venomTimer > 0 ? .52 : 0, survivalState.energy < 25 ? .36 : 0));
		const distRuins = Math.hypot(playerState.x - CONFIG.ISLAND.RUINS.CX, playerState.z - CONFIG.ISLAND.RUINS.CZ);
		const distTemple = Math.hypot(playerState.x - CONFIG.ISLAND.SHIPWRECK.HULL_CX, playerState.z - CONFIG.ISLAND.SHIPWRECK.HULL_CZ);
		const distMushroom = Math.hypot(playerState.x - CONFIG.ISLAND.MUSHROOM.CX, playerState.z - CONFIG.ISLAND.MUSHROOM.CZ);
		const minMysticDist = Math.min(distRuins, distTemple, distMushroom);
		const mysticLevel = minMysticDist < 17 ? Math.min(1, (17 - minMysticDist) / 12) : 0;
		soundEngine.updateAmbience(dt, survivalState.weather, playerState.y < 1.1, survivalState.isNight, screenState === "playing", survivalState.nearCampfire, {
			dangerLevel,
			mysticLevel,
			activeEvent: survivalState.activeEvent,
			fireLevel: survivalState.fireLevel,
			screen: screenState
		});
		emberTimer += dt;
		if (emberTimer >= .45) {
			emberTimer = 0;
			if (survivalState.fireLit) {
				const campY = groundHeightAt(CONFIG.ISLAND.CAMPFIRE.CX, CONFIG.ISLAND.CAMPFIRE.CZ, worldData);
				spawnBurstChips(CONFIG.ISLAND.CAMPFIRE.CX, campY, CONFIG.ISLAND.CAMPFIRE.CZ, "ember");
			}
		}
		steamTimer += dt;
		if (steamTimer >= .35) {
			steamTimer = 0;
			spawnVolcanoSteam();
		}
		const updateParticles = (pool, gravity = 0) => {
			for (const p of pool) {
				if (!p.active) continue;
				p.age += dt;
				const t = p.age / p.life;
				if (t >= 1) {
					p.active = false;
					p.mesh.visible = false;
				} else {
					p.vy -= gravity * dt;
					p.mesh.position.x += p.vx * dt;
					p.mesh.position.y += p.vy * dt;
					p.mesh.position.z += p.vz * dt;
					p.mesh.scale.setScalar(Math.max(.04, p.baseScale * (1 - t)));
				}
			}
		};
		updateParticles(dustPool, 0);
		updateParticles(steamPool, 0);
		updateParticles(harvestChipPool, 4.8);
		stackWorldVec.set(playerState.x, playerState.y + 1.05, playerState.z);
		for (const arc of flyingArcPool) {
			if (!arc.active) continue;
			arc.age += dt;
			const t = arc.age / arc.duration;
			if (t >= 1) {
				arc.active = false;
				arc.mesh.visible = false;
			} else {
				const ease = 1 - Math.pow(1 - t, 2);
				arc.mesh.position.lerpVectors(arc.start, stackWorldVec, ease);
				arc.mesh.position.y += Math.sin(t * Math.PI) * 1.45;
				arc.mesh.rotation.x += dt * 8;
				arc.mesh.rotation.y += dt * 6;
			}
		}
		seasonUniformMix.value = survivalState.seasonMix;
		seasonUniformKind.value = survivalState.season === "autumn" ? 1 : survivalState.season === "winter" ? 2 : 0;
		const showSeasonParticles = survivalState.season !== "summer" && survivalState.seasonMix > .08;
		leafSnowInst.visible = showSeasonParticles;
		if (showSeasonParticles) {
			const isAutumn = survivalState.season === "autumn";
			for (let i = 0; i < seasonParticleCount; i += 1) {
				const sp = seasonParticleData[i];
				sp.y -= sp.spd * (isAutumn ? 1.05 : .75) * dt;
				if (sp.y < 0) sp.y = 14;
				const driftX = Math.sin(elapsedTime * 1.4 + sp.phase) * (isAutumn ? 1.3 : .65);
				const driftZ = Math.cos(elapsedTime * 1.1 + sp.phase) * (isAutumn ? 1.1 : .55);
				seasonDummy.position.set(playerState.x + sp.x + driftX, playerState.y + sp.y, playerState.z + sp.z + driftZ);
				seasonDummy.rotation.set(elapsedTime * sp.spin, elapsedTime * sp.spin * .7, elapsedTime * sp.spin * .5);
				seasonDummy.scale.setScalar((isAutumn ? 1.15 : .85) * survivalState.seasonMix);
				seasonDummy.updateMatrix();
				leafSnowInst.setMatrixAt(i, seasonDummy.matrix);
				leafSnowInst.setColorAt(i, isAutumn ? autumnPalette[sp.tintIdx] : winterColor);
			}
			leafSnowInst.instanceMatrix.needsUpdate = true;
			if (leafSnowInst.instanceColor) leafSnowInst.instanceColor.needsUpdate = true;
		}
		for (const [secId, sVis] of secretSpotVisuals.entries()) {
			const discovered = survivalState.discoveredSecrets.includes(secId);
			if (discovered && sVis.openAnim < 1) sVis.openAnim = Math.min(1, sVis.openAnim + dt * 2.8);
			else if (!discovered) sVis.openAnim = 0;
			sVis.lid.rotation.x = -sVis.openAnim * Math.PI * .48;
			const gMat = sVis.glowRing.material;
			gMat.opacity = discovered ? .14 : .58 + Math.sin(elapsedTime * 3.8) * .22;
			sVis.sparkles.forEach((sp, kIdx) => {
				sp.visible = !discovered;
				if (!discovered) {
					const ang = elapsedTime * 2.1 + kIdx / 3 * Math.PI * 2;
					sp.position.set(Math.cos(ang) * .78, 1 + Math.sin(elapsedTime * 3 + kIdx) * .18, Math.sin(ang) * .78);
				}
			});
		}
		for (const [mysId, mVis] of mysterySpotVisuals.entries()) {
			const done = survivalState.discoveredMysteries.includes(mysId);
			const rMat = mVis.ring.material;
			rMat.opacity = done ? .08 : .45 + Math.sin(elapsedTime * 3.2) * .22;
			if (mVis.kind === "unstable_crystal" || mVis.kind === "message_bottle") {
				mVis.core.position.y = done ? -.15 : Math.sin(elapsedTime * 2.4) * .1;
				mVis.core.rotation.y = done ? 0 : elapsedTime * .9;
			} else mVis.core.scale.setScalar(done ? .72 : 1 + Math.sin(elapsedTime * 2.1) * .04);
			mVis.wisps.forEach((wMesh, wIdx) => {
				wMesh.visible = !done;
				if (!done) {
					const ang = elapsedTime * 2.6 + wIdx * Math.PI;
					wMesh.position.set(Math.cos(ang) * .62, .78 + Math.sin(elapsedTime * 3.5 + wIdx) * .2, Math.sin(ang) * .62);
				}
			});
		}
		const applyWeaponGlow = (mat, lvl, hex) => {
			if (lvl <= 1) mat.emissiveIntensity = 0;
			else {
				mat.emissive.setHex(hex);
				mat.emissiveIntensity = .2 + (lvl - 2) * .32 + Math.sin(elapsedTime * 4) * .08;
			}
		};
		applyWeaponGlow(survivor.toolMats.axe, survivalState.weaponLevels.axe, 3929458);
		applyWeaponGlow(survivor.toolMats.spear, survivalState.weaponLevels.spear, 4383743);
		survivor.toolMats.fireSpear.emissive.setHex(0xff5a1f);
		survivor.toolMats.fireSpear.emissiveIntensity = .48 + Math.max(0, survivalState.weaponLevels.spear - 1) * .25 + Math.sin(elapsedTime * 6) * .14;
		applyWeaponGlow(survivor.toolMats.bow, survivalState.weaponLevels.bow, 0x9eff3d);
		applyWeaponGlow(survivor.toolMats.hammer, survivalState.weaponLevels.hammer, 0xffc833);
		for (const bp of boltPool) {
			if (!bp.active) continue;
			bp.age += dt;
			if (bp.age >= .28) {
				bp.active = false;
				bp.mesh.visible = false;
			} else {
				const s = 1 - bp.age / .28;
				bp.mesh.scale.set(s, 1, s);
			}
		}
		for (const cs of clawSlashPool) {
			if (!cs.active) continue;
			cs.age += dt;
			const t = cs.age / .26;
			if (t >= 1) {
				cs.active = false;
				cs.mesh.visible = false;
			} else {
				cs.mesh.scale.setScalar(.85 + t * .7);
				cs.mat.opacity = .95 * (1 - t);
			}
		}
		if (clickWalkTarget && clickWalkTarget.markerTimer > 0) {
			clickWalkTarget.markerTimer -= dt;
			clickRingMesh.scale.setScalar(1 + Math.sin(elapsedTime * 10) * .14);
			if (clickWalkTarget.markerTimer <= 0 && clickRingMesh.visible) clickRingMesh.visible = false;
		}
		if (screenState === "playing" && survivalState.gameOutcome === "playing" && !isPaused) {
			let moveX = joystickInput.dx;
			let moveZ = joystickInput.dy;
			if (activeKeys.has("KeyA") || activeKeys.has("ArrowLeft")) moveX -= 1;
			if (activeKeys.has("KeyD") || activeKeys.has("ArrowRight")) moveX += 1;
			if (activeKeys.has("KeyW") || activeKeys.has("ArrowUp")) moveZ -= 1;
			if (activeKeys.has("KeyS") || activeKeys.has("ArrowDown")) moveZ += 1;
			let mag = Math.hypot(moveX, moveZ);
			if (mag > .14) {
				clickWalkTarget = null;
				clickRingMesh.visible = false;
			} else if (clickWalkTarget) {
				const dx = clickWalkTarget.x - playerState.x;
				const dz = clickWalkTarget.z - playerState.z;
				const dist = Math.hypot(dx, dz);
				if (dist <= clickWalkTarget.range) {
					if (clickWalkTarget.kind && clickWalkTarget.id) requestTargetInteract(survivalState, clickWalkTarget.kind, clickWalkTarget.id);
					clickWalkTarget = null;
					clickRingMesh.visible = false;
				} else {
					moveX = dx / dist;
					moveZ = dz / dist;
					mag = 1;
				}
			}
			if (mag > 1) {
				moveX /= mag;
				moveZ /= mag;
			}
			const prevSwimming = survivalState.isSwimming;
			const speedScale = getPlayerSpeedScale(survivalState);
			const kbSpeed = Math.hypot(knockbackVel.x, knockbackVel.z);
			let inputX = moveX;
			let inputZ = moveZ;
			let effSpeedScale = speedScale;
			if (kbSpeed > .25) {
				const kbDirX = knockbackVel.x / CONFIG.PLAYER.MOVE_SPEED;
				const kbDirZ = knockbackVel.z / CONFIG.PLAYER.MOVE_SPEED;
				inputX = moveX * speedScale + kbDirX;
				inputZ = moveZ * speedScale + kbDirZ;
				effSpeedScale = Math.max(speedScale, Math.hypot(inputX, inputZ));
				if (effSpeedScale > .001) {
					inputX /= effSpeedScale;
					inputZ /= effSpeedScale;
				}
				const kbDecay = Math.exp(-8.5 * dt);
				knockbackVel.x *= kbDecay;
				knockbackVel.z *= kbDecay;
			} else {
				knockbackVel.x = 0;
				knockbackVel.z = 0;
			}
			const nextPos = stepPlayerPhysics({
				x: playerState.x,
				z: playerState.z
			}, inputX, inputZ, dt, worldData, effSpeedScale, survivalState.seaLevelOffset);
			playerState.x = nextPos.x;
			playerState.y = nextPos.y;
			playerState.z = nextPos.z;
			if (!prevSwimming && nextPos.isSwimming) soundEngine.playSwimSplash();
			if (survivalState.activeEvent === "tsunami" && survivalState.eventPhase === "active" && playerState.y < survivalState.seaLevelOffset + .38) {
				const distCenter = Math.hypot(playerState.x, playerState.z);
				if (distCenter > 5) {
					const pushPos = stepPlayerPhysics({
						x: playerState.x,
						z: playerState.z
					}, -playerState.x / distCenter * .72, -playerState.z / distCenter * .72, dt, worldData, .85, survivalState.seaLevelOffset);
					playerState.x = pushPos.x;
					playerState.y = pushPos.y;
					playerState.z = pushPos.z;
				}
			}
			if (survivalState.activeEvent === "earthquake" && survivalState.eventPhase === "active") {
				quakeStumbleCooldown -= dt;
				quakeDustCooldown -= dt;
				if (quakeStumbleCooldown <= 0) {
					quakeStumbleCooldown = 2.1;
					const qAng = elapsedTime * 5.7;
					knockbackVel.x += Math.cos(qAng) * 4.4;
					knockbackVel.z += Math.sin(qAng) * 4.4;
					hitShakeTimer = Math.max(hitShakeTimer, .22);
					soundEngine.playEarthquake();
				}
				if (quakeDustCooldown <= 0) {
					quakeDustCooldown = .24;
					const da = Math.random() * Math.PI * 2;
					const dr = 1.6 + Math.random() * 6.5;
					const dx = playerState.x + Math.cos(da) * dr;
					const dz = playerState.z + Math.sin(da) * dr;
					spawnDustPuff(dx, groundHeightAt(dx, dz, worldData), dz);
				}
			}
			if ((survivalState.activeEvent === "lightning_storm" || survivalState.activeEvent === "cyclone") && survivalState.eventPhase === "active") {
				const isCycloneGust = survivalState.activeEvent === "cyclone";
				const gustAngle = isCycloneGust ? elapsedTime * 1.45 : elapsedTime * .5;
				const windX = isCycloneGust ? Math.cos(gustAngle) * .52 : .32 + Math.sin(elapsedTime * 1.9) * .14;
				const windZ = isCycloneGust ? Math.sin(gustAngle) * .52 : .18 + Math.cos(elapsedTime * 1.5) * .1;
				const windPos = stepPlayerPhysics({
					x: playerState.x,
					z: playerState.z
				}, windX, windZ, dt, worldData, isCycloneGust ? .62 : .42, survivalState.seaLevelOffset);
				playerState.x = windPos.x;
				playerState.y = windPos.y;
				playerState.z = windPos.z;
			}
			const survivalRes = stepSurvivalSystem(survivalState, playerState.x, playerState.z, nextPos.moved, dt, worldData, false, nextPos.isSwimming);
			for (let i = 0; i < hazardVisPool.length; i += 1) {
				const hv = hazardVisPool[i];
				const hz = survivalState.hazardImpacts[i];
				if (!hz) {
					hv.ring.visible = false;
					hv.disc.visible = false;
					hv.proj.visible = false;
					hv.whirlwind.visible = false;
					continue;
				}
				const hy = Math.max(survivalState.seaLevelOffset + .06, groundHeightAt(hz.x, hz.z, worldData) + .08);
				const prog = 1 - Math.max(0, hz.delayTimer) / Math.max(.1, hz.maxDelay);
				const isSolarMeteor = hz.kind === "meteor" && survivalState.activeEvent === "solar_flare";
				const colorHex = hz.kind === "lightning" ? 6485759 : isSolarMeteor ? 0xff7b1c : hz.kind === "meteor" ? 0xc27aff : hz.kind === "boulder" ? 0xc98a4b : hz.kind === "whirlwind" ? 8187647 : 0xff451a;
				hv.ringMat.color.setHex(colorHex);
				hv.discMat.color.setHex(colorHex);
				hv.projMat.color.setHex(colorHex);
				hv.whirlwindMat.color.setHex(colorHex);
				hv.ring.visible = !hz.resolved;
				hv.disc.visible = !hz.resolved;
				hv.ring.position.set(hz.x, hy, hz.z);
				hv.disc.position.set(hz.x, hy - .01, hz.z);
				hv.ring.scale.setScalar(hz.radius);
				hv.disc.scale.setScalar(hz.radius * (.2 + prog * .8));
				if (!hz.resolved && hz.kind === "whirlwind") {
					hv.proj.visible = false;
					hv.whirlwind.visible = true;
					hv.whirlwind.position.set(hz.x, hy, hz.z);
					hv.whirlwind.rotation.y = elapsedTime * 11.5 + i;
					const swirlScale = .65 + prog * .85;
					hv.whirlwind.scale.set(swirlScale, .75 + prog * .7, swirlScale);
					hv.whirlwindMat.opacity = .38 + prog * .36;
				} else if (!hz.resolved && hz.kind !== "lightning") {
					hv.whirlwind.visible = false;
					hv.proj.visible = true;
					hv.proj.position.set(hz.x, hy + (1 - prog) * 22, hz.z);
					hv.proj.rotation.set(elapsedTime * 5.2, elapsedTime * 4.1, 0);
					hv.proj.scale.setScalar(hz.kind === "boulder" ? 1.45 + prog * .65 : isSolarMeteor ? 1.35 + prog * .7 : 1.05 + prog * .55);
				} else {
					hv.proj.visible = false;
					hv.whirlwind.visible = false;
				}
			}
			for (let i = 0; i < lavaPoolMeshes.length; i += 1) {
				const lpm = lavaPoolMeshes[i];
				const lp = survivalState.lavaPools[i];
				if (!lp) {
					lpm.mesh.visible = false;
					continue;
				}
				lpm.mesh.visible = true;
				const lpy = groundHeightAt(lp.x, lp.z, worldData) + .06;
				lpm.mesh.position.set(lp.x, lpy, lp.z);
				lpm.mesh.scale.setScalar(lp.radius * (.94 + Math.sin(elapsedTime * 8 + i) * .06));
				lpm.mat.opacity = Math.min(.85, lp.timer / 4.5 * .9);
			}
			for (const hs of survivalRes.hazardStrikes) {
				const sy = Math.max(survivalState.seaLevelOffset, groundHeightAt(hs.x, hs.z, worldData));
				if (hs.kind === "lightning") {
					soundEngine.playLightningStrike();
					lightningFlash = .85;
					for (const bp of boltPool) if (!bp.active) {
						bp.active = true;
						bp.age = 0;
						bp.mesh.position.set(hs.x, sy, hs.z);
						bp.mesh.scale.set(1, 1, 1);
						bp.mesh.visible = true;
						break;
					}
				} else if (hs.kind === "boulder") {
					soundEngine.playEarthquake();
					spawnBurstChips(hs.x, sy + .3, hs.z, "chipWood");
				} else {
					soundEngine.playHammerSlam();
					spawnBurstChips(hs.x, sy + .3, hs.z, "ember");
				}
			}
			if (survivalRes.predatorStrikes.length > 0) {
				const ps = survivalRes.predatorStrikes[0];
				knockbackVel.x += ps.knockbackX * ps.knockbackForce;
				knockbackVel.z += ps.knockbackZ * ps.knockbackForce;
				const kbMag = Math.hypot(knockbackVel.x, knockbackVel.z);
				if (kbMag > 11) {
					knockbackVel.x = knockbackVel.x / kbMag * 11;
					knockbackVel.z = knockbackVel.z / kbMag * 11;
				}
				hitShakeTimer = .28;
				recoilTimer = .25;
				const clawY = Math.max(playerState.y, survivalState.seaLevelOffset) + .88;
				for (const cs of clawSlashPool) if (!cs.active) {
					cs.active = true;
					cs.age = 0;
					cs.mesh.position.set(playerState.x, clawY, playerState.z);
					cs.mesh.rotation.y = Math.atan2(ps.x - playerState.x, ps.z - playerState.z);
					cs.mesh.scale.setScalar(.95);
					cs.mat.opacity = .95;
					cs.mesh.visible = true;
					break;
				}
			}
			if (survivalRes.poisonedSec) {
				soundEngine.playPoisonHiss();
				spawnBurstChips(playerState.x, playerState.y + .75, playerState.z, "wood");
				callbacks.onNotice?.("گزش مار سمی! زهر در بدن پخش شد — از پادزهر استفاده کن یا به چشمه بلورین برو");
			}
			if (survivalState.venomTimer > 0) {
				poisonChipTimer -= dt;
				if (poisonChipTimer <= 0) {
					poisonChipTimer = .65;
					spawnBurstChips(playerState.x, playerState.y + .65, playerState.z, "wood");
				}
			}
			if (dotDamageFxTimer > 0) dotDamageFxTimer = Math.max(0, dotDamageFxTimer - dt);
			if (survivalRes.damageTaken >= 3) {
				soundEngine.playHitDamage();
				const pt = projectWorldToViewport(playerState.x, playerState.y + 1.45, playerState.z);
				callbacks.onDamageTaken?.(Math.round(survivalRes.damageTaken), pt.x, pt.y);
			} else if (survivalRes.damageTaken > 0) {
				dotDamageAccum += survivalRes.damageTaken;
				if (dotDamageFxTimer <= 0 && dotDamageAccum >= 1) {
					dotDamageFxTimer = .7;
					const shownDmg = Math.max(1, Math.round(dotDamageAccum));
					dotDamageAccum = 0;
					soundEngine.playHitDamage();
					const pt = projectWorldToViewport(playerState.x, playerState.y + 1.45, playerState.z);
					callbacks.onDamageTaken?.(shownDmg, pt.x, pt.y);
				}
			} else dotDamageAccum = 0;
			if (combatLungeTimer > 0) combatLungeTimer = Math.max(0, combatLungeTimer - dt);
			for (const [fId, fTime] of actorHitFlash.entries()) if (fTime <= dt) actorHitFlash.delete(fId);
			else actorHitFlash.set(fId, fTime - dt);
			if (survivalRes.meleeStrike) {
				const ms = survivalRes.meleeStrike;
				soundEngine.playWeaponStrike(survivalState.equippedWeapon);
				actorHitFlash.set(ms.actorId, .28);
				combatLungeTimer = .28;
				spawnBurstChips(ms.x, ms.y + .45, ms.z, "meat");
				if (survivalState.hasFireSpear || survivalState.equippedWeapon === "bow" && survivalState.weaponLevels.bow >= 4) spawnBurstChips(ms.x, ms.y + .55, ms.z, "ember");
				const pt = projectWorldToViewport(ms.x, ms.y + 1, ms.z);
				callbacks.onCombatHit?.(ms.damage, pt.x, pt.y, ms.nameFa, ms.defeated);
				if (ms.defeated) callbacks.onNotice?.(`${ms.nameFa} شکست خورد!`);
			}
			if (survivalRes.boatVoyageVictoryReady) startEndingCutscene();
			const activeNode = survivalState.activeNodeId ? survivalState.nodes.find((n) => n.id === survivalState.activeNodeId) : void 0;
			const activePad = survivalState.activeBuildId ? survivalState.buildPads.find((p) => p.id === survivalState.activeBuildId) : void 0;
			const activePrey = survivalState.activeHuntActorId ? survivalState.wildlife.actors.find((a) => a.id === survivalState.activeHuntActorId) : void 0;
			if (activePad) {
				harvestRingMesh.visible = true;
				harvestRingMesh.position.set(activePad.x, activePad.y + .08, activePad.z);
				harvestRingMat.uniforms.uProgress.value = survivalState.actionProgress;
				harvestRingMat.uniforms.uColor.value.setHex(6550158);
				focusRingMesh.visible = false;
			} else if (activeNode) {
				harvestRingMesh.visible = true;
				harvestRingMesh.position.set(activeNode.x, activeNode.y + .08, activeNode.z);
				harvestRingMat.uniforms.uProgress.value = survivalState.harvestProgress;
				harvestRingMat.uniforms.uColor.value.setHex(activeNode.kind === "banana" ? 0xffe042 : 0xffe14d);
				focusRingMesh.visible = false;
			} else if (activePrey) {
				harvestRingMesh.visible = true;
				harvestRingMesh.position.set(activePrey.x, activePrey.y + .08, activePrey.z);
				harvestRingMat.uniforms.uProgress.value = survivalState.huntProgress;
				harvestRingMat.uniforms.uColor.value.setHex(0xff5e3a);
				focusRingMesh.visible = false;
			} else {
				harvestRingMesh.visible = false;
				const ft = survivalState.focusedTarget;
				if (ft) {
					focusRingMesh.visible = true;
					focusRingMesh.position.set(ft.x, ft.y + .09, ft.z);
					focusRingMesh.scale.setScalar(1 + Math.sin(elapsedTime * 5.2) * .08);
					focusRingMat.color.setHex(ft.blockedReason ? 0xff7854 : ft.kind === "prey" ? 0xffcb45 : 5436159);
				} else focusRingMesh.visible = false;
			}
			if (survivalRes.harvested) {
				const h = survivalRes.harvested;
				if (h.kind === "fish") soundEngine.playSplash();
				else if (h.kind === "shell") soundEngine.playShellPickup();
				else if (h.kind === "banana" || h.kind === "berries") soundEngine.playForage();
				else soundEngine.playPickup();
				spawnBurstChips(h.x, h.y, h.z, h.kind);
				spawnFlyingPropToBack(h.kind, h.x, h.y, h.z);
				const treeBind = treeNodeVisuals.get(h.nodeId);
				if (treeBind) {
					treeBind.wobble = .45;
					treeBind.fallDirAngle = Math.atan2(h.x - playerState.x, h.z - playerState.z);
					treeBind.dirty = true;
				}
				if (callbacks.onResourceFly) {
					const pt = projectWorldToViewport(h.x, h.y + 1.4, h.z);
					callbacks.onResourceFly({
						id: flyEventSeq++,
						kind: h.kind,
						startX: pt.x,
						startY: pt.y
					});
				}
			}
			if (survivalRes.arrowShot) {
				soundEngine.playBowShot();
				const ar = survivalRes.arrowShot;
				for (const p of arrowPool) if (!p.active) {
					p.active = true;
					p.age = 0;
					p.duration = .22;
					p.start.set(ar.fromX, ar.fromY, ar.fromZ);
					p.end.set(ar.toX, ar.toY, ar.toZ);
					p.mesh.position.copy(p.start);
					p.mesh.lookAt(p.end);
					p.mesh.visible = true;
					break;
				}
			}
			if (survivalRes.hammerSlam) {
				soundEngine.playHammerSlam();
				const hs = survivalRes.hammerSlam;
				hammerWaveAge = 0;
				hammerRingMesh.position.set(hs.x, playerState.y + .14, hs.z);
				hammerRingMesh.scale.setScalar(.6);
				hammerRingMesh.visible = true;
				spawnBurstChips(hs.x, playerState.y + .1, hs.z, "chipWood");
				if (hs.lightningStrike) {
					soundEngine.playLightningStrike();
					for (const bp of boltPool) if (!bp.active) {
						bp.active = true;
						bp.age = 0;
						bp.mesh.position.set(hs.x, playerState.y, hs.z);
						bp.mesh.scale.set(1, 1, 1);
						bp.mesh.visible = true;
						break;
					}
				}
			}
			if (survivalRes.fishingMissed) {
				soundEngine.playFishEscape();
				callbacks.onNotice?.(survivalRes.fishingMissed.notice);
			}
			if (survivalRes.openedSecret) {
				const sec = survivalRes.openedSecret;
				if (sec.isTrap) {
					soundEngine.playSecretTrap();
					hitShakeTimer = Math.max(hitShakeTimer, .28);
					spawnBurstChips(sec.x, sec.y + .6, sec.z, "wood");
					const pt = projectWorldToViewport(playerState.x, playerState.y + 1.45, playerState.z);
					callbacks.onDamageTaken?.(Math.max(1, Math.abs(Math.round(sec.energyDelta))), pt.x, pt.y);
					callbacks.onNotice?.(sec.notice);
				} else {
					soundEngine.playSecretReward();
					spawnBurstChips(sec.x, sec.y + .6, sec.z, "ember");
					callbacks.onNotice?.(sec.notice);
					if (callbacks.onResourceFly && sec.coinsDelta > 0) {
						const pt = projectWorldToViewport(sec.x, sec.y + 1.2, sec.z);
						callbacks.onResourceFly({
							id: flyEventSeq++,
							kind: "coin",
							startX: pt.x,
							startY: pt.y
						});
					}
				}
			}
			if (survivalRes.openedMystery) {
				const mys = survivalRes.openedMystery;
				if (mys.isHarmful) {
					soundEngine.playSecretTrap();
					hitShakeTimer = Math.max(hitShakeTimer, .3);
					spawnBurstChips(mys.x, mys.y + .65, mys.z, "wood");
					const pt = projectWorldToViewport(playerState.x, playerState.y + 1.45, playerState.z);
					callbacks.onDamageTaken?.(Math.max(1, Math.abs(Math.round(mys.energyDelta))), pt.x, pt.y);
					callbacks.onNotice?.(mys.notice);
				} else {
					soundEngine.playSecretReward();
					spawnBurstChips(mys.x, mys.y + .65, mys.z, "ember");
					callbacks.onNotice?.(mys.notice);
					if (callbacks.onResourceFly && mys.coinsDelta > 0) {
						const pt = projectWorldToViewport(mys.x, mys.y + 1.2, mys.z);
						callbacks.onResourceFly({
							id: flyEventSeq++,
							kind: "coin",
							startX: pt.x,
							startY: pt.y
						});
					}
				}
			}
			if (survivalRes.playerLevelUp !== void 0) {
				soundEngine.playLevelUp();
				callbacks.onNotice?.(`تبریک! سطح ماجراجو به ${toPersianDigits(survivalRes.playerLevelUp)} ارتقا یافت!`);
			}
			if (survivalRes.weaponLevelUps.length > 0) {
				soundEngine.playLevelUp();
				const up = survivalRes.weaponLevelUps[0];
				const wSpec = CONFIG.WEAPON_SPECS.find((w) => w.id === up.weaponId);
				if (wSpec) callbacks.onNotice?.(`سلاح ${wSpec.nameFa} به سطح مهارت ${toPersianDigits(up.newLevel)} رسید!`);
			}
			if (survivalRes.hunted) {
				const ht = survivalRes.hunted;
				soundEngine.playPickup();
				spawnBurstChips(ht.x, ht.y + .2, ht.z, "meat");
				spawnFlyingPropToBack("meat", ht.x, ht.y + .2, ht.z);
				if (callbacks.onResourceFly) {
					const pt = projectWorldToViewport(ht.x, ht.y + .9, ht.z);
					callbacks.onResourceFly({
						id: flyEventSeq++,
						kind: "meat",
						startX: pt.x,
						startY: pt.y
					});
				}
			}
			if (survivalRes.cookedCount > 0) {
				soundEngine.playCook();
				if (callbacks.onResourceFly) {
					const campY = groundHeightAt(CONFIG.ISLAND.CAMPFIRE.CX, CONFIG.ISLAND.CAMPFIRE.CZ, worldData);
					const pt = projectWorldToViewport(CONFIG.ISLAND.CAMPFIRE.CX, campY + 1.1, CONFIG.ISLAND.CAMPFIRE.CZ);
					callbacks.onResourceFly({
						id: flyEventSeq++,
						kind: "cookedFish",
						startX: pt.x,
						startY: pt.y
					});
				}
			}
			if (survivalRes.cookedMeatCount > 0) {
				soundEngine.playCook();
				if (callbacks.onResourceFly) {
					const campY = groundHeightAt(CONFIG.ISLAND.CAMPFIRE.CX, CONFIG.ISLAND.CAMPFIRE.CZ, worldData);
					const pt = projectWorldToViewport(CONFIG.ISLAND.CAMPFIRE.CX, campY + 1.1, CONFIG.ISLAND.CAMPFIRE.CZ);
					callbacks.onResourceFly({
						id: flyEventSeq++,
						kind: "cookedMeat",
						startX: pt.x,
						startY: pt.y
					});
				}
			}
			if (survivalRes.roastedBananaCount > 0) {
				soundEngine.playCook();
				if (callbacks.onResourceFly) {
					const campY = groundHeightAt(CONFIG.ISLAND.CAMPFIRE.CX, CONFIG.ISLAND.CAMPFIRE.CZ, worldData);
					const pt = projectWorldToViewport(CONFIG.ISLAND.CAMPFIRE.CX, campY + 1.1, CONFIG.ISLAND.CAMPFIRE.CZ);
					callbacks.onResourceFly({
						id: flyEventSeq++,
						kind: "roastedBanana",
						startX: pt.x,
						startY: pt.y
					});
				}
			}
			if (survivalRes.builtUpgrade) {
				soundEngine.playLevelUp();
				const b = survivalRes.builtUpgrade;
				spawnBurstChips(b.x, b.y + .4, b.z, "chipWood");
			}
			if (survivalRes.earnedCoins > 0 && callbacks.onResourceFly) {
				const campY = groundHeightAt(CONFIG.ISLAND.CAMPFIRE.CX, CONFIG.ISLAND.CAMPFIRE.CZ, worldData);
				const pt = projectWorldToViewport(CONFIG.ISLAND.CAMPFIRE.CX, campY + 1.2, CONFIG.ISLAND.CAMPFIRE.CZ);
				callbacks.onResourceFly({
					id: flyEventSeq++,
					kind: "coin",
					startX: pt.x,
					startY: pt.y
				});
			}
			if (survivalRes.eventStarted) {
				soundEngine.playEventAlert(survivalRes.eventStarted.kind);
				callbacks.onNotice?.(survivalRes.eventStarted.notice);
			}
			if (survivalRes.eventEndedNotice) callbacks.onNotice?.(survivalRes.eventEndedNotice);
			if (survivalRes.campfireExtinguishedNotice) {
				soundEngine.playHitDamage();
				callbacks.onNotice?.(survivalRes.campfireExtinguishedNotice);
			}
			if (survivalRes.boatVoyageNotice) {
				soundEngine.playSplash();
				callbacks.onNotice?.(survivalRes.boatVoyageNotice);
			}
			if (survivalRes.discoveredSpecies.length > 0 && callbacks.onNotice) {
				const sp = getAnimalSpecies(survivalRes.discoveredSpecies[0]);
				if (sp) callbacks.onNotice(`گونه جدید کشف شد: ${sp.nameFa}`);
			}
			if (survivalRes.fireLitNow) {
				soundEngine.playFireIgnite();
				const campY = groundHeightAt(CONFIG.ISLAND.CAMPFIRE.CX, CONFIG.ISLAND.CAMPFIRE.CZ, worldData);
				spawnBurstChips(CONFIG.ISLAND.CAMPFIRE.CX, campY + .45, CONFIG.ISLAND.CAMPFIRE.CZ, "ember");
				callbacks.onNotice?.("آتش کمپ روشن شد! اکنون می‌توانی غذا بپزی و شب را گرم بمانی");
			}
			if (survivalRes.wreckSalvaged) {
				soundEngine.playSecretOpen();
				const ws = survivalRes.wreckSalvaged;
				spawnBurstChips(ws.x, ws.y + .65, ws.z, "ember");
				callbacks.onNotice?.("تجهیزات لاشه هواپیما پیدا شد (+۳ چوب، +۸ سکه و ۱ پادزهر)");
			}
			if (survivalRes.boneInspected) {
				soundEngine.playSecretOpen();
				const bi = survivalRes.boneInspected;
				spawnBurstChips(bi.x, bi.y + .45, bi.z, "ember");
				callbacks.onNotice?.(`${bi.nameFa}: ${bi.loreFa}`);
			}
			if (survivalRes.templeOpened) {
				soundEngine.playTempleUnlock();
				const ty = groundHeightAt(CONFIG.ISLAND.SHIPWRECK.HULL_CX, CONFIG.ISLAND.SHIPWRECK.HULL_CZ, worldData);
				spawnBurstChips(CONFIG.ISLAND.SHIPWRECK.HULL_CX, ty + 1.25, CONFIG.ISLAND.SHIPWRECK.HULL_CZ, "ember");
				callbacks.onNotice?.(survivalRes.templeOpened.notice);
				if (callbacks.onResourceFly) {
					const pt = projectWorldToViewport(CONFIG.ISLAND.SHIPWRECK.HULL_CX, ty + 1.6, CONFIG.ISLAND.SHIPWRECK.HULL_CZ);
					callbacks.onResourceFly({
						id: flyEventSeq++,
						kind: "coin",
						startX: pt.x,
						startY: pt.y
					});
				}
			}
			if (survivalRes.templeLockedNotice) {
				soundEngine.playClick();
				callbacks.onNotice?.(survivalRes.templeLockedNotice);
			}
			if (survivalRes.disasterChallengeOutcome) {
				const ch = survivalRes.disasterChallengeOutcome;
				if (ch.completed) {
					soundEngine.playLevelUp();
					callbacks.onNotice?.(`پیروزی در ${ch.titleFa}! (+${toPersianDigits(ch.rewardCoins)} سکه و ۱ امتیاز مهارت)`);
				} else callbacks.onNotice?.(`${ch.titleFa} با آسیب به پایان رسید`);
			}
			for (const ar of arrowPool) {
				if (!ar.active) continue;
				ar.age += dt;
				const t = ar.age / ar.duration;
				if (t >= 1) {
					ar.active = false;
					ar.mesh.visible = false;
				} else {
					ar.mesh.position.lerpVectors(ar.start, ar.end, t);
					ar.mesh.position.y += Math.sin(t * Math.PI) * .42;
				}
			}
			if (hammerWaveAge >= 0) {
				hammerWaveAge += dt;
				const ht = hammerWaveAge / .42;
				if (ht >= 1) {
					hammerWaveAge = -1;
					hammerRingMesh.visible = false;
				} else {
					hammerRingMesh.scale.setScalar(.6 + ht * CONFIG.SURVIVAL.HAMMER_AOE_RANGE);
					hammerRingMat.opacity = .85 * (1 - ht);
				}
			}
			if (survivalState.eventPhase === "active" && (survivalState.activeEvent === "volcano_eruption" || survivalState.activeEvent === "meteor_shower")) {
				eventProjSpawnTimer -= dt;
				if (eventProjSpawnTimer <= 0) {
					eventProjSpawnTimer = survivalState.activeEvent === "volcano_eruption" ? .28 : .35;
					for (const ep of eventProjPool) {
						if (ep.active) continue;
						ep.active = true;
						ep.age = 0;
						if (survivalState.activeEvent === "volcano_eruption") {
							ep.mesh.material = lavaBombMat;
							ep.life = 1.6;
							ep.gravity = 12.5;
							const a = Math.random() * Math.PI * 2;
							const spd = 4.5 + Math.random() * 5.5;
							const volcY = groundHeightAt(CONFIG.ISLAND.VOLCANO.CX, CONFIG.ISLAND.VOLCANO.CZ, worldData);
							ep.mesh.position.set(CONFIG.ISLAND.VOLCANO.CX, volcY + 2.2, CONFIG.ISLAND.VOLCANO.CZ);
							ep.vx = Math.cos(a) * spd;
							ep.vy = 11.5 + Math.random() * 4.5;
							ep.vz = Math.sin(a) * spd;
						} else {
							ep.mesh.material = meteorMat;
							ep.life = 1.1;
							ep.gravity = 0;
							ep.mesh.position.set(playerState.x + (Math.random() - .5) * 42, 22, playerState.z + (Math.random() - .5) * 32);
							ep.vx = -10.5;
							ep.vy = -17.5;
							ep.vz = 5.5;
						}
						ep.mesh.scale.setScalar(1);
						ep.mesh.visible = true;
						break;
					}
				}
			}
			for (const ep of eventProjPool) {
				if (!ep.active) continue;
				ep.age += dt;
				const t = ep.age / ep.life;
				if (t >= 1) {
					ep.active = false;
					ep.mesh.visible = false;
				} else {
					ep.vy -= ep.gravity * dt;
					ep.mesh.position.x += ep.vx * dt;
					ep.mesh.position.y += ep.vy * dt;
					ep.mesh.position.z += ep.vz * dt;
					ep.mesh.scale.setScalar(Math.max(.25, 1.15 - t * .75));
				}
			}
			for (const [padId, pVis] of buildPadVisuals.entries()) {
				const isBuilt = survivalState.buildings[padId];
				const targetProg = isBuilt ? 1 : survivalState.buildProgress[padId];
				if (pVis.pieceSoundCooldown > 0) pVis.pieceSoundCooldown = Math.max(0, pVis.pieceSoundCooldown - dt);
				if (targetProg < pVis.visualProgress - .01) {
					pVis.visualProgress = targetProg;
					for (const pc of pVis.pieces) {
						pc.locked = false;
						pc.mesh.visible = false;
					}
				} else if (pVis.visualProgress < targetProg) pVis.visualProgress = Math.min(targetProg, pVis.visualProgress + dt * .62);
				const prog = pVis.visualProgress;
				pVis.builtGroup.visible = prog > .004;
				pVis.padGroup.visible = !isBuilt && prog < .985;
				if (!pVis.builtGroup.visible) continue;
				const padSite = survivalState.buildPads.find((p) => p.id === padId);
				for (const pc of pVis.pieces) {
					const span = Math.max(.05, pc.endAt - pc.startAt);
					const localT = MathUtils.clamp((prog - pc.startAt) / span, 0, 1);
					if (localT <= .002) {
						pc.mesh.visible = false;
						continue;
					}
					pc.mesh.visible = true;
					const ease = 1 - Math.pow(1 - localT, 3);
					const inv = 1 - ease;
					const arcLift = Math.sin(localT * Math.PI) * .58;
					pc.mesh.position.set(pc.finalPos.x + pc.startOffset.x * inv, pc.finalPos.y + pc.startOffset.y * inv + arcLift, pc.finalPos.z + pc.startOffset.z * inv);
					pc.mesh.rotation.set(pc.finalRot.x + pc.startRotOffset.x * inv, pc.finalRot.y + pc.startRotOffset.y * inv, pc.finalRot.z + pc.startRotOffset.z * inv);
					const popScale = localT >= 1 ? 1 : .72 + ease * .28 + Math.sin(localT * Math.PI) * .08;
					pc.mesh.scale.set(pc.finalScale.x * popScale, pc.finalScale.y * popScale, pc.finalScale.z * popScale);
					if (localT >= 1 && !pc.locked) {
						pc.locked = true;
						if (pVis.pieceSoundCooldown <= 0 && prog < .99) {
							pVis.pieceSoundCooldown = .14;
							soundEngine.playBuildTick();
							if (padSite) spawnBurstChips(padSite.x, padSite.y + .55, padSite.z, "chipWood");
						}
					}
				}
			}
			let predRingIdx = 0;
			const nextWindupIds = /* @__PURE__ */ new Set();
			for (const actor of survivalState.wildlife.actors) {
				const rig = animalRigBindings.get(actor.id);
				const spec = getAnimalSpecies(actor.speciesId);
				if (!rig || !spec) continue;
				rig.group.visible = actor.visible;
				if (!actor.visible) continue;
				const emergeAlpha = MathUtils.clamp(actor.emergeAlpha ?? 1, 0, 1);
				const emergeScale = .25 + .75 * emergeAlpha;
				rig.group.scale.setScalar(spec.scale * emergeScale);
				const emergeSinkY = spec.flying ? 0 : -(1 - emergeAlpha) * .38;
				rig.group.position.set(actor.x, actor.y + emergeSinkY, actor.z);
				rig.group.rotation.y = actor.yaw;
				if (rig.shadowMesh) {
					if (spec.flying) {
						const gY = groundHeightAt(actor.x, actor.z, worldData);
						const altitude = Math.max(0, actor.y - gY);
						rig.shadowMesh.position.y = (gY - actor.y + .04) / Math.max(.2, spec.scale * emergeScale);
						rig.shadowMesh.scale.setScalar(MathUtils.clamp(1.12 - altitude * .08, .42, 1));
					} else {
						rig.shadowMesh.position.y = .03 - emergeSinkY / Math.max(.2, spec.scale * emergeScale);
						rig.shadowMesh.scale.setScalar(emergeScale);
					}
				}
				if (actor.koTimer > 0) {
					const koT = 1 - actor.koTimer / .55;
					rig.bodyGroup.rotation.z = koT * Math.PI * .48;
					rig.bodyGroup.position.y = -koT * .08;
					rig.bodyGroup.scale.setScalar(Math.max(.15, 1 - koT * .72));
					if (rig.sleepTag) rig.sleepTag.visible = false;
					continue;
				}
				const turnLean = spec.flying ? MathUtils.clamp((actor.turnBank ?? 0) * .85, -.56, .56) : MathUtils.clamp((actor.turnBank ?? 0) * .42, -.32, .32);
				const isMoving = Math.hypot(actor.vx, actor.vz) > .12 && (actor.pauseTimer ?? 0) <= 0 && !actor.sleeping;
				rig.bodyGroup.rotation.z = turnLean;
				rig.bodyGroup.rotation.y = 0;
				if (actor.attackState === "windup") {
					nextWindupIds.add(actor.id);
					if (!prevWindupIds.has(actor.id)) soundEngine.playPredatorGrowl(spec.archetype === "stalker");
					if (predRingIdx < predWarnPool.length) {
						const wr = predWarnPool[predRingIdx];
						predRingIdx += 1;
						wr.visible = true;
						const groundY = groundHeightAt(actor.x, actor.z, worldData);
						wr.position.set(actor.x, groundY + .08, actor.z);
						wr.scale.setScalar(.95 + Math.sin(elapsedTime * 22) * .16);
					}
				}
				if (actor.sleeping) {
					rig.bodyGroup.scale.set(1.08, .72, 1.08);
					rig.bodyGroup.position.y = -.05;
					for (const leg of rig.legs) leg.rotation.x = 0;
					if (rig.tongueGroup) rig.tongueGroup.visible = false;
					if (rig.sleepTag) {
						rig.sleepTag.visible = true;
						rig.sleepTag.position.y = .72 + Math.sin(elapsedTime * 2.5 + actor.phase) * .08;
					}
				} else {
					if (actor.attackState === "windup") {
						rig.bodyGroup.scale.set(1.14, .82, 1.12);
						rig.bodyGroup.rotation.x = -.24;
						rig.bodyGroup.position.x = Math.sin(elapsedTime * 42) * .04;
					} else if (actor.attackState === "strike") {
						rig.bodyGroup.scale.set(.94, 1.1, 1.18);
						rig.bodyGroup.rotation.x = .28;
						rig.bodyGroup.position.x = 0;
					} else {
						const breathe = 1 + Math.sin(elapsedTime * 3.1 + actor.phase) * .025;
						rig.bodyGroup.scale.set(1, breathe, 1);
						rig.bodyGroup.rotation.x = spec.flying ? actor.flyPitch ?? 0 : 0;
						rig.bodyGroup.position.x = 0;
					}
					const hitFlashLeft = actorHitFlash.get(actor.id) ?? 0;
					if (hitFlashLeft > 0) {
						const hf = hitFlashLeft / .28;
						rig.bodyGroup.scale.set(1 + hf * .22, 1 - hf * .2, 1 + hf * .16);
						rig.bodyGroup.rotation.z += Math.sin(elapsedTime * 64) * .28 * hf;
					}
					if (rig.sleepTag) rig.sleepTag.visible = false;
					const legAmp = isMoving ? 1 : .12;
					const stride = Math.sin(actor.phase * 2.7);
					if (rig.legs.length > 0 && spec.archetype !== "crab" && spec.archetype !== "scorpion" && spec.archetype !== "golem" && spec.archetype !== "serpent") rig.legs.forEach((leg, lIdx) => {
						const phaseFlip = lIdx === 0 || lIdx === 3 ? 1 : -1;
						leg.rotation.x = stride * .52 * phaseFlip * legAmp;
					});
					else if (rig.legs.length > 0 && (spec.archetype === "crab" || spec.archetype === "scorpion")) rig.legs.forEach((leg, lIdx) => {
						leg.rotation.z = (lIdx % 2 === 0 ? 1 : -1) * Math.sin(actor.phase * 4.4 + lIdx) * .26 * legAmp;
					});
					else if (rig.legs.length > 0 && spec.archetype === "golem") rig.legs.forEach((arm, aIdx) => {
						arm.rotation.x = Math.sin(actor.phase * 1.8 + aIdx * Math.PI) * .38 * legAmp;
					});
					if (rig.headGroup) {
						if (spec.archetype === "stalker") {
							const twitch = actor.stealthHidden ? 0 : Math.sin(elapsedTime * 8.5 + actor.phase) * .16;
							rig.headGroup.rotation.x = actor.attackState === "windup" ? -.18 : .08;
							rig.headGroup.rotation.y = Math.cos(actor.phase * 1.4) * .18 + turnLean * .45;
							rig.headGroup.rotation.z = twitch;
						} else if ((actor.pauseTimer ?? 0) > 0 && !spec.aquatic && !spec.flying) {
							rig.headGroup.rotation.x = .24 + Math.sin(elapsedTime * 4.8 + actor.phase) * .14;
							rig.headGroup.rotation.y = Math.sin(elapsedTime * 2.1 + actor.phase) * .22;
						} else {
							rig.headGroup.rotation.x = spec.flying ? -(actor.flyPitch ?? 0) * .55 + Math.sin(actor.phase * 1.2) * .06 : Math.sin(actor.phase * 1.5) * .11;
							rig.headGroup.rotation.y = Math.cos(actor.phase * .9) * .14 + turnLean * .55;
						}
					}
					if (rig.tailGroup && !spec.flying) rig.tailGroup.rotation.y = Math.sin(actor.phase * (spec.aquatic ? 5.2 : 3.4)) * (spec.aquatic ? .46 : .32);
					if (rig.haloGroup) {
						if (spec.archetype === "stalker") {
							rig.haloGroup.visible = !actor.stealthHidden;
							rig.haloGroup.position.y = .05;
							const auraPulse = 1 + Math.sin(elapsedTime * 6.2 + actor.phase) * .18;
							rig.haloGroup.scale.setScalar(actor.attackState === "windup" ? auraPulse * 1.28 : auraPulse);
							rig.haloGroup.rotation.y -= dt * 2.4;
						} else {
							rig.haloGroup.rotation.y += dt * 1.6;
							rig.haloGroup.position.y = 1.32 + Math.sin(elapsedTime * 2.8 + actor.phase) * .08;
						}
					}
					if (spec.archetype === "serpent") {
						if (rig.segments && rig.segments.length > 0) {
							const slitherAmp = isMoving ? .36 : .09;
							const slitherFreq = isMoving ? 4.4 : 2.1;
							rig.segments.forEach((seg, sIdx) => {
								const wave = Math.sin(actor.phase * slitherFreq - sIdx * .72);
								seg.rotation.y = wave * slitherAmp * (1 + sIdx * .05);
								seg.position.y = Math.abs(Math.cos(actor.phase * slitherFreq - sIdx * .72)) * (isMoving ? .016 : .004);
							});
						}
						if (rig.tongueGroup) {
							const flickActive = Math.sin(elapsedTime * 2.8 + actor.phase * 2) > .55 || actor.attackState === "windup";
							rig.tongueGroup.visible = flickActive;
							if (flickActive) {
								rig.tongueGroup.scale.z = .78 + Math.abs(Math.sin(elapsedTime * 28)) * .55;
								rig.tongueGroup.rotation.x = Math.sin(elapsedTime * 22) * .2;
							}
						}
						rig.bodyGroup.position.y = isMoving ? Math.abs(Math.sin(actor.phase * 3.4)) * .018 : 0;
					} else if (spec.archetype === "rabbit") rig.bodyGroup.position.y = isMoving ? Math.abs(Math.sin(actor.phase * 2.4)) * .26 : Math.sin(elapsedTime * 3 + actor.phase) * .015;
					else if (spec.aquatic) {
						rig.bodyGroup.rotation.y = Math.sin(actor.phase * 3.8) * .14;
						rig.bodyGroup.rotation.x = Math.sin(actor.phase * 2.1) * .06;
						rig.bodyGroup.position.y = Math.sin(elapsedTime * 3.2 + actor.phase) * .04;
					} else if (spec.archetype === "crab") {
						rig.group.rotation.y = actor.yaw + Math.PI * .5;
						rig.bodyGroup.position.y = isMoving ? Math.abs(Math.sin(actor.phase * 3.5)) * .055 : 0;
						if (rig.clawL) rig.clawL.rotation.x = Math.sin(actor.phase * 3.2) * .38;
						if (rig.clawR) rig.clawR.rotation.x = -Math.sin(actor.phase * 3.2) * .38;
					} else if (spec.flying) {
						if (spec.archetype === "butterfly") {
							const flutter = Math.sin(actor.phase * 8.5) * .78;
							if (rig.leftWing) rig.leftWing.rotation.z = -.1 - flutter;
							if (rig.rightWing) rig.rightWing.rotation.z = .1 + flutter;
							rig.bodyGroup.position.y = Math.sin(actor.phase * 4.2) * .05;
						} else {
							const glideCycle = actor.phase * .48 % (Math.PI * 2);
							const isGliding = actor.attackState === "idle" && glideCycle > Math.PI * 1.25;
							const strokeRaw = Math.sin(actor.phase * 4.4);
							const flapAngle = isGliding ? .12 + Math.sin(elapsedTime * 2 + actor.phase) * .03 : strokeRaw * .64 + .06;
							if (rig.leftWing) rig.leftWing.rotation.z = -flapAngle;
							if (rig.rightWing) rig.rightWing.rotation.z = flapAngle;
							const tipFlex = isGliding ? .16 : -Math.cos(actor.phase * 4.4) * .3;
							if (rig.leftWingTip) rig.leftWingTip.rotation.z = tipFlex;
							if (rig.rightWingTip) rig.rightWingTip.rotation.z = -tipFlex;
							if (rig.tailGroup) {
								rig.tailGroup.scale.x = isGliding ? 1.26 : .96;
								rig.tailGroup.rotation.x = isGliding ? -.12 : .06;
							}
							rig.bodyGroup.position.y = isGliding ? .02 : -strokeRaw * .055;
						}
					} else if (spec.archetype === "stalker") {
						if (actor.stealthHidden) {
							rig.bodyGroup.scale.set(1.12, .38, 1.12);
							rig.bodyGroup.position.y = -.26 + Math.sin(elapsedTime * 3.2 + actor.phase) * .01;
							rig.bodyGroup.rotation.x = .3;
							if (rig.clawL) rig.clawL.rotation.x = .95;
							if (rig.clawR) rig.clawR.rotation.x = 1.05;
						} else if (actor.attackState === "windup") {
							if (rig.clawL) rig.clawL.rotation.x = -.82;
							if (rig.clawR) rig.clawR.rotation.x = -1.72;
							rig.bodyGroup.position.y = .05;
						} else if (actor.attackState === "strike") {
							if (rig.clawL) rig.clawL.rotation.x = .52;
							if (rig.clawR) rig.clawR.rotation.x = 1.12;
							rig.bodyGroup.position.y = .08;
						} else {
							rig.bodyGroup.position.y = isMoving ? Math.abs(Math.sin(actor.phase * 2.6)) * .09 : Math.sin(elapsedTime * 2.4 + actor.phase) * .015;
							if (rig.clawL) rig.clawL.rotation.x = isMoving ? -stride * .55 : .14;
							if (rig.clawR) rig.clawR.rotation.x = isMoving ? stride * .4 - .35 : -.28;
						}
					} else rig.bodyGroup.position.y = isMoving ? Math.abs(Math.sin(actor.phase * 2.4)) * .065 : Math.sin(elapsedTime * 2.8 + actor.phase) * .012;
				}
			}
			prevWindupIds = nextWindupIds;
			for (let i = predRingIdx; i < predWarnPool.length; i += 1) predWarnPool[i].visible = false;
			syncSurvivorBackStack();
			for (const node of survivalState.nodes) {
				const isHarvestingThis = survivalState.activeNodeId === node.id;
				if (node.propKind === "banana") {
					const bVis = bananaBunchVisuals.get(node.id);
					if (bVis) {
						const ready = node.cooldownRemaining <= 0;
						const p = bVis.prop;
						if (isHarvestingThis || !ready) {
							const sway = isHarvestingThis ? Math.sin(elapsedTime * 16) * .06 : 0;
							treeDummy.position.set(p.x, p.y - .14, p.z);
							treeDummy.rotation.set(sway, p.rotationY, sway * .6);
							treeDummy.scale.setScalar(p.scale);
							treeDummy.updateMatrix();
							bVis.trunkMesh.setMatrixAt(bVis.index, treeDummy.matrix);
							bVis.canopyMesh.setMatrixAt(bVis.index, treeDummy.matrix);
							bVis.trunkMesh.instanceMatrix.needsUpdate = true;
							bVis.canopyMesh.instanceMatrix.needsUpdate = true;
						}
						if (ready) {
							treeDummy.position.set(p.x, p.y - .14, p.z);
							treeDummy.rotation.set(0, p.rotationY, 0);
							treeDummy.scale.setScalar(p.scale);
							treeDummy.updateMatrix();
							bVis.bunchMesh.setMatrixAt(bVis.index, treeDummy.matrix);
						} else {
							treeDummy.position.set(p.x, p.y - .14, p.z);
							treeDummy.scale.setScalar(0);
							treeDummy.updateMatrix();
							bVis.bunchMesh.setMatrixAt(bVis.index, treeDummy.matrix);
						}
						bVis.bunchMesh.instanceMatrix.needsUpdate = true;
					}
				} else if (node.propKind === "bush") {
					const vis = bushNodeVisuals.get(node.id);
					if (vis) {
						const ready = node.cooldownRemaining <= 0;
						for (const b of vis.berries) b.visible = ready;
						const jiggle = isHarvestingThis ? 1 + Math.sin(elapsedTime * 26) * .08 : 1;
						vis.group.scale.setScalar(vis.baseScale * jiggle);
					}
				} else if (node.propKind === "shell") {
					const vis = shellNodeVisuals.get(node.id);
					if (vis) {
						const ready = node.cooldownRemaining <= 0;
						vis.mesh.visible = ready;
						if (ready) {
							const jiggle = isHarvestingThis ? 1 + Math.sin(elapsedTime * 24) * .12 : 1;
							vis.mesh.scale.setScalar(vis.baseScale * jiggle);
						}
					}
				} else if (node.kind === "wood") {
					const treeBind = treeNodeVisuals.get(node.id);
					if (!treeBind) continue;
					const cooling = node.cooldownRemaining > 0;
					if (isHarvestingThis || cooling || treeBind.wobble > 0 || treeBind.dirty) {
						if (!isHarvestingThis && treeBind.wobble > 0) treeBind.wobble = Math.max(0, treeBind.wobble - dt);
						const p = treeBind.prop;
						if (cooling) {
							const elapsedSinceChop = node.regrowDuration - node.cooldownRemaining;
							const stumpGrow = elapsedSinceChop < .25 ? elapsedSinceChop / .25 : 1;
							const stumpFade = node.cooldownRemaining < 1.2 ? Math.max(0, node.cooldownRemaining / 1.2) : 1;
							treeDummy.position.set(p.x, p.y - .1, p.z);
							treeDummy.rotation.set(0, p.rotationY, 0);
							treeDummy.scale.setScalar(p.scale * stumpGrow * stumpFade);
							treeDummy.updateMatrix();
							treeBind.stumpMesh.setMatrixAt(treeBind.stumpIndex, treeDummy.matrix);
							treeBind.stumpMesh.instanceMatrix.needsUpdate = true;
							if (elapsedSinceChop < 1.35) {
								const fallT = Math.min(1, elapsedSinceChop / .72);
								const fallAngle = Math.pow(fallT, 1.85) * (Math.PI * .47);
								const sinkT = elapsedSinceChop > .85 ? (elapsedSinceChop - .85) / .5 : 0;
								const treeScale = p.scale * Math.max(0, 1 - sinkT);
								treeDummy.position.set(p.x, p.y - .08 - sinkT * .35, p.z);
								treeDummy.rotation.set(Math.cos(treeBind.fallDirAngle) * fallAngle, p.rotationY, -Math.sin(treeBind.fallDirAngle) * fallAngle);
								treeDummy.scale.setScalar(treeScale);
								const shDummy = new Object3D();
								shDummy.position.set(p.x + treeBind.shadowOffsetX * p.scale, p.y + .05, p.z + treeBind.shadowOffsetZ * p.scale);
								shDummy.scale.setScalar(treeScale);
								shDummy.updateMatrix();
								treeBind.shadowMesh.setMatrixAt(treeBind.index, shDummy.matrix);
								treeBind.shadowMesh.instanceMatrix.needsUpdate = true;
							} else if (node.cooldownRemaining < 1.4) {
								const regrowT = 1 - node.cooldownRemaining / 1.4;
								const spring = regrowT < .8 ? regrowT / .8 : 1 + Math.sin((regrowT - .8) / .2 * Math.PI) * .08;
								treeDummy.position.set(p.x, p.y - .14, p.z);
								treeDummy.rotation.set(0, p.rotationY, 0);
								treeDummy.scale.setScalar(p.scale * Math.max(.05, spring));
								const shDummy = new Object3D();
								shDummy.position.set(p.x + treeBind.shadowOffsetX * p.scale, p.y + .05, p.z + treeBind.shadowOffsetZ * p.scale);
								shDummy.scale.setScalar(p.scale * Math.max(.05, spring));
								shDummy.updateMatrix();
								treeBind.shadowMesh.setMatrixAt(treeBind.index, shDummy.matrix);
								treeBind.shadowMesh.instanceMatrix.needsUpdate = true;
							} else {
								treeDummy.position.set(p.x, -50, p.z);
								treeDummy.scale.setScalar(0);
								treeDummy.updateMatrix();
								treeBind.shadowMesh.setMatrixAt(treeBind.index, treeDummy.matrix);
								treeBind.shadowMesh.instanceMatrix.needsUpdate = true;
							}
							treeDummy.updateMatrix();
							treeBind.dirty = true;
						} else {
							treeDummy.position.set(p.x, -50, p.z);
							treeDummy.scale.setScalar(0);
							treeDummy.updateMatrix();
							treeBind.stumpMesh.setMatrixAt(treeBind.stumpIndex, treeDummy.matrix);
							treeBind.stumpMesh.instanceMatrix.needsUpdate = true;
							const shDummy = new Object3D();
							shDummy.position.set(p.x + treeBind.shadowOffsetX * p.scale, p.y + .05, p.z + treeBind.shadowOffsetZ * p.scale);
							shDummy.scale.setScalar(p.scale);
							shDummy.updateMatrix();
							treeBind.shadowMesh.setMatrixAt(treeBind.index, shDummy.matrix);
							treeBind.shadowMesh.instanceMatrix.needsUpdate = true;
							const amp = isHarvestingThis ? .075 : treeBind.wobble * .14;
							const tilt = Math.sin(elapsedTime * 28) * amp;
							treeDummy.position.set(p.x, p.y - .14, p.z);
							treeDummy.rotation.set(tilt, p.rotationY, tilt * .7);
							treeDummy.scale.setScalar(p.scale);
							treeDummy.updateMatrix();
							if (!isHarvestingThis && treeBind.wobble <= 0) treeBind.dirty = false;
							else treeBind.dirty = true;
						}
						treeBind.instMesh.setMatrixAt(treeBind.index, treeDummy.matrix);
						treeBind.instMesh.instanceMatrix.needsUpdate = true;
						for (const extra of treeBind.extraMeshes) {
							extra.setMatrixAt(treeBind.index, treeDummy.matrix);
							extra.instanceMatrix.needsUpdate = true;
						}
					}
				}
			}
			const nextBiome = detectBiomeAt(playerState.x, playerState.z, worldData);
			if (nextBiome !== currentBiome || survivalRes.hudChanged) {
				currentBiome = nextBiome;
				emitHud(nextBiome);
			} else {
				compassEmitTimer += dt;
				if (compassEmitTimer >= .14) {
					compassEmitTimer = 0;
					emitCompass(false);
				}
			}
			const currentOutcome = survivalState.gameOutcome;
			if (currentOutcome !== lastNotifiedOutcome) {
				lastNotifiedOutcome = currentOutcome;
				activeKeys.clear();
				joystickInput.dx = 0;
				joystickInput.dy = 0;
				clickWalkTarget = null;
				if (currentOutcome === "victory") {
					soundEngine.playVictoryFanfare();
					clearSavedRun();
				} else if (currentOutcome === "defeat") {
					soundEngine.playDefeatSting();
					clearSavedRun();
				}
				callbacks.onOutcomeChange?.(currentOutcome);
			}
			const action = survivalState.activeAction;
			const climbBoostY = action === "climb" && !nextPos.moved ? Math.sin(Math.min(1, survivalState.actionProgress) * Math.PI) * 1.48 : 0;
			const swimSurfaceY = survivalState.isSwimming ? Math.max(playerState.y, survivalState.seaLevelOffset - .56 + Math.sin(elapsedTime * 3.8) * .04) : playerState.y + climbBoostY;
			survivor.root.position.set(playerState.x, swimSurfaceY, playerState.z);
			if (survivalState.isSwimming) {
				if (nextPos.moved && mag > .05) {
					let diff = Math.atan2(moveX, moveZ) - playerState.yaw;
					while (diff > Math.PI) diff -= Math.PI * 2;
					while (diff < -Math.PI) diff += Math.PI * 2;
					playerState.yaw += diff * (1 - Math.exp(-CONFIG.PLAYER.TURN_DAMP * dt));
					survivor.root.rotation.y = playerState.yaw;
				}
				const stroke = nextPos.moved ? Math.sin(elapsedTime * 7.2) : Math.sin(elapsedTime * 2.8) * .35;
				const kick = nextPos.moved ? Math.sin(elapsedTime * 11.2) * .55 : Math.sin(elapsedTime * 3.2) * .18;
				survivor.bodyPivot.rotation.x = 1.12;
				survivor.bodyPivot.rotation.z = stroke * .12;
				survivor.bodyPivot.position.y = .08;
				survivor.leftArm.rotation.x = -1.35 + stroke * 1.05;
				survivor.rightArm.rotation.x = -1.35 - stroke * 1.05;
				survivor.leftLeg.rotation.x = kick;
				survivor.rightLeg.rotation.x = -kick;
				survivor.headGroup.rotation.z = 0;
				survivor.axeMesh.visible = false;
				survivor.spearMesh.visible = false;
				survivor.fireSpearMesh.visible = false;
				survivor.bowMesh.visible = false;
				survivor.hammerMesh.visible = false;
				survivor.rodGroup.visible = false;
				bobberMesh.visible = false;
				fishingLine.visible = false;
				dustTimer += dt;
				if (dustTimer >= (nextPos.moved ? .16 : .42)) {
					dustTimer = 0;
					spawnBurstChips(playerState.x, survivalState.seaLevelOffset + .03, playerState.z, "fish");
				}
			} else if (nextPos.moved && mag > .05) {
				let diff = Math.atan2(moveX, moveZ) - playerState.yaw;
				while (diff > Math.PI) diff -= Math.PI * 2;
				while (diff < -Math.PI) diff += Math.PI * 2;
				const turnFactor = 1 - Math.exp(-CONFIG.PLAYER.TURN_DAMP * dt);
				playerState.yaw += diff * turnFactor;
				survivor.root.rotation.y = playerState.yaw;
				playerState.walkPhase += dt * CONFIG.PLAYER.WALK_CYCLE_SPEED * Math.min(1, mag) * speedScale;
				const stepHalf = Math.floor(playerState.walkPhase / Math.PI);
				if (stepHalf !== lastFootstepHalf) {
					lastFootstepHalf = stepHalf;
					const surface = playerState.y < survivalState.seaLevelOffset + .05 ? "water" : playerState.y < .72 ? "sand" : currentBiome === "volcano" || currentBiome === "ruins" ? "rock" : "grass";
					soundEngine.playFootstep(surface);
				}
				const swing = Math.sin(playerState.walkPhase);
				const bounce = Math.abs(Math.sin(playerState.walkPhase)) * .095;
				survivor.leftLeg.rotation.x = swing * .72;
				survivor.rightLeg.rotation.x = -swing * .72;
				survivor.leftArm.rotation.x = -swing * .65;
				survivor.rightArm.rotation.x = swing * .65;
				survivor.bodyPivot.position.y = bounce;
				survivor.bodyPivot.rotation.x = 0;
				survivor.bodyPivot.rotation.z = Math.cos(playerState.walkPhase) * .055;
				survivor.headGroup.rotation.z = -Math.cos(playerState.walkPhase) * .045;
				if (combatLungeTimer > 0) {
					const cf = Math.sin(combatLungeTimer / .28 * Math.PI);
					survivor.rightArm.rotation.x = -.75 - cf * 1.15;
					survivor.bodyPivot.rotation.x = .22 * cf;
				}
				const eq = survivalState.equippedWeapon;
				survivor.axeMesh.visible = eq === "axe";
				survivor.spearMesh.visible = eq === "spear" && survivalState.hasSpear && !survivalState.hasFireSpear;
				survivor.fireSpearMesh.visible = eq === "spear" && survivalState.hasFireSpear;
				survivor.bowMesh.visible = eq === "bow" && survivalState.unlockedWeapons.bow;
				survivor.hammerMesh.visible = eq === "hammer" && survivalState.unlockedWeapons.hammer;
				survivor.rodGroup.visible = false;
				bobberMesh.visible = false;
				fishingLine.visible = false;
				castRodSoundQueued = false;
				dustTimer += dt;
				if (dustTimer >= .14) {
					dustTimer = 0;
					if (playerState.y < survivalState.seaLevelOffset + .02) spawnBurstChips(playerState.x, survivalState.seaLevelOffset + .02, playerState.z, "fish");
					else spawnDustPuff(playerState.x - Math.sin(playerState.yaw) * .2, playerState.y, playerState.z - Math.cos(playerState.yaw) * .2);
				}
			} else {
				const idleDecay = 1 - Math.exp(-12 * dt);
				survivor.leftLeg.rotation.x *= 1 - idleDecay;
				survivor.rightLeg.rotation.x *= 1 - idleDecay;
				survivor.bodyPivot.rotation.z *= 1 - idleDecay;
				survivor.headGroup.rotation.z *= 1 - idleDecay;
				if (action !== "idle" && action !== "cook") {
					let diff = Math.atan2(survivalState.actionTargetX - playerState.x, survivalState.actionTargetZ - playerState.z) - playerState.yaw;
					while (diff > Math.PI) diff -= Math.PI * 2;
					while (diff < -Math.PI) diff += Math.PI * 2;
					playerState.yaw += diff * (1 - Math.exp(-14 * dt));
					survivor.root.rotation.y = playerState.yaw;
				}
				if (action !== "cast_fish") castRodSoundQueued = false;
				if (action === "chop" || action === "build") {
					const useHammer = action === "build" && survivalState.equippedWeapon === "hammer" && survivalState.unlockedWeapons.hammer;
					survivor.axeMesh.visible = !useHammer;
					survivor.hammerMesh.visible = useHammer;
					survivor.spearMesh.visible = false;
					survivor.fireSpearMesh.visible = false;
					survivor.bowMesh.visible = false;
					survivor.rodGroup.visible = false;
					bobberMesh.visible = false;
					fishingLine.visible = false;
					const chopCycle = elapsedTime * 10.5;
					const strike = Math.sin(chopCycle);
					survivor.rightArm.rotation.x = -1.1 + strike * 1.15;
					survivor.leftArm.rotation.x = -.35 + strike * .25;
					survivor.bodyPivot.rotation.x = .14 + Math.max(0, strike) * .14;
					survivor.bodyPivot.position.y = Math.abs(strike) * .04;
					chopSwingChipCooldown -= dt;
					if (strike > .85 && chopSwingChipCooldown <= 0) {
						chopSwingChipCooldown = .28;
						if (useHammer) soundEngine.playWeaponStrike("hammer");
						else if (action === "build") soundEngine.playBuildTick();
						else soundEngine.playChop();
						if (activeNode) spawnBurstChips(activeNode.x, activeNode.y + .4, activeNode.z, "chipWood");
					}
				} else if (action === "climb") {
					survivor.axeMesh.visible = false;
					survivor.spearMesh.visible = false;
					survivor.fireSpearMesh.visible = false;
					survivor.bowMesh.visible = false;
					survivor.hammerMesh.visible = false;
					survivor.rodGroup.visible = false;
					bobberMesh.visible = false;
					fishingLine.visible = false;
					const cl = Math.sin(elapsedTime * 14);
					survivor.rightArm.rotation.x = -1.65 + cl * .55;
					survivor.leftArm.rotation.x = -1.65 - cl * .55;
					survivor.leftLeg.rotation.x = cl * .6;
					survivor.rightLeg.rotation.x = -cl * .6;
					survivor.bodyPivot.rotation.x = .18;
				} else if (action === "cast_fish") {
					survivor.axeMesh.visible = false;
					survivor.spearMesh.visible = false;
					survivor.fireSpearMesh.visible = false;
					survivor.bowMesh.visible = false;
					survivor.hammerMesh.visible = false;
					survivor.rodGroup.visible = true;
					if (!castRodSoundQueued) {
						castRodSoundQueued = true;
						soundEngine.playCastRod();
					}
					const rodLift = -.82 + Math.sin(elapsedTime * 3.4) * .08;
					survivor.rightArm.rotation.x = rodLift;
					survivor.leftArm.rotation.x = -.35;
					survivor.bodyPivot.rotation.x = .08;
					survivor.root.updateMatrixWorld(true);
					tipWorldVec.copy(survivor.rodTipLocal);
					survivor.rodGroup.localToWorld(tipWorldVec);
					const bobY = survivalState.seaLevelOffset + .04 + Math.sin(elapsedTime * 5.2) * .045;
					bobberMesh.position.set(survivalState.actionTargetX, bobY, survivalState.actionTargetZ);
					bobberMesh.visible = true;
					const posArr = fishingLineGeo.attributes.position.array;
					for (let i = 0; i < 12; i += 1) {
						const t = i / 11;
						const lx = MathUtils.lerp(tipWorldVec.x, bobberMesh.position.x, t);
						const lz = MathUtils.lerp(tipWorldVec.z, bobberMesh.position.z, t);
						const ly = MathUtils.lerp(tipWorldVec.y, bobberMesh.position.y, t) - Math.sin(t * Math.PI) * .35;
						posArr[i * 3] = lx;
						posArr[i * 3 + 1] = ly;
						posArr[i * 3 + 2] = lz;
					}
					fishingLineGeo.attributes.position.needsUpdate = true;
					fishingLine.visible = true;
				} else if (action === "spear_fish") {
					survivor.axeMesh.visible = false;
					survivor.spearMesh.visible = !survivalState.hasFireSpear;
					survivor.fireSpearMesh.visible = survivalState.hasFireSpear;
					survivor.bowMesh.visible = false;
					survivor.hammerMesh.visible = false;
					survivor.rodGroup.visible = false;
					bobberMesh.visible = false;
					fishingLine.visible = false;
					const thrust = Math.sin(elapsedTime * 9.5);
					survivor.rightArm.rotation.x = -.85 + Math.max(0, thrust) * .72;
					survivor.leftArm.rotation.x = -.45;
					survivor.bodyPivot.rotation.x = .18 + Math.max(0, thrust) * .14;
					survivor.bodyPivot.position.y = Math.sin(elapsedTime * 2.5) * .025;
					chopSwingChipCooldown -= dt;
					if (thrust > .86 && chopSwingChipCooldown <= 0) {
						chopSwingChipCooldown = .35;
						soundEngine.playWeaponStrike("spear");
						spawnBurstChips(survivalState.actionTargetX, survivalState.seaLevelOffset + .05, survivalState.actionTargetZ, "fish");
					}
				} else if (action === "hunt") {
					const eq = survivalState.equippedWeapon;
					const useSpear = eq === "spear" && survivalState.hasSpear;
					const useHammer = eq === "hammer" && survivalState.unlockedWeapons.hammer;
					survivor.axeMesh.visible = !useSpear && !useHammer;
					survivor.spearMesh.visible = useSpear && !survivalState.hasFireSpear;
					survivor.fireSpearMesh.visible = useSpear && survivalState.hasFireSpear;
					survivor.bowMesh.visible = false;
					survivor.hammerMesh.visible = useHammer;
					survivor.rodGroup.visible = false;
					bobberMesh.visible = false;
					fishingLine.visible = false;
					const jab = Math.sin(elapsedTime * 13.5);
					if (useSpear) {
						survivor.rightArm.rotation.x = -.95 + Math.max(0, jab) * .92;
						survivor.leftArm.rotation.x = -.45 - Math.max(0, jab) * .25;
					} else {
						survivor.rightArm.rotation.x = -1.2 + jab * 1.15;
						survivor.leftArm.rotation.x = -.42 + jab * .32;
					}
					survivor.bodyPivot.rotation.x = .2 + Math.max(0, jab) * .16;
					survivor.bodyPivot.position.y = Math.abs(jab) * .05;
				} else if (action === "bow_hunt") {
					survivor.axeMesh.visible = false;
					survivor.spearMesh.visible = false;
					survivor.fireSpearMesh.visible = false;
					survivor.bowMesh.visible = true;
					survivor.hammerMesh.visible = false;
					survivor.rodGroup.visible = false;
					bobberMesh.visible = false;
					fishingLine.visible = false;
					const drawWave = Math.sin(elapsedTime * 10) * .18;
					survivor.leftArm.rotation.x = -1.42;
					survivor.rightArm.rotation.x = -1.15 - drawWave;
					survivor.bodyPivot.rotation.x = .1;
					survivor.bodyPivot.position.y = .02;
				} else if (action === "hammer_slam") {
					survivor.axeMesh.visible = false;
					survivor.spearMesh.visible = false;
					survivor.fireSpearMesh.visible = false;
					survivor.bowMesh.visible = false;
					survivor.hammerMesh.visible = true;
					survivor.rodGroup.visible = false;
					bobberMesh.visible = false;
					fishingLine.visible = false;
					const slamWave = Math.sin(elapsedTime * 14);
					survivor.rightArm.rotation.x = -1.4 + slamWave * 1.3;
					survivor.leftArm.rotation.x = -.9 + slamWave * .8;
					survivor.bodyPivot.rotation.x = .28;
					survivor.bodyPivot.position.y = Math.max(0, slamWave) * .07;
				} else if (action === "forage") {
					survivor.axeMesh.visible = false;
					survivor.spearMesh.visible = false;
					survivor.fireSpearMesh.visible = false;
					survivor.bowMesh.visible = false;
					survivor.hammerMesh.visible = false;
					survivor.rodGroup.visible = false;
					bobberMesh.visible = false;
					fishingLine.visible = false;
					const reach = Math.sin(elapsedTime * 11);
					survivor.rightArm.rotation.x = -.75 + reach * .35;
					survivor.leftArm.rotation.x = -.65 - reach * .3;
					survivor.bodyPivot.rotation.x = .24;
					survivor.bodyPivot.position.y = -.04;
				} else {
					const eq = survivalState.equippedWeapon;
					survivor.axeMesh.visible = eq === "axe";
					survivor.spearMesh.visible = eq === "spear" && survivalState.hasSpear && !survivalState.hasFireSpear;
					survivor.fireSpearMesh.visible = eq === "spear" && survivalState.hasFireSpear;
					survivor.bowMesh.visible = eq === "bow" && survivalState.unlockedWeapons.bow;
					survivor.hammerMesh.visible = eq === "hammer" && survivalState.unlockedWeapons.hammer;
					survivor.rodGroup.visible = false;
					bobberMesh.visible = false;
					fishingLine.visible = false;
					survivor.leftArm.rotation.x *= 1 - idleDecay;
					survivor.rightArm.rotation.x *= 1 - idleDecay;
					survivor.bodyPivot.rotation.x *= 1 - idleDecay;
					survivor.bodyPivot.position.y = Math.sin(elapsedTime * 3.1) * .025;
				}
			}
			if (recoilTimer > 0) {
				recoilTimer = Math.max(0, recoilTimer - dt);
				survivor.bodyPivot.rotation.x -= Math.sin(recoilTimer / .25 * Math.PI) * .42;
			}
			targetLookAt.set(playerState.x, playerState.y + CONFIG.CAMERA.LOOK_HEIGHT + climbBoostY * .5, playerState.z);
			const followAlpha = 1 - Math.exp(-CONFIG.CAMERA.FOLLOW_DAMP * dt);
			camLookAt.lerp(targetLookAt, followAlpha);
			desiredCamPos.set(camLookAt.x, camLookAt.y + camHeightOffset, camLookAt.z + camDepthOffset);
			if (survivalState.activeEvent === "earthquake") {
				const quakeAmp = survivalState.eventPhase === "active" ? .28 : .075;
				desiredCamPos.x += Math.sin(elapsedTime * 42) * quakeAmp;
				desiredCamPos.y += Math.cos(elapsedTime * 51) * quakeAmp * .72;
				desiredCamPos.z += Math.sin(elapsedTime * 35) * quakeAmp;
			}
			if (hitShakeTimer > 0) {
				hitShakeTimer = Math.max(0, hitShakeTimer - dt);
				const hAmp = hitShakeTimer / .28 * .34;
				desiredCamPos.x += Math.sin(elapsedTime * 68) * hAmp;
				desiredCamPos.y += Math.cos(elapsedTime * 54) * hAmp * .7;
			}
			camera.position.copy(desiredCamPos);
			camera.lookAt(camLookAt);
		} else if (screenState === "cutscene") {
			cutsceneTimer += dt;
			const t = cutsceneTimer;
			const wreck = worldData.wreckSite ?? {
				x: CONFIG.ISLAND.AIRPLANE_WRECK.CX,
				y: groundHeightAt(CONFIG.ISLAND.AIRPLANE_WRECK.CX, CONFIG.ISLAND.AIRPLANE_WRECK.CZ, worldData),
				z: CONFIG.ISLAND.AIRPLANE_WRECK.CZ
			};
			const spawnY = groundHeightAt(CONFIG.WORLD.SPAWN_X, CONFIG.WORLD.SPAWN_Z, worldData);
			survivor.axeMesh.visible = false;
			survivor.spearMesh.visible = false;
			survivor.fireSpearMesh.visible = false;
			survivor.bowMesh.visible = false;
			survivor.hammerMesh.visible = false;
			survivor.rodGroup.visible = false;
			bobberMesh.visible = false;
			fishingLine.visible = false;
			focusRingMesh.visible = false;
			if (t < 3) {
				const p = Math.min(1, t / 3);
				const startX = CONFIG.WORLD.SPAWN_X + 28;
				const startY = 26;
				const startZ = CONFIG.WORLD.SPAWN_Z - 34;
				const px = MathUtils.lerp(startX, wreck.x, p) + Math.sin(p * Math.PI * 1.4) * 3.2;
				const py = MathUtils.lerp(startY, wreck.y + .65, Math.pow(p, 1.15));
				const pz = MathUtils.lerp(startZ, wreck.z, p);
				cutscenePlaneGroup.visible = true;
				cutscenePlaneGroup.position.set(px, py, pz);
				cutscenePlaneGroup.lookAt(wreck.x, wreck.y + .65, wreck.z);
				cutscenePlaneGroup.rotation.z += Math.sin(elapsedTime * 4.5) * .35 + p * .38;
				cutscenePropeller.rotation.z += dt * 36;
				if (Math.floor(t * 14) !== Math.floor((t - dt) * 14)) {
					for (const puff of steamPool) if (!puff.active) {
						puff.active = true;
						puff.age = 0;
						puff.life = 1.25;
						puff.vx = (Math.random() - .5) * .8;
						puff.vy = 1.2;
						puff.vz = (Math.random() - .5) * .8;
						puff.mesh.position.set(px, py + .3, pz);
						puff.baseScale = 1.8;
						puff.mesh.scale.setScalar(1.8);
						puff.mesh.visible = true;
						break;
					}
				}
				if (wreckGroup) wreckGroup.visible = false;
			} else {
				cutscenePlaneGroup.visible = false;
				if (wreckGroup) wreckGroup.visible = true;
				if (!cutsceneCrashFxDone) {
					cutsceneCrashFxDone = true;
					soundEngine.playPlaneCrash();
					hitShakeTimer = .55;
					spawnBurstChips(wreck.x, wreck.y + .8, wreck.z, "ember");
					spawnBurstChips(wreck.x + .8, wreck.y + .6, wreck.z - .5, "chipWood");
					spawnDustPuff(wreck.x, wreck.y + .4, wreck.z);
				}
			}
			if (t < 1.85) {
				survivor.root.visible = false;
				cutsceneParachuteMesh.visible = false;
			} else {
				survivor.root.visible = true;
				const dropProg = Math.min(1, (t - 1.85) / 2.25);
				const easeOut = 1 - Math.pow(1 - dropProg, 2);
				const ejectX = MathUtils.lerp(CONFIG.WORLD.SPAWN_X + 7.5, CONFIG.WORLD.SPAWN_X, easeOut);
				const ejectY = MathUtils.lerp(16.5, spawnY, easeOut);
				const ejectZ = MathUtils.lerp(CONFIG.WORLD.SPAWN_Z - 9.5, CONFIG.WORLD.SPAWN_Z, easeOut);
				survivor.root.position.set(ejectX, ejectY, ejectZ);
				survivor.root.rotation.y = Math.sin(elapsedTime * 2.2) * .25;
				cutsceneParachuteMesh.visible = dropProg < .96;
				if (cutsceneParachuteMesh.visible) {
					cutsceneParachuteMesh.rotation.z = Math.sin(elapsedTime * 3.5) * .08;
					survivor.leftArm.rotation.x = -2.3 + Math.sin(elapsedTime * 7) * .12;
					survivor.rightArm.rotation.x = -2.3 - Math.sin(elapsedTime * 7) * .12;
					survivor.leftLeg.rotation.x = Math.sin(elapsedTime * 6) * .24;
					survivor.rightLeg.rotation.x = -Math.sin(elapsedTime * 6) * .24;
				} else {
					survivor.leftArm.rotation.x *= .85;
					survivor.rightArm.rotation.x *= .85;
					survivor.leftLeg.rotation.x *= .85;
					survivor.rightLeg.rotation.x *= .85;
				}
			}
			if (t < 3.4) {
				const focusX = t < 2.2 ? cutscenePlaneGroup.position.x : MathUtils.lerp(wreck.x, CONFIG.WORLD.SPAWN_X, (t - 2.2) / 1.2);
				const focusY = t < 2.2 ? cutscenePlaneGroup.position.y : MathUtils.lerp(wreck.y + 1.5, spawnY + 1.8, (t - 2.2) / 1.2);
				const focusZ = t < 2.2 ? cutscenePlaneGroup.position.z : MathUtils.lerp(wreck.z, CONFIG.WORLD.SPAWN_Z, (t - 2.2) / 1.2);
				targetLookAt.set(focusX, focusY, focusZ);
				camLookAt.lerp(targetLookAt, 1 - Math.exp(-5.5 * dt));
				desiredCamPos.set(camLookAt.x + 12, camLookAt.y + 8.5, camLookAt.z + 18);
			} else {
				const swoopAlpha = Math.min(1, (t - 3.4) / 2.1);
				targetLookAt.set(CONFIG.WORLD.SPAWN_X, spawnY + CONFIG.CAMERA.LOOK_HEIGHT, CONFIG.WORLD.SPAWN_Z);
				camLookAt.lerp(targetLookAt, 1 - Math.exp(-6.5 * dt));
				const endCamX = camLookAt.x;
				const endCamY = camLookAt.y + camHeightOffset;
				const endCamZ = camLookAt.z + camDepthOffset;
				desiredCamPos.set(MathUtils.lerp(camLookAt.x + 10, endCamX, swoopAlpha), MathUtils.lerp(camLookAt.y + 8.5, endCamY, swoopAlpha), MathUtils.lerp(camLookAt.z + 17, endCamZ, swoopAlpha));
			}
			if (hitShakeTimer > 0) {
				hitShakeTimer = Math.max(0, hitShakeTimer - dt);
				const sAmp = hitShakeTimer / .55 * .45;
				desiredCamPos.x += Math.sin(elapsedTime * 55) * sAmp;
				desiredCamPos.y += Math.cos(elapsedTime * 48) * sAmp * .7;
			}
			camera.position.copy(desiredCamPos);
			camera.lookAt(camLookAt);
			if (cutsceneTimer >= 5.5) finishCutscene();
		} else if (screenState === "ending_cutscene") {
			endingCutsceneTimer += cineDt;
			const t = endingCutsceneTimer;
			survivor.axeMesh.visible = false;
			survivor.spearMesh.visible = false;
			survivor.fireSpearMesh.visible = false;
			survivor.bowMesh.visible = false;
			survivor.hammerMesh.visible = false;
			survivor.rodGroup.visible = false;
			bobberMesh.visible = false;
			fishingLine.visible = false;
			focusRingMesh.visible = false;
			harvestRingMesh.visible = false;
			cutscenePlaneGroup.visible = false;
			cutsceneParachuteMesh.visible = false;
			survivor.root.visible = true;
			endingBoatGroup.visible = true;
			let boatX = endingShoreX;
			let boatY = survivalState.seaLevelOffset + .02;
			let boatZ = endingShoreStartZ;
			if (t < 2.4) {
				const p = Math.min(1, t / 2.4);
				const ease = 1 - Math.pow(1 - p, 1.45);
				boatZ = MathUtils.lerp(endingShoreStartZ, endingWaterZ, ease);
				const shoreGround = groundHeightAt(boatX, boatZ, worldData);
				const floatY = survivalState.seaLevelOffset + .02 + Math.sin(elapsedTime * 3) * .03;
				boatY = Math.max(shoreGround + .04, floatY);
				endingBoatGroup.position.set(boatX, boatY, boatZ);
				endingBoatGroup.rotation.set(shoreGround > survivalState.seaLevelOffset ? -.05 : .02, 0, 0);
				endingOarL.rotation.set(0, .35, -.35);
				endingOarR.rotation.set(0, -.35, .35);
				const pushZ = boatZ - 2.15;
				const pushY = Math.max(survivalState.seaLevelOffset - .15, groundHeightAt(boatX, pushZ, worldData));
				survivor.root.position.set(boatX, pushY, pushZ);
				survivor.root.rotation.y = 0;
				const walk = Math.sin(t * 11.5);
				survivor.leftLeg.rotation.x = walk * .62;
				survivor.rightLeg.rotation.x = -walk * .62;
				survivor.leftArm.rotation.x = -1.25;
				survivor.rightArm.rotation.x = -1.25;
				survivor.bodyPivot.rotation.x = .34;
				survivor.bodyPivot.position.y = Math.abs(walk) * .05;
				if (p > .72 && !endingCutsceneSplashDone) {
					endingCutsceneSplashDone = true;
					soundEngine.playSwimSplash();
					spawnBurstChips(boatX, floatY + .15, boatZ + .9, "fish");
					spawnBurstChips(boatX - .5, floatY + .12, boatZ + .4, "fish");
					spawnBurstChips(boatX + .5, floatY + .12, boatZ + .4, "fish");
				} else if (Math.floor(t * 6) !== Math.floor((t - dt) * 6)) spawnDustPuff(boatX, pushY, pushZ - .25);
			} else if (t < 3.2) {
				const bp = Math.min(1, (t - 2.4) / .8);
				boatZ = endingWaterZ;
				boatY = survivalState.seaLevelOffset + .02 + Math.sin(elapsedTime * 3) * .04;
				endingBoatGroup.position.set(boatX, boatY, boatZ);
				endingBoatGroup.rotation.set(Math.sin(elapsedTime * 2.2) * .02, 0, Math.sin(elapsedTime * 1.9) * .025);
				endingOarL.rotation.set(0, .2, -.2);
				endingOarR.rotation.set(0, -.2, .2);
				const hopArc = Math.sin(bp * Math.PI) * .85;
				const startZ = endingWaterZ - 2.15;
				const seatZ = boatZ - .28;
				const startY = Math.max(survivalState.seaLevelOffset - .15, groundHeightAt(boatX, startZ, worldData));
				const seatY = boatY + .54;
				survivor.root.position.set(boatX, MathUtils.lerp(startY, seatY, bp) + hopArc, MathUtils.lerp(startZ, seatZ, bp));
				survivor.root.rotation.y = 0;
				survivor.leftLeg.rotation.x = MathUtils.lerp(0, -1.15, bp);
				survivor.rightLeg.rotation.x = MathUtils.lerp(0, -1.15, bp);
				survivor.leftArm.rotation.x = MathUtils.lerp(-1.1, -.82, bp);
				survivor.rightArm.rotation.x = MathUtils.lerp(-1.1, -.82, bp);
				survivor.bodyPivot.rotation.x = MathUtils.lerp(.2, .05, bp);
				survivor.bodyPivot.position.y = 0;
			} else {
				const rowT = t - 3.2;
				const rp = Math.min(1, rowT / 5.4);
				const sailDist = Math.pow(rp, 1.08) * 34;
				boatZ = endingWaterZ + sailDist;
				boatX = endingShoreX + Math.sin(rp * Math.PI) * 1.6;
				boatY = survivalState.seaLevelOffset + .02 + Math.sin(elapsedTime * 2.6) * .055;
				endingBoatGroup.position.set(boatX, boatY, boatZ);
				const rowCycle = rowT * 3.85;
				const sweep = Math.sin(rowCycle);
				const dip = Math.cos(rowCycle);
				endingBoatGroup.rotation.set(Math.sin(rowCycle) * .032 - .02, Math.sin(rp * Math.PI) * .06, Math.sin(elapsedTime * 2.1) * .028);
				endingOarR.rotation.y = sweep * .48;
				endingOarR.rotation.z = .22 - dip * .34;
				endingOarL.rotation.y = -sweep * .48;
				endingOarL.rotation.z = -.22 + dip * .34;
				survivor.root.position.set(boatX, boatY + .54, boatZ - .28);
				survivor.root.rotation.y = 0;
				survivor.leftLeg.rotation.x = -1.15;
				survivor.rightLeg.rotation.x = -1.15;
				survivor.bodyPivot.rotation.x = .08 - sweep * .24;
				survivor.bodyPivot.position.y = 0;
				survivor.leftArm.rotation.x = -.92 - sweep * .44;
				survivor.rightArm.rotation.x = -.92 - sweep * .44;
				endingRowSplashCooldown -= cineDt;
				if (dip > .65 && endingRowSplashCooldown <= 0) {
					endingRowSplashCooldown = .62;
					soundEngine.playOarStroke();
					spawnBurstChips(boatX - 1.5, boatY + .04, boatZ - .1, "fish");
					spawnBurstChips(boatX + 1.5, boatY + .04, boatZ - .1, "fish");
					spawnBurstChips(boatX, boatY + .02, boatZ - 1.55, "fish");
				}
			}
			targetLookAt.set(boatX, boatY + 1.15, boatZ + .4);
			camLookAt.lerp(targetLookAt, 1 - Math.exp(-6 * cineDt));
			const camAng = MathUtils.clamp((t - 1.5) / 6.5, 0, 1);
			desiredCamPos.set(camLookAt.x + MathUtils.lerp(7.5, 9.5, camAng), camLookAt.y + MathUtils.lerp(5.2, 4.4, camAng), camLookAt.z + MathUtils.lerp(7.8, 9.8, camAng));
			camera.position.copy(desiredCamPos);
			camera.lookAt(camLookAt);
			if (endingCutsceneTimer >= 8.6) finishEndingCutscene();
		} else if (screenState === "playing" && (survivalState.gameOutcome !== "playing" || isPaused)) {
			targetLookAt.set(playerState.x, playerState.y + CONFIG.CAMERA.LOOK_HEIGHT, playerState.z);
			const followAlpha = 1 - Math.exp(-CONFIG.CAMERA.FOLLOW_DAMP * dt);
			camLookAt.lerp(targetLookAt, followAlpha);
			desiredCamPos.set(camLookAt.x, camLookAt.y + camHeightOffset, camLookAt.z + camDepthOffset);
			camera.position.copy(desiredCamPos);
			camera.lookAt(camLookAt);
		} else {
			survivor.axeMesh.visible = false;
			survivor.spearMesh.visible = false;
			survivor.fireSpearMesh.visible = false;
			survivor.bowMesh.visible = false;
			survivor.hammerMesh.visible = false;
			survivor.rodGroup.visible = false;
			bobberMesh.visible = false;
			fishingLine.visible = false;
			focusRingMesh.visible = false;
			const orbitAngle = elapsedTime * CONFIG.CAMERA.TITLE_ORBIT_SPEED + .35;
			const orbitDist = CONFIG.CAMERA.TITLE_DISTANCE * 1.12;
			const orbitHeight = Math.sin(pitchRad) * orbitDist;
			const orbitHoriz = Math.cos(pitchRad) * orbitDist;
			targetLookAt.set(0, 2, 2);
			camera.position.set(Math.sin(orbitAngle) * orbitHoriz * .65, orbitHeight, Math.cos(orbitAngle) * orbitHoriz);
			camera.lookAt(targetLookAt);
			survivor.bodyPivot.position.y = Math.sin(elapsedTime * 3.1) * .028;
		}
		if (!isSoftwareGl) {
			const sAngle = (survivalState.timeOfDay - .25) * Math.PI * 2;
			const sElev = Math.sin(sAngle);
			const sHoriz = Math.cos(sAngle);
			sunLight.position.set(playerState.x + sHoriz * 28, Math.max(9.5, sElev * 30 + 6), playerState.z + 14);
			sunLight.target.position.set(playerState.x, playerState.y, playerState.z);
			sunLight.target.updateMatrixWorld();
		}
		renderer.render(scene, camera);
	};
	const afterDraw = (cb) => {
		const gl2 = rawGl;
		const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
		rawGl.flush();
		if (!sync) {
			setTimeout(cb, 80);
			return;
		}
		const wait = () => {
			if (disposed) return;
			if (gl2.clientWaitSync(sync, 0, 0) === gl2.TIMEOUT_EXPIRED) setTimeout(wait, 10);
			else {
				gl2.deleteSync(sync);
				cb();
			}
		};
		setTimeout(wait, 80);
	};
	const rawGl = renderer.getContext();
	const loop = () => {
		if (disposed) return;
		updateFrame(performance.now());
		if (isSoftwareGl && typeof rawGl.fenceSync === "function") afterDraw(loop);
		else rafId = requestAnimationFrame(loop);
	};
	updateFrame(performance.now());
	if (isSoftwareGl && typeof rawGl.fenceSync === "function") afterDraw(loop);
	else rafId = requestAnimationFrame(loop);
	const snapCameraToPlayer = () => {
		camLookAt.set(playerState.x, playerState.y + CONFIG.CAMERA.LOOK_HEIGHT, playerState.z);
		desiredCamPos.set(camLookAt.x, camLookAt.y + camHeightOffset, camLookAt.z + camDepthOffset);
		camera.position.copy(desiredCamPos);
		camera.lookAt(camLookAt);
	};
	const finishCutscene = () => {
		if (screenState !== "cutscene") return;
		cutscenePlaneGroup.visible = false;
		cutsceneParachuteMesh.visible = false;
		survivor.root.visible = true;
		if (wreckGroup) wreckGroup.visible = true;
		resetPlayerToSpawn();
		survivor.leftArm.rotation.x = 0;
		survivor.rightArm.rotation.x = 0;
		survivor.leftLeg.rotation.x = 0;
		survivor.rightLeg.rotation.x = 0;
		screenState = "playing";
		snapCameraToPlayer();
		lastTimeMs = performance.now();
		updateFrame(lastTimeMs);
		emitHud(currentBiome);
		callbacks.onScreenChange("playing", {
			mode: currentMode,
			seed: currentSeed
		});
		callbacks.onNotice?.("هواپیما سقوط کرد! برای روشن کردن آتش کمپ ۲ چوب جمع کن و به آتش برگرد");
	};
	const startEndingCutscene = () => {
		if (screenState === "ending_cutscene") return;
		const southSpot = worldData.fishingSpots[0];
		const spotX = southSpot ? southSpot.x : 5;
		const baseZ = southSpot ? southSpot.z : 76;
		let bestX = spotX;
		let bestDryZ = baseZ - 5.5;
		let bestWaterZ = baseZ + 2.5;
		let bestClearScore = -1e400;
		for (const candX of [
			spotX + 7,
			spotX - 7,
			spotX + 11,
			spotX - 11,
			spotX + 4.5,
			spotX - 4.5,
			spotX
		]) {
			let cDryZ = baseZ - 5.5;
			let cWaterZ = baseZ + 2.5;
			let foundDry = false;
			for (let z = Math.max(40, baseZ - 14); z <= baseZ + 16; z += .5) {
				const h = groundHeightAt(candX, z, worldData);
				if (!foundDry && h <= .72 && h >= .35) {
					cDryZ = z;
					foundDry = true;
				}
				if (foundDry && h <= survivalState.seaLevelOffset - .14) {
					cWaterZ = z;
					break;
				}
			}
			if (cWaterZ <= cDryZ + 1.5) cWaterZ = cDryZ + 5.5;
			const midZ = (cDryZ + cWaterZ) * .5;
			let minObs = 1e400;
			for (const obs of worldData.obstacles) {
				const d = Math.hypot(obs.x - candX, obs.z - midZ) - obs.radius;
				if (d < minObs) minObs = d;
			}
			const pierClear = Math.abs(candX - spotX) < 5.5 ? -3.5 : 0;
			const score = minObs + pierClear;
			if (score > bestClearScore) {
				bestClearScore = score;
				bestX = candX;
				bestDryZ = cDryZ;
				bestWaterZ = cWaterZ;
			}
		}
		endingShoreX = bestX;
		endingShoreStartZ = bestDryZ;
		endingWaterZ = bestWaterZ;
		const startY = Math.max(survivalState.seaLevelOffset + .3, groundHeightAt(endingShoreX, endingShoreStartZ, worldData) + .9);
		camLookAt.set(endingShoreX, startY, endingShoreStartZ + .4);
		camera.position.set(endingShoreX + 7.5, startY + 5, endingShoreStartZ + 8);
		camera.lookAt(camLookAt);
		endingCutsceneTimer = 0;
		endingCutsceneSplashDone = false;
		endingRowSplashCooldown = 0;
		activeKeys.clear();
		joystickInput.dx = 0;
		joystickInput.dy = 0;
		clickWalkTarget = null;
		clickRingMesh.visible = false;
		screenState = "ending_cutscene";
		soundEngine.playSplash();
		callbacks.onScreenChange("ending_cutscene", {
			mode: currentMode,
			seed: currentSeed
		});
		lastTimeMs = performance.now();
		updateFrame(lastTimeMs);
	};
	const finishEndingCutscene = () => {
		if (screenState !== "ending_cutscene") return;
		endingBoatGroup.visible = false;
		survivor.root.visible = true;
		survivor.leftArm.rotation.x = 0;
		survivor.rightArm.rotation.x = 0;
		survivor.leftLeg.rotation.x = 0;
		survivor.rightLeg.rotation.x = 0;
		survivor.bodyPivot.rotation.x = 0;
		triggerVictoryVoyage(survivalState);
		lastNotifiedOutcome = "victory";
		clearSavedRun();
		soundEngine.playVictoryFanfare();
		screenState = "playing";
		callbacks.onScreenChange("playing", {
			mode: currentMode,
			seed: currentSeed
		});
		emitHud(currentBiome);
		callbacks.onOutcomeChange?.("victory");
	};
	const clearSavedRun = () => {
		safeStorageRemove(CONFIG.STORAGE_KEYS.SAVED_RUN);
	};
	const readSavedRunSnapshot = () => {
		const parsed = safeStorageGet(CONFIG.STORAGE_KEYS.SAVED_RUN, null);
		if (!parsed || parsed.version !== 1 || !parsed.seed || !parsed.state || !parsed.player) return null;
		return parsed;
	};
	const saveCurrentRun = () => {
		if (screenState !== "playing" || survivalState.gameOutcome !== "playing") return false;
		try {
			const snap = exportSavedRunSnapshot(survivalState, {
				x: playerState.x,
				y: playerState.y,
				z: playerState.z,
				yaw: playerState.yaw
			}, currentMode, currentSeed);
			return safeStorageSet(CONFIG.STORAGE_KEYS.SAVED_RUN, snap);
		} catch {
			return false;
		}
	};
	const onPageExitSave = () => {
		saveCurrentRun();
	};
	const onVisibilitySave = () => {
		if (document.visibilityState === "hidden") saveCurrentRun();
	};
	window.addEventListener("pagehide", onPageExitSave);
	window.addEventListener("beforeunload", onPageExitSave);
	document.addEventListener("visibilitychange", onVisibilitySave);
	return {
		startRun: (mode, forceNewIsland = false) => {
			clearSavedRun();
			currentMode = mode;
			if (mode === "normal" && forceNewIsland) resetNormalSeed();
			const nextSeed = getSeedForMode(mode);
			if (nextSeed !== currentSeed) loadSeedWorld(nextSeed);
			else {
				survivalState = createSurvivalState(worldData);
				setWildlifeDifficulty(survivalState, currentWildlifeDifficulty);
				resetPlayerToSpawn();
			}
			lastNotifiedOutcome = "playing";
			isPaused = false;
			clearAllInputs();
			prevWindupIds.clear();
			cutsceneTimer = 0;
			cutsceneCrashFxDone = false;
			endingCutsceneTimer = 0;
			endingCutsceneSplashDone = false;
			endingRowSplashCooldown = 0;
			poisonChipTimer = 0;
			wreckSmokeTimer = 0;
			nextLightningTimer = 4.5;
			eventProjSpawnTimer = 0;
			castRodSoundQueued = false;
			volcanoAshCooldown = 0;
			quakeStumbleCooldown = 0;
			quakeDustCooldown = 0;
			compassPinMode = "auto";
			lastCompassSignature = "";
			knockbackVel.x = 0;
			knockbackVel.z = 0;
			hitShakeTimer = 0;
			recoilTimer = 0;
			lastFootstepHalf = 0;
			lastStackSignature = "";
			syncSurvivorBackStack();
			callbacks.onOutcomeChange?.("playing");
			if (autostart) {
				cutscenePlaneGroup.visible = false;
				cutsceneParachuteMesh.visible = false;
				survivor.root.visible = true;
				if (wreckGroup) wreckGroup.visible = true;
				screenState = "playing";
				snapCameraToPlayer();
				lastTimeMs = performance.now();
				updateFrame(lastTimeMs);
				emitHud(currentBiome);
				callbacks.onScreenChange("playing", {
					mode: currentMode,
					seed: currentSeed
				});
			} else {
				if (wreckGroup) wreckGroup.visible = false;
				screenState = "cutscene";
				soundEngine.playPlaneCutscene();
				emitHud(currentBiome);
				callbacks.onScreenChange("cutscene", {
					mode: currentMode,
					seed: currentSeed
				});
			}
		},
		getSavedRunSummary: () => {
			const snap = readSavedRunSnapshot();
			if (!snap) return null;
			return {
				mode: snap.mode,
				seed: snap.seed,
				dayCount: snap.state.dayCount,
				playerLevel: snap.state.playerLevel,
				coins: snap.state.coins,
				savedAt: snap.savedAt
			};
		},
		resumeSavedRun: () => {
			const snap = readSavedRunSnapshot();
			if (!snap) return false;
			currentMode = snap.mode;
			if (snap.seed !== currentSeed) loadSeedWorld(snap.seed);
			const restored = restoreSavedRunSnapshot(snap, worldData);
			if (!restored) return false;
			survivalState = restored.state;
			setWildlifeDifficulty(survivalState, currentWildlifeDifficulty);
			playerState.x = restored.player.x;
			playerState.y = restored.player.y;
			playerState.z = restored.player.z;
			playerState.yaw = restored.player.yaw;
			playerState.walkPhase = 0;
			lastFootstepHalf = 0;
			currentBiome = detectBiomeAt(playerState.x, playerState.z, worldData);
			survivor.root.position.set(playerState.x, playerState.y, playerState.z);
			survivor.root.rotation.y = playerState.yaw;
			survivor.root.visible = true;
			cutscenePlaneGroup.visible = false;
			cutsceneParachuteMesh.visible = false;
			if (wreckGroup) wreckGroup.visible = true;
			for (const [padId, pVis] of buildPadVisuals.entries()) {
				const built = survivalState.buildings[padId];
				const prog = built ? 1 : survivalState.buildProgress[padId];
				pVis.visualProgress = prog;
				pVis.padGroup.visible = !built;
				pVis.builtGroup.visible = prog > .004;
				for (const pc of pVis.pieces) {
					const shown = built || prog >= pc.endAt;
					pc.locked = shown;
					pc.mesh.visible = shown;
					if (shown) {
						pc.mesh.position.copy(pc.finalPos);
						pc.mesh.rotation.copy(pc.finalRot);
						pc.mesh.scale.copy(pc.finalScale);
					}
				}
			}
			for (const [secId, sVis] of secretSpotVisuals.entries()) {
				sVis.openAnim = survivalState.discoveredSecrets.includes(secId) ? 1 : 0;
				sVis.lid.rotation.x = -sVis.openAnim * Math.PI * .48;
			}
			for (const treeBind of treeNodeVisuals.values()) treeBind.dirty = true;
			templeDoorAnim = survivalState.templeUnlocked ? 1 : 0;
			camLookAt.set(playerState.x, playerState.y + CONFIG.CAMERA.LOOK_HEIGHT, playerState.z);
			lastNotifiedOutcome = "playing";
			isPaused = false;
			clearAllInputs();
			prevWindupIds.clear();
			poisonChipTimer = 0;
			wreckSmokeTimer = 0;
			nextLightningTimer = 4.5;
			eventProjSpawnTimer = 0;
			castRodSoundQueued = false;
			volcanoAshCooldown = 0;
			quakeStumbleCooldown = 0;
			quakeDustCooldown = 0;
			compassPinMode = "auto";
			lastCompassSignature = "";
			knockbackVel.x = 0;
			knockbackVel.z = 0;
			hitShakeTimer = 0;
			recoilTimer = 0;
			lastStackSignature = "";
			syncSurvivorBackStack();
			callbacks.onOutcomeChange?.("playing");
			screenState = "playing";
			snapCameraToPlayer();
			lastTimeMs = performance.now();
			updateFrame(lastTimeMs);
			emitHud(currentBiome);
			callbacks.onScreenChange("playing", {
				mode: currentMode,
				seed: currentSeed
			});
			callbacks.onNotice?.("بازی ذخیره‌شده با موفقیت بارگذاری شد!");
			return true;
		},
		skipCutscene: () => {
			if (screenState === "ending_cutscene") finishEndingCutscene();
			else finishCutscene();
		},
		returnToMenu: () => {
			const saved = saveCurrentRun();
			cutscenePlaneGroup.visible = false;
			cutsceneParachuteMesh.visible = false;
			endingBoatGroup.visible = false;
			survivor.root.visible = true;
			if (wreckGroup) wreckGroup.visible = true;
			screenState = "title";
			lastNotifiedOutcome = "playing";
			isPaused = false;
			clearAllInputs();
			prevWindupIds.clear();
			callbacks.onOutcomeChange?.("playing");
			callbacks.onScreenChange("title", {
				mode: currentMode,
				seed: currentSeed
			});
			if (saved) callbacks.onNotice?.("پیشرفت بازی ذخیره شد! هرزمان می‌توانی ادامه بدهی");
		},
		setPaused: (paused) => {
			isPaused = paused;
			if (paused) clearAllInputs();
		},
		setJoystickInput: (dx, dy) => {
			if (isPaused) {
				joystickInput.dx = 0;
				joystickInput.dy = 0;
				return;
			}
			joystickInput.dx = dx;
			joystickInput.dy = dy;
		},
		interact: () => {
			soundEngine.unlockAndStartAmbience();
			if (survivalState.focusedTarget?.kind === "temple_door") {
				const res = openBuriedTempleDoor(survivalState, playerState.x, playerState.z);
				if (res.opened) {
					soundEngine.playTempleUnlock();
					lastStackSignature = "";
					syncSurvivorBackStack();
					emitHud(currentBiome);
					callbacks.onNotice?.(res.notice);
					saveCurrentRun();
					return;
				}
				if (res.notice) {
					soundEngine.playClick();
					callbacks.onNotice?.(res.notice);
					return;
				}
			}
			if (survivalState.focusedTarget?.kind === "boat_voyage" && isBoatVictoryReady(survivalState)) {
				startEndingCutscene();
				return;
			}
			requestPlayerInteract(survivalState);
		},
		eatFood: () => {
			const res = eatBestFoodFromInventory(survivalState);
			if (res.ate) {
				soundEngine.playEat();
				lastStackSignature = "";
				syncSurvivorBackStack();
				emitHud(currentBiome);
				const parts = [];
				if (res.hungerRestored > 0) parts.push(`+${toPersianDigits(Math.round(res.hungerRestored))} سیری`);
				if (res.restored > 0) parts.push(`+${toPersianDigits(Math.round(res.restored))} انرژی`);
				if (parts.length > 0) callbacks.onNotice?.(`غذا میل شد (${parts.join(" · ")})`);
			}
			return res.ate;
		},
		craftSpear: () => {
			const ok = craftSpear(survivalState);
			if (ok) {
				soundEngine.playLevelUp();
				lastStackSignature = "";
				syncSurvivorBackStack();
				emitHud(currentBiome);
				callbacks.onNotice?.("نیزه شکار ساخته شد! در ساحل ماهی بگیر یا جانوران بزرگ را شکار کن");
			}
			return ok;
		},
		selectWeapon: (id) => {
			const ok = selectWeapon(survivalState, id);
			if (ok) {
				soundEngine.playClick();
				emitHud(currentBiome);
			}
			return ok;
		},
		upgradeWeapon: (id) => {
			const ok = upgradeWeapon(survivalState, id);
			if (ok) {
				soundEngine.playLevelUp();
				lastStackSignature = "";
				syncSurvivorBackStack();
				emitHud(currentBiome);
			}
			return ok;
		},
		lightFire: () => {
			const ok = lightCampfire(survivalState);
			if (ok) {
				soundEngine.playFireIgnite();
				lastStackSignature = "";
				syncSurvivorBackStack();
				const campY = groundHeightAt(CONFIG.ISLAND.CAMPFIRE.CX, CONFIG.ISLAND.CAMPFIRE.CZ, worldData);
				spawnBurstChips(CONFIG.ISLAND.CAMPFIRE.CX, campY + .45, CONFIG.ISLAND.CAMPFIRE.CZ, "ember");
				emitHud(currentBiome);
				callbacks.onNotice?.("آتش کمپ روشن شد! اکنون می‌توانی غذا بپزی و آتش را ارتقا دهی");
			}
			return ok;
		},
		stokeFire: () => {
			const ok = stokeCampfire(survivalState);
			if (ok) {
				soundEngine.playStokeFire();
				lastStackSignature = "";
				syncSurvivorBackStack();
				const campY = groundHeightAt(CONFIG.ISLAND.CAMPFIRE.CX, CONFIG.ISLAND.CAMPFIRE.CZ, worldData);
				spawnBurstChips(CONFIG.ISLAND.CAMPFIRE.CX, campY + .5, CONFIG.ISLAND.CAMPFIRE.CZ, "ember");
				emitHud(currentBiome);
				const lv = survivalState.fireLevel;
				const unlockMsg = lv === 2 ? "آتش سطح ۲: کباب‌کردن موز باز شد!" : lv === 3 ? "آتش سطح ۳: کمان صیاد باز شد + دفع شکارچیان!" : lv === 4 ? "آتش سطح ۴: چکش توفان باز شد + ۱.۵ برابر تجربه!" : lv === 5 ? "آتش سطح ۵: شعله ابدی و گرمای برتر کمپ!" : lv === CONFIG.SURVIVAL.BOAT_MIN_FIRE_LEVEL ? "آتش سطح ۷: شعله باستانی (+۷۵٪ تجربه) و باز شدن ساخت کشتی نجات!" : lv === CONFIG.SURVIVAL.MAX_FIRE_LEVEL ? "آتش به اوج اسطوره‌ای سطح ۱۰ رسید!" : `شعله کمپ به سطح ${toPersianDigits(lv)} ارتقا یافت!`;
				callbacks.onNotice?.(unlockMsg);
			}
			return ok;
		},
		useAntidote: () => {
			const ok = useAntidote(survivalState);
			if (ok) {
				soundEngine.playCraftSuccess();
				emitHud(currentBiome);
				callbacks.onNotice?.("پادزهر اثر کرد و سم از بدن پاک شد!");
			}
			return ok;
		},
		craftWorkshop: (recipeId) => {
			const res = craftWorkshopItem(survivalState, recipeId);
			if (res.crafted) {
				soundEngine.playCraftSuccess();
				lastStackSignature = "";
				syncSurvivorBackStack();
				emitHud(currentBiome);
			}
			if (res.notice) callbacks.onNotice?.(res.notice);
			return res;
		},
		upgradeSkill: (skillId) => {
			const ok = upgradeSkill(survivalState, skillId);
			if (ok) {
				soundEngine.playLevelUp();
				lastStackSignature = "";
				syncSurvivorBackStack();
				emitHud(currentBiome);
				const spec = CONFIG.SKILL_TREE.find((s) => s.id === skillId);
				if (spec) callbacks.onNotice?.(`مهارت «${spec.name}» به سطح ${toPersianDigits(survivalState.skills[skillId])} ارتقا یافت!`);
			}
			return ok;
		},
		triggerLandmark: (id) => {
			const res = activateLandmarkPower(survivalState, id);
			if (res.triggered) {
				soundEngine.playLevelUp();
				lastStackSignature = "";
				syncSurvivorBackStack();
				emitHud(currentBiome);
				callbacks.onNotice?.(res.label);
			}
			return res;
		},
		triggerLandmarkSpecial: (id) => {
			const res = activateLandmarkSpecial(survivalState, id);
			if (res.triggered) {
				soundEngine.playPickup();
				lastStackSignature = "";
				syncSurvivorBackStack();
				emitHud(currentBiome);
			}
			if (res.label) callbacks.onNotice?.(res.label);
			return res;
		},
		triggerVictoryVoyage: () => {
			const ready = isBoatVictoryReady(survivalState);
			if (ready) startEndingCutscene();
			return ready;
		},
		cycleCompassPin: () => {
			compassPinMode = cycleCompassPinMode(compassPinMode);
			soundEngine.playClick();
			emitCompass(true);
			return compassPinMode;
		},
		setWildlifeDifficulty: (difficulty) => {
			currentWildlifeDifficulty = difficulty;
			safeStorageSet(CONFIG.STORAGE_KEYS.WILDLIFE_DIFFICULTY, difficulty);
			setWildlifeDifficulty(survivalState, difficulty);
			emitHud(currentBiome);
		},
		getWildlifeDifficulty: () => currentWildlifeDifficulty,
		toggleMute: () => {
			return soundEngine.toggleMute();
		},
		isMuted: () => {
			return soundEngine.isMuted();
		},
		destroy: () => {
			saveCurrentRun();
			disposed = true;
			cancelAnimationFrame(rafId);
			window.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("keyup", onKeyUp);
			window.removeEventListener("blur", onWindowBlur);
			window.removeEventListener("resize", onResize);
			window.removeEventListener("pagehide", onPageExitSave);
			window.removeEventListener("beforeunload", onPageExitSave);
			document.removeEventListener("visibilitychange", onVisibilitySave);
			resizeObserver.disconnect();
			renderer.domElement.removeEventListener("pointerdown", onCanvasPointerDown);
			renderer.domElement.removeEventListener("pointerup", onCanvasPointerUp);
			renderer.domElement.removeEventListener("pointercancel", onPointerCancel);
			renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
			disposeIslandMeshes();
			for (const item of disposables) item.dispose();
			renderer.dispose();
			if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
		}
	};
}
// src/App.tsx
var BIOME_LABELS = {
	center: "ساحل و جنگل مرکزی",
	ruins: "خرابه‌های باستانی",
	volcano: "قله آتشفشان",
	mushroom: "جنگل قارچ‌ها",
	shipwreck: "معبد مدفون در شن",
	spring: "چشمه بلورین"
};
var PAD_LABELS = {
	shelter: "پناهگاه چوبی",
	rack: "ارتقای کوله",
	pier: "اسکله ماهیگیری",
	boat: "کشتی چوبی نجات"
};
var PHASE_LABELS = {
	dawn: "سپیده‌دم",
	day: "روز",
	dusk: "غروب",
	night: "شب"
};
var WEATHER_LABELS = {
	clear: "آفتابی",
	rain: "بارانی",
	storm: "توفانی",
	fog: "مه‌آلود"
};
var WORLD_EVENT_LABELS = {
	low_tide: {
		title: "جزر بزرگ دریا",
		detail: "آب عقب رفت؛ صدف‌ها و کف دریا آشکار شدند!",
		tone: "magic"
	},
	tsunami: {
		title: "هشدار سونامی!",
		detail: "موج بلند اقیانوس بالا می‌آید — به بلندی پناه ببر!",
		tone: "danger"
	},
	volcano_eruption: {
		title: "فوران آتشفشان!",
		detail: "گدازه و سنگ‌های داغ از دهانه قله می‌بارند!",
		tone: "danger"
	},
	meteor_shower: {
		title: "بارش شهاب‌سنگ",
		detail: "شهاب‌های آسمان سکه و گنج به جزیره آوردند!",
		tone: "magic"
	},
	fish_frenzy: {
		title: "جشن ماهی‌ها در خلیج",
		detail: "صید در خلیج بسیار سریع و پربرکت شد!",
		tone: "gold"
	},
	autumn_breeze: {
		title: "نسیم طلایی پاییز",
		detail: "برگ‌های نارنجی جزیره را پوشاندند و رشد گیاهان سریع‌تر شد!",
		tone: "gold"
	},
	winter_frost: {
		title: "یخبندان زمستانی",
		detail: "برف سفید قله آتشفشان و دامنه‌ها را پوشاند!",
		tone: "magic"
	},
	earthquake: {
		title: "زلزله بزرگ جزیره!",
		detail: "زمین می‌لرزد و صخره‌ها از آسمان فرود می‌آیند — جاخالی بده!",
		tone: "danger"
	},
	lightning_storm: {
		title: "توفان سهمگین صاعقه!",
		detail: "آذرخش‌های پیاپی به سطح جزیره برخورد می‌کنند!",
		tone: "danger"
	},
	cyclone: {
		title: "گردباد دریایی سهمگین!",
		detail: "باد و گرداب‌های ساحلی جزیره را می‌چرخانند — از گردبادها فاصله بگیر!",
		tone: "danger"
	},
	blood_moon: {
		title: "ماه خونین طلوع کرد!",
		detail: "شکارچیان شب و سایه‌نقاب وحشی‌تر شده‌اند — کنار آتش بمان!",
		tone: "danger"
	},
	solar_flare: {
		title: "شعله آسمانی خورشید!",
		detail: "گوی‌های آتشین از آسمان فرود می‌آیند — جاخالی بده!",
		tone: "danger"
	}
};
var LANDMARK_ACTION_LABELS = {
	ruins: "اجرای آیین خورشید",
	volcano: "آهنگری گدازه (نیزه آتشین)",
	mushroom: "جذب معجون اسپور",
	shipwreck: "نیایش معبد مدفون",
	spring: "نوشیدن از چشمه بلورین"
};
var LANDMARK_SPECIAL_LABELS = {
	ruins: "پیشکش آفتاب (۲ صدف←۱۰ سکه)",
	volcano: "کوره مذاب (۲ چوب←۷ سکه)",
	mushroom: "شهد اسپور (توت و موز)",
	shipwreck: "پیشکش سنگ‌نوشته (۱ صید←۹ سکه)",
	spring: "آرزوی چشمه (+۲ صدف و ۵ سکه)"
};
var FIRE_UNLOCK_HINTS = {
	1: "سطح ۲: موز کبابی در کمپ",
	2: "سطح ۳: کمان صیاد + دفع شکارچی + سرعت بیشتر",
	3: "سطح ۴: چکش توفان + ۱.۵ برابر تجربه",
	4: "سطح ۵: شعله ابدی و گرمای برتر کمپ",
	5: "سطح ۶: گرمای برتر کمپ و مقاومت سونامی",
	6: "سطح ۷: هاله طلایی + باز شدن ساخت کشتی چوبی نجات",
	7: "سطح ۸: شعله فیروزه‌ای و ۱.۷۵ برابر تجربه",
	8: "سطح ۹: نگهبان باستانی جزیره",
	9: "سطح ۱۰: اوج شعله جاودان",
	10: "شعله جاودان به حداکثر سطح ۱۰ رسید!"
};
var CATEGORY_LABELS = {
	all: "همه",
	day: "روزگرد",
	coastal: "ساحل و دریا",
	night_predator: "شکارچی شب",
	strange: "موجودات عجیب"
};
var WEAPON_ANIM_CLASS = {
	axe: "anim-axe-chop",
	spear: "anim-spear-jab",
	bow: "anim-bow-draw",
	hammer: "anim-hammer-slam"
};
var INITIAL_HUD = {
	coins: 0,
	wood: 0,
	fish: 0,
	cookedFish: 0,
	banana: 0,
	roastedBanana: 0,
	meat: 0,
	cookedMeat: 0,
	huntedCount: 0,
	berries: 0,
	shells: 0,
	energy: CONFIG.PLAYER.MAX_ENERGY,
	maxEnergy: CONFIG.PLAYER.MAX_ENERGY,
	hunger: CONFIG.PLAYER.MAX_HUNGER,
	maxHunger: CONFIG.PLAYER.MAX_HUNGER,
	isHungry: false,
	isStarving: false,
	backpackUsed: 0,
	backpackCapacity: CONFIG.PLAYER.BACKPACK_CAPACITY,
	biome: "center",
	timeOfDay: .38,
	dayCount: 1,
	phase: "day",
	isNight: false,
	weather: "clear",
	groundWetness: 0,
	season: "summer",
	seasonMix: 0,
	isSwimming: false,
	activeEvent: "none",
	eventPhase: "idle",
	eventTimer: 0,
	hasSpear: false,
	hasFireSpear: false,
	canCraftSpear: false,
	equippedWeapon: "axe",
	unlockedWeapons: {
		axe: true,
		spear: false,
		bow: false,
		hammer: false
	},
	weaponLevels: {
		axe: 1,
		spear: 1,
		bow: 1,
		hammer: 1
	},
	weaponXp: {
		axe: 0,
		spear: 0,
		bow: 0,
		hammer: 0
	},
	weaponXpToNext: {
		axe: CONFIG.SURVIVAL.WEAPON_XP_PER_LEVEL[1],
		spear: CONFIG.SURVIVAL.WEAPON_XP_PER_LEVEL[1],
		bow: CONFIG.SURVIVAL.WEAPON_XP_PER_LEVEL[1],
		hammer: CONFIG.SURVIVAL.WEAPON_XP_PER_LEVEL[1]
	},
	fireLit: false,
	fireLevel: 0,
	canIgniteFire: false,
	canStokeFire: false,
	venomTimer: 0,
	antidotes: 0,
	shellArmorCharges: 0,
	elixirTimer: 0,
	torchTimer: 0,
	baitCharges: 0,
	wreckLooted: false,
	bonesFound: 0,
	bonesTotal: 4,
	templeUnlocked: false,
	templeRelicClaimed: false,
	disasterChallenge: null,
	xp: 0,
	playerLevel: 1,
	playerXp: 0,
	playerXpToNext: CONFIG.PLAYER.LEVEL_XP_THRESHOLDS[1],
	skillPoints: 1,
	skills: {
		lumberjack: 0,
		backpacker: 0,
		pathfinder: 0,
		angler: 0,
		pyromancer: 0
	},
	discoveredAnimals: [],
	secretsFound: 0,
	secretsTotal: CONFIG.SURVIVAL.SECRETS_COUNT,
	mysteriesFound: 0,
	mysteriesTotal: CONFIG.SURVIVAL.MYSTERY_SPOTS_COUNT,
	canVictoryVoyage: false,
	gameOutcome: "playing",
	nearCampfire: false,
	backpackFullBlocked: false,
	lowEnergyBlocked: false,
	needSpearBlocked: false,
	needSpearHuntBlocked: false,
	predatorAlert: false,
	canEatFood: false,
	bestFoodKind: null,
	activeAction: "idle",
	focusedTarget: null,
	buildings: {
		shelter: false,
		rack: false,
		pier: false,
		boat: false
	},
	nearbyPad: null,
	nearbyLandmark: null,
	wildlifeDifficulty: "normal"
};
function App() {
	const mountRef = (0, import_react.useRef)(null);
	const frameRef = (0, import_react.useRef)(null);
	const controllerRef = (0, import_react.useRef)(null);
	const toastTimerRef = (0, import_react.useRef)(null);
	const counterRefs = (0, import_react.useRef)({
		coin: null,
		wood: null,
		fish: null,
		cookedFish: null,
		banana: null,
		roastedBanana: null,
		meat: null,
		cookedMeat: null,
		berries: null,
		shell: null
	});
	const [screen, setScreen] = (0, import_react.useState)("loading");
	const [outcome, setOutcome] = (0, import_react.useState)("playing");
	const [activeRun, setActiveRun] = (0, import_react.useState)(null);
	const [hud, setHud] = (0, import_react.useState)(INITIAL_HUD);
	const [compass, setCompass] = (0, import_react.useState)(() => computeCompassSnapshot({
		playerX: CONFIG.WORLD.SPAWN_X,
		playerZ: CONFIG.WORLD.SPAWN_Z,
		playerYaw: 0
	}));
	const [flyingIcons, setFlyingIcons] = (0, import_react.useState)([]);
	const [toastText, setToastText] = (0, import_react.useState)(null);
	const [activeModal, setActiveModal] = (0, import_react.useState)(null);
	const [workshopTab, setWorkshopTab] = (0, import_react.useState)("craft");
	const [wildlifeFilter, setWildlifeFilter] = (0, import_react.useState)("all");
	const [wildlifeDifficulty, setWildlifeDifficultyState] = (0, import_react.useState)("normal");
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [savedRun, setSavedRun] = (0, import_react.useState)(null);
	const [damageFlash, setDamageFlash] = (0, import_react.useState)(false);
	const [damageNumbers, setDamageNumbers] = (0, import_react.useState)([]);
	const [combatPopups, setCombatPopups] = (0, import_react.useState)([]);
	const damageIdRef = (0, import_react.useRef)(0);
	const damageFlashTimerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		document.body.dataset.state = outcome !== "playing" ? "gameover" : screen;
	}, [screen, outcome]);
	(0, import_react.useEffect)(() => {
		controllerRef.current?.setPaused(activeModal !== null);
	}, [activeModal]);
	const showToast = (0, import_react.useCallback)((text) => {
		setToastText(text);
		if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
		toastTimerRef.current = window.setTimeout(() => {
			setToastText(null);
			toastTimerRef.current = null;
		}, 3400);
	}, []);
	const triggerFlyIcon = (0, import_react.useCallback)((evt) => {
		const frameEl = frameRef.current;
		const targetEl = counterRefs.current[evt.kind] ?? counterRefs.current.coin;
		if (!frameEl || !targetEl) return;
		const frameRect = frameEl.getBoundingClientRect();
		const targetRect = targetEl.getBoundingClientRect();
		const targetX = targetRect.left - frameRect.left + targetRect.width * .5;
		const targetY = targetRect.top - frameRect.top + targetRect.height * .5;
		const item = {
			id: evt.id,
			kind: evt.kind,
			startX: evt.startX,
			startY: evt.startY,
			targetX,
			targetY,
			launched: false
		};
		setFlyingIcons((prev) => [...prev.slice(-10), item]);
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				setFlyingIcons((prev) => prev.map((p) => p.id === item.id ? {
					...p,
					launched: true
				} : p));
			});
		});
		window.setTimeout(() => {
			setFlyingIcons((prev) => prev.filter((p) => p.id !== item.id));
		}, 560);
	}, []);
	(0, import_react.useEffect)(() => {
		const container = mountRef.current;
		if (!container) return;
		const controller = createThreeIslandGame(container, {
			onScreenChange: (nextScreen, runInfo) => {
				setScreen(nextScreen);
				setActiveModal(null);
				if (nextScreen === "title") setOutcome("playing");
				if (runInfo) setActiveRun(runInfo);
				else if (nextScreen === "title") setActiveRun(null);
			},
			onHudUpdate: (snapshot) => {
				setHud(snapshot);
				if (snapshot.gameOutcome !== "playing") setOutcome(snapshot.gameOutcome);
			},
			onCompassUpdate: (nextCompass) => {
				setCompass(nextCompass);
			},
			onResourceFly: (evt) => {
				triggerFlyIcon(evt);
			},
			onNotice: (text) => {
				showToast(text);
			},
			onDamageTaken: (damage, screenX, screenY) => {
				setDamageFlash(true);
				if (damageFlashTimerRef.current !== null) window.clearTimeout(damageFlashTimerRef.current);
				damageFlashTimerRef.current = window.setTimeout(() => {
					setDamageFlash(false);
					damageFlashTimerRef.current = null;
				}, 340);
				const id = damageIdRef.current += 1;
				setDamageNumbers((prev) => [...prev.slice(-6), {
					id,
					amount: Math.max(1, Math.round(damage)),
					x: screenX,
					y: screenY
				}]);
				window.setTimeout(() => {
					setDamageNumbers((prev) => prev.filter((item) => item.id !== id));
				}, 880);
			},
			onCombatHit: (damage, screenX, screenY, nameFa, defeated) => {
				const id = damageIdRef.current += 1;
				setCombatPopups((prev) => [...prev.slice(-6), {
					id,
					damage: Math.max(1, Math.round(damage)),
					x: screenX,
					y: screenY,
					nameFa,
					defeated
				}]);
				window.setTimeout(() => {
					setCombatPopups((prev) => prev.filter((item) => item.id !== id));
				}, 840);
			},
			onOutcomeChange: (nextOutcome) => {
				setOutcome(nextOutcome);
				if (nextOutcome !== "playing") setActiveModal(null);
			}
		}, "normal", new URLSearchParams(window.location.search).get("autostart") === "1");
		controllerRef.current = controller;
		setWildlifeDifficultyState(controller.getWildlifeDifficulty());
		setSavedRun(controller.getSavedRunSummary());
		return () => {
			if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
			if (damageFlashTimerRef.current !== null) window.clearTimeout(damageFlashTimerRef.current);
			controller.destroy();
			controllerRef.current = null;
		};
	}, [triggerFlyIcon, showToast]);
	const clearTransientUi = (0, import_react.useCallback)(() => {
		if (toastTimerRef.current !== null) {
			window.clearTimeout(toastTimerRef.current);
			toastTimerRef.current = null;
		}
		if (damageFlashTimerRef.current !== null) {
			window.clearTimeout(damageFlashTimerRef.current);
			damageFlashTimerRef.current = null;
		}
		setToastText(null);
		setFlyingIcons([]);
		setDamageNumbers([]);
		setCombatPopups([]);
		setDamageFlash(false);
		setActiveModal(null);
	}, []);
	const handleStartMode = (0, import_react.useCallback)((mode, forceNewIsland = false) => {
		soundEngine.playClick();
		if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
		clearTransientUi();
		setOutcome("playing");
		controllerRef.current?.startRun(mode, forceNewIsland);
		setSavedRun(null);
	}, [clearTransientUi]);
	const handleResumeSavedRun = (0, import_react.useCallback)(() => {
		soundEngine.playClick();
		if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
		clearTransientUi();
		setOutcome("playing");
		if (!(controllerRef.current?.resumeSavedRun() ?? false)) {
			soundEngine.playError();
			setSavedRun(null);
			showToast("فایل ذخیره معتبری پیدا نشد");
		}
	}, [clearTransientUi, showToast]);
	const handleReturnToMenu = (0, import_react.useCallback)(() => {
		soundEngine.playModalClose();
		if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
		clearTransientUi();
		setOutcome("playing");
		controllerRef.current?.returnToMenu();
		setSavedRun(controllerRef.current?.getSavedRunSummary() ?? null);
	}, [clearTransientUi]);
	const handleJoystickChange = (0, import_react.useCallback)((dx, dy) => {
		controllerRef.current?.setJoystickInput(dx, dy);
	}, []);
	const handleVictoryVoyage = (0, import_react.useCallback)(() => {
		soundEngine.playClick();
		controllerRef.current?.triggerVictoryVoyage();
	}, []);
	const handleEatFood = (0, import_react.useCallback)(() => {
		if (!controllerRef.current?.eatFood()) soundEngine.playError();
	}, []);
	const handleCraftSpear = (0, import_react.useCallback)(() => {
		if (!controllerRef.current?.craftSpear()) soundEngine.playError();
	}, []);
	const handleSelectWeapon = (0, import_react.useCallback)((id) => {
		controllerRef.current?.selectWeapon(id);
	}, []);
	const handleUpgradeWeapon = (0, import_react.useCallback)((id) => {
		if (!controllerRef.current?.upgradeWeapon(id)) soundEngine.playError();
	}, []);
	const handleSkipCutscene = (0, import_react.useCallback)(() => {
		soundEngine.playClick();
		controllerRef.current?.skipCutscene();
	}, []);
	const handleLightFire = (0, import_react.useCallback)(() => {
		if (!controllerRef.current?.lightFire()) soundEngine.playError();
	}, []);
	const handleStokeFire = (0, import_react.useCallback)(() => {
		if (!controllerRef.current?.stokeFire()) soundEngine.playError();
	}, []);
	const handleUseAntidote = (0, import_react.useCallback)(() => {
		if (!controllerRef.current?.useAntidote()) soundEngine.playError();
	}, []);
	const handleCraftWorkshop = (0, import_react.useCallback)((recipeId) => {
		if (!(controllerRef.current?.craftWorkshop(recipeId))?.crafted) soundEngine.playError();
	}, []);
	const handleUpgradeSkill = (0, import_react.useCallback)((skillId) => {
		if (!controllerRef.current?.upgradeSkill(skillId)) soundEngine.playError();
	}, []);
	const handleInteract = (0, import_react.useCallback)(() => {
		soundEngine.playClick();
		controllerRef.current?.interact();
	}, []);
	const handleTriggerLandmark = (0, import_react.useCallback)((id) => {
		if (!(controllerRef.current?.triggerLandmark(id))?.triggered) soundEngine.playError();
	}, []);
	const handleTriggerLandmarkSpecial = (0, import_react.useCallback)((id) => {
		if (!(controllerRef.current?.triggerLandmarkSpecial(id))?.triggered) soundEngine.playError();
	}, []);
	const handleToggleMute = (0, import_react.useCallback)(() => {
		const nextMuted = controllerRef.current?.toggleMute() ?? false;
		setMuted(nextMuted);
	}, []);
	const handleChangeDifficulty = (0, import_react.useCallback)((diff) => {
		soundEngine.playClick();
		setWildlifeDifficultyState(diff);
		controllerRef.current?.setWildlifeDifficulty(diff);
	}, []);
	const toggleModal = (0, import_react.useCallback)((modal) => {
		setActiveModal((prev) => {
			if (prev === modal) {
				soundEngine.playModalClose();
				return null;
			}
			soundEngine.playModalOpen();
			return modal;
		});
	}, []);
	(0, import_react.useEffect)(() => {
		const onKeyDown = (event) => {
			if (activeModal && event.key === "Escape") {
				event.preventDefault();
				soundEngine.playModalClose();
				setActiveModal(null);
			} else if (screen === "title" && !activeModal && (event.key === "Enter" || event.key === " ")) {
				const target = event.target;
				if (target instanceof HTMLElement && target.closest("button, a, input, select")) return;
				event.preventDefault();
				handleStartMode("normal", false);
			} else if (screen === "playing" && outcome === "playing" && !activeModal && event.key === "Escape") {
				event.preventDefault();
				soundEngine.playModalOpen();
				setActiveModal("settings");
			} else if (screen === "playing" && outcome === "playing" && !activeModal && event.code === "KeyE") handleEatFood();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		screen,
		outcome,
		activeModal,
		handleStartMode,
		handleEatFood
	]);
	const energyRatio = Math.max(0, Math.min(1, hud.energy / Math.max(1, hud.maxEnergy)));
	const hungerRatio = Math.max(0, Math.min(1, hud.hunger / Math.max(1, hud.maxHunger)));
	const backpackFull = hud.backpackUsed >= hud.backpackCapacity;
	const discoveredSet = (0, import_react.useMemo)(() => new Set(hud.discoveredAnimals), [hud.discoveredAnimals]);
	const filteredSpecies = (0, import_react.useMemo)(() => wildlifeFilter === "all" ? ANIMAL_SPECIES : ANIMAL_SPECIES.filter((s) => s.category === wildlifeFilter), [wildlifeFilter]);
	let survivalNotice = null;
	if (toastText) survivalNotice = {
		text: toastText,
		tone: "warm"
	};
	else if (hud.venomTimer > 0) survivalNotice = {
		text: `سم مار فعال است (${toPersianDigits(hud.venomTimer)} ث) · پادزهر یا چشمه بلورین`,
		tone: "warn"
	};
	else if (hud.predatorAlert) survivalNotice = {
		text: "خطر شکارچی شب! به آتش روشن نزدیک شو یا مشعل بساز",
		tone: "warn"
	};
	else if (hud.needSpearBlocked) survivalNotice = {
		text: "برای ماهی‌گیری در آب، اول نیزه بساز (۲ چوب)",
		tone: "warn"
	};
	else if (hud.needSpearHuntBlocked) survivalNotice = {
		text: "برای شکار این جانور اول نیزه بساز (۲ چوب)",
		tone: "warn"
	};
	else if (hud.backpackFullBlocked) survivalNotice = {
		text: "کوله پر شد! کنار آتش کمپ خالی کن",
		tone: "warn"
	};
	else if (hud.isStarving) survivalNotice = {
		text: "گرسنگی شدید! فوری غذا بخور وگرنه انرژی تمام می‌شود",
		tone: "warn"
	};
	else if (hud.lowEnergyBlocked) survivalNotice = {
		text: "انرژی کم است! غذا بخور یا کنار آتش روشن بمان",
		tone: "warn"
	};
	else if (hud.isHungry) survivalNotice = {
		text: "گرسنه‌ات شده! توت، موز یا غذای کبابی بخور",
		tone: "warn"
	};
	else if (hud.activeAction === "chop") survivalNotice = {
		text: "در حال قطع درخت با تبر...",
		tone: "warm"
	};
	else if (hud.activeAction === "climb") survivalNotice = {
		text: "در حال بالا رفتن از درخت موز...",
		tone: "warm"
	};
	else if (hud.activeAction === "cast_fish") survivalNotice = {
		text: "در حال ماهی‌گیری با قلاب...",
		tone: "warm"
	};
	else if (hud.activeAction === "spear_fish") survivalNotice = {
		text: "در حال صید ماهی با نیزه در آب...",
		tone: "warm"
	};
	else if (hud.activeAction === "hunt") survivalNotice = {
		text: "در حال شکار و تعقیب جانور...",
		tone: "warm"
	};
	else if (hud.activeAction === "bow_hunt") survivalNotice = {
		text: "شلیک تیر با کمان صیاد!",
		tone: "warm"
	};
	else if (hud.activeAction === "hammer_slam") survivalNotice = {
		text: "موج ضربه چکش توفان!",
		tone: "warm"
	};
	else if (hud.activeAction === "forage") survivalNotice = {
		text: "در حال جمع‌آوری از طبیعت...",
		tone: "warm"
	};
	else if (hud.activeAction === "secret_open") survivalNotice = {
		text: "گشودن صندوق مخفی جزیره...",
		tone: "warm"
	};
	else if (hud.activeAction === "mystery_open") survivalNotice = {
		text: "بررسی شیء مرموز جزیره...",
		tone: "warm"
	};
	else if (hud.activeAction === "salvage") survivalNotice = {
		text: "در حال جست‌وجو در لاشه هواپیما...",
		tone: "warm"
	};
	else if (hud.activeAction === "inspect") survivalNotice = {
		text: "در حال بررسی استخوان‌های باستانی...",
		tone: "warm"
	};
	else if (hud.activeAction === "build" && hud.nearbyPad) survivalNotice = {
		text: `در حال ساخت ${PAD_LABELS[hud.nearbyPad.id]}...`,
		tone: "warm"
	};
	else if (hud.nearbyPad?.lockReasonFa) survivalNotice = {
		text: hud.nearbyPad.lockReasonFa,
		tone: "warn"
	};
	else if (hud.nearbyPad && hud.nearbyPad.totalWood < hud.nearbyPad.cost) survivalNotice = {
		text: `${PAD_LABELS[hud.nearbyPad.id]} · نیاز به ${toPersianDigits(hud.nearbyPad.cost)} چوب`,
		tone: "warn"
	};
	else if (hud.activeAction === "cook") survivalNotice = {
		text: "در حال کباب کردن روی آتش...",
		tone: "warm"
	};
	else if (hud.nearCampfire && !hud.fireLit) survivalNotice = {
		text: `آتش کمپ خاموش است · ${toPersianDigits(CONFIG.SURVIVAL.FIRE_IGNITE_WOOD_COST)} چوب جمع کن`,
		tone: "warn"
	};
	else if (hud.nearCampfire && hud.fireLit) survivalNotice = {
		text: `آتش سطح ${toPersianDigits(hud.fireLevel)} · ${FIRE_UNLOCK_HINTS[hud.fireLevel] ?? ""}`,
		tone: "warm"
	};
	else if (hud.focusedTarget && !hud.focusedTarget.blockedReason) survivalNotice = {
		text: `${hud.focusedTarget.labelFa} (ضربه یا F)`,
		tone: "warm"
	};
	const activeEventInfo = hud.activeEvent !== "none" ? WORLD_EVENT_LABELS[hud.activeEvent] : null;
	const isWetWeather = hud.weather === "rain" || hud.weather === "storm";
	const playerXpRatio = hud.playerLevel >= CONFIG.PLAYER.MAX_LEVEL ? 1 : Math.max(0, Math.min(1, hud.playerXp / Math.max(1, hud.playerXpToNext)));
	const quickIsCombat = hud.focusedTarget?.kind === "prey" && (hud.focusedTarget.action === "hunt" || hud.focusedTarget.action === "bow_hunt");
	const quickIsSecretOrMystery = hud.focusedTarget?.kind === "secret" || hud.focusedTarget?.kind === "mystery";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "game-stage-shell",
		dir: "rtl",
		lang: "fa",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: frameRef,
			className: "game-viewport-frame",
			"data-testid": "game-viewport",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: mountRef,
					className: "three-mount absolute inset-0 w-full h-full",
					"data-testid": "three-canvas-container"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VirtualJoystick, {
					enabled: screen === "playing" && outcome === "playing" && !activeModal,
					onChange: handleJoystickChange
				}),
				screen === "playing" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute inset-0 z-25 transition-opacity duration-200",
					style: {
						opacity: damageFlash ? 1 : 0,
						boxShadow: "inset 0 0 84px rgba(214, 34, 34, 0.78)"
					},
					"aria-hidden": "true"
				}),
				screen === "playing" && damageNumbers.map((dmg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "damage-popup",
					className: "pointer-events-none fixed sm:absolute z-30 text-lg font-black text-[#ff3b30] damage-float-anim tabular-nums",
					style: {
						left: `${dmg.x}px`,
						top: `${dmg.y}px`,
						textShadow: "0 2px 0 #590a06, 0 0 8px rgba(255, 255, 255, 0.9)"
					},
					children: ["-", toPersianDigits(dmg.amount)]
				}, dmg.id)),
				screen === "playing" && combatPopups.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "combat-hit-popup",
					className: `pointer-events-none fixed sm:absolute z-30 font-black damage-float-anim tabular-nums ${hit.defeated ? "text-base text-[#ffe066]" : "text-lg text-[#ff9f1c]"}`,
					style: {
						left: `${hit.x}px`,
						top: `${hit.y}px`,
						textShadow: "0 2px 0 #4a1c03, 0 0 8px rgba(255, 240, 180, 0.9)"
					},
					children: [
						"-",
						toPersianDigits(hit.damage),
						hit.defeated ? " ✕" : ""
					]
				}, hit.id)),
				screen === "playing" && flyingIcons.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none fixed sm:absolute z-30 w-8 h-8 -ml-4 -mt-4 flex items-center justify-center rounded-full bg-[#fffbe8] shadow-md transition-all duration-500 ease-out",
					style: {
						left: 0,
						top: 0,
						transform: `translate3d(${item.launched ? item.targetX : item.startX}px, ${item.launched ? item.targetY : item.startY}px, 0) scale(${item.launched ? .65 : 1.15})`,
						opacity: item.launched ? .25 : 1
					},
					"aria-hidden": "true",
					children: [
						item.kind === "coin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinSvg, {}),
						item.kind === "wood" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WoodSvg, {}),
						item.kind === "fish" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishSvg, {}),
						item.kind === "cookedFish" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookedFishSvg, {}),
						item.kind === "banana" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BananaSvg, {}),
						item.kind === "roastedBanana" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoastedBananaSvg, {}),
						item.kind === "meat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeatSvg, {}),
						item.kind === "cookedMeat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookedMeatSvg, {}),
						item.kind === "berries" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BerrySvg, {}),
						item.kind === "shell" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShellSvg, {})
					]
				}, item.id)),
				screen === "title" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-5 pt-5 pb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full flex items-center justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pointer-events-auto flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-testid": "open-settings-btn",
									onClick: () => toggleModal("settings"),
									"aria-label": "تنظیمات",
									title: "تنظیمات",
									className: "btn-game btn-wood w-11 h-11 rounded-2xl text-[#fff8eb] cursor-pointer flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "btn-icon-chip w-7 h-7",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsGearSvg, { className: "w-4 h-4" })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-testid": "toggle-mute-btn",
									onClick: handleToggleMute,
									"aria-label": muted ? "وصل صدا" : "قطع صدا",
									className: "btn-game btn-wood w-11 h-11 rounded-2xl text-[#fff8eb] cursor-pointer flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `btn-icon-chip w-7 h-7 ${!muted ? "anim-sound-wave" : ""}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeIcon, { muted })
									})
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mt-3 sm:mt-4 flex flex-col items-center text-center anim-title-float",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pointer-events-none absolute -inset-x-10 -inset-y-4 rounded-full blur-xl opacity-55",
									style: { background: "radial-gradient(ellipse at center, rgba(12, 46, 74, 0.72) 0%, rgba(12, 46, 74, 0) 72%)" },
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex items-center gap-2 mb-1 opacity-95",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-8 h-[2px] rounded-full bg-gradient-to-l from-[#ffe066] to-transparent" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompassMiniSvg, { className: "w-4 h-4 drop-shadow-[0_2px_4px_rgba(8,36,60,0.6)]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-8 h-[2px] rounded-full bg-gradient-to-r from-[#ffe066] to-transparent" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative select-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "font-display text-6xl sm:text-7xl leading-none block text-[#114d78]",
										style: { textShadow: "0 4px 0 #0a3454, 0 8px 18px rgba(5, 28, 48, 0.68), 0 0 28px rgba(255, 214, 102, 0.35)" },
										children: "جزیره بقا"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-6xl sm:text-7xl leading-none absolute inset-0 bg-gradient-to-b from-[#fffef8] via-[#ffeaa3] to-[#ffb938] bg-clip-text text-transparent",
										children: "جزیره بقا"
									})]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-auto self-center w-full max-w-[310px] flex flex-col gap-2.5",
						children: [
							savedRun && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "resume-saved-btn",
								onClick: handleResumeSavedRun,
								className: "btn-game btn-emerald anim-btn-sheen w-full min-h-[54px] px-4 py-2.5 rounded-2xl text-white font-extrabold text-sm cursor-pointer flex items-center justify-between gap-2",
								style: { textShadow: "0 1px 2px rgba(6, 78, 59, 0.7)" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "btn-icon-chip w-8 h-8",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayArrowIcon, { className: "w-4 h-4 shrink-0 anim-play-nudge" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ادامه بازی" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-black tabular-nums text-[#ecfdf5] bg-black/15 px-2 py-0.5 rounded-lg whitespace-nowrap",
									children: [
										"روز ",
										toPersianDigits(savedRun.dayCount),
										" · سطح ",
										toPersianDigits(savedRun.playerLevel)
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-start": "true",
								onClick: () => handleStartMode("normal", false),
								className: "btn-game btn-primary-amber anim-btn-sheen w-full min-h-[58px] px-5 py-3 rounded-2xl text-white font-black text-lg cursor-pointer flex items-center justify-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
								style: { textShadow: "0 2px 0 rgba(145, 58, 5, 0.7)" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "btn-icon-chip w-9 h-9 rounded-xl",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayArrowIcon, { className: "w-5 h-5 shrink-0 anim-play-nudge" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "whitespace-nowrap",
									children: savedRun ? "بازی جدید" : "شروع بازی"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleStartMode("normal", true),
								className: "btn-game btn-wood w-full min-h-[46px] px-4 py-2 rounded-2xl text-[#fff8eb] font-bold text-xs cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap",
								style: { textShadow: "0 1px 0 rgba(88, 38, 9, 0.7)" },
								title: "ساخت جزیره تصادفی جدید",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "btn-icon-chip w-6 h-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshMiniIcon, { className: "w-3.5 h-3.5 shrink-0 text-[#ffe066] anim-compass-wiggle" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جزیره جدید" })]
							})
						]
					})]
				}),
				screen === "cutscene" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "cutscene-overlay",
					className: "pointer-events-none absolute inset-0 z-25 flex flex-col justify-between p-3.5 sm:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hud-glass-dark px-3.5 py-1.5 rounded-xl text-xs font-bold text-[#fff3d6] flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#ffb822] animate-pulse shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "whitespace-nowrap",
								children: "سقوط بر فراز جزیره ناشناخته"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-testid": "toggle-mute-btn",
							onClick: handleToggleMute,
							"aria-label": muted ? "وصل صدا" : "قطع صدا",
							className: "pointer-events-auto btn-game btn-wood w-10 h-10 rounded-2xl text-[#fff8eb] cursor-pointer flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: !muted ? "anim-sound-wave inline-flex" : "inline-flex",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeIcon, { muted })
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hud-glass-dark max-w-[460px] px-4 py-3 rounded-2xl text-center text-xs sm:text-sm font-semibold leading-relaxed text-[#f8fafc] text-balance",
							children: "موتور هواپیما از کار افتاد! با چتر نجات روی جزیره فرود بیا، لاشه هواپیما را بگرد و برای روشن کردن آتش کمپ ۲ چوب جمع کن."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "skip-cutscene-btn",
							onClick: handleSkipCutscene,
							className: "pointer-events-auto btn-game btn-primary-amber anim-btn-sheen min-h-[46px] px-5 py-2.5 rounded-2xl text-white text-xs sm:text-sm font-extrabold cursor-pointer flex items-center gap-2 whitespace-nowrap",
							style: { textShadow: "0 1px 1px rgba(145, 58, 5, 0.7)" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ورود فوری به جزیره" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "btn-icon-chip w-6 h-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipChevronsSvg, { className: "w-3.5 h-3.5 anim-skip-glide" })
							})]
						})]
					})]
				}),
				screen === "ending_cutscene" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "ending-cutscene-overlay",
					className: "pointer-events-none absolute inset-0 z-25 flex flex-col justify-between p-3.5 sm:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hud-glass-dark px-3.5 py-1.5 rounded-xl text-xs font-bold text-[#bdeeff] flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoatMiniSvg, { className: "anim-boat-rock" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "whitespace-nowrap",
								children: "به سوی خانه · کشتی نجات به آب انداخته شد"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-testid": "toggle-mute-btn",
							onClick: handleToggleMute,
							"aria-label": muted ? "وصل صدا" : "قطع صدا",
							className: "pointer-events-auto btn-game btn-wood w-10 h-10 rounded-2xl text-[#fff8eb] cursor-pointer flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: !muted ? "anim-sound-wave inline-flex" : "inline-flex",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeIcon, { muted })
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hud-glass-dark max-w-[460px] px-4 py-3 rounded-2xl text-center text-xs sm:text-sm font-semibold leading-relaxed text-[#f8fafc] text-balance",
							children: "کشتی چوبی نجات آماده شد! بازمانده کشتی را به آب می‌اندازد و با عبور از موج‌ها جزیره را به سوی خانه ترک می‌کند."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "skip-ending-btn",
							onClick: handleSkipCutscene,
							className: "pointer-events-auto btn-game btn-primary-amber anim-btn-sheen min-h-[46px] px-5 py-2.5 rounded-2xl text-white text-xs sm:text-sm font-extrabold cursor-pointer flex items-center gap-2 whitespace-nowrap",
							style: { textShadow: "0 1px 1px rgba(145, 58, 5, 0.7)" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نمایش نتیجه پیروزی" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "btn-icon-chip w-6 h-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipChevronsSvg, { className: "w-3.5 h-3.5 anim-skip-glide" })
							})]
						})]
					})]
				}),
				screen === "playing" && activeRun && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute inset-0 z-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pointer-events-none absolute top-2 inset-x-2 sm:inset-x-3 flex flex-col gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1.5 flex-wrap",
									"data-testid": "hud-top-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "hud-glass-warm rounded-2xl px-2.5 py-1.5 flex items-center gap-2 sm:gap-2.5 shrink-0 max-w-full",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col gap-0.5 min-w-[58px] sm:min-w-[78px]",
												"data-testid": "hud-player-level",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-1 text-[10px] font-extrabold text-[#4b3010] whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["سطح ", toPersianDigits(hud.playerLevel)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "tabular-nums text-[9px] text-[#8a5d1f]",
														children: hud.playerLevel >= CONFIG.PLAYER.MAX_LEVEL ? "اوج" : `${toPersianDigits(hud.playerXp)}/${toPersianDigits(hud.playerXpToNext)}`
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-full h-1.5 rounded-full wood-well overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "h-full rounded-full bg-gradient-to-l from-[#3bc9db] to-[#ffd233] transition-transform duration-200 origin-right",
														style: { transform: `scaleX(${Math.max(.05, playerXpRatio)})` }
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-px h-6 bg-[#dec79c] shrink-0",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 min-w-[76px] sm:min-w-[104px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnergyBoltSvg, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-1 flex flex-col gap-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-1 text-[10px] font-extrabold text-[#4b3010] whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "انرژی" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "tabular-nums",
															children: [
																toPersianDigits(hud.energy),
																"/",
																toPersianDigits(hud.maxEnergy)
															]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-full h-2 rounded-full wood-well p-[1px] overflow-hidden",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `h-full rounded-full transition-transform duration-200 origin-right ${energyRatio < .28 ? "bg-gradient-to-l from-[#ff5e3a] to-[#ffb703]" : "bg-gradient-to-l from-[#6ee040] to-[#ffd233]"}`,
															style: { transform: `scaleX(${Math.max(.04, energyRatio)})` }
														})
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-px h-6 bg-[#dec79c] shrink-0",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 min-w-[76px] sm:min-w-[104px]",
												"data-testid": "hud-hunger",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HungerAppleSvg, { hungry: hud.isHungry || hud.isStarving }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-1 flex flex-col gap-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-1 text-[10px] font-extrabold text-[#4b3010] whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: hud.isStarving ? "text-[#b91c1c]" : "",
															children: hud.isStarving ? "گرسنه!" : "سیری"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `tabular-nums ${hud.isHungry ? "text-[#b91c1c]" : ""}`,
															children: [
																toPersianDigits(hud.hunger),
																"/",
																toPersianDigits(hud.maxHunger)
															]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-full h-2 rounded-full wood-well p-[1px] overflow-hidden",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `h-full rounded-full transition-transform duration-200 origin-right ${hud.isHungry || hud.isStarving ? "bg-gradient-to-l from-[#dc2626] to-[#f97316]" : "bg-gradient-to-l from-[#ff7a18] to-[#ffc247]"}`,
															style: { transform: `scaleX(${Math.max(.04, hungerRatio)})` }
														})
													})]
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": "open-workshop-btn",
												onClick: () => toggleModal("workshop"),
												className: "pointer-events-auto btn-game btn-wood min-h-[40px] pl-3 pr-2 py-1.5 rounded-2xl text-[#fff8eb] text-[11px] font-extrabold cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0",
												style: { textShadow: "0 1px 0 rgba(88, 38, 9, 0.7)" },
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "btn-icon-chip w-6 h-6",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlameMiniSvg, { className: "w-3.5 h-3.5 shrink-0 anim-flame-dance" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "کارگاه" }),
													hud.skillPoints > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														"data-testid": "skill-points-badge",
														className: "px-1.5 py-0.5 rounded-md bg-[#fbbf24] text-[#4b2304] text-[9.5px] font-black tabular-nums leading-none",
														children: ["+", toPersianDigits(hud.skillPoints)]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": "open-wildlife-btn",
												onClick: () => toggleModal("wildlife"),
												className: "pointer-events-auto btn-game btn-wood min-h-[40px] pl-3 pr-2 py-1.5 rounded-2xl text-[#fff8eb] text-[11px] font-extrabold cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0",
												style: { textShadow: "0 1px 0 rgba(88, 38, 9, 0.7)" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "btn-icon-chip w-6 h-6",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PawMiniSvg, { className: "w-3.5 h-3.5 shrink-0 anim-paw-step" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "tabular-nums",
													children: [
														toPersianDigits(hud.discoveredAnimals.length),
														"/",
														toPersianDigits(ANIMAL_SPECIES.length)
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"data-testid": "open-settings-btn",
												onClick: () => toggleModal("settings"),
												"aria-label": "تنظیمات",
												title: "تنظیمات",
												className: "pointer-events-auto btn-game btn-wood min-h-[40px] w-10 rounded-2xl text-[#fff8eb] cursor-pointer flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsGearSvg, { className: "w-4 h-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"data-testid": "toggle-mute-btn",
												onClick: handleToggleMute,
												"aria-label": muted ? "وصل صدا" : "قطع صدا",
												title: muted ? "وصل صدا" : "قطع صدا",
												className: "pointer-events-auto btn-game btn-wood min-h-[40px] w-10 rounded-2xl text-[#fff8eb] cursor-pointer flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: !muted ? "anim-sound-wave inline-flex" : "inline-flex",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeIcon, { muted })
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: handleReturnToMenu,
												"aria-label": "منوی اصلی",
												title: "منوی اصلی",
												className: "pointer-events-auto btn-game btn-wood min-h-[40px] px-3 py-1.5 rounded-2xl text-[#fff8eb] text-[11px] font-extrabold cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0",
												style: { textShadow: "0 1px 0 rgba(88, 38, 9, 0.7)" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeMiniSvg, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "hidden sm:inline",
													children: "منو"
												})]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2 w-full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col items-start gap-1 min-w-0",
										"data-testid": "hud-top-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "hud-glass-warm rounded-xl px-2.5 py-1 flex items-center gap-2.5 flex-wrap max-w-full",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.coin = el;
													},
													label: "سکه",
													value: hud.coins,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinSvg, {}),
													accentClass: "text-[#a15c07]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.wood = el;
													},
													label: "چوب",
													value: hud.wood,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WoodSvg, {})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.fish = el;
													},
													label: "ماهی",
													value: hud.fish,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishSvg, {})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.cookedFish = el;
													},
													label: "ماهی کبابی",
													value: hud.cookedFish,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookedFishSvg, {}),
													accentClass: "text-[#9e3f08]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.banana = el;
													},
													label: "موز",
													value: hud.banana,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BananaSvg, {})
												}),
												hud.roastedBanana > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.roastedBanana = el;
													},
													label: "موز کبابی",
													value: hud.roastedBanana,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoastedBananaSvg, {}),
													accentClass: "text-[#9e3f08]"
												}),
												hud.meat > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.meat = el;
													},
													label: "گوشت خام",
													value: hud.meat,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeatSvg, {}),
													accentClass: "text-[#9b2c1a]"
												}),
												(hud.cookedMeat > 0 || hud.huntedCount > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.cookedMeat = el;
													},
													label: "گوشت کبابی",
													value: hud.cookedMeat,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookedMeatSvg, {}),
													accentClass: "text-[#9e3f08]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.berries = el;
													},
													label: "توت",
													value: hud.berries,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BerrySvg, {})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HudResourceItem, {
													ref: (el) => {
														counterRefs.current.shell = el;
													},
													label: "صدف",
													value: hud.shells,
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShellSvg, {})
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-2.5 py-0.5 rounded-xl bg-[#0d2438]/70 border border-white/15 flex items-center gap-x-2 gap-y-0.5 flex-wrap text-[10.5px] font-bold text-[#fffdf5]",
											style: { textShadow: "0 1px 2px rgba(4, 18, 34, 0.85)" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 whitespace-nowrap",
													"data-testid": "hud-day-weather",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhaseWeatherIcon, {
														phase: hud.phase,
														weather: hud.weather
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"روز ",
														toPersianDigits(hud.dayCount),
														" · ",
														PHASE_LABELS[hud.phase],
														" ·",
														" ",
														WEATHER_LABELS[hud.weather]
													] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "opacity-65",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 whitespace-nowrap",
													"data-testid": "hud-biome",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompassMiniSvg, { className: "w-3.5 h-3.5 shrink-0 anim-compass-wiggle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: BIOME_LABELS[hud.biome] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "opacity-65",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 tabular-nums whitespace-nowrap",
													"data-testid": "hud-secrets-badge",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SecretChestMiniSvg, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"اسرار ",
														toPersianDigits(hud.secretsFound),
														"/",
														toPersianDigits(hud.secretsTotal)
													] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "opacity-65",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center gap-1 tabular-nums whitespace-nowrap text-[#e0f2fe]",
													"data-testid": "hud-mysteries-badge",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"مرموز ",
														toPersianDigits(hud.mysteriesFound),
														"/",
														toPersianDigits(hud.mysteriesTotal)
													] })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "opacity-65",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `tabular-nums whitespace-nowrap ${hud.templeRelicClaimed ? "text-[#fde68a]" : hud.bonesFound >= hud.bonesTotal ? "text-[#5eead4]" : ""}`,
													"data-testid": "hud-bones-badge",
													children: hud.templeRelicClaimed ? "گنج معبد یافت شد" : hud.bonesFound >= hud.bonesTotal ? "۴/۴ استخوان · معبد آماده!" : `استخوان ${toPersianDigits(hud.bonesFound)}/${toPersianDigits(hud.bonesTotal)}`
												}),
												(isWetWeather || hud.groundWetness >= .35) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#bae6fd] whitespace-nowrap",
													"data-testid": "hud-weather-effect",
													children: ["· ", hud.weather === "storm" ? "توفان (صید ۲×)" : "زمین خیس"]
												}),
												hud.season !== "summer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `inline-flex items-center gap-1 whitespace-nowrap ${hud.season === "autumn" ? "text-[#fed7aa]" : "text-[#bae6fd]"}`,
													"data-testid": "hud-season-badge",
													children: [
														"· ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeasonMiniSvg, { season: hud.season }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hud.season === "autumn" ? "پاییز" : "زمستان" })
													]
												}),
												hud.isSwimming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#7dd3fc] whitespace-nowrap",
													"data-testid": "hud-swim-badge",
													children: "· در حال شنا"
												}),
												hud.hasSpear && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `inline-flex items-center gap-1 whitespace-nowrap ${hud.hasFireSpear ? "text-[#fdba74]" : ""}`,
													"data-testid": "hud-spear-badge",
													children: ["· ", hud.hasFireSpear ? "نیزه آتشین" : "نیزه"]
												}),
												hud.buildings.boat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#bae6fd] whitespace-nowrap",
													"data-testid": "hud-boat-badge",
													children: [
														"·",
														" ",
														hud.canVictoryVoyage ? "کشتی نجات آماده بازگشت" : `کشتی نجات (سطح ${toPersianDigits(CONFIG.SURVIVAL.VICTORY_MIN_LEVEL)})`
													]
												}),
												hud.venomTimer > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#86efac] font-black tabular-nums whitespace-nowrap",
													"data-testid": "hud-venom-badge",
													children: [
														"· مسموم ",
														toPersianDigits(hud.venomTimer),
														" ث"
													]
												}),
												hud.shellArmorCharges > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#7dd3fc] tabular-nums whitespace-nowrap",
													children: ["· سپر صدف ×", toPersianDigits(hud.shellArmorCharges)]
												}),
												hud.elixirTimer > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#e9d5ff] tabular-nums whitespace-nowrap",
													children: [
														"· چابکی ",
														toPersianDigits(hud.elixirTimer),
														" ث"
													]
												}),
												hud.torchTimer > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#fed7aa] tabular-nums whitespace-nowrap",
													children: [
														"· مشعل ",
														toPersianDigits(hud.torchTimer),
														" ث"
													]
												}),
												hud.baitCharges > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#fde68a] tabular-nums whitespace-nowrap",
													children: ["· طعمه ×", toPersianDigits(hud.baitCharges)]
												})
											]
										})]
									}), !activeModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SurvivalCompass, {
											compass,
											onCyclePin: () => {
												controllerRef.current?.cycleCompassPin();
											}
										})
									})]
								}),
								(activeEventInfo || hud.disasterChallenge || survivalNotice) && !activeModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "self-center max-w-[94%] sm:max-w-[520px] flex flex-col items-center gap-1 mt-0.5",
									children: [
										activeEventInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-testid": "world-event-banner",
											className: `px-3.5 py-1 rounded-xl shadow-md flex items-center gap-2 text-center border ${activeEventInfo.tone === "danger" ? "bg-[#fff0ec]/95 text-[#991b1b] border-[#fca5a5]" : activeEventInfo.tone === "magic" ? "bg-[#ecf8ff]/95 text-[#0e5682] border-[#7dd3fc]" : "bg-[#fff7dc]/95 text-[#8a4f0a] border-[#fcd34d]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SparkMiniSvg, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-[11px] font-extrabold whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeEventInfo.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-1.5 py-0.5 rounded-md bg-white/75 text-[9.5px] font-black tabular-nums",
													children: [
														hud.eventPhase === "warning" ? "هشدار" : "در جریان",
														" ·",
														" ",
														toPersianDigits(hud.eventTimer),
														" ث"
													]
												})]
											})]
										}),
										hud.disasterChallenge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-testid": "disaster-challenge-banner",
											className: `px-3 py-1 rounded-xl shadow-sm border text-[10.5px] font-extrabold flex items-center gap-2 text-center ${hud.disasterChallenge.status === "failed" ? "bg-[#fee2e2]/95 text-[#991b1b] border-[#fca5a5]" : "bg-[#fef3c7]/95 text-[#78350f] border-[#fbbf24]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												hud.disasterChallenge.titleFa,
												": ",
												hud.disasterChallenge.goalFa
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.5 rounded-md bg-white/80 text-[9.5px] tabular-nums shrink-0",
												children: hud.disasterChallenge.status === "failed" ? "آسیب دیده" : `+${toPersianDigits(hud.disasterChallenge.rewardCoins)} سکه`
											})]
										}),
										survivalNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"data-testid": "survival-notice",
											className: `px-3.5 py-1 rounded-xl text-[11px] font-bold shadow-md text-center max-w-full truncate ${survivalNotice.tone === "warn" ? "bg-[#7c1d13]/90 text-[#fff5f2] border border-[#fca5a5]/50" : "bg-[#0e263d]/86 text-[#fff9e6] border border-white/20"}`,
											children: survivalNotice.text
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute bottom-3 left-2.5 sm:bottom-3.5 sm:left-3 flex flex-col items-end gap-1.5",
							"data-testid": "hud-bottom-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pointer-events-auto hud-glass-warm rounded-2xl p-1 grid grid-cols-2 sm:flex sm:items-center gap-1",
								"data-testid": "weapon-bar",
								children: CONFIG.WEAPON_SPECS.map((spec) => {
									const unlocked = hud.unlockedWeapons[spec.id];
									const lvl = hud.weaponLevels[spec.id];
									const wXp = hud.weaponXp[spec.id];
									const wXpMax = Math.max(1, hud.weaponXpToNext[spec.id]);
									const wXpRatio = lvl >= CONFIG.SURVIVAL.MAX_WEAPON_LEVEL ? 1 : Math.max(0, Math.min(1, wXp / wXpMax));
									const active = hud.equippedWeapon === spec.id;
									const canUpgrade = unlocked && lvl < CONFIG.SURVIVAL.MAX_WEAPON_LEVEL && hud.wood >= CONFIG.SURVIVAL.WEAPON_UPGRADE_WOOD_COST;
									const lockHint = spec.id === "spear" ? "۲ چوب" : `آتش ${toPersianDigits(spec.unlockFireLevel)}`;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-testid": `weapon-btn-${spec.id}`,
											title: spec.descFa,
											onClick: () => {
												if (unlocked) handleSelectWeapon(spec.id);
												else if (spec.id === "spear" && hud.canCraftSpear) handleCraftSpear();
												else {
													soundEngine.playError();
													showToast(spec.id === "spear" ? "برای ساخت نیزه ۲ چوب لازم است" : `برای باز کردن ${spec.nameFa}، آتش کمپ را به سطح ${toPersianDigits(spec.unlockFireLevel)} برسان`);
												}
											},
											className: `btn-game px-2.5 py-1.5 rounded-xl flex flex-col gap-0.5 text-[10.5px] font-extrabold cursor-pointer whitespace-nowrap ${active ? "btn-primary-amber text-white" : unlocked ? "btn-parchment text-[#4b3010]" : "bg-[#ead9bc]/75 text-[#8b6f47]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: active || unlocked ? `${WEAPON_ANIM_CLASS[spec.id]} inline-flex` : "inline-flex",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeaponMiniSvg, {
															id: spec.id,
															fireSpear: hud.hasFireSpear
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "hidden sm:inline",
														children: spec.nameFa
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-[9px] tabular-nums px-1.5 py-0.5 rounded-md ${active ? "bg-white/25 text-white" : unlocked ? "bg-[#e8cf9d]/85 text-[#5e3b10]" : "bg-[#dfd0b0] text-[#7c613c]"}`,
														children: unlocked ? `س${toPersianDigits(lvl)}` : lockHint
													})
												]
											}), unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"data-testid": `weapon-xp-${spec.id}`,
												className: `w-full h-1 rounded-full overflow-hidden ${active ? "bg-black/25" : "bg-[#e3cfa8]"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `h-full rounded-full origin-right transition-transform duration-200 ${lvl >= 4 ? "bg-gradient-to-l from-[#3ef0ff] to-[#ffe066]" : active ? "bg-[#fff3a6]" : "bg-[#e8871e]"}`,
													style: { transform: `scaleX(${Math.max(.05, wXpRatio)})` }
												})
											})]
										}), canUpgrade && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"data-testid": `upgrade-weapon-${spec.id}`,
											onClick: () => handleUpgradeWeapon(spec.id),
											title: `ارتقای ${spec.nameFa} (${toPersianDigits(CONFIG.SURVIVAL.WEAPON_UPGRADE_WOOD_COST)} چوب)`,
											className: "btn-game btn-emerald anim-upgrade-bounce w-7 h-7 rounded-xl text-white text-xs font-black flex items-center justify-center cursor-pointer",
											children: "+"
										})]
									}, spec.id);
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `hud-glass-warm rounded-xl px-2.5 py-1.5 flex items-center gap-2 ${backpackFull ? "ring-2 ring-[#ff7b29]" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackpackSvg, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 leading-tight whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10.5px] font-bold text-[#6e4c21]",
										children: backpackFull ? "کوله پر شد!" : "کوله"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										dir: "ltr",
										className: `text-xs font-black tabular-nums ${backpackFull ? "text-[#c9410e]" : "text-[#3d2508]"}`,
										children: [
											toPersianDigits(hud.backpackUsed),
											"/",
											toPersianDigits(hud.backpackCapacity)
										]
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute bottom-[164px] sm:bottom-[178px] right-2 sm:right-2.5 flex flex-col items-start gap-1 max-w-[205px] sm:max-w-[240px]",
							"data-testid": "hud-bottom-right",
							children: [
								hud.canVictoryVoyage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "victory-voyage-btn",
									onClick: handleVictoryVoyage,
									className: "pointer-events-auto btn-game btn-compact btn-primary-amber anim-btn-sheen min-h-[32px] px-2.5 py-1 rounded-xl text-white text-[10.5px] font-extrabold cursor-pointer flex items-center gap-1.5 whitespace-nowrap",
									style: { textShadow: "0 1px 1px rgba(145, 58, 5, 0.7)" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "btn-icon-chip w-[18px] h-[18px]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoatMiniSvg, { className: "w-3 h-3 shrink-0 anim-boat-rock" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "سفر پیروزمندانه با کشتی نجات" })]
								}),
								hud.canEatFood && hud.bestFoodKind && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "eat-food-btn",
									onClick: handleEatFood,
									className: "pointer-events-auto btn-game btn-compact btn-primary-amber min-h-[30px] px-2.5 py-1 rounded-xl text-white text-[10px] font-extrabold cursor-pointer flex items-center gap-1.5 whitespace-nowrap",
									style: { textShadow: "0 1px 0 rgba(145, 58, 5, 0.7)" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "btn-icon-chip w-[18px] h-[18px] anim-steam-wisp",
										children: [
											hud.bestFoodKind === "cookedMeat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookedMeatSvg, {}),
											hud.bestFoodKind === "roastedBanana" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoastedBananaSvg, {}),
											hud.bestFoodKind === "cookedFish" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookedFishSvg, {}),
											hud.bestFoodKind === "banana" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BananaSvg, {}),
											hud.bestFoodKind === "berries" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BerrySvg, {})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hud.bestFoodKind === "cookedMeat" ? `گوشت کبابی (+${toPersianDigits(hud.hunger < hud.maxHunger ? CONFIG.SURVIVAL.COOKED_MEAT_HUNGER_RESTORE : CONFIG.SURVIVAL.COOKED_MEAT_ENERGY_RESTORE)} ${hud.hunger < hud.maxHunger ? "سیری" : "انرژی"})` : hud.bestFoodKind === "roastedBanana" ? `موز کبابی (+${toPersianDigits(hud.hunger < hud.maxHunger ? CONFIG.SURVIVAL.ROASTED_BANANA_HUNGER_RESTORE : CONFIG.SURVIVAL.ROASTED_BANANA_ENERGY_RESTORE)} ${hud.hunger < hud.maxHunger ? "سیری" : "انرژی"})` : hud.bestFoodKind === "cookedFish" ? `ماهی کبابی (+${toPersianDigits(hud.hunger < hud.maxHunger ? CONFIG.SURVIVAL.COOKED_FISH_HUNGER_RESTORE : CONFIG.SURVIVAL.COOKED_FISH_ENERGY_RESTORE)} ${hud.hunger < hud.maxHunger ? "سیری" : "انرژی"})` : hud.bestFoodKind === "banana" ? `خوردن موز (+${toPersianDigits(hud.hunger < hud.maxHunger ? CONFIG.SURVIVAL.BANANA_HUNGER_RESTORE : CONFIG.SURVIVAL.BANANA_ENERGY_RESTORE)} ${hud.hunger < hud.maxHunger ? "سیری" : "انرژی"})` : `خوردن توت (+${toPersianDigits(hud.hunger < hud.maxHunger ? CONFIG.SURVIVAL.BERRY_HUNGER_RESTORE : CONFIG.SURVIVAL.BERRY_ENERGY_RESTORE)} ${hud.hunger < hud.maxHunger ? "سیری" : "انرژی"})` })]
								}),
								!hud.hasSpear && (hud.canCraftSpear || hud.needSpearBlocked || hud.wood > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "craft-spear-btn",
									disabled: !hud.canCraftSpear,
									onClick: handleCraftSpear,
									className: `pointer-events-auto btn-game btn-compact min-h-[30px] px-2.5 py-1 rounded-xl text-[10px] font-extrabold flex items-center gap-1.5 whitespace-nowrap ${hud.canCraftSpear ? "btn-primary-amber text-white cursor-pointer" : "btn-parchment text-[#7a5a32] opacity-80 cursor-not-allowed"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `btn-icon-chip w-[18px] h-[18px] ${hud.canCraftSpear ? "anim-spear-jab" : ""}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpearMiniSvg, { fire: false })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"ساخت نیزه (",
										toPersianDigits(CONFIG.SURVIVAL.SPEAR_CRAFT_WOOD_COST),
										" چوب)"
									] })]
								}),
								hud.focusedTarget && !hud.focusedTarget.blockedReason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "quick-interact-btn",
									onClick: handleInteract,
									className: `pointer-events-auto btn-game btn-compact min-h-[32px] px-2.5 py-1 rounded-xl text-white text-[10.5px] font-extrabold cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${quickIsCombat ? "btn-crimson" : quickIsSecretOrMystery ? "btn-violet" : "btn-primary-amber"}`,
									style: { textShadow: "0 1px 1px rgba(40, 12, 12, 0.55)" },
									children: [quickIsCombat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "btn-icon-chip w-[18px] h-[18px] anim-attack-pulse",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeaponMiniSvg, {
											id: hud.equippedWeapon,
											fireSpear: hud.hasFireSpear
										})
									}) : quickIsSecretOrMystery ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "btn-icon-chip w-[18px] h-[18px] anim-chest-wiggle",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SecretChestMiniSvg, {})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "btn-icon-chip w-[18px] h-[18px] anim-star-twinkle",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SparkMiniSvg, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [hud.focusedTarget.labelFa, " (F)"] })]
								}),
								hud.venomTimer > 0 && hud.antidotes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "use-antidote-btn",
									onClick: handleUseAntidote,
									className: "pointer-events-auto btn-game btn-compact btn-emerald min-h-[30px] px-2.5 py-1 rounded-xl text-white text-[10px] font-extrabold cursor-pointer flex items-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#bbf7d0] anim-potion-pulse shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"استفاده از پادزهر (",
										toPersianDigits(hud.antidotes),
										")"
									] })]
								}),
								hud.nearCampfire && !hud.fireLit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "light-fire-btn",
									disabled: !hud.canIgniteFire,
									onClick: handleLightFire,
									className: `pointer-events-auto btn-game btn-compact min-h-[30px] px-2.5 py-1 rounded-xl text-[10px] font-extrabold flex items-center gap-1.5 whitespace-nowrap ${hud.canIgniteFire ? "btn-primary-amber anim-btn-sheen text-white cursor-pointer" : "btn-parchment text-[#7a5a32] opacity-85 cursor-not-allowed"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "btn-icon-chip w-[18px] h-[18px]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlameMiniSvg, { className: "w-3 h-3 shrink-0 anim-flame-dance" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"روشن کردن آتش (",
										toPersianDigits(CONFIG.SURVIVAL.FIRE_IGNITE_WOOD_COST),
										" چوب)"
									] })]
								}),
								hud.nearCampfire && hud.fireLit && hud.fireLevel < CONFIG.SURVIVAL.MAX_FIRE_LEVEL && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "stoke-fire-btn",
									disabled: !hud.canStokeFire,
									onClick: handleStokeFire,
									className: `pointer-events-auto btn-game btn-compact min-h-[30px] px-2.5 py-1 rounded-xl text-[10px] font-extrabold flex items-center gap-1.5 whitespace-nowrap ${hud.canStokeFire ? "btn-primary-amber text-white cursor-pointer" : "btn-parchment text-[#7a5a32] opacity-85 cursor-not-allowed"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "btn-icon-chip w-[18px] h-[18px]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlameMiniSvg, { className: "w-3 h-3 shrink-0 anim-flame-dance" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"چوب در آتش (س",
										toPersianDigits(hud.fireLevel + 1),
										" ·",
										" ",
										toPersianDigits(CONFIG.SURVIVAL.FIRE_FUEL_WOOD_COST),
										" چوب)"
									] })]
								}),
								hud.nearbyLandmark && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-start gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "landmark-power-btn",
										disabled: hud.nearbyLandmark.cooldown > 0,
										onClick: () => handleTriggerLandmark(hud.nearbyLandmark.id),
										className: `pointer-events-auto btn-game btn-compact min-h-[30px] px-2.5 py-1 rounded-xl text-[10px] font-extrabold flex items-center gap-1.5 whitespace-nowrap ${hud.nearbyLandmark.cooldown <= 0 ? "btn-ocean text-white cursor-pointer" : "btn-parchment text-[#7a5a32] opacity-85 cursor-not-allowed"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "btn-icon-chip w-[18px] h-[18px]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SparkMiniSvg, { className: "w-3 h-3 shrink-0 anim-star-twinkle" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hud.nearbyLandmark.cooldown <= 0 ? LANDMARK_ACTION_LABELS[hud.nearbyLandmark.id] : `آماده‌سازی آیین (${toPersianDigits(hud.nearbyLandmark.cooldown)} ث)` })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "landmark-special-btn",
										disabled: hud.nearbyLandmark.specialCooldown > 0,
										onClick: () => handleTriggerLandmarkSpecial(hud.nearbyLandmark.id),
										className: `pointer-events-auto btn-game btn-compact min-h-[28px] px-2.5 py-1 rounded-xl text-[9.5px] font-extrabold flex items-center gap-1.5 whitespace-nowrap ${hud.nearbyLandmark.specialCooldown <= 0 ? "btn-wood text-[#fff8eb] cursor-pointer" : "btn-parchment text-[#7a5a32] opacity-85 cursor-not-allowed"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "btn-icon-chip w-[18px] h-[18px]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompassMiniSvg, { className: "w-3 h-3 shrink-0 anim-compass-wiggle" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hud.nearbyLandmark.specialCooldown <= 0 ? LANDMARK_SPECIAL_LABELS[hud.nearbyLandmark.id] : `آماده‌سازی کار ویژه (${toPersianDigits(hud.nearbyLandmark.specialCooldown)} ث)` })]
									})]
								})
							]
						})
					]
				}),
				screen === "playing" && activeModal === "workshop" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 z-40 flex items-center justify-center p-3 bg-[#082238]/60",
					onClick: () => {
						soundEngine.playModalClose();
						setActiveModal(null);
					},
					"data-testid": "workshop-modal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hud-card anim-modal-in w-full max-w-[460px] max-h-[86vh] rounded-3xl p-4 flex flex-col gap-3 overflow-hidden text-[#3d2508]",
						onClick: (e) => e.stopPropagation(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl leading-tight",
									children: "کارگاه و مهارت‌ها"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold text-[#755326] tabular-nums",
									children: [
										"سکه: ",
										toPersianDigits(hud.coins),
										" · چوب: ",
										toPersianDigits(hud.wood),
										" · موز:",
										" ",
										toPersianDigits(hud.banana),
										" · توت: ",
										toPersianDigits(hud.berries),
										" · صدف:",
										" ",
										toPersianDigits(hud.shells),
										" · امتیاز مهارت: ",
										toPersianDigits(hud.skillPoints)
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-testid": "close-modal-btn",
									onClick: () => {
										soundEngine.playModalClose();
										setActiveModal(null);
									},
									className: "btn-game btn-wood min-h-[40px] px-4 py-1.5 rounded-2xl text-[#fff8eb] text-xs font-extrabold cursor-pointer",
									children: "بستن"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-testid": "workshop-tab-craft",
									onClick: () => {
										soundEngine.playClick();
										setWorkshopTab("craft");
									},
									className: `btn-game min-h-[38px] px-3 py-1.5 rounded-2xl text-xs font-extrabold cursor-pointer ${workshopTab === "craft" ? "btn-primary-amber text-white" : "btn-parchment text-[#5e4018]"}`,
									children: "کاردستی و مبادله"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "workshop-tab-skills",
									onClick: () => {
										soundEngine.playClick();
										setWorkshopTab("skills");
									},
									className: `btn-game min-h-[38px] px-3 py-1.5 rounded-2xl text-xs font-extrabold cursor-pointer flex items-center justify-center gap-1.5 ${workshopTab === "skills" ? "btn-primary-amber text-white" : "btn-parchment text-[#5e4018]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "درخت مهارت" }), hud.skillPoints > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-1.5 py-0.5 rounded-md bg-[#fbbf24] text-[#4b2304] text-[10px] font-black tabular-nums leading-none",
										children: toPersianDigits(hud.skillPoints)
									})]
								})]
							}),
							workshopTab === "craft" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-col gap-2 overflow-y-auto pr-0.5",
								children: CONFIG.WORKSHOP_RECIPES.map((recipe) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white/85 border border-[#e6cda1] p-2.5 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-0.5 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-extrabold text-[#3d2508]",
												children: recipe.nameFa
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-[#fef3c7] text-[#92400e] text-[9.5px] font-extrabold",
												children: recipe.costFa
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10.5px] font-semibold text-[#6e4e24] leading-snug",
											children: recipe.effectFa
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-testid": `craft-${recipe.id}`,
										onClick: () => handleCraftWorkshop(recipe.id),
										className: "btn-game btn-primary-amber shrink-0 min-h-[40px] px-4 py-1.5 rounded-2xl text-white text-[11px] font-extrabold cursor-pointer whitespace-nowrap",
										children: "ساخت"
									})]
								}, recipe.id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-col gap-2 overflow-y-auto pr-0.5",
								"data-testid": "skills-list",
								children: CONFIG.SKILL_TREE.map((skill) => {
									const lvl = hud.skills[skill.id];
									const isMax = lvl >= skill.maxLevel;
									const usesSkillPoint = hud.skillPoints > 0;
									const canAfford = !isMax && (usesSkillPoint || hud.wood >= skill.woodCost);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-white/85 border border-[#e6cda1] p-2.5 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-1 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 flex-wrap",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-extrabold text-[#3d2508]",
														children: skill.name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "px-2 py-0.5 rounded-md bg-[#ecfdf5] text-[#065f46] text-[9.5px] font-extrabold tabular-nums",
														children: [
															"سطح ",
															toPersianDigits(lvl),
															"/",
															toPersianDigits(skill.maxLevel)
														]
													}),
													!isMax && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded-md bg-[#fef3c7] text-[#92400e] text-[9.5px] font-extrabold tabular-nums",
														children: usesSkillPoint ? "۱ امتیاز مهارت" : `${toPersianDigits(skill.woodCost)} چوب`
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10.5px] font-semibold text-[#6e4e24] leading-snug",
												children: skill.desc
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"data-testid": `upgrade-skill-${skill.id}`,
											disabled: !canAfford,
											onClick: () => handleUpgradeSkill(skill.id),
											className: `btn-game shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-2xl text-[11px] font-extrabold whitespace-nowrap ${isMax ? "btn-parchment text-[#6e4e24] opacity-75 cursor-default" : canAfford ? "btn-emerald text-white cursor-pointer" : "btn-parchment text-[#8a6534] opacity-75 cursor-not-allowed"}`,
											children: isMax ? "تکمیل" : "ارتقا"
										})]
									}, skill.id);
								})
							})
						]
					})
				}),
				screen === "playing" && activeModal === "wildlife" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 z-40 flex items-center justify-center p-3 bg-[#082238]/60",
					onClick: () => {
						soundEngine.playModalClose();
						setActiveModal(null);
					},
					"data-testid": "wildlife-modal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hud-card anim-modal-in w-full max-w-[520px] max-h-[86vh] rounded-3xl p-4 flex flex-col gap-2.5 overflow-hidden text-[#3d2508]",
						onClick: (e) => e.stopPropagation(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl leading-tight",
									children: "دانشنامه جانوران جزیره"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold text-[#755326] tabular-nums",
									children: [
										toPersianDigits(hud.discoveredAnimals.length),
										" از",
										" ",
										toPersianDigits(ANIMAL_SPECIES.length),
										" گونه مشاهده شده"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-testid": "close-modal-btn",
									onClick: () => {
										soundEngine.playModalClose();
										setActiveModal(null);
									},
									className: "btn-game btn-wood min-h-[40px] px-4 py-1.5 rounded-2xl text-[#fff8eb] text-xs font-extrabold cursor-pointer",
									children: "بستن"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5 flex-wrap",
								children: [
									"all",
									"day",
									"coastal",
									"night_predator",
									"strange"
								].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										soundEngine.playClick();
										setWildlifeFilter(cat);
									},
									className: `btn-game min-h-[38px] px-3 py-1.5 rounded-2xl text-[10.5px] font-extrabold cursor-pointer whitespace-nowrap ${wildlifeFilter === cat ? "btn-primary-amber text-white" : "btn-parchment text-[#5e4018]"}`,
									children: CATEGORY_LABELS[cat]
								}, cat))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto pr-0.5",
								children: filteredSpecies.map((spec) => {
									const seen = discoveredSet.has(spec.id);
									const swatchHex = `#${spec.primaryColor.toString(16).padStart(6, "0")}`;
									const accentHex = `#${spec.secondaryColor.toString(16).padStart(6, "0")}`;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-2xl p-2 flex flex-col gap-1 border ${seen ? "bg-[#fffdf4] border-[#f2b84b]" : "bg-[#f5ead4]/85 border-[#dfc99e] opacity-85"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-5 h-5 rounded-full shrink-0 border border-white shadow-sm",
													style: { background: `linear-gradient(135deg, ${swatchHex} 0%, ${accentHex} 100%)` },
													"aria-hidden": "true"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-extrabold truncate flex-1",
													children: spec.nameFa
												}),
												spec.huntable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-1.5 py-0.5 rounded-md bg-[#ffe4db] text-[#9b2c1a] text-[8.5px] font-extrabold shrink-0",
													children: "شکارپذیر"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[9.5px] font-bold text-[#755326]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: spec.habitatFa
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: seen ? "text-[#2b7a1f]" : "text-[#9c7848]",
												children: seen ? "دیده شد" : "نایافته"
											})]
										})]
									}, spec.id);
								})
							})
						]
					})
				}),
				screen === "playing" && outcome !== "playing" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 z-50 flex items-center justify-center p-4 bg-[#071f36]/68",
					"data-testid": "gameover-modal",
					"data-outcome": outcome,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hud-card anim-modal-in w-full max-w-[390px] rounded-3xl p-5 flex flex-col items-center text-center gap-3.5 text-[#3d2508]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-16 h-16 rounded-2xl flex items-center justify-center shadow-md ${outcome === "victory" ? "bg-gradient-to-b from-[#ffe066] to-[#f59f00]" : "bg-gradient-to-b from-[#ff7a6b] to-[#d93829]"}`,
								children: outcome === "victory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrophyVictorySvg, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DefeatSkullSvg, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl",
								children: outcome === "victory" ? "پیروزی! جزیره را فتح کردی" : "انرژی تمام شد!"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs font-semibold text-[#6e4e24] leading-relaxed text-balance",
								children: outcome === "victory" ? "با کشتی چوبی نجات خود پیروزمندانه به خانه بازگشتی!" : "گرسنگی شدید، بلایای جزیره یا شکارچیان انرژی‌ات را به پایان رساندند. دوباره تلاش کن!"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full grid grid-cols-3 gap-2 text-center",
								children: [
									{
										label: "روز بقا",
										value: toPersianDigits(hud.dayCount),
										accent: ""
									},
									{
										label: "سطح",
										value: toPersianDigits(hud.playerLevel),
										accent: ""
									},
									{
										label: "سکه",
										value: toPersianDigits(hud.coins),
										accent: "text-[#a15c07]"
									},
									{
										label: "اسرار و مرموز",
										value: `${toPersianDigits(hud.secretsFound + hud.mysteriesFound)}/${toPersianDigits(hud.secretsTotal + hud.mysteriesTotal)}`,
										accent: ""
									},
									{
										label: "جانوران",
										value: `${toPersianDigits(hud.discoveredAnimals.length)}/${toPersianDigits(ANIMAL_SPECIES.length)}`,
										accent: ""
									},
									{
										label: "شکار",
										value: toPersianDigits(hud.huntedCount),
										accent: ""
									}
								].map((stat, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-2xl border p-2 transition-shadow ${outcome === "victory" ? "bg-[#fffdf2] stat-card-glow-victory" : "bg-[#fff7f7] stat-card-glow-defeat"}`,
									style: { animationDelay: `${idx * .14}s` },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-bold text-[#755326]",
										children: stat.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `text-sm font-black tabular-nums ${stat.accent}`,
										children: stat.value
									})]
								}, stat.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full flex flex-col gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-start": "true",
									"data-testid": "restart-game-btn",
									onClick: () => handleStartMode(activeRun?.mode ?? "normal", false),
									className: "btn-game btn-primary-amber anim-btn-sheen w-full min-h-[48px] py-2.5 rounded-2xl text-white font-extrabold text-sm cursor-pointer flex items-center justify-center gap-2",
									style: { textShadow: "0 1px 0 rgba(145, 58, 5, 0.7)" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "btn-icon-chip w-6 h-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshMiniIcon, { className: "w-3.5 h-3.5 anim-compass-wiggle" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بازی دوباره" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "new-island-btn",
										onClick: () => handleStartMode("normal", true),
										className: "btn-game btn-wood flex-1 min-h-[44px] py-2 rounded-2xl text-[#fff8eb] font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompassMiniSvg, { className: "w-3.5 h-3.5 anim-compass-wiggle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جزیره جدید" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "gameover-menu-btn",
										onClick: handleReturnToMenu,
										className: "btn-game btn-wood flex-1 min-h-[44px] py-2 rounded-2xl text-[#fff8eb] font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeMiniSvg, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "منوی اصلی" })]
									})]
								})]
							})
						]
					})
				}),
				activeModal === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 z-50 flex items-center justify-center p-3 bg-[#082238]/60",
					onClick: () => {
						soundEngine.playModalClose();
						setActiveModal(null);
					},
					"data-testid": "settings-modal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hud-card anim-modal-in w-full max-w-[380px] rounded-3xl p-4 flex flex-col gap-3.5 text-[#3d2508]",
						onClick: (e) => e.stopPropagation(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-8 h-8 rounded-xl bg-[#f5e7ca] text-[#8e4816] flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsGearSvg, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl leading-tight",
										children: "تنظیمات بازی"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-testid": "close-modal-btn",
									onClick: () => {
										soundEngine.playModalClose();
										setActiveModal(null);
									},
									className: "btn-game btn-wood min-h-[40px] px-4 py-1.5 rounded-2xl text-[#fff8eb] text-xs font-extrabold cursor-pointer",
									children: "بستن"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white/85 border border-[#e6cda1] p-3 flex flex-col gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-[#3d2508]",
										children: "ضریب آسیب حیوانات وحشی"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2 py-0.5 rounded-md bg-[#fef3c7] text-[#92400e] text-[10px] font-extrabold tabular-nums",
										children: ["×", toPersianDigits(CONFIG.WILDLIFE_DIFFICULTY_MULTIPLIERS[wildlifeDifficulty])]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-1.5",
									children: [
										{
											id: "easy",
											label: "آسان",
											sub: "۶۰٪ آسیب"
										},
										{
											id: "normal",
											label: "نرمال",
											sub: "۱۰۰٪ آسیب"
										},
										{
											id: "hard",
											label: "سخت",
											sub: "۱۵۰٪ آسیب"
										}
									].map((opt) => {
										const selected = wildlifeDifficulty === opt.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-testid": `difficulty-${opt.id}`,
											onClick: () => handleChangeDifficulty(opt.id),
											className: `btn-game rounded-2xl py-2 px-2 flex flex-col items-center justify-center gap-0.5 cursor-pointer ${selected ? "btn-primary-amber text-white" : "btn-parchment text-[#5e4018]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black",
												children: opt.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[9.5px] font-bold tabular-nums ${selected ? "text-[#fffbeb]" : "text-[#8a6534]"}`,
												children: opt.sub
											})]
										}, opt.id);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white/85 border border-[#e6cda1] p-3 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-extrabold text-[#3d2508]",
									children: "صدا و موسیقی بازی"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleToggleMute,
									className: `btn-game min-h-[40px] px-4 py-1.5 rounded-2xl text-xs font-extrabold cursor-pointer flex items-center gap-1.5 ${muted ? "btn-parchment text-[#5e4018]" : "btn-emerald text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeIcon, { muted }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: muted ? "قطع" : "فعال" })]
								})]
							}),
							screen === "playing" && outcome === "playing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "settings-return-menu-btn",
								onClick: handleReturnToMenu,
								className: "btn-game btn-wood w-full min-h-[42px] px-4 py-2 rounded-2xl text-[#fff8eb] text-xs font-extrabold cursor-pointer flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeMiniSvg, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ذخیره و بازگشت به منوی اصلی" })]
							})
						]
					})
				})
			]
		})
	});
}
var HudResourceItem = (0, import_react.forwardRef)(function HudResourceItem({ label, value, icon, accentClass = "text-[#2c1905]" }, ref) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "flex items-center gap-1 shrink-0",
		"aria-label": `${label}: ${toPersianDigits(value)}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "w-4 h-4 flex items-center justify-center shrink-0",
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `text-[13px] font-black leading-none tabular-nums min-w-[11px] text-center ${accentClass}`,
			children: toPersianDigits(value)
		})]
	});
});
function SkipChevronsSvg({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M13 6L7 12L13 18",
			stroke: "currentColor",
			strokeWidth: "2.4",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M18 6L12 12L18 18",
			stroke: "currentColor",
			strokeWidth: "2.4",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})]
	});
}
function PhaseWeatherIcon({ phase, weather }) {
	if (weather === "storm") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-3.5 h-3.5 shrink-0",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M5 13a4 4 0 0 1 1-7.8A5 5 0 0 1 16.5 6a3.5 3.5 0 0 1 1 6.8H5Z",
			fill: "#64748b"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12.5 13.5 L9.5 18 H12 L10.8 22 L15 16.8 H12.4 Z",
			fill: "#ffd233"
		})]
	});
	if (weather === "rain") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-3.5 h-3.5 shrink-0",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M6 14a4 4 0 0 1 1-7.8A5 5 0 0 1 17 7a3.5 3.5 0 0 1 1 6.8H6Z",
			fill: "#93c5fd"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M8 17l-1 3M12 17l-1 3M16 17l-1 3",
			stroke: "#38bdf8",
			strokeWidth: "2",
			strokeLinecap: "round"
		})]
	});
	if (weather === "fog") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "w-3.5 h-3.5 shrink-0",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4 9h16M6 13h12M4 17h14",
			stroke: "#cbd5e1",
			strokeWidth: "2.4",
			strokeLinecap: "round"
		})
	});
	if (phase === "night") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "w-3.5 h-3.5 shrink-0",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M15.5 4.5a7.5 7.5 0 1 0 4 13.8A6.2 6.2 0 0 1 15.5 4.5Z",
			fill: "#a5b4fc"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-3.5 h-3.5 shrink-0",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "5",
			fill: phase === "dusk" || phase === "dawn" ? "#fb923c" : "#fde047"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 3V5M12 19V21M3 12H5M19 12H21",
			stroke: "#fbbf24",
			strokeWidth: "2",
			strokeLinecap: "round"
		})]
	});
}
function CoinSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9.5",
				fill: "#ffb822"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "6.8",
				fill: "#ffd95a"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "10.8",
				y: "8",
				width: "2.4",
				height: "8",
				rx: "1.2",
				fill: "#d97f0a"
			})
		]
	});
}
function WoodSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "3.5",
				y: "7.5",
				width: "17",
				height: "9",
				rx: "4.5",
				fill: "#c77a3b"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "17",
				cy: "12",
				rx: "2.6",
				ry: "3.8",
				fill: "#f7cb82"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "6",
				y: "9.2",
				width: "7",
				height: "2",
				rx: "1",
				fill: "#e69e5c"
			})
		]
	});
}
function FishSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M5 12 L2 8.5 V15.5 L5 12 Z",
				fill: "#ff8438"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "12.5",
				cy: "12",
				rx: "7",
				ry: "4.6",
				fill: "#ff732e"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "13",
				cy: "12",
				rx: "4.2",
				ry: "2.2",
				fill: "#ffe1a8",
				opacity: "0.45"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16.5",
				cy: "11",
				r: "1.1",
				fill: "#1e293b"
			})
		]
	});
}
function CookedFishSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M5 13 L2 9.5 V16.5 L5 13 Z",
				fill: "#b85414"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "12.5",
				cy: "13",
				rx: "7",
				ry: "4.5",
				fill: "#d96c23"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M10 9.5 L11.5 16.5 M14 9.2 L15.5 16.2",
				stroke: "#7c3208",
				strokeWidth: "1.4",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M10 6 C9.5 4.5, 11 4, 10.5 2.5 M14 6 C13.5 4.5, 15 4, 14.5 2.5",
				stroke: "#ff9d42",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				fill: "none"
			})
		]
	});
}
function BananaSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M5.5 16.5 C10 19, 17.5 14.5, 18.5 6.5 C17 5.5, 15.8 6, 15.5 7.5 C14.5 12.2, 10.2 14.8, 6.2 14.2 C5 14, 4.5 15.8, 5.5 16.5 Z",
			fill: "#ffd43b"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "17.5",
			cy: "6.2",
			r: "1.2",
			fill: "#7c4d1a"
		})]
	});
}
function RoastedBananaSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M5.5 17 C10 19.5, 17.5 15, 18.5 7 C17 6, 15.8 6.5, 15.5 8 C14.5 12.7, 10.2 15.3, 6.2 14.7 C5 14.5, 4.5 16.3, 5.5 17 Z",
			fill: "#e07a16"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M10 5 C9.6 3.8, 11 3.4, 10.5 2.2 M14 5 C13.6 3.8, 15 3.4, 14.5 2.2",
			stroke: "#ff9d42",
			strokeWidth: "1.4",
			strokeLinecap: "round",
			fill: "none"
		})]
	});
}
function MeatSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "11.5",
				cy: "12.5",
				rx: "7",
				ry: "5.5",
				fill: "#d9483b"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "10.5",
				cy: "12",
				rx: "4.2",
				ry: "3.1",
				fill: "#f27d72"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "17.5",
				cy: "8.5",
				r: "2.2",
				fill: "#f7ebd9"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "13",
				y: "10",
				width: "4.5",
				height: "2.4",
				rx: "1.2",
				transform: "rotate(-32 13 10)",
				fill: "#f7ebd9"
			})
		]
	});
}
function CookedMeatSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "11.5",
				cy: "13.2",
				rx: "7",
				ry: "5.2",
				fill: "#9c4218"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "10.8",
				cy: "12.8",
				rx: "4.4",
				ry: "2.8",
				fill: "#c9652c"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "17.5",
				cy: "9.2",
				r: "2.1",
				fill: "#f5e3c6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M9 6 C8.5 4.5, 10 4, 9.5 2.5 M13 6 C12.5 4.5, 14 4, 13.5 2.5",
				stroke: "#ff9d42",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				fill: "none"
			})
		]
	});
}
function ShellSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 19 C7.5 19, 4.2 14.5, 5.2 9.8 C6.2 6, 17.8 6, 18.8 9.8 C19.8 14.5, 16.5 19, 12 19 Z",
			fill: "#ffa3b8"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 19 V7 M9 18 L7.5 8 M15 18 L16.5 8",
			stroke: "#ffdbe6",
			strokeWidth: "1.3",
			strokeLinecap: "round"
		})]
	});
}
function BerrySvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 4 Q15 3 16 6 Q13 7 12 4 Z",
				fill: "#5fd145"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "9.2",
				cy: "13.8",
				r: "4.5",
				fill: "#ff3b54"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "14.8",
				cy: "13.8",
				r: "4.5",
				fill: "#e02b43"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "8.2",
				cy: "12",
				r: "1.2",
				fill: "#ffd6dc"
			})
		]
	});
}
function SpearMiniSvg({ fire }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: fire ? "spearFireTip" : "spearSteelTip",
				x1: "0%",
				y1: "100%",
				x2: "100%",
				y2: "0%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: fire ? "#ff5400" : "#94a3b8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "60%",
						stopColor: fire ? "#ff9e00" : "#e2e8f0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: fire ? "#fff3b0" : "#ffffff"
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M3.5 20.5 L15 9",
				stroke: "#8b4d1d",
				strokeWidth: "2.5",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M6.5 17.5 L9.5 14.5",
				stroke: "#45210a",
				strokeWidth: "3.1",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "3.3",
				cy: "20.7",
				r: "1.4",
				fill: "#f5c451"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12.5 11.5 L10.2 15.2 L12.8 14 Z",
				fill: fire ? "#ff6d00" : "#14b8a6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M13.6 10.4 L17 12.6 L14.8 13 Z",
				fill: fire ? "#ffd166" : "#f43f5e"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M13.2 8.8 L15.4 11",
				stroke: "#f6c453",
				strokeWidth: "1.9",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M14.2 6.8 L21.2 2.8 L17.4 10 L15.2 9.4 L14.5 11.2 L13.8 8.8 Z",
				fill: `url(#${fire ? "spearFireTip" : "spearSteelTip"})`,
				stroke: fire ? "#ffd166" : "#475569",
				strokeWidth: "0.65",
				strokeLinejoin: "round"
			})
		]
	});
}
function FlameMiniSvg({ className = "w-3.5 h-3.5 shrink-0" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 3 C14.5 7, 18 10, 17.5 14.8 C17 18.2, 14.8 20.5, 12 20.5 C9.2 20.5, 6.8 18.2, 6.5 14.8 C6 11, 8.8 8.5, 12 3 Z",
			fill: "#ff7b1c"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 10.5 C13.5 12.8, 14.8 14.5, 14.2 17 C13.8 18.5, 10.2 18.5, 9.8 17 C9.2 14.5, 10.5 12.8, 12 10.5 Z",
			fill: "#ffe066"
		})]
	});
}
function SparkMiniSvg({ className = "w-3.5 h-3.5 shrink-0" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z",
			fill: "#fff3b0"
		})
	});
}
function PawMiniSvg({ className = "w-3.5 h-3.5 shrink-0" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "7.5",
				cy: "9.5",
				r: "2",
				fill: "#ffe0b5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "7.2",
				r: "2.1",
				fill: "#ffe0b5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16.5",
				cy: "9.5",
				r: "2",
				fill: "#ffe0b5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8.5 14.5 C8.5 12, 15.5 12, 15.5 14.5 C16.2 17.2, 14 19, 12 19 C10 19, 7.8 17.2, 8.5 14.5 Z",
				fill: "#ffe0b5"
			})
		]
	});
}
function EnergyBoltSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-5 h-5 shrink-0",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "10",
			fill: "#ffe156"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M13 5L7.5 13H12L11 19L16.5 11H12L13 5Z",
			fill: "#f07810"
		})]
	});
}
function HungerAppleSvg({ hungry = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-5 h-5 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "10",
				fill: hungry ? "#fecaca" : "#ffe3be"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 5.5 C14.5 4, 16 5.5, 14 7.5",
				stroke: "#3aa845",
				strokeWidth: "1.8",
				strokeLinecap: "round",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 7.5 C9 7, 6.8 9.2, 7.2 12.8 C7.6 16.4, 9.8 18.6, 12 17.8 C14.2 18.6, 16.4 16.4, 16.8 12.8 C17.2 9.2, 15 7, 12 7.5 Z",
				fill: hungry ? "#dc2626" : "#f25f29"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "9.8",
				cy: "11.2",
				r: "1.15",
				fill: "#ffd8c2"
			})
		]
	});
}
function BackpackSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-5 h-5 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M9 6 C9 4, 15 4, 15 6",
				stroke: "#8f4f1d",
				strokeWidth: "2.2",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "5.5",
				y: "6.5",
				width: "13",
				height: "13.5",
				rx: "4",
				fill: "#c77a3b"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "7.5",
				y: "12.5",
				width: "9",
				height: "5.5",
				rx: "2",
				fill: "#e39d5b"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "10.5",
				y: "10.5",
				width: "3",
				height: "2.2",
				rx: "0.8",
				fill: "#ffd447"
			})
		]
	});
}
function PlayArrowIcon({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "9",
			fill: "rgba(255,255,255,0.22)"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M10 8.5L16.5 12L10 15.5V8.5Z",
			fill: "#ffffff"
		})]
	});
}
function RefreshMiniIcon({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M19 12A7 7 0 1 1 16.9 7",
			stroke: "currentColor",
			strokeWidth: "2.2",
			strokeLinecap: "round"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M17 3.5V7.5H13",
			stroke: "currentColor",
			strokeWidth: "2.2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})]
	});
}
function HomeMiniSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "w-3.5 h-3.5 shrink-0",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4.5 11.5L12 5L19.5 11.5V19H4.5V11.5Z",
			fill: "currentColor"
		})
	});
}
function CompassMiniSvg({ className = "w-3.5 h-3.5 shrink-0" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9.5",
				fill: "#d99a3a"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "7",
				fill: "#fff6e0"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M14.8 9.2L13 13.4L9.2 14.8L11 10.6L14.8 9.2Z",
				fill: "#d94426"
			})
		]
	});
}
function BoatMiniSvg({ className = "w-3.5 h-3.5 shrink-0" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 4 V14 L18 13 Z",
			fill: "#fff3d1"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4 15 H20 L17.5 19.5 H6.5 Z",
			fill: "#9c5b2b"
		})]
	});
}
function VolumeIcon({ muted }) {
	return muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4 shrink-0",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4 9.5 H8 L13 5.5 V18.5 L8 14.5 H4 Z",
			fill: "currentColor"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M16 9 L20 15 M20 9 L16 15",
			stroke: "#ffd466",
			strokeWidth: "2.2",
			strokeLinecap: "round"
		})]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4 shrink-0",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4 9.5 H8 L13 5.5 V18.5 L8 14.5 H4 Z",
			fill: "currentColor"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M16 9 A4.5 4.5 0 0 1 16 15 M18.5 6.8 A7.5 7.5 0 0 1 18.5 17.2",
			stroke: "#ffe066",
			strokeWidth: "2",
			strokeLinecap: "round",
			fill: "none"
		})]
	});
}
function WeaponMiniSvg({ id, fireSpear }) {
	if (id === "spear") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpearMiniSvg, { fire: fireSpear });
	if (id === "bow") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M5 19.5 C4.5 15.5, 10 15.5, 13.5 12 C16.8 8.7, 15.6 5.2, 19.5 4.5",
				stroke: "#7c3e12",
				strokeWidth: "2.6",
				strokeLinecap: "round",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "5",
				cy: "19.5",
				r: "1.2",
				fill: "#fef3c7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "19.5",
				cy: "4.5",
				r: "1.2",
				fill: "#fef3c7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M11.6 13.8 L14.2 11.2",
				stroke: "#f5c451",
				strokeWidth: "3.2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M5.4 19 L19 5",
				stroke: "#f8f4e6",
				strokeWidth: "1.15"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M7.5 16.5 L20 4",
				stroke: "#b46b2a",
				strokeWidth: "1.7",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M16.8 4.4 L21 3 L19.6 7.2 Z",
				fill: "#e2e8f0",
				stroke: "#475569",
				strokeWidth: "0.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M7 14.5 L9.2 15.2 L8.2 18 Z",
				fill: "#ef4444"
			})
		]
	});
	if (id === "hammer") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "hammerSteel",
				x1: "0%",
				y1: "0%",
				x2: "100%",
				y2: "100%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#94a3b8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "50%",
						stopColor: "#475569"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#e2e8f0"
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M4.2 19.8 L14.2 9.8",
				stroke: "#783f15",
				strokeWidth: "2.7",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M5.5 18.5 L8.5 15.5",
				stroke: "#3b1b07",
				strokeWidth: "3.3",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "3.8",
				cy: "20.2",
				r: "1.4",
				fill: "#f6c453"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				transform: "rotate(42 15.2 7.8)",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "10.2",
						y: "4.2",
						width: "10",
						height: "7",
						rx: "1.8",
						fill: "url(#hammerSteel)",
						stroke: "#334155",
						strokeWidth: "0.6"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "12.2",
						y: "4",
						width: "1.5",
						height: "7.4",
						rx: "0.5",
						fill: "#fbbf24"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "16.7",
						y: "4",
						width: "1.5",
						height: "7.4",
						rx: "0.5",
						fill: "#fbbf24"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "15.2,2.2 16.8,4.3 13.6,4.3",
						fill: "#38bdf8"
					})
				]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-4 h-4 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "axeBlade",
				x1: "0%",
				y1: "0%",
				x2: "100%",
				y2: "100%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#64748b"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "65%",
						stopColor: "#cbd5e1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#ffffff"
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M4.5 19.8 Q10 15 15.2 8.8",
				stroke: "#7c4217",
				strokeWidth: "2.6",
				strokeLinecap: "round",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M5.5 18.8 L8.2 16.2",
				stroke: "#3b1b07",
				strokeWidth: "3.2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "4.2",
				cy: "20",
				r: "1.35",
				fill: "#f6c453"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M13 6.8 L11 4.8 L14.5 6 Z",
				fill: "#94a3b8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M13.2 7.2 C16 4.2, 20 4, 21 7.2 C21.5 9.8, 19 12.2, 15.4 11.8 L13.4 9 Z",
				fill: "url(#axeBlade)",
				stroke: "#475569",
				strokeWidth: "0.6",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "15.2",
				cy: "8.4",
				r: "1.2",
				fill: "#f5c451"
			})
		]
	});
}
function SeasonMiniSvg({ season }) {
	if (season === "autumn") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "w-3.5 h-3.5 shrink-0",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 3 L14 8 L19 7 L16 12 L20 15 L14 16 L13 21 L11 21 L10 16 L4 15 L8 12 L5 7 L10 8 Z",
			fill: "#fb923c"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "w-3.5 h-3.5 shrink-0",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 3V21M3 12H21M5.6 5.6L18.4 18.4M18.4 5.6L5.6 18.4",
			stroke: "#7dd3fc",
			strokeWidth: "2.2",
			strokeLinecap: "round"
		})
	});
}
function SecretChestMiniSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-3.5 h-3.5 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "4",
				y: "9",
				width: "16",
				height: "10",
				rx: "2",
				fill: "#9c5b2b"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M4 10 C4 6.5, 20 6.5, 20 10 Z",
				fill: "#c77a3b"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "10.2",
				y: "10.5",
				width: "3.6",
				height: "3.8",
				rx: "0.8",
				fill: "#ffd43b"
			})
		]
	});
}
function TrophyVictorySvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "w-9 h-9",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M7 5 H17 V11 C17 14, 14.8 16, 12 16 C9.2 16, 7 14, 7 11 Z",
				fill: "#fff7d1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M7 7 H4.5 C4.5 10, 5.5 11.5, 7 11.5 M17 7 H19.5 C19.5 10, 18.5 11.5, 17 11.5",
				stroke: "#fff7d1",
				strokeWidth: "2",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "10.5",
				y: "16",
				width: "3",
				height: "3",
				fill: "#fff7d1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "8",
				y: "19",
				width: "8",
				height: "2",
				rx: "1",
				fill: "#fff7d1"
			})
		]
	});
}
function DefeatSkullSvg() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "w-9 h-9",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M13 4 L7 13 H12 L11 20 L17 11 H12 Z",
			fill: "#fff5f5"
		})
	});
}
function SettingsGearSvg({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z",
			stroke: "currentColor",
			strokeWidth: "2.1"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M19.4 13.5a7.7 7.7 0 0 0 .06-1.5c0-.51-.02-1.01-.06-1.5l2.03-1.58a.48.48 0 0 0 .12-.62l-1.92-3.32a.49.49 0 0 0-.6-.22l-2.39.96a7.3 7.3 0 0 0-2.6-1.5l-.36-2.54A.49.49 0 0 0 13.2 1h-3.84a.49.49 0 0 0-.48.42l-.36 2.54a7.3 7.3 0 0 0-2.6 1.5l-2.39-.96a.49.49 0 0 0-.6.22L1.01 8.04a.48.48 0 0 0 .12.62l2.03 1.58c-.04.49-.06.99-.06 1.5s.02 1.01.06 1.5L1.13 14.82a.48.48 0 0 0-.12.62l1.92 3.32c.13.22.39.3.6.22l2.39-.96c.78.63 1.66 1.14 2.6 1.5l.36 2.54c.05.24.25.42.48.42h3.84c.23 0 .44-.18.48-.42l.36-2.54c.94-.36 1.82-.87 2.6-1.5l2.39.96c.22.08.47 0 .6-.22l1.92-3.32a.48.48 0 0 0-.12-.62l-2.03-1.58Z",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinejoin: "round"
		})]
	});
}
// src/main.tsx
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
