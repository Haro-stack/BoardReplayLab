import {
  GEMTABLE_EXPANSION_SCHEMA,
  MARKET_AREA_IDS,
  ORIENT_EXPANSION
} from "./gemtable-expansion-schema.mjs";

const GEMTABLE_SCHEMA = "zephyrlabs-gemtable-bga-v1";
const DINOBOARD_SCHEMA = "dinoboard-splendor2p-wire-v1";
const DINOBOARD_EXPANSION_SCHEMA = "dinoboard-splendor-wire-v2";
const DINOBOARD_EXPANSION_PUBLIC_SNAPSHOT_SCHEMA = "dinoboard-splendor-public-snapshot-v2";
const DINOBOARD_MODULE_MASK_BITS = Object.freeze({
  base: 1,
  orient: 2,
  cities: 4,
  trading: 8,
  strongholds: 16,
  silk_road: 32
});
const COLORS = ["white", "blue", "green", "red", "black"];
const ALL_TOKENS = COLORS.concat(["gold"]);
const TOKEN_INDEX = Object.fromEntries(ALL_TOKENS.map((color, index) => [color, index]));
const TWO_COLOR_COMBOS = [
  ["white", "blue"], ["white", "green"], ["white", "red"], ["white", "black"],
  ["blue", "green"], ["blue", "red"], ["blue", "black"],
  ["green", "red"], ["green", "black"],
  ["red", "black"]
];
const THREE_COLOR_COMBOS = [
  ["white", "blue", "green"], ["white", "blue", "red"], ["white", "blue", "black"],
  ["white", "green", "red"], ["white", "green", "black"], ["white", "red", "black"],
  ["blue", "green", "red"], ["blue", "green", "black"], ["blue", "red", "black"],
  ["green", "red", "black"]
];

const DINOBOARD_EXPANDED_ACTION_POOL_ENCODING = "splendor2p_orient_stronghold_v1";
const DINOBOARD_EXPANDED_ACTION_SPACE = 199;
const EXPANDED_SLOT_COUNT = 18;
const ORIENT_BUY_OFFSET = 70;
const ORIENT_RESERVE_OFFSET = 76;
const ORIENT_RESERVE_DECK_OFFSET = 82;
const ORIENT_FREE_CARD_OFFSET = 85;
const ORIENT_COPY_COLOR_OFFSET = 103;
const STRONGHOLD_PLACE_OFFSET = 108;
const STRONGHOLD_MOVE_SOURCE_OFFSET = 126;
const STRONGHOLD_MOVE_TARGET_OFFSET = 144;
const STRONGHOLD_REMOVE_OFFSET = 162;
const STRONGHOLD_CONQUEST_BUY_OFFSET = 180;
const STRONGHOLD_CONQUEST_SKIP_ACTION = 198;

const DINOBOARD_EXPANDED_ACTION_RANGES = Object.freeze([
  { start: 0, end: 11, kind: "buy_market", meaning: "Buy base visible market card: 3 tiers x 4 slots" },
  { start: 12, end: 23, kind: "reserve_market", meaning: "Reserve base visible market card: 3 tiers x 4 slots" },
  { start: 24, end: 26, kind: "reserve_deck", meaning: "Reserve blind base deck card: tier 1..3" },
  { start: 27, end: 29, kind: "buy_reserved", meaning: "Buy reserved card slot 0..2" },
  { start: 30, end: 59, kind: "take_tokens", meaning: "Base token-take actions" },
  { start: 60, end: 62, kind: "choose_noble", meaning: "Choose noble slot 0..2" },
  { start: 63, end: 68, kind: "return_token", meaning: "Return token, including gold" },
  { start: 69, end: 69, kind: "pass", meaning: "Pass" },
  { start: 70, end: 75, kind: "orient_buy_market", meaning: "Buy Orient visible market card: 3 tiers x 2 slots" },
  { start: 76, end: 81, kind: "orient_reserve_market", meaning: "Reserve Orient visible market card: 3 tiers x 2 slots" },
  { start: 82, end: 84, kind: "orient_reserve_deck", meaning: "Reserve blind Orient deck card: tier 1..3" },
  { start: 85, end: 102, kind: "orient_free_card", meaning: "Resolve Orient free-card choice over 18 visible slots" },
  { start: 103, end: 107, kind: "orient_copy_color", meaning: "Resolve Orient copy-bonus color" },
  { start: 108, end: 125, kind: "stronghold_place", meaning: "Resolve Stronghold placement target over 18 visible slots" },
  { start: 126, end: 143, kind: "stronghold_move_source", meaning: "Select Stronghold move source over 18 visible slots" },
  { start: 144, end: 161, kind: "stronghold_move_target", meaning: "Resolve Stronghold move target over 18 visible slots" },
  { start: 162, end: 179, kind: "stronghold_remove", meaning: "Resolve Stronghold opponent-token removal over 18 visible slots" },
  { start: 180, end: 197, kind: "stronghold_conquest_buy", meaning: "Resolve Stronghold conquest purchase target over 18 visible slots" },
  { start: 198, end: 198, kind: "stronghold_conquest_skip", meaning: "Skip Stronghold conquest" }
]);

const DINOBOARD_EXPANDED_ACTION_POOL = Object.freeze({
  encoding: DINOBOARD_EXPANDED_ACTION_POOL_ENCODING,
  action_space: DINOBOARD_EXPANDED_ACTION_SPACE,
  base_compatible_prefix: 70,
  market_slot_order: "base:t1:s0..base:t3:s3, then orient:t1:s0..orient:t3:s1",
  ranges: DINOBOARD_EXPANDED_ACTION_RANGES
});

const DINOBOARD_CARDS = [
  [1, 1, 0, [0, 0, 0, 0, 3]], [1, 1, 0, [1, 0, 0, 0, 2]], [1, 1, 0, [0, 0, 2, 0, 2]],
  [1, 1, 0, [1, 0, 2, 2, 0]], [1, 1, 0, [0, 1, 3, 1, 0]], [1, 1, 0, [1, 0, 1, 1, 1]],
  [1, 1, 0, [1, 0, 1, 2, 1]], [1, 1, 1, [0, 0, 0, 4, 0]], [1, 3, 0, [3, 0, 0, 0, 0]],
  [1, 3, 0, [0, 2, 1, 0, 0]], [1, 3, 0, [2, 0, 0, 2, 0]], [1, 3, 0, [2, 0, 1, 0, 2]],
  [1, 3, 0, [1, 0, 0, 1, 3]], [1, 3, 0, [1, 1, 1, 0, 1]], [1, 3, 0, [2, 1, 1, 0, 1]],
  [1, 3, 1, [4, 0, 0, 0, 0]], [1, 4, 0, [0, 0, 3, 0, 0]], [1, 4, 0, [0, 0, 2, 1, 0]],
  [1, 4, 0, [2, 0, 2, 0, 0]], [1, 4, 0, [2, 2, 0, 1, 0]], [1, 4, 0, [0, 0, 1, 3, 1]],
  [1, 4, 0, [1, 1, 1, 1, 0]], [1, 4, 0, [1, 2, 1, 1, 0]], [1, 4, 1, [0, 4, 0, 0, 0]],
  [1, 0, 0, [0, 3, 0, 0, 0]], [1, 0, 0, [0, 0, 0, 2, 1]], [1, 0, 0, [0, 2, 0, 0, 2]],
  [1, 0, 0, [0, 2, 2, 0, 1]], [1, 0, 0, [3, 1, 0, 0, 1]], [1, 0, 0, [0, 1, 1, 1, 1]],
  [1, 0, 0, [0, 1, 2, 1, 1]], [1, 0, 1, [0, 0, 4, 0, 0]], [1, 2, 0, [0, 0, 0, 3, 0]],
  [1, 2, 0, [2, 1, 0, 0, 0]], [1, 2, 0, [0, 2, 0, 2, 0]], [1, 2, 0, [0, 1, 0, 2, 2]],
  [1, 2, 0, [1, 3, 1, 0, 0]], [1, 2, 0, [1, 1, 0, 1, 1]], [1, 2, 0, [1, 1, 0, 1, 2]],
  [1, 2, 1, [0, 0, 0, 0, 4]], [2, 1, 1, [0, 2, 2, 3, 0]], [2, 1, 1, [0, 2, 3, 0, 3]],
  [2, 1, 2, [0, 5, 0, 0, 0]], [2, 1, 2, [5, 3, 0, 0, 0]], [2, 1, 2, [2, 0, 0, 1, 4]],
  [2, 1, 3, [0, 6, 0, 0, 0]], [2, 3, 1, [2, 0, 0, 2, 3]], [2, 3, 1, [0, 3, 0, 2, 3]],
  [2, 3, 2, [0, 0, 0, 0, 5]], [2, 3, 2, [3, 0, 0, 0, 5]], [2, 3, 2, [1, 4, 2, 0, 0]],
  [2, 3, 3, [0, 0, 0, 6, 0]], [2, 4, 1, [3, 2, 2, 0, 0]], [2, 4, 1, [3, 0, 3, 0, 2]],
  [2, 4, 2, [5, 0, 0, 0, 0]], [2, 4, 2, [0, 0, 5, 3, 0]], [2, 4, 2, [0, 1, 4, 2, 0]],
  [2, 4, 3, [0, 0, 0, 0, 6]], [2, 0, 1, [0, 0, 3, 2, 2]], [2, 0, 1, [2, 3, 0, 3, 0]],
  [2, 0, 2, [0, 0, 0, 5, 0]], [2, 0, 2, [0, 0, 0, 5, 3]], [2, 0, 2, [0, 0, 1, 4, 2]],
  [2, 0, 3, [6, 0, 0, 0, 0]], [2, 2, 1, [2, 3, 0, 0, 2]], [2, 2, 1, [3, 0, 2, 3, 0]],
  [2, 2, 2, [0, 0, 5, 0, 0]], [2, 2, 2, [0, 5, 3, 0, 0]], [2, 2, 2, [4, 2, 0, 0, 1]],
  [2, 2, 3, [0, 0, 6, 0, 0]], [3, 1, 3, [3, 0, 3, 3, 5]], [3, 1, 4, [7, 0, 0, 0, 0]],
  [3, 1, 4, [6, 3, 0, 0, 3]], [3, 1, 5, [7, 3, 0, 0, 0]], [3, 3, 3, [3, 5, 3, 0, 3]],
  [3, 3, 4, [0, 0, 7, 0, 0]], [3, 3, 4, [0, 3, 6, 3, 0]], [3, 3, 5, [0, 0, 7, 3, 0]],
  [3, 4, 3, [3, 3, 5, 3, 0]], [3, 4, 4, [0, 0, 0, 7, 0]], [3, 4, 4, [0, 0, 3, 6, 3]],
  [3, 4, 5, [0, 0, 0, 7, 3]], [3, 0, 3, [0, 3, 3, 5, 3]], [3, 0, 4, [0, 0, 0, 0, 7]],
  [3, 0, 4, [3, 0, 0, 3, 6]], [3, 0, 5, [3, 0, 0, 0, 7]], [3, 2, 3, [5, 3, 0, 3, 3]],
  [3, 2, 4, [0, 7, 0, 0, 0]], [3, 2, 4, [3, 6, 3, 0, 0]], [3, 2, 5, [0, 7, 3, 0, 0]]
];

const DINOBOARD_NOBLES = [
  [0, 0, 4, 4, 0], [0, 0, 0, 4, 4], [0, 4, 4, 0, 0], [4, 0, 0, 0, 4],
  [4, 4, 0, 0, 0], [3, 0, 0, 3, 3], [3, 3, 3, 0, 0], [0, 0, 3, 3, 3],
  [0, 3, 3, 3, 0], [3, 3, 0, 0, 3], [4, 0, 0, 4, 0], [0, 3, 3, 0, 3]
];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function countObject(colors) {
  const out = {};
  COLORS.forEach((color) => {
    out[color] = Math.max(0, Number(colors && colors[color]) || 0);
  });
  return out;
}

function tokenArray(tokens) {
  return ALL_TOKENS.map((color) => Math.max(0, Number(tokens && tokens[color]) || 0));
}

function colorIndex(color) {
  const index = COLORS.indexOf(color);
  if (index < 0) throw new Error(`Unsupported Splendor color: ${color}`);
  return index;
}

function colorsFromCountObject(counts) {
  return COLORS.filter((color) => Number(counts && counts[color]) > 0);
}

function firstDefined() {
  for (let index = 0; index < arguments.length; index += 1) {
    if (arguments[index] !== undefined && arguments[index] !== null) return arguments[index];
  }
  return undefined;
}

function toTier(value) {
  const tier = Number(value);
  if (tier >= 1 && tier <= 3) return tier;
  return 1;
}

function toSlotIndex(value) {
  const index = Number(value);
  if (Number.isInteger(index) && index >= 0) return index;
  return 0;
}

function marketIdFromArgs(args = {}) {
  const direct = String(firstDefined(args.market_id, args.marketId, "") || "").toLowerCase();
  if (direct === MARKET_AREA_IDS.ORIENT) return MARKET_AREA_IDS.ORIENT;
  const slotId = String(firstDefined(args.market_slot_id, args.slot_id, "") || "").toLowerCase();
  if (slotId.startsWith(`${MARKET_AREA_IDS.ORIENT}:`)) return MARKET_AREA_IDS.ORIENT;
  return MARKET_AREA_IDS.BASE;
}

function expandedSlotIndex(marketId, tier, index) {
  const tierIndex = toTier(tier) - 1;
  const slot = toSlotIndex(index);
  if (marketId === MARKET_AREA_IDS.ORIENT) {
    if (slot >= 2) throw new Error(`Orient market slot out of range: ${slot}`);
    return 12 + tierIndex * 2 + slot;
  }
  if (slot >= 4) throw new Error(`Base market slot out of range: ${slot}`);
  return tierIndex * 4 + slot;
}

function expandedSlotRef(slotIndex) {
  const slot = Number(slotIndex);
  if (slot >= 0 && slot < 12) {
    return {
      market_id: MARKET_AREA_IDS.BASE,
      tier: Math.floor(slot / 4) + 1,
      market_index: slot % 4,
      slot_index: slot
    };
  }
  if (slot >= 12 && slot < EXPANDED_SLOT_COUNT) {
    const local = slot - 12;
    return {
      market_id: MARKET_AREA_IDS.ORIENT,
      tier: Math.floor(local / 2) + 1,
      market_index: local % 2,
      slot_index: slot
    };
  }
  throw new Error(`Expanded Splendor slot index out of range: ${slotIndex}`);
}

function expandedActionStatus(actionId) {
  if (actionId === null || actionId === undefined) return "pending_engine_support";
  return Number(actionId) < 70 ? "base_v1_candidate" : "expansion_v1_candidate";
}

function comboIndex(combos, colors) {
  const sorted = colors.slice().sort((a, b) => COLORS.indexOf(a) - COLORS.indexOf(b));
  const key = sorted.join("|");
  const index = combos.findIndex((combo) => combo.join("|") === key);
  if (index < 0) throw new Error(`Unsupported token combination: ${key}`);
  return index;
}

function cardSignature(tier, color, points, cost) {
  return `${tier}|${colorIndex(color)}|${points}|${COLORS.map((c) => Number(cost && cost[c]) || 0).join(",")}`;
}

function dinoboardCardSignature(entry) {
  const [tier, bonus, points, cost] = entry;
  return `${tier}|${bonus}|${points}|${cost.join(",")}`;
}

function buildCardMaps() {
  const bySignature = new Map();
  const byDinoId = new Map();
  DINOBOARD_CARDS.forEach((entry, index) => {
    const cardId = index;
    bySignature.set(dinoboardCardSignature(entry), cardId);
    const [tier, bonus, points, cost] = entry;
    byDinoId.set(cardId, {
      id: `dinoboard-${cardId}`,
      tier,
      color: COLORS[bonus],
      points,
      cost: Object.fromEntries(COLORS.map((color, i) => [color, cost[i]]))
    });
  });
  return { bySignature, byDinoId };
}

const CARD_MAPS = buildCardMaps();

export function gemTableCardToDinoId(card) {
  if (!card) return -1;
  if (Number.isInteger(card.dinoboard_id)) return card.dinoboard_id;
  const signature = cardSignature(card.tier, card.color, Number(card.points) || 0, card.cost || {});
  const id = CARD_MAPS.bySignature.get(signature);
  if (id === undefined) throw new Error(`Cannot map Gem Table card to DinoBoard catalog: ${card.id || signature}`);
  return id;
}

export function dinoCardToGemTable(cardId) {
  if (!Number.isInteger(Number(cardId)) || Number(cardId) < 0) return null;
  const card = CARD_MAPS.byDinoId.get(Number(cardId));
  if (!card) throw new Error(`Unknown DinoBoard card id: ${cardId}`);
  return clone(card);
}

function nobleId(noble) {
  if (!noble) return -1;
  if (Number.isInteger(noble.dinoboard_id)) return noble.dinoboard_id;
  const requirements = noble.requirements || noble.cost || {};
  const signature = COLORS.map((color) => Number(requirements[color]) || 0).join(",");
  const index = DINOBOARD_NOBLES.findIndex((entry) => entry.join(",") === signature);
  if (index < 0) throw new Error(`Cannot map noble to DinoBoard catalog: ${noble.id || signature}`);
  return index;
}

function playerScore(player) {
  return Number(player.score) || (player.purchased || []).reduce((sum, card) => sum + (Number(card.points) || 0), 0) +
    (player.nobles || []).reduce((sum, noble) => sum + (Number(noble.points) || 0), 0);
}

export function encodeGemTableMoveAction(move) {
  const args = move.args || {};
  if (move.type === "buyMarket") {
    const marketId = marketIdFromArgs(args);
    const slotIndex = expandedSlotIndex(marketId, args.tier, firstDefined(args.market_index, args.index, 0));
    return marketId === MARKET_AREA_IDS.ORIENT ? ORIENT_BUY_OFFSET + slotIndex - 12 : slotIndex;
  }
  if (move.type === "reserveMarket") {
    const marketId = marketIdFromArgs(args);
    const slotIndex = expandedSlotIndex(marketId, args.tier, firstDefined(args.market_index, args.index, 0));
    return marketId === MARKET_AREA_IDS.ORIENT ? ORIENT_RESERVE_OFFSET + slotIndex - 12 : 12 + slotIndex;
  }
  if (move.type === "reserveDeck") {
    const marketId = marketIdFromArgs(args);
    return marketId === MARKET_AREA_IDS.ORIENT ? ORIENT_RESERVE_DECK_OFFSET + Number(args.tier - 1) : 24 + Number(args.tier - 1);
  }
  if (move.type === "buyReserved") return 27 + Number(firstDefined(args.reserved_index, args.index, 0));
  if (move.type === "orientFreeCard") {
    return ORIENT_FREE_CARD_OFFSET + expandedSlotIndex(marketIdFromArgs(args), args.tier, firstDefined(args.market_index, args.index, 0));
  }
  if (move.type === "orientCopyColor") {
    return ORIENT_COPY_COLOR_OFFSET + colorIndex(args.color);
  }
  if (move.type === "strongholdPlace") {
    return STRONGHOLD_PLACE_OFFSET + expandedSlotIndex(marketIdFromArgs(args), args.tier, firstDefined(args.market_index, args.index, 0));
  }
  if (move.type === "strongholdMoveSource") {
    return STRONGHOLD_MOVE_SOURCE_OFFSET + expandedSlotIndex(marketIdFromArgs(args), args.tier, firstDefined(args.market_index, args.index, 0));
  }
  if (move.type === "strongholdMoveTarget") {
    return STRONGHOLD_MOVE_TARGET_OFFSET + expandedSlotIndex(marketIdFromArgs(args), args.tier, firstDefined(args.market_index, args.index, 0));
  }
  if (move.type === "strongholdRemove") {
    return STRONGHOLD_REMOVE_OFFSET + expandedSlotIndex(marketIdFromArgs(args), args.tier, firstDefined(args.market_index, args.index, 0));
  }
  if (move.type === "strongholdConquestBuy") {
    return STRONGHOLD_CONQUEST_BUY_OFFSET + expandedSlotIndex(marketIdFromArgs(args), args.tier, firstDefined(args.market_index, args.index, 0));
  }
  if (move.type === "strongholdConquestSkip") return STRONGHOLD_CONQUEST_SKIP_ACTION;
  if (move.type === "chooseNoble") return 60 + Number(firstDefined(args.noble_slot, args.index, 0));
  if (move.type === "returnToken" || move.type === "discard") {
    const token = args.color || args.token;
    if (!Object.prototype.hasOwnProperty.call(TOKEN_INDEX, token)) throw new Error(`Unsupported return token: ${token}`);
    return 63 + TOKEN_INDEX[token];
  }
  if (move.type === "pass") return 69;
  if (move.type === "takeTokens") {
    const counts = countObject(args.colors || args.tokens || {});
    const colors = colorsFromCountObject(counts);
    if (colors.length === 3 && colors.every((color) => counts[color] === 1)) return 30 + comboIndex(THREE_COLOR_COMBOS, colors);
    if (colors.length === 2 && colors.every((color) => counts[color] === 1)) return 40 + comboIndex(TWO_COLOR_COMBOS, colors);
    if (colors.length === 1 && counts[colors[0]] === 1) return 50 + colorIndex(colors[0]);
    if (colors.length === 1 && counts[colors[0]] === 2) return 55 + colorIndex(colors[0]);
  }
  throw new Error(`Unsupported Gem Table move for DinoBoard action mapping: ${move.type}`);
}

export function decodeDinoAction(actionId, snapshot = null) {
  const id = Number(actionId);
  if (id >= 0 && id <= 11) {
    const tier = Math.floor(id / 4) + 1;
    return { type: "buyMarket", args: { tier, market_index: id % 4 } };
  }
  if (id >= 12 && id <= 23) {
    const offset = id - 12;
    return { type: "reserveMarket", args: { tier: Math.floor(offset / 4) + 1, market_index: offset % 4 } };
  }
  if (id >= 24 && id <= 26) return { type: "reserveDeck", args: { tier: id - 23 } };
  if (id >= 27 && id <= 29) return { type: "buyReserved", args: { reserved_index: id - 27 } };
  if (id >= 30 && id <= 39) return { type: "takeTokens", args: { colors: Object.fromEntries(THREE_COLOR_COMBOS[id - 30].map((color) => [color, 1])) } };
  if (id >= 40 && id <= 49) return { type: "takeTokens", args: { colors: Object.fromEntries(TWO_COLOR_COMBOS[id - 40].map((color) => [color, 1])) } };
  if (id >= 50 && id <= 54) return { type: "takeTokens", args: { colors: { [COLORS[id - 50]]: 1 } } };
  if (id >= 55 && id <= 59) return { type: "takeTokens", args: { colors: { [COLORS[id - 55]]: 2 } } };
  if (id >= 60 && id <= 62) return { type: "chooseNoble", args: { noble_slot: id - 60, noble_id: snapshot && snapshot.nobles ? snapshot.nobles[id - 60] : id - 60 } };
  if (id >= 63 && id <= 68) return { type: "returnToken", args: { color: ALL_TOKENS[id - 63] } };
  if (id === 69) return { type: "pass", args: {} };
  if (id >= ORIENT_BUY_OFFSET && id < ORIENT_RESERVE_OFFSET) {
    return { type: "buyMarket", args: expandedSlotRef(12 + id - ORIENT_BUY_OFFSET) };
  }
  if (id >= ORIENT_RESERVE_OFFSET && id < ORIENT_RESERVE_DECK_OFFSET) {
    return { type: "reserveMarket", args: expandedSlotRef(12 + id - ORIENT_RESERVE_OFFSET) };
  }
  if (id >= ORIENT_RESERVE_DECK_OFFSET && id < ORIENT_FREE_CARD_OFFSET) {
    return { type: "reserveDeck", args: { market_id: MARKET_AREA_IDS.ORIENT, tier: id - ORIENT_RESERVE_DECK_OFFSET + 1 } };
  }
  if (id >= ORIENT_FREE_CARD_OFFSET && id < ORIENT_COPY_COLOR_OFFSET) {
    return { type: "orientFreeCard", args: expandedSlotRef(id - ORIENT_FREE_CARD_OFFSET) };
  }
  if (id >= ORIENT_COPY_COLOR_OFFSET && id < STRONGHOLD_PLACE_OFFSET) {
    return { type: "orientCopyColor", args: { color: COLORS[id - ORIENT_COPY_COLOR_OFFSET] } };
  }
  if (id >= STRONGHOLD_PLACE_OFFSET && id < STRONGHOLD_MOVE_SOURCE_OFFSET) {
    return { type: "strongholdPlace", args: expandedSlotRef(id - STRONGHOLD_PLACE_OFFSET) };
  }
  if (id >= STRONGHOLD_MOVE_SOURCE_OFFSET && id < STRONGHOLD_MOVE_TARGET_OFFSET) {
    return { type: "strongholdMoveSource", args: expandedSlotRef(id - STRONGHOLD_MOVE_SOURCE_OFFSET) };
  }
  if (id >= STRONGHOLD_MOVE_TARGET_OFFSET && id < STRONGHOLD_REMOVE_OFFSET) {
    return { type: "strongholdMoveTarget", args: expandedSlotRef(id - STRONGHOLD_MOVE_TARGET_OFFSET) };
  }
  if (id >= STRONGHOLD_REMOVE_OFFSET && id < STRONGHOLD_CONQUEST_BUY_OFFSET) {
    return { type: "strongholdRemove", args: expandedSlotRef(id - STRONGHOLD_REMOVE_OFFSET) };
  }
  if (id >= STRONGHOLD_CONQUEST_BUY_OFFSET && id < STRONGHOLD_CONQUEST_SKIP_ACTION) {
    return { type: "strongholdConquestBuy", args: expandedSlotRef(id - STRONGHOLD_CONQUEST_BUY_OFFSET) };
  }
  if (id === STRONGHOLD_CONQUEST_SKIP_ACTION) return { type: "strongholdConquestSkip", args: {} };
  throw new Error(`Unsupported DinoBoard action id for Splendor 2P: ${actionId}`);
}

function reservedVisibleCardId(card) {
  if (!card) return -1;
  if (card.reserved_public === false || card.reserved_from === "deck") return -1;
  return gemTableCardToDinoId(card);
}

function buildSnapshotFields(state) {
  if (!state || state.schema !== GEMTABLE_SCHEMA) throw new Error(`Expected Gem Table state schema ${GEMTABLE_SCHEMA}.`);
  if (!Array.isArray(state.players) || state.players.length !== 2) throw new Error("DinoBoard bridge v1 supports Splendor 2P only.");

  const market = state.market || {};
  const players = state.players;
  return {
    current_player: Math.max(0, Number(state.current) || 0),
    first_player: 0,
    plies: Math.max(0, Number(state.next_move_id || 1) - 1),
    final_round_remaining: state.finalTurnsLeft === null || state.finalTurnsLeft === undefined ? -1 : Number(state.finalTurnsLeft),
    stage: state.awaitingDiscard ? 1 : state.awaitingNobleChoice ? 2 : 0,
    pending_returns: state.awaitingDiscard ? 1 : 0,
    pending_nobles_size: state.awaitingNobleChoice ? 1 : 0,
    pending_noble_slots: [0, 0, 0],
    winner: Number.isInteger(state.winner) ? state.winner : -1,
    terminal: !!state.gameOver,
    shared_victory: false,
    nobles_size: Math.min(3, (state.nobles || []).length),
    scores: players.map(playerScore),
    bank: tokenArray(state.bank || {}),
    player_points: players.map(playerScore),
    player_cards_count: players.map((player) => (player.purchased || []).length),
    player_nobles_count: players.map((player) => (player.nobles || []).length),
    reserved_size: players.map((player) => (player.reserved || []).length),
    tableau_size: [1, 2, 3].map((tier) => (market[tier] || []).filter(Boolean).length),
    deck_sizes: [1, 2, 3].map((tier) => (state.decks && state.decks[tier] || []).length),
    nobles: [0, 1, 2].map((index) => nobleId((state.nobles || [])[index])),
    player_gems: players.map((player) => tokenArray(player.tokens || {})),
    player_bonuses: players.map((player) => COLORS.map((color) => Number(player.bonuses && player.bonuses[color]) || 0)),
    tableau: [1, 2, 3].map((tier) => [0, 1, 2, 3].map((index) => gemTableCardToDinoId((market[tier] || [])[index]))),
    reserved_visible: players.map((player) => [0, 1, 2].map((index) => reservedVisibleCardId((player.reserved || [])[index]) >= 0 ? 1 : 0)),
    reserved: players.map((player) => [0, 1, 2].map((index) => gemTableCardToDinoId((player.reserved || [])[index])))
  };
}

const SCALAR_FIELDS = [
  "current_player", "first_player", "plies", "final_round_remaining", "stage",
  "pending_returns", "pending_nobles_size", "winner", "terminal",
  "shared_victory", "nobles_size"
];
const VECTOR_FIELDS = {
  pending_noble_slots: 3,
  scores: 2,
  bank: 6,
  player_points: 2,
  player_cards_count: 2,
  player_nobles_count: 2,
  reserved_size: 2,
  tableau_size: 3,
  deck_sizes: 3,
  nobles: 3
};
const MATRIX_FIELDS = {
  player_gems: [2, 6],
  player_bonuses: [2, 5],
  tableau: [3, 4],
  reserved_visible: [2, 3],
  reserved: [2, 3]
};

function visibleReservedSlice(fields, perspective) {
  const slice = [];
  for (let player = 0; player < 2; player += 1) {
    for (let slot = 0; slot < 3; slot += 1) {
      slice.push(player === perspective || fields.reserved_visible[player][slot] ? 1 : 0);
    }
  }
  return slice;
}

function addScalar(snapshot, name, value) {
  snapshot[name] = [[], value];
}

function addVector(snapshot, name, values) {
  snapshot[name] = [];
  values.forEach((value, index) => {
    snapshot[name].push([index], value);
  });
}

function addMatrix(snapshot, name, values, visibleSlice = null) {
  snapshot[name] = [];
  values.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      const flatIndex = rowIndex * row.length + colIndex;
      if (visibleSlice && !visibleSlice[flatIndex]) return;
      snapshot[name].push([rowIndex, colIndex], value);
    });
  });
}

function ones(length) {
  return Array.from({ length }, () => 1);
}

export function buildPublicSnapshot(state, perspective = 1) {
  const fields = buildSnapshotFields(state);
  const reservedViz = visibleReservedSlice(fields, perspective);
  const snapshot = {};
  SCALAR_FIELDS.forEach((name) => addScalar(snapshot, name, fields[name]));
  Object.keys(VECTOR_FIELDS).forEach((name) => addVector(snapshot, name, fields[name]));
  Object.keys(MATRIX_FIELDS).forEach((name) => {
    addMatrix(snapshot, name, fields[name], name === "reserved" ? reservedViz : null);
  });
  snapshot.__viz__ = {};
  SCALAR_FIELDS.forEach((name) => {
    snapshot.__viz__[name] = [1];
  });
  Object.entries(VECTOR_FIELDS).forEach(([name, length]) => {
    snapshot.__viz__[name] = ones(length);
  });
  Object.entries(MATRIX_FIELDS).forEach(([name, shape]) => {
    snapshot.__viz__[name] = name === "reserved" ? reservedViz : ones(shape[0] * shape[1]);
  });
  return snapshot;
}

function sourceState(value) {
  if (!value || typeof value !== "object") return value;
  return value.source_state || value;
}

function expansionBaseState(state) {
  if (!state || typeof state !== "object") return null;
  if (state.schema === GEMTABLE_SCHEMA) return state;
  const candidates = [
    state.base_state,
    state.baseState,
    state.gamedatas && state.gamedatas.source_state,
    state.gamedatas,
    state.source_state
  ];
  return candidates.map(sourceState).find((candidate) => candidate && candidate.schema === GEMTABLE_SCHEMA) || null;
}

function baseMarketAreasFromV1(state) {
  const market = state.market || {};
  return {
    base: {
      id: MARKET_AREA_IDS.BASE,
      expansion: null,
      tiers: Object.fromEntries([1, 2, 3].map((tier) => [
        tier,
        (market[tier] || []).map((card, index) => {
          if (!card) return null;
          return Object.assign({}, card, {
            slot: {
              area: MARKET_AREA_IDS.BASE,
              expansion: null,
              tier,
              index,
              slot_id: `${MARKET_AREA_IDS.BASE}:t${tier}:s${index}`,
              card_id: String(card.id || ""),
              legacy_args: { tier, market_index: index }
            },
            ability: null
          });
        })
      ]))
    }
  };
}

function marketAreasForExpansionSnapshot(state) {
  if (state && state.schema === GEMTABLE_EXPANSION_SCHEMA && state.market_areas) return state.market_areas;
  const baseState = expansionBaseState(state);
  if (baseState) return baseMarketAreasFromV1(baseState);
  throw new Error(`Expected Gem Table state schema ${GEMTABLE_SCHEMA} or ${GEMTABLE_EXPANSION_SCHEMA}.`);
}

function normalizedSlot(card, area, tier, index) {
  const existing = card && card.slot || {};
  const slotArea = existing.area || area || MARKET_AREA_IDS.BASE;
  const slotTier = toTier(firstDefined(existing.tier, tier));
  const slotIndex = toSlotIndex(firstDefined(existing.index, existing.slot, existing.position, index));
  return {
    area: slotArea,
    expansion: firstDefined(existing.expansion, slotArea === MARKET_AREA_IDS.ORIENT ? ORIENT_EXPANSION : null),
    tier: slotTier,
    index: slotIndex,
    slot_id: existing.slot_id || `${slotArea}:t${slotTier}:s${slotIndex}`,
    card_id: String(firstDefined(existing.card_id, card && (card.bga_id || card.id), "")),
    legacy_args: existing.legacy_args === undefined
      ? (slotArea === MARKET_AREA_IDS.BASE ? { tier: slotTier, market_index: slotIndex } : null)
      : existing.legacy_args
  };
}

function safeDinoCatalogId(card, slot) {
  if (!card || slot.area !== MARKET_AREA_IDS.BASE) return null;
  try {
    return gemTableCardToDinoId(card);
  } catch (_error) {
    return null;
  }
}

function cardWireMetadata(card, slot) {
  if (!card) return null;
  const ability = card.ability || card.ability_metadata || null;
  return {
    id: String(firstDefined(card.id, card.bga_id, slot.card_id, "")),
    source_card_id: String(firstDefined(card.bga_id, slot.card_id, card.id, "")),
    dinoboard_catalog_id: safeDinoCatalogId(card, slot),
    tier: slot.tier,
    color: String(card.color || ""),
    points: Math.max(0, Number(card.points) || 0),
    cost: countObject(card.cost || {}),
    ability
  };
}

function slotLegacyActionId(kind, slot) {
  if (slot.area !== MARKET_AREA_IDS.BASE) return null;
  if (slot.tier < 1 || slot.tier > 3 || slot.index < 0 || slot.index > 3) return null;
  const type = kind === "buy" ? "buyMarket" : "reserveMarket";
  return encodeGemTableMoveAction({ type, args: { tier: slot.tier, market_index: slot.index } });
}

function slotExpandedActionId(kind, slot) {
  if (slot.tier < 1 || slot.tier > 3) return null;
  const type = kind === "buy" ? "buyMarket" : "reserveMarket";
  try {
    return encodeGemTableMoveAction({
      type,
      args: { tier: slot.tier, market_index: slot.index, market_id: slot.area }
    });
  } catch (_error) {
    return null;
  }
}

function slotAction(kind, slot) {
  const legacyActionId = slotLegacyActionId(kind, slot);
  const actionId = slotExpandedActionId(kind, slot);
  const baseExecutable = Number.isInteger(legacyActionId);
  const executable = Number.isInteger(actionId);
  return {
    id: `${kind}:${slot.slot_id}`,
    kind,
    type: kind === "buy" ? "buy_market_slot" : "reserve_market_slot",
    action_id: actionId,
    target: {
      kind: "market_slot",
      slot_id: slot.slot_id,
      area: slot.area,
      tier: slot.tier,
      index: slot.index
    },
    status: expandedActionStatus(actionId),
    executable,
    legacy_action_id: legacyActionId,
    legacy_args: baseExecutable ? { tier: slot.tier, market_index: slot.index } : null
  };
}

function pendingAbility(card, slot) {
  const ability = card && (card.ability || card.ability_metadata);
  if (!ability) return null;
  return {
    id: `ability:${slot.slot_id}`,
    kind: "card_ability",
    slot_id: slot.slot_id,
    card_id: String(firstDefined(card.id, card.bga_id, slot.card_id, "")),
    ability_code: ability.code || "unknown_orient_ability",
    expansion: ability.expansion || slot.expansion,
    status: ability.support_status || "metadata_only",
    unsupported_reason: ability.unsupported_reason || null
  };
}

function expansionMarketSlots(state) {
  const areas = marketAreasForExpansionSnapshot(state);
  const slots = [];
  Object.keys(areas).sort().forEach((areaKey) => {
    const area = areas[areaKey] || {};
    const tiers = area.tiers || {};
    [1, 2, 3].forEach((tier) => {
      (tiers[tier] || tiers[String(tier)] || []).forEach((card, index) => {
        if (!card) return;
        const slot = normalizedSlot(card, area.id || areaKey, tier, index);
        const cardMetadata = cardWireMetadata(card, slot);
        const legal_actions = [slotAction("buy", slot), slotAction("reserve", slot)];
        slots.push({
          slot_id: slot.slot_id,
          area: slot.area,
          expansion: slot.expansion,
          tier: slot.tier,
          index: slot.index,
          card: cardMetadata,
          legal_actions,
          pending: [pendingAbility(card, slot)].filter(Boolean)
        });
      });
    });
  });
  return slots.sort((a, b) => a.slot_id.localeCompare(b.slot_id));
}

function moduleKeysForSnapshot(state, slots) {
  const modules = new Set(["base"]);
  slots.forEach((slot) => {
    if (slot.area === MARKET_AREA_IDS.ORIENT || slot.expansion === ORIENT_EXPANSION) modules.add("orient");
  });
  const active = state && state.expansion_status && Array.isArray(state.expansion_status.active)
    ? state.expansion_status.active
    : [];
  active.forEach((label) => {
    const key = String(label || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
    if (key && Object.prototype.hasOwnProperty.call(DINOBOARD_MODULE_MASK_BITS, key)) modules.add(key);
  });
  return Array.from(modules).sort((a, b) => DINOBOARD_MODULE_MASK_BITS[a] - DINOBOARD_MODULE_MASK_BITS[b]);
}

function moduleMask(modules) {
  return modules.reduce((mask, key) => mask | (DINOBOARD_MODULE_MASK_BITS[key] || 0), 0);
}

function activePlayerIndex(state) {
  const current = Number(state && state.current);
  if (Number.isInteger(current) && current >= 0) return current;
  const activeId = state && state.gamestate && state.gamestate.active_player;
  const players = state && state.players;
  if (Array.isArray(players) && activeId !== undefined && activeId !== null) {
    const index = players.findIndex((player) => String(player && player.id) === String(activeId));
    if (index >= 0) return index;
  }
  return 0;
}

function resolutionSlotAction(kind, type, offset, slot) {
  const actionId = offset + expandedSlotIndex(slot.area, slot.tier, slot.index);
  return {
    id: `${kind}:${slot.slot_id}`,
    kind,
    type,
    action_id: actionId,
    status: "expansion_v1_candidate",
    executable: true,
    target: {
      kind: "market_slot",
      slot_id: slot.slot_id,
      area: slot.area,
      tier: slot.tier,
      index: slot.index
    },
    legacy_action_id: null,
    legacy_args: null
  };
}

function orientCopyColorAction(color) {
  return {
    id: `orient_copy_color:${color}`,
    kind: "orient_copy_color",
    type: "orient_copy_color",
    action_id: ORIENT_COPY_COLOR_OFFSET + colorIndex(color),
    status: "expansion_v1_candidate",
    executable: true,
    target: { kind: "bonus_color", color },
    legacy_action_id: null,
    legacy_args: null
  };
}

function strongholdHolders(state, slotId) {
  const placements = state && state.strongholds && state.strongholds.placements || {};
  const raw = placements[slotId];
  return Array.isArray(raw) ? raw.map((holder) => Number(holder)).filter(Number.isInteger) : [];
}

function playerStrongholdSupplyForSnapshot(state, playerIndex) {
  const placements = state && state.strongholds && state.strongholds.placements || {};
  let onBoard = 0;
  Object.keys(placements).forEach((slotId) => {
    strongholdHolders(state, slotId).forEach((holder) => {
      if (holder === playerIndex) onBoard += 1;
    });
  });
  return Math.max(0, 3 - onBoard);
}

function canPlaceOrMoveStronghold(state, slotId, playerIndex) {
  const holders = strongholdHolders(state, slotId);
  if (holders.some((holder) => holder !== playerIndex)) return false;
  return holders.filter((holder) => holder === playerIndex).length < 3;
}

function canRemoveStronghold(state, slotId, playerIndex) {
  const holders = strongholdHolders(state, slotId);
  return holders.length === 1 && holders[0] !== playerIndex;
}

function strongholdConquestSlotEligible(state, slotId, playerIndex) {
  const holders = strongholdHolders(state, slotId);
  return holders.length === 3 && holders.every((holder) => holder === playerIndex);
}

function slotMatchesConquestTarget(slot, target) {
  if (!target) return false;
  const slotId = firstDefined(target.slot_id, target.slotId, "");
  if (slotId && String(slotId) === slot.slot_id) return true;
  const marketId = String(firstDefined(target.market_id, target.marketId, MARKET_AREA_IDS.BASE));
  return marketId === slot.area &&
    toTier(firstDefined(target.tier, 1)) === slot.tier &&
    toSlotIndex(firstDefined(target.market_index, target.index, 0)) === slot.index;
}

function expansionResolutionActions(state, marketSlots) {
  const slots = marketSlots || [];
  const actions = [];
  const playerIndex = activePlayerIndex(state);
  const orientAction = state && (state.awaitingOrientAction || state.awaiting && state.awaiting.orient_action);
  const orientTask = orientAction && Array.isArray(orientAction.queue) ? orientAction.queue[0] : null;
  if (orientTask && orientTask.type === "free_card") {
    slots
      .filter((slot) => slot.tier === toTier(orientTask.tier))
      .forEach((slot) => actions.push(resolutionSlotAction("orient_free_card", "orient_free_card", ORIENT_FREE_CARD_OFFSET, slot)));
  } else if (orientTask && orientTask.type === "copy_bonus") {
    const players = state && state.players || [];
    const purchased = players[playerIndex] && Array.isArray(players[playerIndex].purchased) ? players[playerIndex].purchased : [];
    const colors = new Set();
    purchased.forEach((card) => {
      if (!card || card.id === orientTask.card_id) return;
      const color = String(firstDefined(card.copied_color, card.color, ""));
      if (COLORS.includes(color)) colors.add(color);
    });
    Array.from(colors).sort((a, b) => COLORS.indexOf(a) - COLORS.indexOf(b)).forEach((color) => {
      actions.push(orientCopyColorAction(color));
    });
  }

  const strongholdAction = state && (state.awaitingStrongholdAction || state.awaiting && state.awaiting.stronghold_action);
  if (strongholdAction) {
    const selectedSource = String(firstDefined(strongholdAction.selected_source_slot_id, ""));
    if (selectedSource) {
      slots
        .filter((slot) => slot.slot_id !== selectedSource && canPlaceOrMoveStronghold(state, slot.slot_id, playerIndex))
        .forEach((slot) => actions.push(resolutionSlotAction("stronghold_move_target", "stronghold_move_target", STRONGHOLD_MOVE_TARGET_OFFSET, slot)));
    } else {
      if (playerStrongholdSupplyForSnapshot(state, playerIndex) > 0) {
        slots
          .filter((slot) => canPlaceOrMoveStronghold(state, slot.slot_id, playerIndex))
          .forEach((slot) => actions.push(resolutionSlotAction("stronghold_place", "stronghold_place", STRONGHOLD_PLACE_OFFSET, slot)));
      }
      slots
        .filter((slot) => strongholdHolders(state, slot.slot_id).includes(playerIndex))
        .forEach((slot) => actions.push(resolutionSlotAction("stronghold_move_source", "stronghold_move_source", STRONGHOLD_MOVE_SOURCE_OFFSET, slot)));
      slots
        .filter((slot) => canRemoveStronghold(state, slot.slot_id, playerIndex))
        .forEach((slot) => actions.push(resolutionSlotAction("stronghold_remove", "stronghold_remove", STRONGHOLD_REMOVE_OFFSET, slot)));
    }
  }

  const conquest = state && (state.awaitingStrongholdConquest || state.awaiting && state.awaiting.stronghold_conquest);
  if (conquest) {
    const targets = Array.isArray(conquest.targets) ? conquest.targets : [];
    slots
      .filter((slot) => targets.length ? targets.some((target) => slotMatchesConquestTarget(slot, target)) : strongholdConquestSlotEligible(state, slot.slot_id, playerIndex))
      .forEach((slot) => actions.push(resolutionSlotAction("stronghold_conquest_buy", "stronghold_conquest_buy", STRONGHOLD_CONQUEST_BUY_OFFSET, slot)));
    actions.push({
      id: "stronghold_conquest_skip",
      kind: "stronghold_conquest_skip",
      type: "stronghold_conquest_skip",
      action_id: STRONGHOLD_CONQUEST_SKIP_ACTION,
      status: "expansion_v1_candidate",
      executable: true,
      target: { kind: "none" },
      legacy_action_id: null,
      legacy_args: null
    });
  }

  return actions;
}

export function buildExpansionPublicSnapshot(state, perspective = 1) {
  const normalized = sourceState(state);
  const baseState = expansionBaseState(normalized);
  const market_slots = expansionMarketSlots(normalized);
  const modules = moduleKeysForSnapshot(normalized, market_slots);
  const resolution_actions = expansionResolutionActions(normalized, market_slots);
  return {
    schema: DINOBOARD_EXPANSION_PUBLIC_SNAPSHOT_SCHEMA,
    base_wire_schema: DINOBOARD_SCHEMA,
    source_schema: normalized && normalized.schema || "",
    perspective,
    module_mask: moduleMask(modules),
    active_modules: modules,
    module_bits: DINOBOARD_MODULE_MASK_BITS,
    action_pool: DINOBOARD_EXPANDED_ACTION_POOL,
    base_v1_public_snapshot: baseState ? buildPublicSnapshot(baseState, perspective) : null,
    market_slots,
    resolution_actions,
    legal_actions: market_slots.flatMap((slot) => slot.legal_actions).concat(resolution_actions),
    pending: market_slots.flatMap((slot) => slot.pending)
  };
}

function buildEvents(beforeState, afterState, move, aiSeat) {
  const events = [];
  const before = beforeState ? buildSnapshotFields(beforeState) : null;
  const after = afterState ? buildSnapshotFields(afterState) : null;
  if (before && after) {
    after.tableau.forEach((row, tier) => {
      row.forEach((cardId, slot) => {
        if (cardId !== before.tableau[tier][slot]) {
          events.push({ kind: "deck_flip", payload: { tier, slot, card_id: cardId } });
        }
      });
    });
  }

  const actorIndex = (beforeState && beforeState.players || []).findIndex((player) => String(player.id) === String(move.player_id));
  if (move.type === "reserveDeck" && actorIndex === aiSeat) {
    const reserved = afterState.players[actorIndex].reserved || [];
    const card = reserved[reserved.length - 1];
    events.push({
      kind: "self_reserve_deck",
      payload: { player: actorIndex, slot: reserved.length - 1, card_id: gemTableCardToDinoId(card) }
    });
  }
  if (move.type === "buyReserved" && actorIndex !== aiSeat) {
    const index = Number(firstDefined((move.args || {}).reserved_index, (move.args || {}).index, 0));
    const beforeCard = beforeState.players[actorIndex].reserved[index];
    if (beforeCard && (beforeCard.reserved_public === false || beforeCard.reserved_from === "deck")) {
      const card = (move.args || {}).card || beforeCard;
      events.push({
        kind: "opp_buy_reserved_reveal",
        payload: { player: actorIndex, slot: index, card_id: gemTableCardToDinoId(card) }
      });
    }
  }
  return events;
}

export function convertGemTableReplayToDinoBoard(replay, options = {}) {
  if (!replay || replay.schema !== GEMTABLE_SCHEMA || !replay.gamedatas) {
    throw new Error(`Expected Gem Table replay schema ${GEMTABLE_SCHEMA}.`);
  }
  const initialState = replay.gamedatas.source_state || replay.gamedatas;
  const aiSeat = Number.isInteger(options.aiSeat) ? options.aiSeat : 1;
  const observations = [];
  let beforeState = initialState;

  (replay.moves || []).forEach((move) => {
    const afterState = move.state_after && (move.state_after.source_state || move.state_after);
    if (!afterState) throw new Error(`Move ${move.move_id || "?"} is missing state_after.source_state.`);
    observations.push({
      move_id: move.move_id,
      actor: (beforeState.players || []).findIndex((player) => String(player.id) === String(move.player_id)),
      action_id: encodeGemTableMoveAction(move),
      events: buildEvents(beforeState, afterState, move, aiSeat),
      public_snapshot: buildPublicSnapshot(afterState, aiSeat)
    });
    beforeState = afterState;
  });

  return {
    schema: DINOBOARD_SCHEMA,
    game_id: "splendor_2p",
    ai_seat: aiSeat,
    initial_observation: {
      public_snapshot: buildPublicSnapshot(initialState, aiSeat),
      tracker_init: {}
    },
    observations
  };
}

function tryEncodeGemTableMoveAction(move) {
  try {
    return encodeGemTableMoveAction(move);
  } catch (_error) {
    return null;
  }
}

function actorIndexForMove(state, move) {
  const baseState = expansionBaseState(state);
  const players = baseState && baseState.players || state && state.players || [];
  return players.findIndex((player) => String(player.id) === String(move.player_id));
}

export function convertGemTableReplayToDinoBoardV2(replay, options = {}) {
  if (!replay || !replay.gamedatas) {
    throw new Error(`Expected Gem Table replay with gamedatas for ${DINOBOARD_EXPANSION_SCHEMA}.`);
  }
  const initialState = sourceState(replay.gamedatas.source_state || replay.gamedatas);
  const aiSeat = Number.isInteger(options.aiSeat) ? options.aiSeat : 1;
  const observations = [];
  let beforeState = initialState;

  (replay.moves || []).forEach((move) => {
    const afterState = move.state_after && sourceState(move.state_after.source_state || move.state_after);
    if (!afterState) throw new Error(`Move ${move.move_id || "?"} is missing state_after.source_state.`);
    const actionId = tryEncodeGemTableMoveAction(move);
    observations.push({
      move_id: move.move_id,
      actor: actorIndexForMove(beforeState, move),
      action_id: actionId,
      action: {
        type: move.type || "",
        args: clone(move.args || {}),
        status: expandedActionStatus(actionId)
      },
      public_snapshot: buildExpansionPublicSnapshot(afterState, aiSeat)
    });
    beforeState = afterState;
  });

  return {
    schema: DINOBOARD_EXPANSION_SCHEMA,
    base_wire_schema: DINOBOARD_SCHEMA,
    game_id: "splendor",
    ai_seat: aiSeat,
    initial_observation: {
      public_snapshot: buildExpansionPublicSnapshot(initialState, aiSeat),
      tracker_init: {}
    },
    observations
  };
}

export function convertDinoBoardReplayToGemTable(payload) {
  if (!payload || !Array.isArray(payload.frames)) {
    throw new Error("DinoBoard -> Gem Table conversion requires framed replay input with `frames`; action_history alone is not enough.");
  }
  const moves = [];
  const first = payload.frames[0];
  if (!first || !first.public_snapshot) throw new Error("DinoBoard framed replay must include an initial public_snapshot.");
  for (let index = 1; index < payload.frames.length; index += 1) {
    const frame = payload.frames[index];
    const decoded = decodeDinoAction(frame.action_id, frame.public_snapshot);
    moves.push({
      move_id: frame.move_id || index,
      type: decoded.type,
      player_id: String(firstDefined(frame.actor, "")),
      args: decoded.args,
      notification: { type: decoded.type, log: "", args: decoded.args },
      state_after: {
        schema: GEMTABLE_SCHEMA,
        source_state: {
          schema: GEMTABLE_SCHEMA,
          dinoboard_public_snapshot: clone(frame.public_snapshot)
        }
      }
    });
  }
  return {
    schema: GEMTABLE_SCHEMA,
    next_move_id: moves.length + 1,
    gamedatas: {
      schema: GEMTABLE_SCHEMA,
      source_state: {
        schema: GEMTABLE_SCHEMA,
        dinoboard_public_snapshot: clone(first.public_snapshot)
      }
    },
    moves,
    source: "DinoBoard",
    source_schema: payload.schema || "dinoboard-framed-replay"
  };
}

export {
  DINOBOARD_EXPANDED_ACTION_POOL,
  DINOBOARD_EXPANDED_ACTION_POOL_ENCODING,
  DINOBOARD_EXPANDED_ACTION_RANGES,
  DINOBOARD_EXPANDED_ACTION_SPACE,
  DINOBOARD_EXPANSION_PUBLIC_SNAPSHOT_SCHEMA,
  DINOBOARD_EXPANSION_SCHEMA,
  DINOBOARD_MODULE_MASK_BITS,
  DINOBOARD_SCHEMA,
  GEMTABLE_SCHEMA,
  COLORS,
  ALL_TOKENS
};
