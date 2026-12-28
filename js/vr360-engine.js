function a0_0x4940() {
  return "";
}
const a0_0x5df3f = a0_0x4940;
import * as _0x21fbf from "three";
import { SVGLoader as _0x148d76 } from "three/addons/loaders/SVGLoader.js";
import { GLTFLoader as _0x49b0f8 } from "three/addons/loaders/GLTFLoader.js";
import * as _0x4a4900 from "three";
import { SVGLoader as _0x39d794 } from "three/addons/loaders/SVGLoader.js";
var Dn = { qtopia: { key: "qtopia", wall: "#faf6ee", wallCap: "#343b46", baseboard: "#e6decb", livingFloor: "#f2ece2", bedFloor: "#dcc098", bedFloorStyle: "oak", bathFloor: "#e7e4de", deckFloor: "#c9aa82", duvet: "#4a6e40", duvetAlt: "#47607e", sheet: "#fcfbf8", pillow: "#ffffff", pillowAccent: "#c96426", sofa: "#dfd6c5", sofaPillow: "#c96426", accentChair: "#c96426", rug: "#e7dfd0", rugBorder: "#b8a890", wood: "#c8a071", woodDark: "#8b613a", cabinet: "#f0eae0", marble: "#f7f3eb", mullion: "#2c3440", plantDark: "#347030", plantLight: "#58a048", tub: "#ffffff", metal: "#9ca3af", lampGlow: "#ffe5a8", bedRugShape: "rect", bedHasRug: !1 }, alora: { key: "alora", wall: "#faf6ef", wallCap: "#333a44", baseboard: "#e7ded0", livingFloor: "#efe8db", bedFloor: "#d9be97", bedFloorStyle: "oak", bathFloor: "#e5dfd6", deckFloor: "#c5a073", duvet: "#dcd0bc", duvetAlt: "#d3c2a8", sheet: "#faf8f4", pillow: "#ffffff", pillowAccent: "#b87644", sofa: "#ebe2d4", sofaPillow: "#b87644", accentChair: "#cbb89e", rug: "#dcd1bf", rugBorder: "#b4a38a", wood: "#c8a379", woodDark: "#7e5a3b", cabinet: "#f0e8dc", marble: "#f8f4ec", mullion: "#3a3936", plantDark: "#346f32", plantLight: "#599f4a", tub: "#ffffff", metal: "#b89a70", lampGlow: "#ffe4a2", bedRugShape: "rect", bedHasRug: !0 }, monrei: { key: "monrei", wall: "#f9f6f0", wallCap: "#2c3441", baseboard: "#e4ded3", livingFloor: "#f1ede5", bedFloor: "#d5b486", bedFloorStyle: "oak", bathFloor: "#e5e7ea", deckFloor: "#bf9f78", duvet: "#32588d", duvetAlt: "#2d4f80", sheet: "#ffffff", pillow: "#ffffff", pillowAccent: "#4e79b2", sofa: "#305487", sofaPillow: "#dbd0be", accentChair: "#3b6298", rug: "#4b75a8", rugBorder: "#2a4a75", wood: "#c99f6e", woodDark: "#7c4b28", cabinet: "#f1ede5", marble: "#f7f5ef", mullion: "#2a303a", plantDark: "#2d6f2a", plantLight: "#57a446", tub: "#ffffff", metal: "#94a3b8", lampGlow: "#ffe8b4", bedRugShape: "rect", bedHasRug: !0 }, lusso: { key: "lusso", wall: "#f8f3ec", wallCap: "#7b1e24", baseboard: "#dfd5c8", livingFloor: "#f0ebe1", bedFloor: "#9d724c", bedFloorStyle: "herringbone", bathFloor: "#e6e2dc", deckFloor: "#c9bfb3", duvet: "#6d2228", duvetAlt: "#7a2a31", sheet: "#faf8f5", pillow: "#ffffff", pillowAccent: "#c8a464", sofa: "#74272d", sofaPillow: "#c8a464", accentChair: "#8a373d", rug: "#ddd2c0", rugBorder: "#b8a382", wood: "#9d714b", woodDark: "#623e26", cabinet: "#f0ebe2", marble: "#f7f3eb", mullion: "#4a3428", plantDark: "#396b37", plantLight: "#5a944f", tub: "#ffffff", metal: "#c6a468", lampGlow: "#ffe29e", bedRugShape: "round", bedHasRug: !0 }, orbis: { key: "orbis", wall: "#faf7f2", wallCap: "#1e293b", baseboard: "#e5dfd5", livingFloor: "#f4f1ea", bedFloor: "#b8946e", bedFloorStyle: "herringbone", bathFloor: "#e8e6e1", deckFloor: "#cbbca8", duvet: "#1e3a5f", duvetAlt: "#2c4c74", sheet: "#ffffff", pillow: "#ffffff", pillowAccent: "#d4a44c", sofa: "#243b55", sofaPillow: "#d4a44c", accentChair: "#8b6b43", rug: "#e4dcd0", rugBorder: "#c2a87c", wood: "#9c734b", woodDark: "#5c4028", cabinet: "#f2ede4", marble: "#f9f6f0", mullion: "#3b3129", plantDark: "#2f6834", plantLight: "#549650", tub: "#ffffff", metal: "#c8a258", lampGlow: "#ffe6a8", bedRugShape: "round", bedHasRug: !0 } };
function Io(_0x4f0097 = "", _0x5038c2 = "") {
  const _0x5baf50 = a0_0x5df3f;
  let _0x544800 = "".concat(_0x4f0097, " ").concat(_0x5038c2).toLowerCase();
  return _0x544800.includes("orbis") || _0x544800.includes("metronas") || _0x544800.includes("lusso") ? "lusso" : _0x544800.includes("monrei") ? "monrei" : _0x544800.includes("alora") ? "alora" : "qtopia";
}
function qo(_0x4dd628) {
  const _0x1a67b1 = a0_0x5df3f;
  return _0x4dd628 === "left" ? "right" : _0x4dd628 === "right" ? "left" : _0x4dd628;
}
function Qe(_0x991497) {
  const _0x3d3214 = a0_0x5df3f;
  return { ..._0x991497, zones: (_0x991497.zones || []).map((_0x3231d0) => ({ ..._0x3231d0, x0: 1 - _0x3231d0.x1, x1: 1 - _0x3231d0.x0 })), walls: (_0x991497.walls || []).map((_0x38723a) => ({ ..._0x38723a, x0: 1 - _0x38723a.x0, x1: 1 - _0x38723a.x1, doorPos: typeof _0x38723a.doorPos == "number" && Math.abs(_0x38723a.y1 - _0x38723a.y0) < 0.01 ? 1 - _0x38723a.doorPos : _0x38723a.doorPos })), glassWalls: (_0x991497.glassWalls || []).map((_0x593a67) => [1 - _0x593a67[2], _0x593a67[1], 1 - _0x593a67[0], _0x593a67[3]]), items: (_0x991497.items || []).map((_0xdb6b38) => ({ ..._0xdb6b38, x0: 1 - _0xdb6b38.x1, x1: 1 - _0xdb6b38.x0, dir: qo(_0xdb6b38.dir) })), labels: (_0x991497.labels || []).map((_0x7a7cc5) => ({ ..._0x7a7cc5, x: 1 - _0x7a7cc5.x })) };
}
function In({ slug: _0x359ae6, unit: _0x2d5a36, spec: _0x38e4ae, W: _0x47e2bc, D: _0x1824d5, flankSide: _0x56eea3 = null, notchCorner: _0x5cd666 = null }) {
  const _0x5550bf = a0_0x5df3f;
  let _0x587650 = Io(_0x359ae6, _0x2d5a36?.layoutImg || ""), _0x7514bd = Dn[_0x587650] || Dn.qtopia, _0x517a11 = String(_0x2d5a36?.layoutImg || "").toLowerCase(), _0x408805 = String(_0x2d5a36?.code || "").trim(), _0x3797fd = _0x47e2bc >= _0x1824d5 * 0.92, _0x138f94 = Math.max(0.82, Math.min(0.89, 1 - Math.max(0.95, Math.min(1.45, _0x1824d5 * 0.145)) / Math.max(2.5, _0x1824d5))), _0x3621f4 = null, _0x4be007 = null;
  if (_0x38e4ae.isStudio || _0x38e4ae.beds === 0) return _0x587650 === "qtopia" ? _0x4be007 = { id: "qtopia_studio", balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0, y0: 0.5, x1: 1, y1: _0x138f94 }, { mat: "floorBath", x0: 0, y0: 0, x1: 0.51, y1: 0.5 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0, y0: 0.5, x1: 0.51, y1: 0.5 }, { x0: 0.51, y0: 0, x1: 0.51, y1: 0.5, doorPos: 0.78, doorW: 0.74 }], glassWalls: [[0.02, _0x138f94, 0.98, _0x138f94]], items: [{ type: "bed", x0: 0.04, y0: 0.55, x1: 0.64, y1: 0.83, dir: "left", nightstands: !0 }, { type: "accentChair", x0: 0.73, y0: 0.71, x1: 0.95, y1: 0.83, dir: "left" }, { type: "tvWall", x0: 0.84, y0: 0.55, x1: 0.96, y1: 0.7, dir: "left" }, { type: "ovalTub", x0: 0.06, y0: 0.24, x1: 0.43, y1: 0.47, dir: "v" }, { type: "toilet", x0: 0.06, y0: 0.12, x1: 0.34, y1: 0.22, dir: "left" }, { type: "vanity", x0: 0.06, y0: 0.02, x1: 0.45, y1: 0.11, dir: "bottom" }, { type: "studyDesk", x0: 0.62, y0: 0.38, x1: 0.96, y1: 0.49, dir: "top", stools: !0 }, { type: "kitchen", x0: 0.72, y0: 0.04, x1: 0.97, y1: 0.36, dir: "right" }, { type: "plant", x0: 0.1, y0: _0x138f94 + 0.02, x1: 0.36, y1: 0.98, size: "lg" }], labels: [{ text: "P.Ngủ Studio", x: 0.42, y: 0.69 }, { text: "Phòng Tắm", x: 0.26, y: 0.28 }, { text: "Bếp", x: 0.82, y: 0.22 }, { text: "Ban Công", x: 0.55, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] } : _0x587650 === "alora" ? (_0x3621f4 = { pillowAccent: "#2d4566", sofaPillow: "#b86934", duvet: "#ebe4d8" }, _0x4be007 = { id: "alora_studio", balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0, y0: 0.56, x1: 1, y1: _0x138f94 }, { mat: "floorBath", x0: 0, y0: 0, x1: 0.46, y1: 0.34 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0, y0: 0.34, x1: 0.46, y1: 0.34 }, { x0: 0.46, y0: 0, x1: 0.46, y1: 0.34, doorPos: 0.65, doorW: 0.72 }], glassWalls: [[0.02, _0x138f94, 0.98, _0x138f94]], items: [{ type: "bed", x0: 0.05, y0: 0.6, x1: 0.66, y1: 0.84, dir: "left", nightstands: !0, dualPillow: "#b86934" }, { type: "sofa", x0: 0.04, y0: 0.36, x1: 0.3, y1: 0.54, dir: "left", compact: !0 }, { type: "coffeeTable", x0: 0.38, y0: 0.4, x1: 0.6, y1: 0.52, round: !0 }, { type: "tvWall", x0: 0.84, y0: 0.38, x1: 0.96, y1: 0.56, dir: "left" }, { type: "shower", x0: 0.04, y0: 0.16, x1: 0.24, y1: 0.32, dir: "left" }, { type: "toilet", x0: 0.05, y0: 0.03, x1: 0.24, y1: 0.14, dir: "left" }, { type: "vanity", x0: 0.26, y0: 0.03, x1: 0.43, y1: 0.15, dir: "bottom" }, { type: "kitchen", x0: 0.62, y0: 0.03, x1: 0.96, y1: 0.25, dir: "right" }, { type: "diningRound", x0: 0.52, y0: 0.24, x1: 0.78, y1: 0.36, seats: 2 }, { type: "plant", x0: 0.08, y0: _0x138f94 + 0.02, x1: 0.28, y1: 0.97, size: "md" }, { type: "balcLounger", x0: 0.42, y0: _0x138f94 + 0.02, x1: 0.84, y1: 0.96, dir: "left" }], labels: [{ text: "Ngủ · Nghỉ Dưỡng", x: 0.44, y: 0.72 }, { text: "Sofa Tiếp Khách", x: 0.38, y: 0.46 }, { text: "WC", x: 0.22, y: 0.18 }, { text: "Bếp", x: 0.78, y: 0.16 }, { text: "Ban Công", x: 0.52, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] }) : _0x4be007 = { id: "monrei_studio", balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0, y0: 0.54, x1: 1, y1: _0x138f94 }, { mat: "floorBath", x0: 0, y0: 0, x1: 0.45, y1: 0.34 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0, y0: 0.34, x1: 0.45, y1: 0.34 }, { x0: 0.45, y0: 0, x1: 0.45, y1: 0.34, doorPos: 0.62, doorW: 0.72 }], glassWalls: [[0.02, _0x138f94, 0.98, _0x138f94]], items: [{ type: "bed", x0: 0.05, y0: 0.58, x1: 0.66, y1: 0.84, dir: "left", nightstands: !0 }, { type: "sofa", x0: 0.04, y0: 0.36, x1: 0.3, y1: 0.53, dir: "left", compact: !0 }, { type: "coffeeTable", x0: 0.38, y0: 0.39, x1: 0.6, y1: 0.51, round: !0 }, { type: "tvWall", x0: 0.84, y0: 0.38, x1: 0.96, y1: 0.56, dir: "left" }, { type: "shower", x0: 0.04, y0: 0.16, x1: 0.24, y1: 0.32, dir: "left" }, { type: "toilet", x0: 0.05, y0: 0.03, x1: 0.23, y1: 0.14, dir: "left" }, { type: "vanity", x0: 0.25, y0: 0.03, x1: 0.42, y1: 0.14, dir: "bottom" }, { type: "wardrobe", x0: 0.48, y0: 0.24, x1: 0.68, y1: 0.34, dir: "top" }, { type: "kitchen", x0: 0.68, y0: 0.03, x1: 0.96, y1: 0.28, dir: "right" }, { type: "diningRound", x0: 0.48, y0: 0.05, x1: 0.66, y1: 0.2, seats: 2 }, { type: "planterStrip", x0: 0.06, y0: _0x138f94 + 0.07, x1: 0.94, y1: 0.98 }], labels: [{ text: "P.Ngủ Studio", x: 0.44, y: 0.71 }, { text: "Khách", x: 0.42, y: 0.44 }, { text: "WC", x: 0.22, y: 0.18 }, { text: "Bếp", x: 0.8, y: 0.16 }, { text: "Ban Công Xanh", x: 0.5, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] }, { theme: { ..._0x7514bd, ..._0x3621f4 || {} }, bp: _0x4be007 };
  if (_0x38e4ae.beds === 1) {
    if (_0x587650 === "qtopia") _0x408805 === "25" || _0x5cd666 === "br" || _0x5cd666 === "bl" ? (_0x4be007 = { id: "qtopia_q7_1pn", balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0.48, y0: 0.36, x1: 1, y1: _0x138f94 }, { mat: "floorBath", x0: 0.24, y0: 0, x1: 0.56, y1: 0.36 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0.48, y0: 0.36, x1: 0.48, y1: _0x138f94, doorPos: 0.22, doorW: 0.82 }, { x0: 0.48, y0: 0.36, x1: 1, y1: 0.36 }, { x0: 0.24, y0: 0, x1: 0.24, y1: 0.36, doorPos: 0.68, doorW: 0.72 }, { x0: 0.24, y0: 0.36, x1: 0.56, y1: 0.36 }, { x0: 0.56, y0: 0, x1: 0.56, y1: 0.36 }], glassWalls: [[0.02, _0x138f94, 0.47, _0x138f94], [0.49, _0x138f94, 0.98, _0x138f94]], items: [{ type: "sofa", x0: 0.03, y0: 0.56, x1: 0.22, y1: 0.83, dir: "left" }, { type: "coffeeTable", x0: 0.24, y0: 0.64, x1: 0.36, y1: 0.77, round: !0 }, { type: "tvWall", x0: 0.41, y0: 0.6, x1: 0.47, y1: 0.8, dir: "left" }, { type: "diningRound", x0: 0.08, y0: 0.39, x1: 0.38, y1: 0.53, seats: 2 }, { type: "kitchen", x0: 0.02, y0: 0.04, x1: 0.22, y1: 0.36, dir: "left" }, { type: "ovalTub", x0: 0.27, y0: 0.14, x1: 0.53, y1: 0.34, dir: "v" }, { type: "toilet", x0: 0.27, y0: 0.02, x1: 0.4, y1: 0.12, dir: "bottom" }, { type: "vanity", x0: 0.42, y0: 0.02, x1: 0.54, y1: 0.12, dir: "bottom" }, { type: "bed", x0: 0.56, y0: 0.48, x1: 0.96, y1: 0.82, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.54, y0: 0.38, x1: 0.94, y1: 0.45, dir: "bottom" }, { type: "plant", x0: 0.08, y0: _0x138f94 + 0.02, x1: 0.24, y1: 0.97, size: "md" }, { type: "plant", x0: 0.74, y0: _0x138f94 + 0.02, x1: 0.92, y1: 0.97, size: "md" }], labels: [{ text: "P.Khách", x: 0.24, y: 0.68 }, { text: "P.Ngủ Master", x: 0.74, y: 0.62 }, { text: "Phòng Tắm", x: 0.4, y: 0.18 }, { text: "Bếp", x: 0.12, y: 0.2 }, { text: "Ban Công", x: 0.5, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] }, _0x5cd666 === "bl" && (_0x4be007 = Qe(_0x4be007))) : (_0x4be007 = { id: "qtopia_1pn", balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0, y0: 0.24, x1: 0.62, y1: 0.56 }, { mat: "floorBath", x0: 0, y0: 0, x1: 0.62, y1: 0.24 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0, y0: 0.56, x1: 0.62, y1: 0.56 }, { x0: 0.62, y0: 0.24, x1: 0.62, y1: 0.56, doorPos: 0.25, doorW: 0.84 }, { x0: 0, y0: 0.24, x1: 0.62, y1: 0.24 }, { x0: 0.62, y0: 0, x1: 0.62, y1: 0.24, doorPos: 0.52, doorW: 0.74 }], glassWalls: [[0.02, _0x138f94, 0.98, _0x138f94]], items: [{ type: "sofa", x0: 0.06, y0: 0.61, x1: 0.3, y1: 0.83, dir: "left" }, { type: "coffeeTable", x0: 0.38, y0: 0.66, x1: 0.58, y1: 0.78, round: !0 }, { type: "accentChair", x0: 0.72, y0: 0.73, x1: 0.9, y1: 0.84, dir: "left" }, { type: "tvWall", x0: 0.86, y0: 0.59, x1: 0.97, y1: 0.74, dir: "left" }, { type: "bed", x0: 0.04, y0: 0.27, x1: 0.48, y1: 0.49, dir: "left", nightstands: !0 }, { type: "wardrobe", x0: 0.14, y0: 0.49, x1: 0.56, y1: 0.55, dir: "top" }, { type: "ovalTub", x0: 0.05, y0: 0.03, x1: 0.26, y1: 0.22, dir: "v" }, { type: "toilet", x0: 0.32, y0: 0.03, x1: 0.45, y1: 0.15, dir: "bottom" }, { type: "vanity", x0: 0.46, y0: 0.03, x1: 0.6, y1: 0.15, dir: "bottom" }, { type: "diningRound", x0: 0.68, y0: 0.42, x1: 0.94, y1: 0.56, seats: 2 }, { type: "kitchen", x0: 0.76, y0: 0.05, x1: 0.97, y1: 0.38, dir: "right" }, { type: "plant", x0: 0.1, y0: _0x138f94 + 0.02, x1: 0.28, y1: 0.97, size: "md" }, { type: "plant", x0: 0.74, y0: _0x138f94 + 0.02, x1: 0.92, y1: 0.97, size: "lg" }], labels: [{ text: "P.Khách", x: 0.5, y: 0.72 }, { text: "P.Ngủ Master", x: 0.32, y: 0.4 }, { text: "Phòng Tắm", x: 0.3, y: 0.12 }, { text: "Bếp · Ăn", x: 0.82, y: 0.28 }, { text: "Ban Công", x: 0.5, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] }, (_0x56eea3 === "right" || _0x5cd666 === "tr") && (_0x4be007 = Qe(_0x4be007)));
    else if (_0x587650 === "lusso") {
      let _0x47d08c = _0x38e4ae.hasStudy || _0x517a11.includes("1pn_plus");
      _0x4be007 = { id: _0x47d08c ? "lusso_1pn_plus" : "lusso_1pn", balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0.5, y0: 0.34, x1: 1, y1: _0x138f94 }, { mat: "floorBath", x0: 0.5, y0: 0, x1: 1, y1: 0.34 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0.5, y0: 0, x1: 0.5, y1: 0.34, doorPos: 0.52, doorW: 0.76 }, { x0: 0.5, y0: 0.34, x1: 0.5, y1: _0x138f94, doorPos: 0.22, doorW: 0.86 }, { x0: 0.5, y0: 0.34, x1: 1, y1: 0.34 }, ..._0x47d08c ? [{ x0: 0, y0: 0.38, x1: 0.36, y1: 0.38 }] : []], glassWalls: [[0.02, _0x138f94, 0.49, _0x138f94], [0.51, _0x138f94, 0.98, _0x138f94]], items: [{ type: "sofa", x0: 0.04, y0: 0.56, x1: 0.24, y1: 0.82, dir: "left" }, { type: "coffeeTable", x0: 0.26, y0: 0.62, x1: 0.38, y1: 0.76, round: !0 }, { type: "tvWall", x0: 0.42, y0: 0.58, x1: 0.49, y1: 0.78, dir: "left" }, ..._0x47d08c ? [{ type: "studyDesk", x0: 0.04, y0: 0.4, x1: 0.34, y1: 0.52, dir: "bottom" }, { type: "diningRect", x0: 0.06, y0: 0.22, x1: 0.38, y1: 0.35, seats: 4 }, { type: "kitchen", x0: 0.04, y0: 0.03, x1: 0.44, y1: 0.17, dir: "bottom" }] : [{ type: "diningRound", x0: 0.1, y0: 0.3, x1: 0.4, y1: 0.48, seats: 4 }, { type: "kitchen", x0: 0.04, y0: 0.04, x1: 0.45, y1: 0.22, dir: "bottom" }], { type: "bed", x0: 0.58, y0: 0.48, x1: 0.96, y1: 0.81, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.54, y0: 0.36, x1: 0.94, y1: 0.44, dir: "bottom" }, { type: "shower", x0: 0.76, y0: 0.16, x1: 0.97, y1: 0.32, dir: "right" }, { type: "vanity", x0: 0.54, y0: 0.03, x1: 0.74, y1: 0.15, dir: "bottom" }, { type: "toilet", x0: 0.77, y0: 0.03, x1: 0.95, y1: 0.14, dir: "right" }, { type: "plant", x0: 0.06, y0: _0x138f94 + 0.02, x1: 0.22, y1: 0.97, size: "md" }, { type: "balcBistro", x0: 0.28, y0: _0x138f94 + 0.02, x1: 0.5, y1: 0.96 }], labels: [{ text: "P.Khách", x: 0.25, y: 0.69 }, ..._0x47d08c ? [{ text: "Khu +1 · Làm Việc", x: 0.2, y: 0.46 }] : [], { text: "Bếp · Ăn", x: 0.24, y: 0.18 }, { text: "P.Ngủ Master", x: 0.75, y: 0.62 }, { text: "WC", x: 0.75, y: 0.17 }, { text: "Ban Công", x: 0.3, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] };
    } else _0x4be007 = { id: "".concat(_0x587650, "_1pn"), balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0.5, y0: 0.34, x1: 1, y1: _0x138f94 }, { mat: "floorBath", x0: 0.5, y0: 0, x1: 1, y1: 0.34 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0.5, y0: 0, x1: 0.5, y1: 0.34, doorPos: 0.52, doorW: 0.76 }, { x0: 0.5, y0: 0.34, x1: 0.5, y1: _0x138f94, doorPos: 0.22, doorW: 0.86 }, { x0: 0.5, y0: 0.34, x1: 1, y1: 0.34 }], glassWalls: [[0.02, _0x138f94, 0.49, _0x138f94], [0.51, _0x138f94, 0.98, _0x138f94]], items: [{ type: "sofa", x0: 0.04, y0: 0.54, x1: 0.24, y1: 0.82, dir: "left" }, { type: "coffeeTable", x0: 0.27, y0: 0.62, x1: 0.4, y1: 0.76, round: !0 }, { type: "tvWall", x0: 0.43, y0: 0.58, x1: 0.49, y1: 0.78, dir: "left" }, { type: "diningRound", x0: 0.12, y0: 0.28, x1: 0.4, y1: 0.48, seats: 4 }, { type: "kitchen", x0: 0.04, y0: 0.03, x1: 0.45, y1: 0.2, dir: "bottom" }, { type: "bed", x0: 0.58, y0: 0.48, x1: 0.96, y1: 0.82, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.54, y0: 0.36, x1: 0.94, y1: 0.44, dir: "bottom" }, { type: "ovalTub", x0: 0.72, y0: 0.14, x1: 0.96, y1: 0.32, dir: "h" }, { type: "vanity", x0: 0.54, y0: 0.03, x1: 0.74, y1: 0.14, dir: "bottom" }, { type: "toilet", x0: 0.78, y0: 0.03, x1: 0.95, y1: 0.13, dir: "right" }, { type: "plant", x0: 0.04, y0: _0x138f94 + 0.02, x1: 0.18, y1: 0.97, size: "md" }, { type: "balcLounger", x0: 0.22, y0: _0x138f94 + 0.02, x1: 0.48, y1: 0.96, dir: "left" }, { type: "balcLounger", x0: 0.52, y0: _0x138f94 + 0.02, x1: 0.78, y1: 0.96, dir: "left" }, { type: "plant", x0: 0.82, y0: _0x138f94 + 0.02, x1: 0.96, y1: 0.97, size: "md" }], labels: [{ text: "P.Khách", x: 0.25, y: 0.68 }, { text: "Bếp · Ăn", x: 0.25, y: 0.22 }, { text: "P.Ngủ Master", x: 0.75, y: 0.62 }, { text: "Phòng Tắm", x: 0.75, y: 0.17 }, { text: "Ban Công", x: 0.5, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] };
    return { theme: { ..._0x7514bd, ..._0x3621f4 || {} }, bp: _0x4be007 };
  }
  if (_0x38e4ae.beds === 2) {
    let _0x38add6 = _0x38e4ae.baths >= 2;
    if (_0x587650 === "qtopia") _0x4be007 = { id: "qtopia_2pn", balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0.44, y0: 0.56, x1: 1, y1: _0x138f94 }, { mat: "floorBath", x0: 0.42, y0: 0.42, x1: 0.58, y1: 0.56 }, { mat: "floorBath", x0: 0.58, y0: 0.34, x1: 1, y1: 0.56 }, { mat: "floorBed", x0: 0.54, y0: 0, x1: 1, y1: 0.34 }, { mat: "floorBath", x0: 0.36, y0: 0, x1: 0.54, y1: 0.28 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0.44, y0: 0.56, x1: 0.44, y1: _0x138f94, doorPos: 0.16, doorW: 0.82 }, { x0: 0.44, y0: 0.56, x1: 1, y1: 0.56 }, { x0: 0.42, y0: 0.42, x1: 0.42, y1: 0.56, doorPos: 0.5, doorW: 0.7 }, { x0: 0.42, y0: 0.42, x1: 0.58, y1: 0.42 }, { x0: 0.58, y0: 0.42, x1: 0.58, y1: 0.56 }, { x0: 0.36, y0: 0, x1: 0.36, y1: 0.28, doorPos: 0.65, doorW: 0.7 }, { x0: 0.36, y0: 0.28, x1: 0.54, y1: 0.28 }, { x0: 0.54, y0: 0, x1: 0.54, y1: 0.28 }], glassWalls: [[0.02, _0x138f94, 0.43, _0x138f94], [0.45, _0x138f94, 0.96, _0x138f94]], items: [{ type: "sofa", x0: 0.03, y0: 0.58, x1: 0.19, y1: 0.84, dir: "left" }, { type: "coffeeTable", x0: 0.21, y0: 0.64, x1: 0.33, y1: 0.78, round: !0 }, { type: "tvWall", x0: 0.37, y0: 0.6, x1: 0.43, y1: 0.8, dir: "left" }, { type: "diningRect", x0: 0.05, y0: 0.35, x1: 0.34, y1: 0.53, seats: 4 }, { type: "kitchen", x0: 0.03, y0: 0.04, x1: 0.24, y1: 0.3, dir: "left" }, { type: "bed", x0: 0.54, y0: 0.63, x1: 0.9, y1: 0.84, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.48, y0: 0.57, x1: 0.84, y1: 0.62, dir: "bottom" }, { type: "toilet", x0: 0.44, y0: 0.44, x1: 0.56, y1: 0.54, dir: "left" }, { type: "ovalTub", x0: 0.72, y0: 0.36, x1: 0.96, y1: 0.48, dir: "h" }, { type: "vanity", x0: 0.62, y0: 0.49, x1: 0.92, y1: 0.55, dir: "top" }, { type: "bed", x0: 0.64, y0: 0.04, x1: 0.96, y1: 0.3, dir: "bottom", nightstands: !0 }, { type: "wardrobe", x0: 0.55, y0: 0.04, x1: 0.62, y1: 0.27, dir: "left" }, { type: "toilet", x0: 0.38, y0: 0.03, x1: 0.51, y1: 0.13, dir: "left" }, { type: "vanity", x0: 0.38, y0: 0.16, x1: 0.51, y1: 0.26, dir: "top" }, { type: "plant", x0: 0.3, y0: _0x138f94 + 0.02, x1: 0.48, y1: 0.98, size: "lg" }, { type: "balcBistro", x0: 0.56, y0: _0x138f94 + 0.02, x1: 0.78, y1: 0.96 }], labels: [{ text: "P.Khách", x: 0.22, y: 0.71 }, { text: "Bếp · Ăn", x: 0.18, y: 0.28 }, { text: "P.Ngủ Master", x: 0.78, y: 0.18 }, { text: "P.Ngủ 2", x: 0.7, y: 0.72 }, { text: "Tắm Master", x: 0.8, y: 0.44 }, { text: "Ban Công", x: 0.44, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] }, (_0x56eea3 === "left" || !_0x56eea3 && _0x517a11.includes("2pn_q7")) && (_0x4be007 = Qe(_0x4be007));
    else if (_0x3797fd || _0x587650 === "alora") {
      let _0x3dfd42 = _0x587650 === "alora", _0x240727 = _0x587650 === "monrei";
      _0x4be007 = { id: "".concat(_0x587650, "_2pn_3bay"), balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0, y0: _0x38add6 ? 0.3 : 0, x1: 0.33, y1: _0x138f94 }, ..._0x38add6 ? [{ mat: "floorBath", x0: 0, y0: 0, x1: 0.33, y1: 0.3 }] : [], { mat: "floorBed", x0: 0.68, y0: 0.3, x1: 1, y1: _0x138f94 }, { mat: "floorBath", x0: 0.68, y0: 0, x1: 1, y1: 0.3 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0.33, y0: 0, x1: 0.33, y1: _0x138f94, doorPos: 0.42, doorW: 0.86 }, ..._0x38add6 ? [{ x0: 0, y0: 0.3, x1: 0.33, y1: 0.3, doorPos: 0.72, doorW: 0.72 }] : [], { x0: 0.68, y0: 0, x1: 0.68, y1: 0.3, doorPos: 0.52, doorW: 0.74 }, { x0: 0.68, y0: 0.3, x1: 0.68, y1: _0x138f94, doorPos: 0.25, doorW: 0.84 }, { x0: 0.68, y0: 0.3, x1: 1, y1: 0.3 }], glassWalls: [[0.02, _0x138f94, 0.32, _0x138f94], [0.34, _0x138f94, 0.67, _0x138f94], [0.69, _0x138f94, 0.98, _0x138f94]], items: [{ type: "sofa", x0: 0.35, y0: 0.54, x1: 0.49, y1: 0.82, dir: "left" }, { type: "coffeeTable", x0: 0.5, y0: 0.62, x1: 0.59, y1: 0.75, round: !0 }, { type: "tvWall", x0: 0.62, y0: 0.58, x1: 0.67, y1: 0.78, dir: "left" }, { type: _0x3dfd42 ? "diningRound" : "diningRect", x0: 0.4, y0: 0.28, x1: 0.62, y1: 0.48, seats: 4 }, { type: "kitchen", x0: 0.35, y0: 0.03, x1: 0.66, y1: 0.18, dir: "bottom" }, { type: "bed", x0: 0.03, y0: _0x38add6 ? 0.42 : 0.3, x1: 0.29, y1: 0.8, dir: "left", nightstands: !0 }, { type: "wardrobe", x0: 0.04, y0: _0x38add6 ? 0.32 : 0.06, x1: 0.28, y1: _0x38add6 ? 0.39 : 0.16, dir: "bottom" }, ..._0x38add6 ? [{ type: "shower", x0: 0.03, y0: 0.14, x1: 0.15, y1: 0.28, dir: "left" }, { type: "vanity", x0: 0.16, y0: 0.03, x1: 0.3, y1: 0.14, dir: "bottom" }, { type: "toilet", x0: 0.04, y0: 0.03, x1: 0.15, y1: 0.13, dir: "left" }] : [], { type: "bed", x0: 0.71, y0: 0.44, x1: 0.97, y1: 0.8, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.72, y0: 0.32, x1: 0.96, y1: 0.4, dir: "bottom" }, { type: "shower", x0: 0.84, y0: 0.14, x1: 0.97, y1: 0.28, dir: "right" }, { type: "vanity", x0: 0.7, y0: 0.03, x1: 0.84, y1: 0.14, dir: "bottom" }, { type: "toilet", x0: 0.86, y0: 0.03, x1: 0.97, y1: 0.13, dir: "right" }, ..._0x3dfd42 ? [{ type: "plant", x0: 0.04, y0: _0x138f94 + 0.02, x1: 0.14, y1: 0.97, size: "md" }, { type: "balcLounger", x0: 0.26, y0: _0x138f94 + 0.02, x1: 0.46, y1: 0.96, dir: "left" }, { type: "balcLounger", x0: 0.5, y0: _0x138f94 + 0.02, x1: 0.7, y1: 0.96, dir: "left" }, { type: "plant", x0: 0.84, y0: _0x138f94 + 0.02, x1: 0.95, y1: 0.97, size: "md" }] : _0x240727 ? [{ type: "planterStrip", x0: 0.05, y0: _0x138f94 + 0.07, x1: 0.95, y1: 0.98 }] : [{ type: "plant", x0: 0.06, y0: _0x138f94 + 0.02, x1: 0.18, y1: 0.97, size: "md" }, { type: "balcBistro", x0: 0.38, y0: _0x138f94 + 0.02, x1: 0.62, y1: 0.96 }, { type: "plant", x0: 0.82, y0: _0x138f94 + 0.02, x1: 0.94, y1: 0.97, size: "md" }]], labels: [{ text: "P.Ngủ Master", x: 0.16, y: 0.58 }, { text: "P.Khách", x: 0.5, y: 0.68 }, { text: "Bếp · Ăn", x: 0.5, y: 0.24 }, { text: "P.Ngủ 2", x: 0.84, y: 0.58 }, ..._0x38add6 ? [{ text: "WC Master", x: 0.16, y: 0.15 }] : [], { text: "WC", x: 0.84, y: 0.15 }, { text: "Ban Công", x: 0.5, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] };
    } else {
      let _0x37176b = _0x587650 === "monrei";
      _0x4be007 = { id: "".concat(_0x587650, "_2pn_2bay"), balcY: _0x138f94, zones: [{ mat: "floorBath", x0: 0, y0: 0, x1: 0.28, y1: 0.28 }, { mat: "floorBed", x0: 0.5, y0: _0x38add6 ? 0.52 : 0.44, x1: 1, y1: _0x138f94 }, { mat: "floorBed", x0: 0.5, y0: 0, x1: 1, y1: _0x38add6 ? 0.34 : 0.44 }, ..._0x38add6 ? [{ mat: "floorBath", x0: 0.5, y0: 0.34, x1: 1, y1: 0.52 }] : [], { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0, y0: 0.28, x1: 0.28, y1: 0.28 }, { x0: 0.28, y0: 0, x1: 0.28, y1: 0.28, doorPos: 0.55, doorW: 0.72 }, { x0: 0.5, y0: 0, x1: 0.5, y1: _0x38add6 ? 0.34 : 0.44, doorPos: 0.62, doorW: 0.82 }, ..._0x38add6 ? [{ x0: 0.5, y0: 0.34, x1: 0.5, y1: 0.52 }, { x0: 0.5, y0: 0.34, x1: 1, y1: 0.34 }, { x0: 0.5, y0: 0.52, x1: 1, y1: 0.52, doorPos: 0.25, doorW: 0.72 }, { x0: 0.5, y0: 0.52, x1: 0.5, y1: _0x138f94, doorPos: 0.2, doorW: 0.84 }] : [{ x0: 0.5, y0: 0.44, x1: 1, y1: 0.44 }, { x0: 0.5, y0: 0.44, x1: 0.5, y1: _0x138f94, doorPos: 0.22, doorW: 0.84 }]], glassWalls: [[0.02, _0x138f94, 0.49, _0x138f94], [0.51, _0x138f94, 0.98, _0x138f94]], items: [{ type: "sofa", x0: 0.04, y0: 0.56, x1: 0.24, y1: 0.82, dir: "left" }, { type: "coffeeTable", x0: 0.26, y0: 0.63, x1: 0.38, y1: 0.76, round: !0 }, { type: "tvWall", x0: 0.42, y0: 0.58, x1: 0.49, y1: 0.78, dir: "left" }, { type: "diningRect", x0: 0.06, y0: 0.33, x1: 0.42, y1: 0.5, seats: 4 }, { type: "kitchen", x0: 0.3, y0: 0.03, x1: 0.48, y1: 0.27, dir: "right" }, { type: "shower", x0: 0.03, y0: 0.14, x1: 0.15, y1: 0.26, dir: "left" }, { type: "toilet", x0: 0.04, y0: 0.03, x1: 0.15, y1: 0.12, dir: "left" }, { type: "vanity", x0: 0.16, y0: 0.03, x1: 0.27, y1: 0.14, dir: "bottom" }, { type: "bed", x0: 0.58, y0: _0x38add6 ? 0.58 : 0.52, x1: 0.96, y1: 0.82, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.54, y0: _0x38add6 ? 0.53 : 0.45, x1: 0.92, y1: _0x38add6 ? 0.57 : 0.5, dir: "bottom" }, ..._0x38add6 ? [{ type: "shower", x0: 0.82, y0: 0.36, x1: 0.97, y1: 0.5, dir: "right" }, { type: "vanity", x0: 0.54, y0: 0.36, x1: 0.7, y1: 0.46, dir: "bottom" }, { type: "toilet", x0: 0.71, y0: 0.36, x1: 0.81, y1: 0.46, dir: "bottom" }] : [], { type: "bed", x0: 0.58, y0: 0.06, x1: 0.96, y1: _0x38add6 ? 0.3 : 0.36, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.54, y0: _0x38add6 ? 0.28 : 0.36, x1: 0.9, y1: _0x38add6 ? 0.33 : 0.42, dir: "top" }, ..._0x37176b ? [{ type: "planterStrip", x0: 0.05, y0: _0x138f94 + 0.07, x1: 0.95, y1: 0.98 }] : [{ type: "plant", x0: 0.06, y0: _0x138f94 + 0.02, x1: 0.2, y1: 0.97, size: "md" }, { type: "balcBistro", x0: 0.28, y0: _0x138f94 + 0.02, x1: 0.52, y1: 0.96 }, { type: "plant", x0: 0.8, y0: _0x138f94 + 0.02, x1: 0.94, y1: 0.97, size: "md" }]], labels: [{ text: "P.Khách", x: 0.25, y: 0.69 }, { text: "Bếp · Ăn", x: 0.28, y: 0.36 }, { text: "P.Ngủ Master", x: 0.76, y: 0.7 }, { text: "P.Ngủ 2", x: 0.76, y: 0.19 }, { text: _0x38add6 ? "WC Master" : "WC", x: _0x38add6 ? 0.75 : 0.14, y: _0x38add6 ? 0.43 : 0.14 }, { text: "Ban Công", x: 0.5, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] };
    }
    return { theme: { ..._0x7514bd, ..._0x3621f4 || {} }, bp: _0x4be007 };
  }
  let _0x30f391 = _0x38e4ae.beds >= 4 || _0x517a11.includes("layout_5"), _0x2536e1 = _0x587650 === "qtopia", _0x5cf550 = _0x587650 === "alora", _0x7dfa32 = _0x587650 === "monrei";
  return _0x2536e1 && !_0x30f391 ? (_0x3621f4 = { duvet: "#49617d", pillowAccent: "#c9a66b" }, _0x4be007 = { id: "qtopia_3pn_aria", balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0.4, y0: 0.62, x1: 0.86, y1: 1 }, { mat: "floorBath", x0: 0.38, y0: 0.36, x1: 0.56, y1: 0.58 }, { mat: "floorBed", x0: 0.56, y0: 0.36, x1: 0.88, y1: 0.62 }, { mat: "floorDeck", x0: 0.86, y0: 0.36, x1: 1, y1: 0.62 }, { mat: "floorBath", x0: 0.38, y0: 0, x1: 0.7, y1: 0.35 }, { mat: "floorBed", x0: 0.68, y0: 0, x1: 1, y1: 0.35 }, { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 0.4, y1: 1 }], walls: [{ x0: 0.4, y0: 0.62, x1: 0.4, y1: 1, doorPos: 0.16, doorW: 0.82 }, { x0: 0.4, y0: 0.62, x1: 0.88, y1: 0.62 }, { x0: 0.38, y0: 0.36, x1: 0.38, y1: 0.58, doorPos: 0.45, doorW: 0.7 }, { x0: 0.38, y0: 0.58, x1: 0.56, y1: 0.58 }, { x0: 0.56, y0: 0.36, x1: 0.56, y1: 0.58 }, { x0: 0.38, y0: 0.36, x1: 0.98, y1: 0.36, doorPos: 0.65, doorW: 0.8 }, { x0: 0.38, y0: 0, x1: 0.38, y1: 0.3, doorPos: 0.65, doorW: 0.7 }, { x0: 0.38, y0: 0.3, x1: 0.52, y1: 0.3 }, { x0: 0.52, y0: 0, x1: 0.52, y1: 0.3 }], glassWalls: [[0.02, _0x138f94, 0.39, _0x138f94], [0.86, 0.37, 0.86, 0.61]], items: [{ type: "plant", x0: 0.06, y0: _0x138f94 + 0.02, x1: 0.2, y1: 0.98, size: "lg" }, { type: "balcBistro", x0: 0.22, y0: _0x138f94 + 0.02, x1: 0.38, y1: 0.97 }, { type: "sofa", x0: 0.03, y0: 0.58, x1: 0.17, y1: 0.83, dir: "left" }, { type: "coffeeTable", x0: 0.19, y0: 0.64, x1: 0.3, y1: 0.77, round: !0 }, { type: "tvWall", x0: 0.33, y0: 0.62, x1: 0.39, y1: 0.8, dir: "left" }, { type: "diningRect", x0: 0.05, y0: 0.34, x1: 0.34, y1: 0.52, seats: 4 }, { type: "kitchen", x0: 0.03, y0: 0.04, x1: 0.22, y1: 0.3, dir: "left" }, { type: "bed", x0: 0.52, y0: 0.68, x1: 0.84, y1: 0.96, dir: "top", nightstands: !0 }, { type: "wardrobe", x0: 0.41, y0: 0.68, x1: 0.48, y1: 0.95, dir: "left" }, { type: "toilet", x0: 0.4, y0: 0.4, x1: 0.53, y1: 0.52, dir: "left" }, { type: "bed", x0: 0.58, y0: 0.38, x1: 0.84, y1: 0.59, dir: "left", nightstands: !1 }, { type: "plant", x0: 0.87, y0: 0.4, x1: 0.98, y1: 0.58, size: "md" }, { type: "ovalTub", x0: 0.54, y0: 0.1, x1: 0.69, y1: 0.32, dir: "v" }, { type: "vanity", x0: 0.53, y0: 0.02, x1: 0.68, y1: 0.09, dir: "bottom" }, { type: "bed", x0: 0.72, y0: 0.05, x1: 0.97, y1: 0.33, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.72, y0: 0.3, x1: 0.94, y1: 0.35, dir: "top" }, { type: "toilet", x0: 0.4, y0: 0.03, x1: 0.5, y1: 0.14, dir: "left" }, { type: "vanity", x0: 0.4, y0: 0.18, x1: 0.5, y1: 0.28, dir: "top" }], labels: [{ text: "P.Khách", x: 0.2, y: 0.71 }, { text: "Bếp · Ăn", x: 0.18, y: 0.28 }, { text: "P.Ngủ 2", x: 0.66, y: 0.8 }, { text: "P.Ngủ 3 · Đa năng", x: 0.72, y: 0.49 }, { text: "Tắm Master", x: 0.61, y: 0.21 }, { text: "P.Ngủ Master", x: 0.84, y: 0.18 }, { text: "Ban Công", x: 0.22, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] }, _0x56eea3 === "left" && (_0x4be007 = Qe(_0x4be007)), { theme: { ..._0x7514bd, ..._0x3621f4 }, bp: _0x4be007 }) : (_0x4be007 = { id: _0x30f391 ? "".concat(_0x587650, "_4pn") : "".concat(_0x587650, "_3pn"), balcY: _0x138f94, zones: [{ mat: "floorBed", x0: 0, y0: 0.3, x1: 0.32, y1: _0x138f94 }, { mat: "floorBath", x0: 0, y0: 0, x1: 0.32, y1: 0.3 }, { mat: "floorBed", x0: 0.68, y0: 0.46, x1: 1, y1: _0x138f94 }, { mat: "floorBed", x0: 0.68, y0: 0, x1: 1, y1: 0.46 }, { mat: "floorBath", x0: 0.5, y0: 0, x1: 0.68, y1: 0.24 }, ..._0x30f391 ? [{ mat: "floorBed", x0: 0.32, y0: 0, x1: 0.5, y1: 0.3 }] : [], { mat: "floorDeck", x0: 0, y0: _0x138f94, x1: 1, y1: 1 }], walls: [{ x0: 0.32, y0: 0, x1: 0.32, y1: _0x138f94, doorPos: 0.45, doorW: 0.88 }, { x0: 0, y0: 0.3, x1: 0.32, y1: 0.3, doorPos: 0.72, doorW: 0.74 }, { x0: 0.68, y0: 0, x1: 0.68, y1: 0.46, doorPos: 0.55, doorW: 0.84 }, { x0: 0.68, y0: 0.46, x1: 0.68, y1: _0x138f94, doorPos: 0.25, doorW: 0.84 }, { x0: 0.68, y0: 0.46, x1: 1, y1: 0.46 }, { x0: 0.5, y0: 0, x1: 0.5, y1: 0.24 }, { x0: 0.5, y0: 0.24, x1: 0.68, y1: 0.24, doorPos: 0.45, doorW: 0.72 }, ..._0x30f391 ? [{ x0: 0.32, y0: 0.3, x1: 0.5, y1: 0.3, doorPos: 0.5, doorW: 0.8 }, { x0: 0.5, y0: 0, x1: 0.5, y1: 0.3 }] : []], glassWalls: [[0.02, _0x138f94, 0.31, _0x138f94], [0.33, _0x138f94, 0.67, _0x138f94], [0.69, _0x138f94, 0.98, _0x138f94]], items: [{ type: "sofa", x0: 0.34, y0: 0.54, x1: 0.48, y1: 0.82, dir: "left" }, { type: "coffeeTable", x0: 0.49, y0: 0.62, x1: 0.59, y1: 0.75, round: !0 }, { type: "tvWall", x0: 0.62, y0: 0.58, x1: 0.67, y1: 0.78, dir: "left" }, { type: "diningRect", x0: 0.36, y0: 0.32, x1: 0.64, y1: 0.5, seats: 6 }, ..._0x30f391 ? [{ type: "bed", x0: 0.34, y0: 0.03, x1: 0.49, y1: 0.27, dir: "bottom", nightstands: !1 }, { type: "kitchen", x0: 0.36, y0: 0.5, x1: 0.64, y1: 0.56, dir: "top" }] : [{ type: "kitchen", x0: 0.33, y0: 0.03, x1: 0.49, y1: 0.25, dir: "left" }], { type: "shower", x0: 0.52, y0: 0.12, x1: 0.66, y1: 0.22, dir: "right" }, { type: "toilet", x0: 0.52, y0: 0.02, x1: 0.59, y1: 0.11, dir: "bottom" }, { type: "vanity", x0: 0.6, y0: 0.02, x1: 0.67, y1: 0.11, dir: "bottom" }, { type: "bed", x0: 0.03, y0: 0.44, x1: 0.29, y1: 0.81, dir: "left", nightstands: !0 }, { type: "wardrobe", x0: 0.04, y0: 0.32, x1: 0.28, y1: 0.4, dir: "bottom" }, { type: "ovalTub", x0: 0.03, y0: 0.14, x1: 0.24, y1: 0.28, dir: "h" }, { type: "vanity", x0: 0.15, y0: 0.03, x1: 0.3, y1: 0.12, dir: "bottom" }, { type: "toilet", x0: 0.04, y0: 0.03, x1: 0.14, y1: 0.12, dir: "left" }, { type: "bed", x0: 0.71, y0: 0.54, x1: 0.97, y1: 0.82, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.72, y0: 0.47, x1: 0.95, y1: 0.52, dir: "bottom" }, { type: "bed", x0: 0.71, y0: 0.06, x1: 0.97, y1: 0.38, dir: "right", nightstands: !0 }, { type: "wardrobe", x0: 0.72, y0: 0.39, x1: 0.95, y1: 0.45, dir: "top" }, ..._0x5cf550 ? [{ type: "plant", x0: 0.04, y0: _0x138f94 + 0.02, x1: 0.14, y1: 0.97, size: "lg" }, { type: "balcLounger", x0: 0.2, y0: _0x138f94 + 0.02, x1: 0.4, y1: 0.96, dir: "left" }, { type: "balcLounger", x0: 0.44, y0: _0x138f94 + 0.02, x1: 0.64, y1: 0.96, dir: "left" }, { type: "balcBistro", x0: 0.68, y0: _0x138f94 + 0.02, x1: 0.84, y1: 0.96 }, { type: "plant", x0: 0.86, y0: _0x138f94 + 0.02, x1: 0.96, y1: 0.97, size: "lg" }] : _0x7dfa32 ? [{ type: "planterStrip", x0: 0.04, y0: _0x138f94 + 0.07, x1: 0.96, y1: 0.98 }] : [{ type: "plant", x0: 0.05, y0: _0x138f94 + 0.02, x1: 0.16, y1: 0.97, size: "lg" }, { type: "balcBistro", x0: 0.38, y0: _0x138f94 + 0.02, x1: 0.62, y1: 0.96 }, { type: "plant", x0: 0.84, y0: _0x138f94 + 0.02, x1: 0.95, y1: 0.97, size: "lg" }]], labels: [{ text: "P.Ngủ Master", x: 0.16, y: 0.6 }, { text: "P.Khách Lớn", x: 0.5, y: 0.68 }, { text: "Bếp · Ăn", x: 0.5, y: 0.4 }, { text: "P.Ngủ 2", x: 0.84, y: 0.67 }, { text: "P.Ngủ 3", x: 0.84, y: 0.22 }, ..._0x30f391 ? [{ text: "P.Ngủ 4", x: 0.41, y: 0.16 }] : [], { text: "Tắm Master", x: 0.16, y: 0.15 }, { text: "Ban Công", x: 0.5, y: (_0x138f94 + 1) * 0.5, yH: 1.35 }] }, { theme: { ..._0x7514bd, ..._0x3621f4 || {} }, bp: _0x4be007 });
}
var dn = /* @__PURE__ */ new Map(), pn = /* @__PURE__ */ new Map();
function xe(_0x38c191, _0x1f0626, _0x329602, _0x4b96ef = 1) {
  const _0x1aee5b = a0_0x5df3f;
  if (dn.has(_0x38c191)) return dn.get(_0x38c191);
  let _0x5ce027 = document.createElement("canvas");
  _0x5ce027.width = _0x1f0626, _0x5ce027.height = _0x1f0626;
  let _0x4e0537 = _0x5ce027.getContext("2d");
  _0x329602(_0x4e0537, _0x1f0626);
  let _0x561f69 = new _0x4a4900.CanvasTexture(_0x5ce027);
  return _0x561f69.colorSpace = _0x4a4900.SRGBColorSpace, _0x561f69.wrapS = _0x4a4900.RepeatWrapping, _0x561f69.wrapT = _0x4a4900.RepeatWrapping, _0x561f69.anisotropy = 4, _0x561f69.repeat.set(_0x4b96ef, _0x4b96ef), _0x561f69.needsUpdate = !0, dn.set(_0x38c191, _0x561f69), _0x561f69;
}
function ve(_0x4fc0c7) {
  const _0x4a3d28 = a0_0x5df3f;
  let _0x54dbf5 = new _0x4a4900.Color(_0x4fc0c7);
  return [Math.round(_0x54dbf5.r * 255), Math.round(_0x54dbf5.g * 255), Math.round(_0x54dbf5.b * 255)];
}
function Ot(_0x44e66a, _0x1c4b63) {
  const _0x1e450c = a0_0x5df3f;
  let _0x4795a2 = (_0x2d7b48) => Math.max(0, Math.min(255, Math.round(_0x2d7b48 + _0x1c4b63)));
  return "rgb(".concat(_0x4795a2(_0x44e66a[0]), ",").concat(_0x4795a2(_0x44e66a[1]), ",").concat(_0x4795a2(_0x44e66a[2]), ")");
}
function Gn(_0x2cd66d) {
  const _0x423d49 = a0_0x5df3f;
  return xe("marble_".concat(_0x2cd66d), 512, (_0x1e0b92, _0x1e5c57) => {
    const _0x39040f = _0x423d49;
    let _0x1e6dbf = ve(_0x2cd66d);
    _0x1e0b92.fillStyle = _0x2cd66d, _0x1e0b92.fillRect(0, 0, _0x1e5c57, _0x1e5c57);
    for (let _0x4e0f0c = 0; _0x4e0f0c < 42; _0x4e0f0c++) {
      let _0x50bb0b = _0x4e0f0c * 137.5 % 1 * _0x1e5c57, _0x444ad1 = _0x4e0f0c * 293.1 % 1 * _0x1e5c57, _0x10a2a8 = 45 + _0x4e0f0c % 5 * 26, _0x1fa23c = _0x1e0b92.createRadialGradient(_0x50bb0b, _0x444ad1, 4, _0x50bb0b, _0x444ad1, _0x10a2a8);
      _0x1fa23c.addColorStop(0, Ot(_0x1e6dbf, _0x4e0f0c % 2 === 0 ? -7 : 5)), _0x1fa23c.addColorStop(1, "rgba(0,0,0,0)"), _0x1e0b92.globalAlpha = 0.28, _0x1e0b92.fillStyle = _0x1fa23c, _0x1e0b92.fillRect(_0x50bb0b - _0x10a2a8, _0x444ad1 - _0x10a2a8, _0x10a2a8 * 2, _0x10a2a8 * 2);
    }
    _0x1e0b92.globalAlpha = 0.17, _0x1e0b92.strokeStyle = Ot(_0x1e6dbf, -28);
    for (let _0x5b96b7 = 0; _0x5b96b7 < 14; _0x5b96b7++) {
      _0x1e0b92.lineWidth = 0.9 + _0x5b96b7 % 3 * 0.7, _0x1e0b92.beginPath();
      let _0xb094a5 = _0x5b96b7 * 73 % _0x1e5c57, _0x5405bf = 0;
      _0x1e0b92.moveTo(_0xb094a5, _0x5405bf);
      for (let _0x50a465 = 1; _0x50a465 <= 8; _0x50a465++) _0xb094a5 += 24 + Math.sin(_0x5b96b7 * 2.1 + _0x50a465 * 1.4) * 26, _0x5405bf = _0x50a465 / 8 * _0x1e5c57, _0x1e0b92.lineTo(_0xb094a5 % _0x1e5c57, _0x5405bf);
      _0x1e0b92.stroke();
    }
    _0x1e0b92.globalAlpha = 0.3, _0x1e0b92.strokeStyle = Ot(_0x1e6dbf, -34), _0x1e0b92.lineWidth = 1.5;
    let _0x4c9356 = _0x1e5c57 / 4;
    for (let _0x5da4c7 = 0; _0x5da4c7 <= 4; _0x5da4c7++) {
      let _0x36454b = _0x5da4c7 * _0x4c9356;
      _0x1e0b92.beginPath(), _0x1e0b92.moveTo(_0x36454b, 0), _0x1e0b92.lineTo(_0x36454b, _0x1e5c57), _0x1e0b92.stroke(), _0x1e0b92.beginPath(), _0x1e0b92.moveTo(0, _0x36454b), _0x1e0b92.lineTo(_0x1e5c57, _0x36454b), _0x1e0b92.stroke();
    }
    _0x1e0b92.globalAlpha = 1;
  });
}
function Go(_0x2f0c50) {
  const _0x5852c4 = a0_0x5df3f;
  return xe("oak_".concat(_0x2f0c50), 512, (_0x3ea6d3, _0x343cab) => {
    const _0x59527e = _0x5852c4;
    let _0xb615f8 = ve(_0x2f0c50);
    _0x3ea6d3.fillStyle = _0x2f0c50, _0x3ea6d3.fillRect(0, 0, _0x343cab, _0x343cab);
    let _0xec994 = 8, _0x1ed2ef = _0x343cab / _0xec994;
    for (let _0x378367 = 0; _0x378367 < _0xec994; _0x378367++) {
      let _0xd3bba5 = _0x378367 % 2 * (_0x343cab * 0.5) + _0x378367 * 83 % 90;
      for (let _0x1e3a84 = -1; _0x1e3a84 <= 2; _0x1e3a84++) {
        let _0x1e66c3 = _0x1e3a84 * (_0x343cab * 0.5) + _0xd3bba5 % (_0x343cab * 0.5), _0x269263 = ((_0x378367 * 7 + _0x1e3a84 * 13) % 9 - 4) * 3.5;
        _0x3ea6d3.fillStyle = Ot(_0xb615f8, _0x269263), _0x3ea6d3.fillRect(_0x1e66c3, _0x378367 * _0x1ed2ef, _0x343cab * 0.5, _0x1ed2ef), _0x3ea6d3.globalAlpha = 0.14, _0x3ea6d3.strokeStyle = Ot(_0xb615f8, -24), _0x3ea6d3.lineWidth = 1;
        for (let _0x397e35 = 0; _0x397e35 < 6; _0x397e35++) {
          let _0x3b3249 = _0x378367 * _0x1ed2ef + (_0x397e35 + 0.5) / 6 * _0x1ed2ef;
          _0x3ea6d3.beginPath(), _0x3ea6d3.moveTo(_0x1e66c3, _0x3b3249), _0x3ea6d3.bezierCurveTo(_0x1e66c3 + _0x343cab * 0.16, _0x3b3249 + 2, _0x1e66c3 + _0x343cab * 0.33, _0x3b3249 - 2, _0x1e66c3 + _0x343cab * 0.5, _0x3b3249), _0x3ea6d3.stroke();
        }
        _0x3ea6d3.globalAlpha = 0.34, _0x3ea6d3.strokeStyle = Ot(_0xb615f8, -42), _0x3ea6d3.lineWidth = 1.3, _0x3ea6d3.strokeRect(_0x1e66c3, _0x378367 * _0x1ed2ef, _0x343cab * 0.5, _0x1ed2ef), _0x3ea6d3.globalAlpha = 1;
      }
    }
  });
}
function Uo(_0x5cb528) {
  const _0x59b81f = a0_0x5df3f;
  return xe("herring_".concat(_0x5cb528), 512, (_0x20c901, _0x3e3692) => {
    const _0x1c4638 = _0x59b81f;
    let _0x152dd1 = ve(_0x5cb528);
    _0x20c901.fillStyle = _0x5cb528, _0x20c901.fillRect(0, 0, _0x3e3692, _0x3e3692);
    let _0x545cbd = 8, _0x313ab5 = 16, _0x236b20 = _0x3e3692 / _0x545cbd, _0x585fac = _0x3e3692 / _0x313ab5;
    for (let _0x17c6d7 = -1; _0x17c6d7 <= _0x545cbd; _0x17c6d7++) {
      let _0x43f66f = (_0x17c6d7 % 2 + 2) % 2 === 0;
      for (let _0xeb7140 = -2; _0xeb7140 <= _0x313ab5 + 2; _0xeb7140++) {
        let _0x1bde38 = _0x17c6d7 * _0x236b20, _0x2cebda = _0xeb7140 * _0x585fac, _0x2317f2 = ((_0x17c6d7 * 11 + _0xeb7140 * 5) % 9 - 4) * 5.2;
        _0x20c901.fillStyle = Ot(_0x152dd1, _0x2317f2), _0x20c901.beginPath(), _0x43f66f ? (_0x20c901.moveTo(_0x1bde38, _0x2cebda + _0x585fac), _0x20c901.lineTo(_0x1bde38 + _0x236b20, _0x2cebda), _0x20c901.lineTo(_0x1bde38 + _0x236b20, _0x2cebda + _0x585fac), _0x20c901.lineTo(_0x1bde38, _0x2cebda + 2 * _0x585fac)) : (_0x20c901.moveTo(_0x1bde38, _0x2cebda), _0x20c901.lineTo(_0x1bde38 + _0x236b20, _0x2cebda + _0x585fac), _0x20c901.lineTo(_0x1bde38 + _0x236b20, _0x2cebda + 2 * _0x585fac), _0x20c901.lineTo(_0x1bde38, _0x2cebda + _0x585fac)), _0x20c901.closePath(), _0x20c901.fill(), _0x20c901.globalAlpha = 0.34, _0x20c901.strokeStyle = Ot(_0x152dd1, -46), _0x20c901.lineWidth = 1.2, _0x20c901.stroke(), _0x20c901.globalAlpha = 1;
      }
    }
  });
}
function Fo(_0x56e0da) {
  const _0x4974eb = a0_0x5df3f;
  return xe("bath_".concat(_0x56e0da), 512, (_0x597938, _0x1a9f43) => {
    const _0x1da226 = _0x4974eb;
    let _0xead177 = ve(_0x56e0da);
    _0x597938.fillStyle = _0x56e0da, _0x597938.fillRect(0, 0, _0x1a9f43, _0x1a9f43);
    let _0xe9877b = 4, _0xe14c26 = 8, _0x4ca347 = _0x1a9f43 / _0xe9877b, _0xf5f6de = _0x1a9f43 / _0xe14c26;
    for (let _0x18a3fe = 0; _0x18a3fe < _0xe14c26; _0x18a3fe++) for (let _0x476be3 = 0; _0x476be3 < _0xe9877b; _0x476be3++) {
      let _0x48adb5 = ((_0x18a3fe * 5 + _0x476be3 * 9) % 7 - 3) * 2.4;
      _0x597938.fillStyle = Ot(_0xead177, _0x48adb5), _0x597938.fillRect(_0x476be3 * _0x4ca347, _0x18a3fe * _0xf5f6de, _0x4ca347, _0xf5f6de);
    }
    _0x597938.globalAlpha = 0.32, _0x597938.strokeStyle = Ot(_0xead177, -36), _0x597938.lineWidth = 1.5;
    for (let _0x4a1d6a = 0; _0x4a1d6a <= _0xe9877b; _0x4a1d6a++) _0x597938.beginPath(), _0x597938.moveTo(_0x4a1d6a * _0x4ca347, 0), _0x597938.lineTo(_0x4a1d6a * _0x4ca347, _0x1a9f43), _0x597938.stroke();
    for (let _0x485aa1 = 0; _0x485aa1 <= _0xe14c26; _0x485aa1++) _0x597938.beginPath(), _0x597938.moveTo(0, _0x485aa1 * _0xf5f6de), _0x597938.lineTo(_0x1a9f43, _0x485aa1 * _0xf5f6de), _0x597938.stroke();
    _0x597938.globalAlpha = 1;
  });
}
function Wo(_0x16ff90) {
  const _0x5c064c = a0_0x5df3f;
  return xe("deck_".concat(_0x16ff90), 512, (_0x3f1a35, _0xc92585) => {
    const _0x57c2ac = _0x5c064c;
    let _0x5804c5 = ve(_0x16ff90);
    _0x3f1a35.fillStyle = _0x16ff90, _0x3f1a35.fillRect(0, 0, _0xc92585, _0xc92585);
    let _0x5ad50c = 12, _0x2e5078 = _0xc92585 / _0x5ad50c;
    for (let _0x39a70e = 0; _0x39a70e < _0x5ad50c; _0x39a70e++) {
      let _0x3434ad = (_0x39a70e * 7 % 7 - 3) * 3.8;
      _0x3f1a35.fillStyle = Ot(_0x5804c5, _0x3434ad), _0x3f1a35.fillRect(0, _0x39a70e * _0x2e5078, _0xc92585, _0x2e5078 - 3), _0x3f1a35.fillStyle = Ot(_0x5804c5, -56), _0x3f1a35.fillRect(0, (_0x39a70e + 1) * _0x2e5078 - 3, _0xc92585, 3);
    }
  });
}
function ye(_0x53920d, _0x1401ca = null) {
  const _0x56bf99 = a0_0x5df3f;
  return xe("woven_".concat(_0x53920d, "_").concat(_0x1401ca || "none"), 256, (_0x3a0326, _0x453c5f) => {
    const _0x1d9977 = _0x56bf99;
    let _0x1d1d3f = ve(_0x53920d);
    _0x3a0326.fillStyle = _0x53920d, _0x3a0326.fillRect(0, 0, _0x453c5f, _0x453c5f), _0x3a0326.globalAlpha = 0.1;
    for (let _0x2d217f = 0; _0x2d217f < _0x453c5f; _0x2d217f += 4) _0x3a0326.fillStyle = _0x2d217f % 8 === 0 ? Ot(_0x1d1d3f, 18) : Ot(_0x1d1d3f, -18), _0x3a0326.fillRect(0, _0x2d217f, _0x453c5f, 2);
    for (let _0x18e5f8 = 0; _0x18e5f8 < _0x453c5f; _0x18e5f8 += 4) _0x3a0326.fillStyle = _0x18e5f8 % 8 === 0 ? Ot(_0x1d1d3f, 14) : Ot(_0x1d1d3f, -14), _0x3a0326.fillRect(_0x18e5f8, 0, 2, _0x453c5f);
    _0x1401ca && (_0x3a0326.globalAlpha = 0.55, _0x3a0326.strokeStyle = _0x1401ca, _0x3a0326.lineWidth = 10, _0x3a0326.strokeRect(12, 12, _0x453c5f - 24, _0x453c5f - 24)), _0x3a0326.globalAlpha = 1;
  });
}
function zo(_0x374fdf) {
  const _0x26e88d = a0_0x5df3f;
  let _0x5c8978 = "".concat(_0x374fdf.key, "_").concat(_0x374fdf.duvet, "_").concat(_0x374fdf.pillowAccent, "_").concat(_0x374fdf.sofaPillow);
  if (pn.has(_0x5c8978)) return pn.get(_0x5c8978);
  let _0x349592 = _0x374fdf.bedFloorStyle === "herringbone" ? Uo(_0x374fdf.bedFloor) : Go(_0x374fdf.bedFloor), _0x715243 = { wallPlaster: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.wall, roughness: 0.8, metalness: 0.02 }), wallCap: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.wallCap, roughness: 0.48, metalness: 0.14 }), baseboard: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.baseboard, roughness: 0.72, metalness: 0.03 }), floorLiving: new _0x4a4900.MeshStandardMaterial({ map: Gn(_0x374fdf.livingFloor), roughness: 0.42, metalness: 0.05 }), floorBed: new _0x4a4900.MeshStandardMaterial({ map: _0x349592, roughness: 0.62, metalness: 0.04 }), floorBath: new _0x4a4900.MeshStandardMaterial({ map: Fo(_0x374fdf.bathFloor), roughness: 0.48, metalness: 0.06 }), floorDeck: new _0x4a4900.MeshStandardMaterial({ map: Wo(_0x374fdf.deckFloor), roughness: 0.74, metalness: 0.03 }), glass: new _0x4a4900.MeshPhysicalMaterial({ color: "#bae6fd", roughness: 0.07, metalness: 0.1, transparent: !0, opacity: 0.24, side: _0x4a4900.DoubleSide, depthWrite: !1 }), mullion: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.mullion, roughness: 0.34, metalness: 0.68 }), wood: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.wood, roughness: 0.62, metalness: 0.04 }), woodDark: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.woodDark, roughness: 0.56, metalness: 0.06 }), cabinet: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.cabinet, roughness: 0.54, metalness: 0.04 }), marble: new _0x4a4900.MeshStandardMaterial({ map: Gn(_0x374fdf.marble), roughness: 0.28, metalness: 0.06 }), duvet: new _0x4a4900.MeshStandardMaterial({ map: ye(_0x374fdf.duvet), roughness: 0.86, metalness: 0 }), sheet: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.sheet, roughness: 0.84, metalness: 0 }), pillow: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.pillow, roughness: 0.84, metalness: 0 }), pillowAccent: new _0x4a4900.MeshStandardMaterial({ map: ye(_0x374fdf.pillowAccent), roughness: 0.8, metalness: 0 }), sofa: new _0x4a4900.MeshStandardMaterial({ map: ye(_0x374fdf.sofa), roughness: 0.88, metalness: 0 }), sofaPillow: new _0x4a4900.MeshStandardMaterial({ map: ye(_0x374fdf.sofaPillow), roughness: 0.82, metalness: 0 }), accentChair: new _0x4a4900.MeshStandardMaterial({ map: ye(_0x374fdf.accentChair), roughness: 0.8, metalness: 0 }), rug: new _0x4a4900.MeshStandardMaterial({ map: ye(_0x374fdf.rug, _0x374fdf.rugBorder), roughness: 0.94, metalness: 0 }), ceramic: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.tub, roughness: 0.18, metalness: 0.06 }), tubWater: new _0x4a4900.MeshStandardMaterial({ color: "#e6f2f6", roughness: 0.14, metalness: 0.08 }), screenDark: new _0x4a4900.MeshStandardMaterial({ color: "#111827", roughness: 0.16, metalness: 0.58 }), metal: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.metal, roughness: 0.26, metalness: 0.78 }), plantDark: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.plantDark, roughness: 0.78, metalness: 0 }), plantLight: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.plantLight, roughness: 0.76, metalness: 0 }), lampGlow: new _0x4a4900.MeshStandardMaterial({ color: _0x374fdf.lampGlow, emissive: new _0x4a4900.Color("#ffcf6e"), emissiveIntensity: 0.82, roughness: 0.45 }), aoShadow: new _0x4a4900.MeshBasicMaterial({ color: "#1b1917", transparent: !0, opacity: 0.2, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }) };
  return pn.set(_0x5c8978, _0x715243), _0x715243;
}
function Oo(_0x262ce2) {
  const _0x1edb23 = a0_0x5df3f;
  if (!_0x262ce2 || !_0x262ce2.length) return null;
  let _0x2b684a = 0, _0x3f26a0 = 0, _0xbf651 = [];
  for (let _0x57fc24 of _0x262ce2) {
    let _0x363ef7 = _0x57fc24.getAttribute("position");
    if (!_0x363ef7 || _0x363ef7.count === 0) continue;
    let _0x3cc7ea = _0x57fc24.getAttribute("normal") || (_0x57fc24.computeVertexNormals(), _0x57fc24.getAttribute("normal")), _0x17e16b = _0x57fc24.getAttribute("uv"), _0xf6b8a5 = _0x57fc24.getIndex();
    _0xbf651.push({ pos: _0x363ef7, norm: _0x3cc7ea, uv: _0x17e16b, idx: _0xf6b8a5, count: _0x363ef7.count }), _0x2b684a += _0x363ef7.count, _0x3f26a0 += _0xf6b8a5 ? _0xf6b8a5.count : _0x363ef7.count;
  }
  if (!_0x2b684a) return null;
  let _0x4d4187 = new Float32Array(_0x2b684a * 3), _0x12ab4f = new Float32Array(_0x2b684a * 3), _0xe099d = new Float32Array(_0x2b684a * 2), _0xf30552 = new Uint32Array(_0x3f26a0), _0x1e745f = 0, _0x52c68d = 0;
  for (let _0xffbc50 of _0xbf651) {
    if (_0x4d4187.set(_0xffbc50.pos.array, _0x1e745f * 3), _0x12ab4f.set(_0xffbc50.norm.array, _0x1e745f * 3), _0xffbc50.uv) _0xe099d.set(_0xffbc50.uv.array, _0x1e745f * 2);
    else
      for (let _0x6b20bb = 0; _0x6b20bb < _0xffbc50.count; _0x6b20bb++) _0xe099d[(_0x1e745f + _0x6b20bb) * 2] = _0xffbc50.pos.array[_0x6b20bb * 3] * 0.5, _0xe099d[(_0x1e745f + _0x6b20bb) * 2 + 1] = _0xffbc50.pos.array[_0x6b20bb * 3 + 2] * 0.5;
    if (_0xffbc50.idx) {
      let _0x3a8caa = _0xffbc50.idx.array;
      for (let _0x57113a = 0; _0x57113a < _0x3a8caa.length; _0x57113a++) _0xf30552[_0x52c68d + _0x57113a] = _0x3a8caa[_0x57113a] + _0x1e745f;
      _0x52c68d += _0x3a8caa.length;
    } else {
      for (let _0xf671e1 = 0; _0xf671e1 < _0xffbc50.count; _0xf671e1++) _0xf30552[_0x52c68d + _0xf671e1] = _0x1e745f + _0xf671e1;
      _0x52c68d += _0xffbc50.count;
    }
    _0x1e745f += _0xffbc50.count;
  }
  let _0x3efee4 = new _0x4a4900.BufferGeometry();
  return _0x3efee4.setAttribute("position", new _0x4a4900.BufferAttribute(_0x4d4187, 3)), _0x3efee4.setAttribute("normal", new _0x4a4900.BufferAttribute(_0x12ab4f, 3)), _0x3efee4.setAttribute("uv", new _0x4a4900.BufferAttribute(_0xe099d, 2)), _0x3efee4.setIndex(new _0x4a4900.BufferAttribute(_0xf30552, 1)), _0x3efee4;
}
function $e(_0xf88912, _0x36bdff, _0x17dcaa) {
  const _0x1ab43d = a0_0x5df3f;
  let _0x13c5c0 = !1;
  for (let _0x2c2072 = 0, _0x3ceed0 = _0x17dcaa.length - 1; _0x2c2072 < _0x17dcaa.length; _0x3ceed0 = _0x2c2072++) {
    let _0x2b5600 = _0x17dcaa[_0x2c2072][0], _0x4d3a43 = _0x17dcaa[_0x2c2072][1], _0x535781 = _0x17dcaa[_0x3ceed0][0], _0x15ac3e = _0x17dcaa[_0x3ceed0][1];
    _0x4d3a43 > _0x36bdff != _0x15ac3e > _0x36bdff && _0xf88912 < (_0x535781 - _0x2b5600) * (_0x36bdff - _0x4d3a43) / (_0x15ac3e - _0x4d3a43 + 1e-12) + _0x2b5600 && (_0x13c5c0 = !_0x13c5c0);
  }
  return _0x13c5c0;
}
function hn(_0x1d2e13, _0x5d4ddf, _0x5608bf, _0x468e0d = -1) {
  const _0x3fe014 = a0_0x5df3f;
  for (let _0x3033c2 = 0; _0x3033c2 < _0x5608bf.length; _0x3033c2++) if (_0x3033c2 !== _0x468e0d && $e(_0x1d2e13, _0x5d4ddf, _0x5608bf[_0x3033c2])) return !0;
  return !1;
}
function fn(_0x359a7a) {
  const _0x5efa2e = a0_0x5df3f;
  let _0x49ac45 = 0;
  for (let _0x148976 = 0; _0x148976 < _0x359a7a.length; _0x148976++) {
    let _0x36c7b7 = _0x359a7a[_0x148976], _0x45f1d6 = _0x359a7a[(_0x148976 + 1) % _0x359a7a.length];
    _0x49ac45 += _0x36c7b7[0] * _0x45f1d6[1] - _0x45f1d6[0] * _0x36c7b7[1];
  }
  return _0x49ac45 * 0.5;
}
function un(_0xbfb728) {
  const _0x4e3b87 = a0_0x5df3f;
  let _0x221ac3 = [];
  for (let _0x29bbc4 of _0xbfb728) !Number.isFinite(_0x29bbc4[0]) || !Number.isFinite(_0x29bbc4[1]) || (!_0x221ac3.length || Math.hypot(_0x29bbc4[0] - _0x221ac3[_0x221ac3.length - 1][0], _0x29bbc4[1] - _0x221ac3[_0x221ac3.length - 1][1]) > 0.12) && _0x221ac3.push(_0x29bbc4);
  return _0x221ac3.length > 2 && Math.hypot(_0x221ac3[0][0] - _0x221ac3[_0x221ac3.length - 1][0], _0x221ac3[0][1] - _0x221ac3[_0x221ac3.length - 1][1]) < 0.12 && _0x221ac3.pop(), _0x221ac3.length >= 3 && fn(_0x221ac3) < 0 && _0x221ac3.reverse(), _0x221ac3;
}
function Ko(_0x2dbc29, _0x591abd, _0x4f4c99, _0x1e00dd, _0x4c4550) {
  let _0x4910c2 = (_0x17cfe3, _0x4ca796, _0x4b7f5c) => {
    const _0x1d01e9 = a0_0x4940;
    if (!_0x17cfe3.length) return [];
    let _0x45829b = [];
    for (let _0x470e94 = 0; _0x470e94 < _0x17cfe3.length; _0x470e94++) {
      let _0x11d30c = _0x17cfe3[_0x470e94], _0xb0c99c = _0x17cfe3[(_0x470e94 + 1) % _0x17cfe3.length], _0x242319 = _0x4ca796(_0x11d30c), _0x5d085e = _0x4ca796(_0xb0c99c);
      _0x242319 && _0x5d085e ? _0x45829b.push(_0xb0c99c) : _0x242319 && !_0x5d085e ? _0x45829b.push(_0x4b7f5c(_0x11d30c, _0xb0c99c)) : !_0x242319 && _0x5d085e && (_0x45829b.push(_0x4b7f5c(_0x11d30c, _0xb0c99c)), _0x45829b.push(_0xb0c99c));
    }
    return _0x45829b;
  }, _0x1a7a7c = _0x2dbc29;
  return _0x1a7a7c = _0x4910c2(_0x1a7a7c, (_0x2c0741) => _0x2c0741[0] >= _0x591abd, (_0x51c41e, _0x12485f) => {
    let _0x2516a7 = (_0x591abd - _0x51c41e[0]) / (_0x12485f[0] - _0x51c41e[0] + 1e-12);
    return [_0x591abd, _0x51c41e[1] + _0x2516a7 * (_0x12485f[1] - _0x51c41e[1])];
  }), _0x1a7a7c = _0x4910c2(_0x1a7a7c, (_0xbad0a4) => _0xbad0a4[0] <= _0x1e00dd, (_0x2d16c2, _0x316534) => {
    let _0x59ee50 = (_0x1e00dd - _0x2d16c2[0]) / (_0x316534[0] - _0x2d16c2[0] + 1e-12);
    return [_0x1e00dd, _0x2d16c2[1] + _0x59ee50 * (_0x316534[1] - _0x2d16c2[1])];
  }), _0x1a7a7c = _0x4910c2(_0x1a7a7c, (_0x18c98c) => _0x18c98c[1] >= _0x4f4c99, (_0xab3d9e, _0x5d6144) => {
    let _0x4442eb = (_0x4f4c99 - _0xab3d9e[1]) / (_0x5d6144[1] - _0xab3d9e[1] + 1e-12);
    return [_0xab3d9e[0] + _0x4442eb * (_0x5d6144[0] - _0xab3d9e[0]), _0x4f4c99];
  }), _0x1a7a7c = _0x4910c2(_0x1a7a7c, (_0x16ee3f) => _0x16ee3f[1] <= _0x4c4550, (_0x440dec, _0x1b625e) => {
    let _0x32c388 = (_0x4c4550 - _0x440dec[1]) / (_0x1b625e[1] - _0x440dec[1] + 1e-12);
    return [_0x440dec[0] + _0x32c388 * (_0x1b625e[0] - _0x440dec[0]), _0x4c4550];
  }), _0x1a7a7c;
}
function _o(_0x24a3cf) {
  const _0x447e39 = a0_0x5df3f;
  if (!_0x24a3cf) return [];
  let _0x250266 = _0x24a3cf.toLowerCase(), _0x1d5cc1 = [["đông bắc", [0.707, -0.707]], ["tây bắc", [-0.707, -0.707]], ["đông nam", [0.707, 0.707]], ["tây nam", [-0.707, 0.707]], ["bắc", [0, -1]], ["nam", [0, 1]], ["đông", [1, 0]], ["tây", [-1, 0]]], _0x53a1ea = [], _0x289344 = _0x250266;
  for (let [_0x53e307, _0x2252bb] of _0x1d5cc1) _0x289344.includes(_0x53e307) && (_0x53a1ea.push(_0x2252bb), _0x289344 = _0x289344.split(_0x53e307).join(" "));
  return _0x53a1ea;
}
function jo(_0x1e8664, _0x53bfd8, _0x12fc7f) {
  const _0x3e12e7 = a0_0x5df3f;
  let _0x3b896b = _0x4a4900.MathUtils.degToRad(_0x12fc7f || 0), _0x5ccd29 = Math.cos(_0x3b896b), _0x318b8d = Math.sin(_0x3b896b);
  return [_0x1e8664 * _0x5ccd29 + _0x53bfd8 * _0x318b8d, -_0x1e8664 * _0x318b8d + _0x53bfd8 * _0x5ccd29];
}
function Un(_0x28302a, _0x44b35e, _0x29692f) {
  const _0x2b3f94 = a0_0x5df3f;
  let _0xb7fa7 = _0x4a4900.MathUtils.degToRad(-(_0x29692f || 0)), _0x1e8ae4 = Math.cos(_0xb7fa7), _0x148cd3 = Math.sin(_0xb7fa7), _0x2d4fb2 = _0x28302a * _0x1e8ae4 + _0x44b35e * _0x148cd3, _0x3922d1 = -_0x28302a * _0x148cd3 + _0x44b35e * _0x1e8ae4;
  return (_0x4a4900.MathUtils.radToDeg(Math.atan2(_0x2d4fb2, -_0x3922d1)) % 360 + 360) % 360;
}
function ge(_0x42aa99) {
  const _0x5d4623 = a0_0x5df3f;
  let _0x53c13d = (_0x42aa99 % 360 + 360) % 360;
  return ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"][Math.round(_0x53c13d / 45) % 8];
}
function mn(_0x218602) {
  const _0x3e45d5 = a0_0x5df3f;
  let _0x557568 = String(_0x218602?.typeKey || "").toLowerCase(), _0x105fcf = String(_0x218602?.type || "").toLowerCase(), _0x21cc3e = 1, _0x406264 = 1, _0x22ab2a = _0x105fcf.includes("+") || _0x105fcf.includes("plus"), _0x5aaae8 = _0x557568 === "studio" || _0x105fcf.includes("studio");
  return _0x5aaae8 ? (_0x21cc3e = 0, _0x406264 = 1) : _0x557568 === "4pn" || _0x105fcf.includes("4pn") || _0x105fcf.includes("4 phòng") ? (_0x21cc3e = 4, _0x406264 = 3) : _0x557568 === "3pn" || _0x557568 === "penthouse" || _0x557568 === "skyvilla" || _0x105fcf.includes("3pn") || _0x105fcf.includes("3 phòng") || _0x105fcf.includes("penthouse") || _0x105fcf.includes("villa") ? (_0x21cc3e = 3, _0x406264 = 2) : _0x557568 === "2pn" || _0x105fcf.includes("2pn") || _0x105fcf.includes("2 phòng") ? (_0x21cc3e = 2, _0x406264 = _0x105fcf.includes("1wc") ? 1 : 2) : _0x557568 === "1pn" || _0x105fcf.includes("1pn") || _0x105fcf.includes("1 phòng") ? (_0x21cc3e = 1, _0x406264 = 1) : _0x557568 === "loft" && (_0x21cc3e = _0x105fcf.includes("2pn") ? 2 : 1, _0x406264 = _0x105fcf.includes("2wc") ? 2 : 1), { beds: _0x21cc3e, baths: _0x406264, hasStudy: _0x22ab2a, isStudio: _0x5aaae8 };
}
var gn = class {
  constructor(_0x2c7202, _0x275312, _0xb87b90, _0x4b9872, _0xdb76ac, _0x121ef7, _0x4a59e7, _0x26bada, _0x260684) {
    const _0x58c3d0 = a0_0x5df3f;
    this.ox = _0x2c7202, this.oz = _0x275312, this.ux = _0xb87b90[0], this.uz = _0xb87b90[1], this.vx = _0x4b9872[0], this.vz = _0x4b9872[1], this.baseY = _0xdb76ac, this.poly = _0x121ef7, this.W = _0x4a59e7, this.D = _0x26bada, this.theme = _0x260684, this.angleY = Math.atan2(-this.uz, this.ux), this.buckets = {}, this.roomLabels = [], this.polyUV = _0x121ef7.map((_0x24e77d) => {
      let _0x36ebdb = _0x24e77d[0] - _0x2c7202, _0x415811 = _0x24e77d[1] - _0x275312;
      return [_0x36ebdb * this.ux + _0x415811 * this.uz, _0x36ebdb * this.vx + _0x415811 * this.vz];
    });
  }
  uvToXZ(_0x402887, _0x2e2ef8) {
    return [this.ox + _0x402887 * this.ux + _0x2e2ef8 * this.vx, this.oz + _0x402887 * this.uz + _0x2e2ef8 * this.vz];
  }
  pushGeo(_0xc68e63, _0x3b27c6) {
    const _0x2bbaa5 = a0_0x5df3f;
    this.buckets[_0xc68e63] || (this.buckets[_0xc68e63] = []), this.buckets[_0xc68e63].push(_0x3b27c6);
  }
  isInside(_0x801e33, _0x5e30f4, _0x4aadc7 = 0.05) {
    const _0x364e22 = a0_0x5df3f;
    let [_0x1874ec, _0x37b2c2] = this.uvToXZ(_0x801e33, _0x5e30f4);
    if (!$e(_0x1874ec, _0x37b2c2, this.poly)) return !1;
    if (_0x4aadc7 <= 0) return !0;
    let _0x316880 = [[_0x4aadc7, 0], [-_0x4aadc7, 0], [0, _0x4aadc7], [0, -_0x4aadc7]];
    for (let [_0x4e1e6b, _0x31d813] of _0x316880) {
      let [_0x26bf4d, _0x810403] = this.uvToXZ(_0x801e33 + _0x4e1e6b, _0x5e30f4 + _0x31d813);
      if (!$e(_0x26bf4d, _0x810403, this.poly)) return !1;
    }
    return !0;
  }
  addBoxRaw(_0xb1f81d, _0x24c6c0, _0x219afa, _0x3fdfb3, _0xf70c90, _0xd288a0, _0x535d36, _0x3dc157 = 0, _0x28231f = 0, _0x5f47d2 = 0) {
    const _0x32484d = a0_0x5df3f;
    if (_0xf70c90 <= 0.015 || _0xd288a0 <= 8e-3 || _0x535d36 <= 0.015) return;
    let _0x3f2c3e = new _0x4a4900.BoxGeometry(_0xf70c90, _0xd288a0, _0x535d36);
    _0x28231f && _0x3f2c3e.rotateX(_0x28231f), _0x5f47d2 && _0x3f2c3e.rotateZ(_0x5f47d2), _0x3dc157 && _0x3f2c3e.rotateY(_0x3dc157), _0x3f2c3e.translate(_0x24c6c0, _0x219afa, _0x3fdfb3), this.pushGeo(_0xb1f81d, _0x3f2c3e);
  }
  boxUV(_0x2cf1dd, _0x240e16, _0x17b090, _0x21df4f, _0x5345a8, _0x212f6b, _0x571c40, _0x597269 = !0) {
    const _0x21c13d = a0_0x5df3f;
    let _0xbe7c0d = Math.abs(_0x21df4f - _0x240e16), _0x5ca977 = Math.abs(_0x5345a8 - _0x17b090), _0x9232b4 = Math.abs(_0x571c40 - _0x212f6b);
    if (_0xbe7c0d < 0.02 || _0x5ca977 < 0.02 || _0x9232b4 < 6e-3) return !1;
    let _0x5184cf = (_0x240e16 + _0x21df4f) * 0.5, _0x2705dd = (_0x17b090 + _0x5345a8) * 0.5;
    if (_0x597269 && !this.isInside(_0x5184cf, _0x2705dd, 0.03)) return !1;
    let [_0x15af48, _0x560413] = this.uvToXZ(_0x5184cf, _0x2705dd);
    return this.addBoxRaw(_0x2cf1dd, _0x15af48, this.baseY + (_0x212f6b + _0x571c40) * 0.5, _0x560413, _0xbe7c0d, _0x9232b4, _0x5ca977, this.angleY), !0;
  }
  cylUV(_0x1c6cdb, _0x509b25, _0xf66ea6, _0xdb93a8, _0x4e8135, _0x5edfb7, _0x2bf895, _0x5575b = 18, _0x2ccb22 = !0) {
    const _0x365c2e = a0_0x5df3f;
    let _0x48d49a = Math.abs(_0x2bf895 - _0x5edfb7);
    if (_0xdb93a8 < 0.015 || _0x4e8135 < 0.015 || _0x48d49a < 5e-3 || _0x2ccb22 && !this.isInside(_0x509b25, _0xf66ea6, 0.03)) return !1;
    let [_0x2ce2c1, _0x1fae7c] = this.uvToXZ(_0x509b25, _0xf66ea6), _0x2cca96 = new _0x4a4900.CylinderGeometry(1, 1, _0x48d49a, _0x5575b);
    return _0x2cca96.scale(_0xdb93a8, 1, _0x4e8135), this.angleY && _0x2cca96.rotateY(this.angleY), _0x2cca96.translate(_0x2ce2c1, this.baseY + (_0x5edfb7 + _0x2bf895) * 0.5, _0x1fae7c), this.pushGeo(_0x1c6cdb, _0x2cca96), !0;
  }
  aoRectUV(_0xb8b4f1, _0x2ff07e, _0x33b96a, _0xae2143, _0x51464a = 0.06, _0x31a26c = 0.056) {
    const _0x4cbb44 = a0_0x5df3f;
    this.boxUV("aoShadow", _0xb8b4f1 - _0x51464a, _0x2ff07e - _0x51464a, _0x33b96a + _0x51464a, _0xae2143 + _0x51464a, _0x31a26c, _0x31a26c + 8e-3, !0);
  }
  aoOvalUV(_0x18a097, _0x11c452, _0x5b382f, _0x399dce, _0xf5325a = 0.06, _0x36adf0 = 0.056) {
    const _0x2404d0 = a0_0x5df3f;
    this.cylUV("aoShadow", _0x18a097, _0x11c452, _0x5b382f + _0xf5325a, _0x399dce + _0xf5325a, _0x36adf0, _0x36adf0 + 8e-3, 16, !0);
  }
  addZoneFloorUV(_0x106521, _0x2656a8, _0x2c93c0, _0x5ca40b, _0x5465f4, _0x51324a = 0.032, _0x3f35df = 2.4) {
    const _0x3616e1 = a0_0x5df3f;
    let _0x28501f = Ko(this.polyUV, _0x2656a8, _0x2c93c0, _0x5ca40b, _0x5465f4);
    if (_0x28501f.length < 3) return;
    let _0x289b84 = _0x28501f.map((_0x4a8cf5) => this.uvToXZ(_0x4a8cf5[0], _0x4a8cf5[1])), _0x3a3550 = un(_0x289b84);
    if (_0x3a3550.length < 3 || Math.abs(fn(_0x3a3550)) < 0.16) return;
    let _0x2bf21f = new _0x4a4900.Shape(_0x3a3550.map((_0x43537c) => new _0x4a4900.Vector2(_0x43537c[0], -_0x43537c[1]))), _0x5e8eb9 = new _0x4a4900.ShapeGeometry(_0x2bf21f, 4);
    _0x5e8eb9.rotateX(-Math.PI / 2), _0x5e8eb9.translate(0, this.baseY + _0x51324a, 0);
    let _0x449402 = _0x5e8eb9.getAttribute("position"), _0x43c01f = new Float32Array(_0x449402.count * 2);
    for (let _0x533367 = 0; _0x533367 < _0x449402.count; _0x533367++) {
      let _0x4f828f = _0x449402.getX(_0x533367) - this.ox, _0x1b15ab = _0x449402.getZ(_0x533367) - this.oz, _0x33f2a4 = _0x4f828f * this.ux + _0x1b15ab * this.uz, _0x148ac7 = _0x4f828f * this.vx + _0x1b15ab * this.vz;
      _0x43c01f[_0x533367 * 2] = _0x33f2a4 / _0x3f35df, _0x43c01f[_0x533367 * 2 + 1] = _0x148ac7 / _0x3f35df;
    }
    _0x5e8eb9.setAttribute("uv", new _0x4a4900.BufferAttribute(_0x43c01f, 2)), this.pushGeo(_0x106521, _0x5e8eb9);
  }
  addWallSegXZ(_0x445f96, _0x4b4f1b, _0x344283, _0x40cee6, _0x1e71d2, _0x5a3b6, _0x1e3fe7 = 0, _0x3a03fd = !0, _0x2740fd = "wallPlaster") {
    const _0xc2ba98 = a0_0x5df3f;
    let _0x1015ae = _0x344283 - _0x445f96, _0x1ad7ea = _0x40cee6 - _0x4b4f1b, _0x3759bb = Math.hypot(_0x1015ae, _0x1ad7ea);
    if (_0x3759bb < 0.08) return;
    let _0x2efbac = (_0x445f96 + _0x344283) * 0.5, _0x4a484d = (_0x4b4f1b + _0x40cee6) * 0.5, _0x94f834 = Math.atan2(-_0x1ad7ea, _0x1015ae), _0x6dda5d = _0x3a03fd ? Math.max(0.06, _0x5a3b6 - 0.072) : _0x5a3b6;
    this.addBoxRaw(_0x2740fd, _0x2efbac, this.baseY + _0x1e3fe7 + _0x6dda5d * 0.5, _0x4a484d, _0x3759bb + _0x1e71d2 * 0.45, _0x6dda5d, _0x1e71d2, _0x94f834), _0x1e3fe7 === 0 && _0x2740fd === "wallPlaster" && (this.addBoxRaw("baseboard", _0x2efbac, this.baseY + 0.06, _0x4a484d, _0x3759bb + _0x1e71d2 * 0.48, 0.09, _0x1e71d2 + 0.018, _0x94f834), this.addBoxRaw("aoShadow", _0x2efbac, this.baseY + 0.056, _0x4a484d, _0x3759bb + _0x1e71d2 * 0.55, 9e-3, _0x1e71d2 + 0.14, _0x94f834)), _0x3a03fd && this.addBoxRaw("wallCap", _0x2efbac, this.baseY + _0x1e3fe7 + _0x6dda5d + 0.038, _0x4a484d, _0x3759bb + _0x1e71d2 * 0.52, 0.076, _0x1e71d2 + 0.022, _0x94f834);
  }
  wallUVClipped(_0x53dc2f, _0x58f79c, _0x12050e, _0x5a3962, _0x2a3bb3 = 1.92, _0x2bf345 = -1, _0x54aeca = 0.82) {
    const _0x131638 = a0_0x5df3f;
    let _0x1d1847 = [], _0x322f82 = -1;
    for (let _0x6f242f = 0; _0x6f242f <= 28; _0x6f242f++) {
      let _0x50f2ff = _0x6f242f / 28, _0x3ad608 = _0x53dc2f + (_0x12050e - _0x53dc2f) * _0x50f2ff, _0x5746e4 = _0x58f79c + (_0x5a3962 - _0x58f79c) * _0x50f2ff, _0x56eda9 = this.isInside(_0x3ad608, _0x5746e4, 0.04);
      _0x56eda9 && _0x322f82 < 0 ? _0x322f82 = _0x50f2ff : !_0x56eda9 && _0x322f82 >= 0 && (_0x1d1847.push([_0x322f82, (_0x6f242f - 1) / 28]), _0x322f82 = -1);
    }
    if (_0x322f82 >= 0 && _0x1d1847.push([_0x322f82, 1]), !_0x1d1847.length) return;
    _0x1d1847.sort((_0x17b647, _0x2bf588) => _0x2bf588[1] - _0x2bf588[0] - (_0x17b647[1] - _0x17b647[0]));
    let [_0x15ccfd, _0x37ebe7] = _0x1d1847[0], _0x909556 = _0x53dc2f + (_0x12050e - _0x53dc2f) * _0x15ccfd, _0x4a9901 = _0x58f79c + (_0x5a3962 - _0x58f79c) * _0x15ccfd, _0x3e1d3d = _0x53dc2f + (_0x12050e - _0x53dc2f) * _0x37ebe7, _0x2089fa = _0x58f79c + (_0x5a3962 - _0x58f79c) * _0x37ebe7, _0x5623b2 = _0x3e1d3d - _0x909556, _0x4e6e04 = _0x2089fa - _0x4a9901, _0x3cb5b0 = Math.hypot(_0x5623b2, _0x4e6e04);
    if (_0x3cb5b0 < 0.35) return;
    let _0xae488 = 0.095;
    if (_0x2bf345 >= 0 && _0x3cb5b0 > _0x54aeca + 0.42) {
      let _0x4ef6d6 = _0x2bf345 * _0x3cb5b0, _0x3885c3 = Math.max(0.14, _0x4ef6d6 - _0x54aeca * 0.5) / _0x3cb5b0, _0x4131c3 = Math.min(_0x3cb5b0 - 0.14, _0x4ef6d6 + _0x54aeca * 0.5) / _0x3cb5b0;
      if (_0x3885c3 > 0.04) {
        let [_0x7c9d26, _0x542d1f] = this.uvToXZ(_0x909556, _0x4a9901), [_0x32432c, _0x3e3df7] = this.uvToXZ(_0x909556 + _0x5623b2 * _0x3885c3, _0x4a9901 + _0x4e6e04 * _0x3885c3);
        this.addWallSegXZ(_0x7c9d26, _0x542d1f, _0x32432c, _0x3e3df7, _0xae488, _0x2a3bb3, 0, !0);
      }
      if (1 - _0x4131c3 > 0.04) {
        let [_0x24183e, _0x54cef8] = this.uvToXZ(_0x909556 + _0x5623b2 * _0x4131c3, _0x4a9901 + _0x4e6e04 * _0x4131c3), [_0x4e5d43, _0x57d8b3] = this.uvToXZ(_0x3e1d3d, _0x2089fa);
        this.addWallSegXZ(_0x24183e, _0x54cef8, _0x4e5d43, _0x57d8b3, _0xae488, _0x2a3bb3, 0, !0);
      }
      let [_0xe18af6, _0x32bb6c] = this.uvToXZ(_0x909556 + _0x5623b2 * _0x3885c3, _0x4a9901 + _0x4e6e04 * _0x3885c3), [_0x348e89, _0x16469b] = this.uvToXZ(_0x909556 + _0x5623b2 * _0x4131c3, _0x4a9901 + _0x4e6e04 * _0x4131c3), _0xb4443f = Math.atan2(-(_0x16469b - _0x32bb6c), _0x348e89 - _0xe18af6), _0x405ea5 = Math.min(0.76, Math.hypot(_0x348e89 - _0xe18af6, _0x16469b - _0x32bb6c) - 0.06);
      this.addBoxRaw("woodDark", _0xe18af6, this.baseY + (_0x2a3bb3 - 0.08) * 0.5, _0x32bb6c, 0.06, _0x2a3bb3 - 0.08, _0xae488 + 0.02, _0xb4443f), this.addBoxRaw("woodDark", _0x348e89, this.baseY + (_0x2a3bb3 - 0.08) * 0.5, _0x16469b, 0.06, _0x2a3bb3 - 0.08, _0xae488 + 0.02, _0xb4443f);
      let _0x126672 = _0xb4443f + 0.62, _0xd6d85d = _0xe18af6 + Math.cos(_0x126672) * _0x405ea5 * 0.5, _0x4206b5 = _0x32bb6c - Math.sin(_0x126672) * _0x405ea5 * 0.5;
      this.addBoxRaw("wood", _0xd6d85d, this.baseY + (_0x2a3bb3 - 0.18) * 0.5, _0x4206b5, _0x405ea5, _0x2a3bb3 - 0.18, 0.042, _0x126672);
    } else {
      let [_0x1ee68a, _0x39b863] = this.uvToXZ(_0x909556, _0x4a9901), [_0x56266e, _0x2b77fa] = this.uvToXZ(_0x3e1d3d, _0x2089fa);
      this.addWallSegXZ(_0x1ee68a, _0x39b863, _0x56266e, _0x2b77fa, _0xae488, _0x2a3bb3, 0, !0);
    }
  }
  glassWallUV(_0x35f2de, _0x8bd9ee, _0x24cb01, _0x6e6497, _0x1c168a = 1.98) {
    const _0x3dfa2b = a0_0x5df3f;
    let _0x282e6e = [], _0x3ca00c = -1;
    for (let _0x11db48 = 0; _0x11db48 <= 32; _0x11db48++) {
      let _0x9f030f = _0x11db48 / 32, _0x2eae08 = _0x35f2de + (_0x24cb01 - _0x35f2de) * _0x9f030f, _0xfb81a7 = _0x8bd9ee + (_0x6e6497 - _0x8bd9ee) * _0x9f030f, _0x131e86 = this.isInside(_0x2eae08, _0xfb81a7, 0.08);
      _0x131e86 && _0x3ca00c < 0 ? _0x3ca00c = _0x9f030f : !_0x131e86 && _0x3ca00c >= 0 && (_0x282e6e.push([_0x3ca00c, (_0x11db48 - 1) / 32]), _0x3ca00c = -1);
    }
    _0x3ca00c >= 0 && _0x282e6e.push([_0x3ca00c, 1]);
    for (let [_0x14adf9, _0xdb334] of _0x282e6e) {
      let _0x360cbb = _0x35f2de + (_0x24cb01 - _0x35f2de) * _0x14adf9, _0x324e73 = _0x8bd9ee + (_0x6e6497 - _0x8bd9ee) * _0x14adf9, _0x1ca071 = _0x35f2de + (_0x24cb01 - _0x35f2de) * _0xdb334, _0x154108 = _0x8bd9ee + (_0x6e6497 - _0x8bd9ee) * _0xdb334, [_0x2418a6, _0x1b075c] = this.uvToXZ(_0x360cbb, _0x324e73), [_0x2492b4, _0x3450fe] = this.uvToXZ(_0x1ca071, _0x154108), _0x4e6e32 = Math.hypot(_0x2492b4 - _0x2418a6, _0x3450fe - _0x1b075c);
      if (_0x4e6e32 < 0.45) continue;
      let _0x34e13a = Math.atan2(-(_0x3450fe - _0x1b075c), _0x2492b4 - _0x2418a6), _0x1ad520 = (_0x2418a6 + _0x2492b4) * 0.5, _0xf0cb6a = (_0x1b075c + _0x3450fe) * 0.5;
      this.addBoxRaw("mullion", _0x1ad520, this.baseY + 0.035, _0xf0cb6a, _0x4e6e32, 0.055, 0.07, _0x34e13a), this.addBoxRaw("mullion", _0x1ad520, this.baseY + _0x1c168a - 0.035, _0xf0cb6a, _0x4e6e32, 0.055, 0.07, _0x34e13a), this.addBoxRaw("glass", _0x1ad520, this.baseY + _0x1c168a * 0.5, _0xf0cb6a, _0x4e6e32 - 0.06, _0x1c168a - 0.1, 0.022, _0x34e13a);
      let _0x2a6fc3 = Math.max(2, Math.round(_0x4e6e32 / 1.35));
      for (let _0x18d523 = 0; _0x18d523 <= _0x2a6fc3; _0x18d523++) {
        let _0x2107ec = _0x18d523 / _0x2a6fc3;
        this.addBoxRaw("mullion", _0x2418a6 + (_0x2492b4 - _0x2418a6) * _0x2107ec, this.baseY + _0x1c168a * 0.5, _0x1b075c + (_0x3450fe - _0x1b075c) * _0x2107ec, 0.044, _0x1c168a, 0.064, _0x34e13a);
      }
    }
  }
  addBalconyRailingXZ(_0x3e461e, _0x718791, _0x13b989, _0x32c822) {
    const _0x30dc94 = a0_0x5df3f;
    let _0x51f95c = Math.hypot(_0x13b989 - _0x3e461e, _0x32c822 - _0x718791);
    if (_0x51f95c < 0.35) return;
    let _0x289cc9 = Math.atan2(-(_0x32c822 - _0x718791), _0x13b989 - _0x3e461e), _0x14e1ae = (_0x3e461e + _0x13b989) * 0.5, _0x2f4083 = (_0x718791 + _0x32c822) * 0.5, _0x43b0f1 = 1.08;
    this.addBoxRaw("wallPlaster", _0x14e1ae, this.baseY + 0.07, _0x2f4083, _0x51f95c, 0.14, 0.12, _0x289cc9), this.addBoxRaw("glass", _0x14e1ae, this.baseY + 0.58, _0x2f4083, _0x51f95c - 0.06, 0.86, 0.025, _0x289cc9), this.addBoxRaw("mullion", _0x14e1ae, this.baseY + _0x43b0f1, _0x2f4083, _0x51f95c, 0.05, 0.065, _0x289cc9);
    let _0x42bbe2 = Math.max(2, Math.round(_0x51f95c / 1.4));
    for (let _0x13a506 = 0; _0x13a506 <= _0x42bbe2; _0x13a506++) {
      let _0x1d1dcb = _0x13a506 / _0x42bbe2;
      this.addBoxRaw("mullion", _0x3e461e + (_0x13b989 - _0x3e461e) * _0x1d1dcb, this.baseY + _0x43b0f1 * 0.5, _0x718791 + (_0x32c822 - _0x718791) * _0x1d1dcb, 0.045, _0x43b0f1, 0.055, _0x289cc9);
    }
  }
  addWindowWallXZ(_0x4c02ac, _0x3ff10a, _0x212786, _0x5e53cc, _0x4cdbb1 = 1.92) {
    const _0x352734 = a0_0x5df3f;
    let _0x10bfa7 = Math.hypot(_0x212786 - _0x4c02ac, _0x5e53cc - _0x3ff10a);
    if (_0x10bfa7 < 2.6) {
      this.addWallSegXZ(_0x4c02ac, _0x3ff10a, _0x212786, _0x5e53cc, 0.13, _0x4cdbb1, 0, !0);
      return;
    }
    let _0x26f84b = Math.atan2(-(_0x5e53cc - _0x3ff10a), _0x212786 - _0x4c02ac), _0x155553 = (_0x4c02ac + _0x212786) * 0.5, _0x1c923d = (_0x3ff10a + _0x5e53cc) * 0.5, _0x4a4bf8 = Math.max(0.55, _0x10bfa7 * 0.24), _0x36a881 = (_0x212786 - _0x4c02ac) / _0x10bfa7, _0x2c0ecd = (_0x5e53cc - _0x3ff10a) / _0x10bfa7;
    this.addWallSegXZ(_0x4c02ac, _0x3ff10a, _0x4c02ac + _0x36a881 * _0x4a4bf8, _0x3ff10a + _0x2c0ecd * _0x4a4bf8, 0.13, _0x4cdbb1, 0, !0), this.addWallSegXZ(_0x212786 - _0x36a881 * _0x4a4bf8, _0x5e53cc - _0x2c0ecd * _0x4a4bf8, _0x212786, _0x5e53cc, 0.13, _0x4cdbb1, 0, !0);
    let _0x210fff = 0.86, _0x4e1516 = Math.max(0.4, _0x10bfa7 - _0x4a4bf8 * 2);
    this.addBoxRaw("wallPlaster", _0x155553, this.baseY + _0x210fff * 0.5, _0x1c923d, _0x4e1516, _0x210fff, 0.13, _0x26f84b), this.addBoxRaw("baseboard", _0x155553, this.baseY + 0.06, _0x1c923d, _0x4e1516, 0.09, 0.145, _0x26f84b);
    let _0x52fc32 = _0x4cdbb1 - _0x210fff - 0.08;
    this.addBoxRaw("glass", _0x155553, this.baseY + _0x210fff + _0x52fc32 * 0.5, _0x1c923d, _0x4e1516, _0x52fc32, 0.022, _0x26f84b), this.addBoxRaw("mullion", _0x155553, this.baseY + _0x210fff + 0.02, _0x1c923d, _0x4e1516, 0.04, 0.075, _0x26f84b), this.addBoxRaw("mullion", _0x155553, this.baseY + _0x4cdbb1 - 0.05, _0x1c923d, _0x4e1516, 0.045, 0.075, _0x26f84b), this.addBoxRaw("mullion", _0x155553, this.baseY + _0x210fff + _0x52fc32 * 0.5, _0x1c923d, 0.04, _0x52fc32, 0.06, _0x26f84b);
  }
  placeBed(_0x1d7b45, _0x49ae03, _0x5ccdd7, _0x360a99, _0x2352db = "left", _0x301848 = {}) {
    const _0x15a1d4 = a0_0x5df3f;
    let _0x33c676 = _0x5ccdd7 - _0x1d7b45, _0x5f0f26 = _0x360a99 - _0x49ae03;
    if (_0x33c676 < 1.1 || _0x5f0f26 < 1.1) return;
    let _0xf14ec2 = (_0x1d7b45 + _0x5ccdd7) * 0.5, _0x294821 = (_0x49ae03 + _0x360a99) * 0.5, _0x5f237a = _0x2352db === "left" || _0x2352db === "right", _0x150a77 = _0x5f237a ? Math.max(1.55, Math.min(2.04, _0x33c676 * 0.86)) : Math.max(1.55, Math.min(2.04, _0x5f0f26 * 0.86)), _0x20d9db = _0x5f237a ? Math.max(1.22, Math.min(1.68, _0x5f0f26 * 0.68)) : Math.max(1.22, Math.min(1.68, _0x33c676 * 0.68)), _0x1a200d, _0x413159, _0x2cd891, _0x24e9af;
    if (_0x2352db === "left" ? (_0x1a200d = _0x1d7b45 + 0.12, _0x413159 = _0x1a200d + _0x150a77, _0x2cd891 = _0x294821 - _0x20d9db * 0.5, _0x24e9af = _0x294821 + _0x20d9db * 0.5) : _0x2352db === "right" ? (_0x413159 = _0x5ccdd7 - 0.12, _0x1a200d = _0x413159 - _0x150a77, _0x2cd891 = _0x294821 - _0x20d9db * 0.5, _0x24e9af = _0x294821 + _0x20d9db * 0.5) : _0x2352db === "bottom" ? (_0x1a200d = _0xf14ec2 - _0x20d9db * 0.5, _0x413159 = _0xf14ec2 + _0x20d9db * 0.5, _0x2cd891 = _0x49ae03 + 0.12, _0x24e9af = _0x2cd891 + _0x150a77) : (_0x1a200d = _0xf14ec2 - _0x20d9db * 0.5, _0x413159 = _0xf14ec2 + _0x20d9db * 0.5, _0x24e9af = _0x360a99 - 0.12, _0x2cd891 = _0x24e9af - _0x150a77), this.theme.bedHasRug)
      if (this.theme.bedRugShape === "round") {
        let _0x4d7845 = Math.min(Math.max(_0x150a77, _0x20d9db) * 0.62, Math.min(_0x33c676, _0x5f0f26) * 0.52);
        this.cylUV("rug", (_0x1a200d + _0x413159) * 0.5, (_0x2cd891 + _0x24e9af) * 0.5, _0x4d7845, _0x4d7845, 0.044, 0.062, 24);
      } else this.boxUV("rug", _0x1a200d - 0.22, _0x2cd891 - 0.24, _0x413159 + 0.22, _0x24e9af + 0.24, 0.044, 0.062);
    if (this.aoRectUV(_0x1a200d, _0x2cd891, _0x413159, _0x24e9af, 0.08, 0.058), this.boxUV("woodDark", _0x1a200d, _0x2cd891, _0x413159, _0x24e9af, 0.08, 0.29), this.boxUV("sheet", _0x1a200d + 0.04, _0x2cd891 + 0.04, _0x413159 - 0.04, _0x24e9af - 0.04, 0.28, 0.5), _0x2352db === "left" || _0x2352db === "right") {
      let _0x411b5f = _0x2352db === "left" ? 1 : -1, _0x3cac5a = _0x2352db === "left" ? _0x1a200d : _0x413159, _0x30c7c8 = _0x2352db === "left" ? _0x413159 : _0x1a200d;
      this.boxUV("woodDark", _0x3cac5a - _0x411b5f * 0.09, _0x2cd891 - 0.05, _0x3cac5a + _0x411b5f * 0.02, _0x24e9af + 0.05, 0.06, 1.06), this.boxUV("sofa", _0x3cac5a + _0x411b5f * 0.01, _0x2cd891 + 0.02, _0x3cac5a + _0x411b5f * 0.08, _0x24e9af - 0.02, 0.44, 0.98);
      let _0x2d44f9 = _0x3cac5a + _0x411b5f * (_0x150a77 * 0.28);
      this.boxUV("duvet", Math.min(_0x2d44f9, _0x30c7c8), _0x2cd891 + 0.02, Math.max(_0x2d44f9, _0x30c7c8), _0x24e9af - 0.02, 0.47, 0.56);
      let _0x1c1950 = _0x30c7c8 - _0x411b5f * (_0x150a77 * 0.26), _0x164caa = _0x30c7c8 - _0x411b5f * (_0x150a77 * 0.06);
      this.boxUV("pillowAccent", Math.min(_0x1c1950, _0x164caa), _0x2cd891 + 0.01, Math.max(_0x1c1950, _0x164caa), _0x24e9af - 0.01, 0.55, 0.59);
      let _0xb41085 = _0x3cac5a + _0x411b5f * 0.11, _0x45fa19 = _0x3cac5a + _0x411b5f * 0.44;
      this.boxUV("pillow", Math.min(_0xb41085, _0x45fa19), _0x2cd891 + 0.1, Math.max(_0xb41085, _0x45fa19), _0x294821 - 0.05, 0.5, 0.65), this.boxUV("pillow", Math.min(_0xb41085, _0x45fa19), _0x294821 + 0.05, Math.max(_0xb41085, _0x45fa19), _0x24e9af - 0.1, 0.5, 0.65);
      let _0x289ec7 = _0x3cac5a + _0x411b5f * 0.4, _0x40de71 = _0x3cac5a + _0x411b5f * 0.58;
      if (this.boxUV("pillowAccent", Math.min(_0x289ec7, _0x40de71), _0x2cd891 + 0.22, Math.max(_0x289ec7, _0x40de71), _0x294821 - 0.1, 0.52, 0.69), this.boxUV(_0x301848.dualPillow ? "sofaPillow" : "pillowAccent", Math.min(_0x289ec7, _0x40de71), _0x294821 + 0.1, Math.max(_0x289ec7, _0x40de71), _0x24e9af - 0.22, 0.52, 0.69), _0x301848.nightstands !== !1) {
        let _0x5558ee = _0x3cac5a + _0x411b5f * 0.24;
        if (_0x2cd891 - _0x49ae03 > 0.34) {
          let _0x2bc07b = _0x2cd891 - 0.24;
          this.cylUV("wood", _0x5558ee, _0x2bc07b, 0.19, 0.19, 0.06, 0.48, 14), this.cylUV("metal", _0x5558ee, _0x2bc07b, 0.035, 0.035, 0.48, 0.62, 10), this.cylUV("lampGlow", _0x5558ee, _0x2bc07b, 0.11, 0.11, 0.6, 0.78, 12);
        }
        if (_0x360a99 - _0x24e9af > 0.34) {
          let _0xf1a78 = _0x24e9af + 0.24;
          this.cylUV("wood", _0x5558ee, _0xf1a78, 0.19, 0.19, 0.06, 0.48, 14), this.cylUV("metal", _0x5558ee, _0xf1a78, 0.035, 0.035, 0.48, 0.62, 10), this.cylUV("lampGlow", _0x5558ee, _0xf1a78, 0.11, 0.11, 0.6, 0.78, 12);
        }
      }
    } else {
      let _0x4df96d = _0x2352db === "bottom" ? 1 : -1, _0x1b182e = _0x2352db === "bottom" ? _0x2cd891 : _0x24e9af, _0x5ef6d7 = _0x2352db === "bottom" ? _0x24e9af : _0x2cd891;
      this.boxUV("woodDark", _0x1a200d - 0.05, _0x1b182e - _0x4df96d * 0.09, _0x413159 + 0.05, _0x1b182e + _0x4df96d * 0.02, 0.06, 1.06), this.boxUV("sofa", _0x1a200d + 0.02, _0x1b182e + _0x4df96d * 0.01, _0x413159 - 0.02, _0x1b182e + _0x4df96d * 0.08, 0.44, 0.98);
      let _0x712fef = _0x1b182e + _0x4df96d * (_0x150a77 * 0.28);
      this.boxUV("duvet", _0x1a200d + 0.02, Math.min(_0x712fef, _0x5ef6d7), _0x413159 - 0.02, Math.max(_0x712fef, _0x5ef6d7), 0.47, 0.56);
      let _0x531197 = _0x5ef6d7 - _0x4df96d * (_0x150a77 * 0.26), _0x406431 = _0x5ef6d7 - _0x4df96d * (_0x150a77 * 0.06);
      this.boxUV("pillowAccent", _0x1a200d + 0.01, Math.min(_0x531197, _0x406431), _0x413159 - 0.01, Math.max(_0x531197, _0x406431), 0.55, 0.59);
      let _0x3c0a41 = _0x1b182e + _0x4df96d * 0.11, _0x944c4b = _0x1b182e + _0x4df96d * 0.44;
      this.boxUV("pillow", _0x1a200d + 0.1, Math.min(_0x3c0a41, _0x944c4b), _0xf14ec2 - 0.05, Math.max(_0x3c0a41, _0x944c4b), 0.5, 0.65), this.boxUV("pillow", _0xf14ec2 + 0.05, Math.min(_0x3c0a41, _0x944c4b), _0x413159 - 0.1, Math.max(_0x3c0a41, _0x944c4b), 0.5, 0.65);
      let _0x11c546 = _0x1b182e + _0x4df96d * 0.4, _0x8f0d95 = _0x1b182e + _0x4df96d * 0.58;
      if (this.boxUV("pillowAccent", _0x1a200d + 0.22, Math.min(_0x11c546, _0x8f0d95), _0xf14ec2 - 0.1, Math.max(_0x11c546, _0x8f0d95), 0.52, 0.69), this.boxUV("pillowAccent", _0xf14ec2 + 0.1, Math.min(_0x11c546, _0x8f0d95), _0x413159 - 0.22, Math.max(_0x11c546, _0x8f0d95), 0.52, 0.69), _0x301848.nightstands !== !1) {
        let _0x5e370f = _0x1b182e + _0x4df96d * 0.24;
        if (_0x1a200d - _0x1d7b45 > 0.34) {
          let _0x33640d = _0x1a200d - 0.24;
          this.cylUV("wood", _0x33640d, _0x5e370f, 0.19, 0.19, 0.06, 0.48, 14), this.cylUV("lampGlow", _0x33640d, _0x5e370f, 0.11, 0.11, 0.58, 0.76, 12);
        }
        if (_0x5ccdd7 - _0x413159 > 0.34) {
          let _0x186e9b = _0x413159 + 0.24;
          this.cylUV("wood", _0x186e9b, _0x5e370f, 0.19, 0.19, 0.06, 0.48, 14), this.cylUV("lampGlow", _0x186e9b, _0x5e370f, 0.11, 0.11, 0.58, 0.76, 12);
        }
      }
    }
  }
  placeSofa(_0x1cb416, _0x1c85dc, _0x1f2b3a, _0x3c529a, _0x7238a1 = "left", _0x54ffc9 = {}) {
    const _0x21f4c5 = a0_0x5df3f;
    let _0x3bdc4b = _0x1f2b3a - _0x1cb416, _0x5dbdf4 = _0x3c529a - _0x1c85dc;
    if (_0x3bdc4b < 0.55 || _0x5dbdf4 < 0.55) return;
    let _0x2839af = (_0x1cb416 + _0x1f2b3a) * 0.5, _0x25c5b6 = (_0x1c85dc + _0x3c529a) * 0.5, _0x4e5349 = _0x7238a1 === "left" || _0x7238a1 === "right", _0x40a95b = _0x4e5349 ? Math.min(_0x54ffc9.compact ? 1.65 : 2.35, _0x5dbdf4 * 0.92) : Math.min(_0x54ffc9.compact ? 1.65 : 2.35, _0x3bdc4b * 0.92), _0xab0a0e = Math.min(0.86, Math.max(0.68, _0x4e5349 ? _0x3bdc4b * 0.92 : _0x5dbdf4 * 0.92)), _0x14f945 = _0x40a95b > 1.85 ? 3 : 2;
    if (_0x4e5349) {
      let _0x5c66ff = _0x7238a1 === "left" ? _0x1cb416 + 0.06 : _0x1f2b3a - 0.06 - _0xab0a0e, _0x1c56ee = _0x5c66ff + _0xab0a0e, _0x52000b = _0x25c5b6 - _0x40a95b * 0.5, _0xaf06a3 = _0x25c5b6 + _0x40a95b * 0.5, _0x31c4c1 = _0x7238a1 === "left" ? _0x5c66ff + 0.18 : _0x5c66ff - 1.15, _0x3a4f88 = _0x7238a1 === "left" ? _0x1c56ee + 1.15 : _0x1c56ee - 0.18;
      this.boxUV("rug", _0x31c4c1, _0x52000b - 0.2, _0x3a4f88, _0xaf06a3 + 0.2, 0.042, 0.058), this.aoRectUV(_0x5c66ff, _0x52000b, _0x1c56ee, _0xaf06a3, 0.06, 0.056), this.boxUV("woodDark", _0x5c66ff + 0.04, _0x52000b + 0.04, _0x1c56ee - 0.04, _0xaf06a3 - 0.04, 0.06, 0.18);
      let _0xcde3b7 = (_0x40a95b - 0.24) / _0x14f945;
      for (let _0x22c471 = 0; _0x22c471 < _0x14f945; _0x22c471++) {
        let _0x44fae4 = _0x52000b + 0.12 + _0x22c471 * _0xcde3b7 + 0.015, _0x186752 = _0x52000b + 0.12 + (_0x22c471 + 1) * _0xcde3b7 - 0.015;
        this.boxUV("sofa", _0x5c66ff + 0.04, _0x44fae4, _0x1c56ee - 0.02, _0x186752, 0.18, 0.42);
      }
      let _0x1c73e8 = _0x7238a1 === "left" ? _0x5c66ff : _0x1c56ee - 0.22, _0x5b7089 = _0x7238a1 === "left" ? _0x5c66ff + 0.22 : _0x1c56ee;
      this.boxUV("sofa", _0x1c73e8, _0x52000b, _0x5b7089, _0xaf06a3, 0.18, 0.78), this.boxUV("sofa", _0x5c66ff, _0x52000b, _0x1c56ee, _0x52000b + 0.15, 0.18, 0.62), this.boxUV("sofa", _0x5c66ff, _0xaf06a3 - 0.15, _0x1c56ee, _0xaf06a3, 0.18, 0.62);
      let _0x5ef5b3 = _0x7238a1 === "left" ? _0x5c66ff + 0.22 : _0x1c56ee - 0.4, _0x20ba15 = _0x5ef5b3 + 0.18;
      this.boxUV("sofaPillow", _0x5ef5b3, _0x52000b + 0.18, _0x20ba15, _0x52000b + 0.48, 0.42, 0.68), this.boxUV("sofaPillow", _0x5ef5b3, _0xaf06a3 - 0.48, _0x20ba15, _0xaf06a3 - 0.18, 0.42, 0.68);
    } else {
      let _0x152b18 = _0x7238a1 === "bottom" ? _0x1c85dc + 0.06 : _0x3c529a - 0.06 - _0xab0a0e, _0x2af833 = _0x152b18 + _0xab0a0e, _0x23e139 = _0x2839af - _0x40a95b * 0.5, _0x42bca5 = _0x2839af + _0x40a95b * 0.5, _0x430186 = _0x7238a1 === "bottom" ? _0x152b18 + 0.18 : _0x152b18 - 0.9, _0x5669c2 = _0x7238a1 === "bottom" ? _0x2af833 + 0.9 : _0x2af833 - 0.18;
      this.boxUV("rug", _0x23e139 - 0.18, _0x430186, _0x42bca5 + 0.18, _0x5669c2, 0.042, 0.058), this.aoRectUV(_0x23e139, _0x152b18, _0x42bca5, _0x2af833, 0.06, 0.056), this.boxUV("woodDark", _0x23e139 + 0.04, _0x152b18 + 0.04, _0x42bca5 - 0.04, _0x2af833 - 0.04, 0.06, 0.18);
      let _0x5399b4 = (_0x40a95b - 0.24) / _0x14f945;
      for (let _0x5cad76 = 0; _0x5cad76 < _0x14f945; _0x5cad76++) {
        let _0x53e576 = _0x23e139 + 0.12 + _0x5cad76 * _0x5399b4 + 0.015, _0x388869 = _0x23e139 + 0.12 + (_0x5cad76 + 1) * _0x5399b4 - 0.015;
        this.boxUV("sofa", _0x53e576, _0x152b18 + 0.04, _0x388869, _0x2af833 - 0.02, 0.18, 0.42);
      }
      let _0x2ac559 = _0x7238a1 === "bottom" ? _0x152b18 : _0x2af833 - 0.22, _0xc79cc1 = _0x7238a1 === "bottom" ? _0x152b18 + 0.22 : _0x2af833;
      this.boxUV("sofa", _0x23e139, _0x2ac559, _0x42bca5, _0xc79cc1, 0.18, 0.78), this.boxUV("sofa", _0x23e139, _0x152b18, _0x23e139 + 0.15, _0x2af833, 0.18, 0.62), this.boxUV("sofa", _0x42bca5 - 0.15, _0x152b18, _0x42bca5, _0x2af833, 0.18, 0.62);
      let _0x17ecaa = _0x7238a1 === "bottom" ? _0x152b18 + 0.22 : _0x2af833 - 0.4, _0x2f5f55 = _0x17ecaa + 0.18;
      this.boxUV("sofaPillow", _0x23e139 + 0.18, _0x17ecaa, _0x23e139 + 0.48, _0x2f5f55, 0.42, 0.68), this.boxUV("sofaPillow", _0x42bca5 - 0.48, _0x17ecaa, _0x42bca5 - 0.18, _0x2f5f55, 0.42, 0.68);
    }
  }
  placeAccentChair(_0x40ed1e, _0x4adbe9, _0x4bb5b9, _0x5636a3, _0x9b662f = "left") {
    const _0x4d4cac = a0_0x5df3f;
    let _0x839d94 = (_0x40ed1e + _0x4bb5b9) * 0.5, _0x32f398 = (_0x4adbe9 + _0x5636a3) * 0.5, _0x581fbb = Math.min(0.4, Math.min(_0x4bb5b9 - _0x40ed1e, _0x5636a3 - _0x4adbe9) * 0.46);
    if (_0x581fbb < 0.16) return;
    this.aoOvalUV(_0x839d94, _0x32f398, _0x581fbb, _0x581fbb, 0.05, 0.056), this.cylUV("woodDark", _0x839d94, _0x32f398, _0x581fbb * 0.72, _0x581fbb * 0.72, 0.06, 0.16, 14), this.cylUV("accentChair", _0x839d94, _0x32f398, _0x581fbb, _0x581fbb, 0.16, 0.42, 18);
    let _0x302d0b = _0x9b662f === "left" ? _0x839d94 + _0x581fbb * 0.46 : _0x9b662f === "right" ? _0x839d94 - _0x581fbb * 0.46 : _0x839d94, _0xf07a99 = _0x9b662f === "top" ? _0x32f398 - _0x581fbb * 0.46 : _0x9b662f === "bottom" ? _0x32f398 + _0x581fbb * 0.46 : _0x32f398;
    this.cylUV("accentChair", _0x302d0b, _0xf07a99, _0x581fbb * 0.64, _0x581fbb * 0.64, 0.4, 0.76, 16);
  }
  placeCoffeeTable(_0x325095, _0x4f2c61, _0x33fd4f, _0x213a59) {
    const _0x594380 = a0_0x5df3f;
    let _0x592c7a = (_0x325095 + _0x33fd4f) * 0.5, _0x36f3ff = (_0x4f2c61 + _0x213a59) * 0.5, _0x26e111 = Math.min(0.44, Math.min(_0x33fd4f - _0x325095, _0x213a59 - _0x4f2c61) * 0.46);
    _0x26e111 < 0.16 || (this.aoOvalUV(_0x592c7a, _0x36f3ff, _0x26e111, _0x26e111, 0.05, 0.058), this.cylUV("metal", _0x592c7a, _0x36f3ff, _0x26e111 * 0.38, _0x26e111 * 0.38, 0.06, 0.35, 14), this.cylUV("marble", _0x592c7a, _0x36f3ff, _0x26e111, _0x26e111, 0.35, 0.4, 20), this.cylUV("screenDark", _0x592c7a + _0x26e111 * 0.72, _0x36f3ff + _0x26e111 * 0.45, _0x26e111 * 0.46, _0x26e111 * 0.46, 0.06, 0.45, 16), this.cylUV("ceramic", _0x592c7a - _0x26e111 * 0.15, _0x36f3ff - _0x26e111 * 0.12, 0.09, 0.09, 0.4, 0.48, 12));
  }
  placeTVWall(_0x55b568, _0xafaf36, _0x561d55, _0x3312e9, _0x357592 = "left") {
    const _0x1bf961 = a0_0x5df3f;
    let _0x3a2ec9 = (_0x55b568 + _0x561d55) * 0.5, _0x4228d6 = (_0xafaf36 + _0x3312e9) * 0.5, _0x2a99a7 = Math.min(1.65, Math.max(0.85, _0x3312e9 - _0xafaf36)), _0x4e6316 = Math.min(0.4, Math.max(0.24, _0x561d55 - _0x55b568)), _0x595335 = _0x357592 === "left" ? _0x561d55 - _0x4e6316 : _0x55b568, _0x295b8f = _0x595335 + _0x4e6316;
    this.aoRectUV(_0x595335, _0x4228d6 - _0x2a99a7 * 0.5, _0x295b8f, _0x4228d6 + _0x2a99a7 * 0.5, 0.04, 0.056), this.boxUV("woodDark", _0x595335, _0x4228d6 - _0x2a99a7 * 0.5, _0x295b8f, _0x4228d6 + _0x2a99a7 * 0.5, 0.08, 0.44);
    let _0x540f19 = _0x357592 === "left" ? _0x295b8f - 0.09 : _0x595335 + 0.05;
    this.boxUV("screenDark", _0x540f19, _0x4228d6 - _0x2a99a7 * 0.38, _0x540f19 + 0.05, _0x4228d6 + _0x2a99a7 * 0.38, 0.58, 1.24);
  }
  placeDiningRound(_0x2fe37d, _0x189119, _0x349291, _0x44c957, _0x63ae6b = 4) {
    const _0x843473 = a0_0x5df3f;
    let _0x33e6cf = (_0x2fe37d + _0x349291) * 0.5, _0x33a723 = (_0x189119 + _0x44c957) * 0.5, _0x2247f3 = Math.min(_0x63ae6b >= 4 ? 0.54 : 0.42, Math.min(_0x349291 - _0x2fe37d, _0x44c957 - _0x189119) * 0.38);
    if (_0x2247f3 < 0.22) return;
    this.aoOvalUV(_0x33e6cf, _0x33a723, _0x2247f3 + 0.18, _0x2247f3 + 0.18, 0.04, 0.056), this.cylUV("woodDark", _0x33e6cf, _0x33a723, _0x2247f3 * 0.26, _0x2247f3 * 0.26, 0.06, 0.71, 14), this.cylUV("marble", _0x33e6cf, _0x33a723, _0x2247f3, _0x2247f3, 0.71, 0.76, 20), this.cylUV("ceramic", _0x33e6cf, _0x33a723, 0.07, 0.07, 0.76, 0.86, 10), this.cylUV("plantLight", _0x33e6cf, _0x33a723, 0.11, 0.11, 0.85, 0.96, 10);
    let _0x14e3e1 = Math.max(2, Math.min(4, _0x63ae6b));
    for (let _0x3823b2 = 0; _0x3823b2 < _0x14e3e1; _0x3823b2++) {
      let _0x2bfb17 = _0x3823b2 / _0x14e3e1 * Math.PI * 2 + Math.PI * 0.25, _0x1f7cf5 = _0x2247f3 + 0.24, _0x3b2aeb = _0x33e6cf + Math.cos(_0x2bfb17) * _0x1f7cf5, _0x6efa06 = _0x33a723 + Math.sin(_0x2bfb17) * _0x1f7cf5;
      this.cylUV("wood", _0x3b2aeb, _0x6efa06, 0.19, 0.19, 0.06, 0.45, 12), this.cylUV("sofa", _0x3b2aeb, _0x6efa06, 0.18, 0.18, 0.44, 0.49, 12);
      let _0x10e082 = _0x33e6cf + Math.cos(_0x2bfb17) * (_0x1f7cf5 + 0.13), _0x3c7af9 = _0x33a723 + Math.sin(_0x2bfb17) * (_0x1f7cf5 + 0.13);
      this.cylUV("wood", _0x10e082, _0x3c7af9, 0.16, 0.16, 0.46, 0.82, 10);
    }
  }
  placeDiningRect(_0x134bcb, _0xcd89da, _0x2d561b, _0xef57d3, _0x5dc2e2 = 4) {
    const _0x32aa2a = a0_0x5df3f;
    let _0x5e894b = _0x2d561b - _0x134bcb, _0x2b4c65 = _0xef57d3 - _0xcd89da, _0x2b4f10 = (_0x134bcb + _0x2d561b) * 0.5, _0x43949a = (_0xcd89da + _0xef57d3) * 0.5, _0x43c974 = _0x5e894b >= _0x2b4c65, _0x5a02ed = Math.min(_0x5dc2e2 >= 6 ? 1.8 : 1.38, (_0x43c974 ? _0x5e894b : _0x2b4c65) * 0.72), _0x344f2d = Math.min(0.86, (_0x43c974 ? _0x2b4c65 : _0x5e894b) * 0.52);
    if (_0x5a02ed < 0.75 || _0x344f2d < 0.5) {
      this.placeDiningRound(_0x134bcb, _0xcd89da, _0x2d561b, _0xef57d3, _0x5dc2e2);
      return;
    }
    let _0x3b9d82 = _0x2b4f10 - (_0x43c974 ? _0x5a02ed : _0x344f2d) * 0.5, _0xcaac11 = _0x2b4f10 + (_0x43c974 ? _0x5a02ed : _0x344f2d) * 0.5, _0x35062a = _0x43949a - (_0x43c974 ? _0x344f2d : _0x5a02ed) * 0.5, _0x32518a = _0x43949a + (_0x43c974 ? _0x344f2d : _0x5a02ed) * 0.5;
    this.aoRectUV(_0x3b9d82, _0x35062a, _0xcaac11, _0x32518a, 0.16, 0.056), this.boxUV("marble", _0x3b9d82, _0x35062a, _0xcaac11, _0x32518a, 0.7, 0.76), this.boxUV("woodDark", _0x3b9d82 + 0.12, _0x35062a + 0.12, _0x3b9d82 + 0.22, _0x32518a - 0.12, 0.06, 0.7), this.boxUV("woodDark", _0xcaac11 - 0.22, _0x35062a + 0.12, _0xcaac11 - 0.12, _0x32518a - 0.12, 0.06, 0.7), this.cylUV("ceramic", _0x2b4f10, _0x43949a, 0.08, 0.08, 0.76, 0.86, 10), this.cylUV("plantLight", _0x2b4f10, _0x43949a, 0.12, 0.12, 0.85, 0.96, 10);
    let _0x1511de = _0x5dc2e2 >= 6 ? 3 : 2;
    for (let _0x12dfab = 0; _0x12dfab < _0x1511de; _0x12dfab++) {
      let _0x555e89 = (_0x12dfab + 0.5) / _0x1511de;
      if (_0x43c974) {
        let _0x337d88 = _0x3b9d82 + _0x555e89 * (_0xcaac11 - _0x3b9d82);
        this.boxUV("sofa", _0x337d88 - 0.18, _0x35062a - 0.36, _0x337d88 + 0.18, _0x35062a - 0.04, 0.06, 0.46), this.boxUV("wood", _0x337d88 - 0.17, _0x35062a - 0.4, _0x337d88 + 0.17, _0x35062a - 0.32, 0.44, 0.82), this.boxUV("sofa", _0x337d88 - 0.18, _0x32518a + 0.04, _0x337d88 + 0.18, _0x32518a + 0.36, 0.06, 0.46), this.boxUV("wood", _0x337d88 - 0.17, _0x32518a + 0.32, _0x337d88 + 0.17, _0x32518a + 0.4, 0.44, 0.82);
      } else {
        let _0x230043 = _0x35062a + _0x555e89 * (_0x32518a - _0x35062a);
        this.boxUV("sofa", _0x3b9d82 - 0.36, _0x230043 - 0.18, _0x3b9d82 - 0.04, _0x230043 + 0.18, 0.06, 0.46), this.boxUV("wood", _0x3b9d82 - 0.4, _0x230043 - 0.17, _0x3b9d82 - 0.32, _0x230043 + 0.17, 0.44, 0.82), this.boxUV("sofa", _0xcaac11 + 0.04, _0x230043 - 0.18, _0xcaac11 + 0.36, _0x230043 + 0.18, 0.06, 0.46), this.boxUV("wood", _0xcaac11 + 0.32, _0x230043 - 0.17, _0xcaac11 + 0.4, _0x230043 + 0.17, 0.44, 0.82);
      }
    }
  }
  placeKitchen(_0x27da20, _0x44695d, _0x236982, _0x151ccb, _0x539b58 = "bottom") {
    const _0x3c0060 = a0_0x5df3f;
    let _0x2b1c0f = _0x236982 - _0x27da20, _0x7e756 = _0x151ccb - _0x44695d;
    if (_0x2b1c0f < 0.55 || _0x7e756 < 0.55) return;
    let _0x2ab9c1 = _0x539b58 === "left" || _0x539b58 === "right", _0x3b5f8d = Math.min(0.64, Math.max(0.46, _0x2ab9c1 ? _0x2b1c0f * 0.88 : _0x7e756 * 0.88));
    if (_0x2ab9c1) {
      let _0xa36850 = _0x539b58 === "left" ? _0x27da20 + 0.04 : _0x236982 - 0.04 - _0x3b5f8d, _0x5f0740 = _0xa36850 + _0x3b5f8d, _0x3371b9 = _0x7e756 > 1.85, _0x21403c = _0x3371b9 ? 0.62 : 0, _0x3bfd3e = _0x44695d + 0.04 + _0x21403c, _0x107d0e = _0x151ccb - 0.04;
      this.aoRectUV(_0xa36850, _0x44695d + 0.04, _0x5f0740, _0x107d0e, 0.05, 0.056), this.boxUV("cabinet", _0xa36850, _0x3bfd3e, _0x5f0740, _0x107d0e, 0.06, 0.84), this.boxUV("marble", _0xa36850 - 0.02, _0x3bfd3e - 0.02, _0x5f0740 + 0.02, _0x107d0e + 0.02, 0.84, 0.9);
      let _0x1d6a77 = _0x107d0e - _0x3bfd3e;
      _0x1d6a77 > 0.85 && (this.boxUV("screenDark", _0xa36850 + 0.1, _0x3bfd3e + _0x1d6a77 * 0.16, _0x5f0740 - 0.1, _0x3bfd3e + _0x1d6a77 * 0.42, 0.9, 0.925), this.boxUV("metal", _0xa36850 + 0.1, _0x3bfd3e + _0x1d6a77 * 0.58, _0x5f0740 - 0.1, _0x3bfd3e + _0x1d6a77 * 0.84, 0.89, 0.92), this.cylUV("metal", (_0xa36850 + _0x5f0740) * 0.5, _0x3bfd3e + _0x1d6a77 * 0.71, 0.025, 0.025, 0.92, 1.15, 8)), _0x3371b9 && this.boxUV("mullion", _0xa36850, _0x44695d + 0.04, _0x5f0740, _0x44695d + 0.04 + _0x21403c - 0.04, 0.06, 1.78);
    } else {
      let _0x5ef860 = _0x539b58 === "bottom" ? _0x44695d + 0.04 : _0x151ccb - 0.04 - _0x3b5f8d, _0x39c648 = _0x5ef860 + _0x3b5f8d, _0x881341 = _0x2b1c0f > 1.85, _0x16c9f0 = _0x881341 ? 0.62 : 0, _0x40e2a1 = _0x27da20 + 0.04, _0x92d619 = _0x236982 - 0.04 - _0x16c9f0;
      this.aoRectUV(_0x40e2a1, _0x5ef860, _0x236982 - 0.04, _0x39c648, 0.05, 0.056), this.boxUV("cabinet", _0x40e2a1, _0x5ef860, _0x92d619, _0x39c648, 0.06, 0.84), this.boxUV("marble", _0x40e2a1 - 0.02, _0x5ef860 - 0.02, _0x92d619 + 0.02, _0x39c648 + 0.02, 0.84, 0.9);
      let _0x196c82 = _0x92d619 - _0x40e2a1;
      _0x196c82 > 0.85 && (this.boxUV("screenDark", _0x40e2a1 + _0x196c82 * 0.16, _0x5ef860 + 0.1, _0x40e2a1 + _0x196c82 * 0.42, _0x39c648 - 0.1, 0.9, 0.925), this.boxUV("metal", _0x40e2a1 + _0x196c82 * 0.58, _0x5ef860 + 0.1, _0x40e2a1 + _0x196c82 * 0.84, _0x39c648 - 0.1, 0.89, 0.92), this.cylUV("metal", _0x40e2a1 + _0x196c82 * 0.71, (_0x5ef860 + _0x39c648) * 0.5, 0.025, 0.025, 0.92, 1.15, 8)), _0x881341 && this.boxUV("mullion", _0x92d619 + 0.04, _0x5ef860, _0x236982 - 0.04, _0x39c648, 0.06, 1.78);
    }
  }
  placeWardrobe(_0x289701, _0x33bc54, _0x4a437e, _0xfbb5d5, _0x15c05f = "bottom") {
    const _0x1333fe = a0_0x5df3f;
    let _0x42dc7b = _0x4a437e - _0x289701, _0x2ac1f2 = _0xfbb5d5 - _0x33bc54;
    if (_0x42dc7b < 0.35 || _0x2ac1f2 < 0.35) return;
    let _0x311fef = _0x15c05f === "left" || _0x15c05f === "right", _0xdf355c = Math.min(0.56, Math.max(0.36, _0x311fef ? _0x42dc7b : _0x2ac1f2)), _0x18f6ce = _0x15c05f === "right" ? _0x4a437e - _0xdf355c : _0x289701 + 0.02, _0x58533d = _0x311fef ? _0x18f6ce + _0xdf355c : _0x4a437e - 0.02, _0x4d1a8f = _0x15c05f === "top" ? _0xfbb5d5 - _0xdf355c : _0x33bc54 + 0.02, _0x32d9e2 = _0x311fef ? _0xfbb5d5 - 0.02 : _0x4d1a8f + _0xdf355c, _0x132b40 = this.theme.key === "monrei" || this.theme.key === "lusso" ? "woodDark" : "wood";
    this.aoRectUV(_0x18f6ce, _0x4d1a8f, _0x58533d, _0x32d9e2, 0.04, 0.056), this.boxUV(_0x132b40, _0x18f6ce, _0x4d1a8f, _0x58533d, _0x32d9e2, 0.06, 1.76), this.boxUV("woodDark", _0x18f6ce - 0.01, _0x4d1a8f - 0.01, _0x58533d + 0.01, _0x32d9e2 + 0.01, 1.74, 1.79);
  }
  placeStudyDesk(_0x4c1e3c, _0x108262, _0x399f4c, _0x143f88, _0x2fdd14 = "bottom", _0x46518a = {}) {
    const _0x2dc79c = a0_0x5df3f;
    let _0x26c60e = _0x399f4c - _0x4c1e3c, _0x5d8ba8 = _0x143f88 - _0x108262;
    if (_0x26c60e < 0.7 || _0x5d8ba8 < 0.45) return;
    let _0x2eba94 = (_0x4c1e3c + _0x399f4c) * 0.5, _0x5bebeb = (_0x108262 + _0x143f88) * 0.5, _0xdcdc3b = Math.min(0.54, _0x5d8ba8 * 0.62), _0x1a7842 = _0x2fdd14 === "top" ? _0x143f88 - _0xdcdc3b : _0x108262 + 0.04, _0x5bf304 = _0x1a7842 + _0xdcdc3b;
    this.aoRectUV(_0x4c1e3c + 0.04, _0x1a7842, _0x399f4c - 0.04, _0x5bf304, 0.04, 0.056), this.boxUV("wood", _0x4c1e3c + 0.04, _0x1a7842, _0x399f4c - 0.04, _0x5bf304, 0.68, 0.74), this.boxUV("metal", _0x4c1e3c + 0.08, _0x1a7842 + 0.06, _0x4c1e3c + 0.14, _0x5bf304 - 0.06, 0.06, 0.68), this.boxUV("metal", _0x399f4c - 0.14, _0x1a7842 + 0.06, _0x399f4c - 0.08, _0x5bf304 - 0.06, 0.06, 0.68), this.boxUV("screenDark", _0x2eba94 - 0.16, (_0x1a7842 + _0x5bf304) * 0.5 - 0.1, _0x2eba94 + 0.16, (_0x1a7842 + _0x5bf304) * 0.5 + 0.1, 0.74, 0.77), this.cylUV("lampGlow", _0x399f4c - 0.22, (_0x1a7842 + _0x5bf304) * 0.5, 0.08, 0.08, 0.8, 0.96, 10);
    let _0x4677bb = _0x2fdd14 === "top" ? _0x1a7842 - 0.26 : _0x5bf304 + 0.26;
    _0x46518a.stools ? (this.cylUV("accentChair", _0x4c1e3c + _0x26c60e * 0.3, _0x4677bb, 0.17, 0.17, 0.06, 0.46, 12), this.cylUV("accentChair", _0x4c1e3c + _0x26c60e * 0.7, _0x4677bb, 0.17, 0.17, 0.06, 0.46, 12)) : (this.cylUV("sofa", _0x2eba94, _0x4677bb, 0.22, 0.22, 0.08, 0.46, 14), this.cylUV("woodDark", _0x2eba94, _0x4677bb + (_0x2fdd14 === "top" ? -0.14 : 0.14), 0.18, 0.12, 0.44, 0.84, 10));
  }
  placeOvalTub(_0xaeaa61, _0x37afe5, _0x419fbf, _0x425c21, _0x3d6719 = "v") {
    const _0x5f1cab = a0_0x5df3f;
    let _0x3973d6 = (_0xaeaa61 + _0x419fbf) * 0.5, _0xd17e25 = (_0x37afe5 + _0x425c21) * 0.5, _0x19a9dd = _0x3d6719 === "v", _0x34f1a6 = _0x19a9dd ? Math.min(0.42, (_0x419fbf - _0xaeaa61) * 0.44) : Math.min(0.84, (_0x419fbf - _0xaeaa61) * 0.46), _0x464754 = _0x19a9dd ? Math.min(0.84, (_0x425c21 - _0x37afe5) * 0.46) : Math.min(0.42, (_0x425c21 - _0x37afe5) * 0.44);
    if (_0x34f1a6 < 0.22 || _0x464754 < 0.22) return;
    this.aoOvalUV(_0x3973d6, _0xd17e25, _0x34f1a6, _0x464754, 0.06, 0.056), this.cylUV("ceramic", _0x3973d6, _0xd17e25, _0x34f1a6, _0x464754, 0.06, 0.56, 22), this.cylUV("tubWater", _0x3973d6, _0xd17e25, _0x34f1a6 * 0.82, _0x464754 * 0.82, 0.52, 0.575, 20);
    let _0x4a8c94 = _0x19a9dd ? _0x3973d6 + _0x34f1a6 + 0.08 : _0x3973d6, _0x50c7e9 = _0x19a9dd ? _0xd17e25 : _0xd17e25 + _0x464754 + 0.08;
    this.cylUV("metal", _0x4a8c94, _0x50c7e9, 0.032, 0.032, 0.06, 0.84, 10);
  }
  placeShower(_0x3e1fc8, _0x5924ac, _0xf3bf8b, _0x49afe9, _0x4a1377 = "left") {
    const _0x3eebec = a0_0x5df3f;
    let _0x34b725 = _0xf3bf8b - _0x3e1fc8, _0x2474f4 = _0x49afe9 - _0x5924ac;
    if (_0x34b725 < 0.55 || _0x2474f4 < 0.55) return;
    let _0x19d098 = _0x4a1377 === "left" ? _0xf3bf8b - 0.04 : _0x3e1fc8 + 0.04;
    this.boxUV("glass", _0x19d098 - 0.015, _0x5924ac + 0.04, _0x19d098 + 0.015, _0x49afe9 - 0.04, 0.06, 1.86), this.boxUV("mullion", _0x19d098 - 0.02, _0x5924ac + 0.04, _0x19d098 + 0.02, _0x49afe9 - 0.04, 1.84, 1.88), this.cylUV("metal", (_0x3e1fc8 + _0xf3bf8b) * 0.5, (_0x5924ac + _0x49afe9) * 0.5, 0.1, 0.1, 1.76, 1.8, 12);
  }
  placeToilet(_0x5d739f, _0x37161b, _0x2ca8c4, _0x65fcff, _0x2c4efa = "left") {
    const _0x56fd56 = a0_0x5df3f;
    let _0x5c9c40 = (_0x5d739f + _0x2ca8c4) * 0.5, _0x56d7f1 = (_0x37161b + _0x65fcff) * 0.5;
    this.aoOvalUV(_0x5c9c40, _0x56d7f1, 0.21, 0.24, 0.04, 0.056), this.cylUV("ceramic", _0x5c9c40, _0x56d7f1, 0.19, 0.23, 0.06, 0.42, 14), _0x2c4efa === "left" ? this.boxUV("ceramic", _0x5d739f + 0.02, _0x56d7f1 - 0.19, _0x5d739f + 0.2, _0x56d7f1 + 0.19, 0.4, 0.78) : _0x2c4efa === "right" ? this.boxUV("ceramic", _0x2ca8c4 - 0.2, _0x56d7f1 - 0.19, _0x2ca8c4 - 0.02, _0x56d7f1 + 0.19, 0.4, 0.78) : this.boxUV("ceramic", _0x5c9c40 - 0.19, _0x37161b + 0.02, _0x5c9c40 + 0.19, _0x37161b + 0.2, 0.4, 0.78);
  }
  placeVanity(_0xa33d87, _0x46e824, _0x28b710, _0x305a74, _0x552781 = "bottom") {
    const _0x16aab5 = a0_0x5df3f;
    let _0x5ecbf4 = _0x28b710 - _0xa33d87, _0x59f736 = _0x305a74 - _0x46e824;
    if (_0x5ecbf4 < 0.38 || _0x59f736 < 0.28) return;
    let _0x3cab50 = (_0xa33d87 + _0x28b710) * 0.5, _0x2d03ec = (_0x46e824 + _0x305a74) * 0.5;
    this.aoRectUV(_0xa33d87 + 0.02, _0x46e824 + 0.02, _0x28b710 - 0.02, _0x305a74 - 0.02, 0.04, 0.056), this.boxUV("wood", _0xa33d87 + 0.02, _0x46e824 + 0.02, _0x28b710 - 0.02, _0x305a74 - 0.02, 0.26, 0.78), this.boxUV("marble", _0xa33d87 + 0.01, _0x46e824 + 0.01, _0x28b710 - 0.01, _0x305a74 - 0.01, 0.78, 0.83), this.cylUV("ceramic", _0x3cab50, _0x2d03ec, Math.min(0.2, _0x5ecbf4 * 0.28), Math.min(0.16, _0x59f736 * 0.34), 0.81, 0.9, 14), this.cylUV("metal", _0x3cab50, _0x552781 === "top" ? _0x305a74 - 0.08 : _0x46e824 + 0.08, 0.022, 0.022, 0.83, 1.02, 8);
  }
  placePlant(_0x2894ef, _0x232532, _0x5d9a0a, _0x400304, _0x256cfa = "md") {
    const _0xb0b940 = a0_0x5df3f;
    let _0x4b657f = (_0x2894ef + _0x5d9a0a) * 0.5, _0x3b4f98 = (_0x232532 + _0x400304) * 0.5, _0xb8a55 = _0x256cfa === "lg" ? 1.18 : 0.92, _0x2ee41d = 0.18 * _0xb8a55;
    this.aoOvalUV(_0x4b657f, _0x3b4f98, _0x2ee41d + 0.08, _0x2ee41d + 0.08, 0.04, 0.058), this.cylUV("ceramic", _0x4b657f, _0x3b4f98, _0x2ee41d, _0x2ee41d, 0.06, 0.42 * _0xb8a55, 14), this.cylUV("woodDark", _0x4b657f, _0x3b4f98, _0x2ee41d * 0.82, _0x2ee41d * 0.82, 0.4 * _0xb8a55, 0.44 * _0xb8a55, 12);
    let [_0xf45368, _0x63c3b2] = this.uvToXZ(_0x4b657f, _0x3b4f98), _0x2c69a5 = 8;
    for (let _0x45266f = 0; _0x45266f < _0x2c69a5; _0x45266f++) {
      let _0x1a5996 = _0x45266f / _0x2c69a5 * Math.PI * 2 + this.angleY, _0x34cef0 = _0x45266f % 2, _0x489b19 = (_0x34cef0 === 0 ? 0.56 : 0.42) * _0xb8a55, _0x564a06 = this.baseY + (_0x34cef0 === 0 ? 0.82 : 1.04) * _0xb8a55, _0x33f8e3 = _0x34cef0 === 0 ? 0.45 : 0.72, _0xb25a0d = new _0x4a4900.BoxGeometry(_0x489b19, 0.032, 0.16 * _0xb8a55);
      _0xb25a0d.rotateZ(_0x33f8e3), _0xb25a0d.translate(_0x489b19 * 0.42, 0, 0), _0xb25a0d.rotateY(_0x1a5996), _0xb25a0d.translate(_0xf45368, _0x564a06, _0x63c3b2), this.pushGeo(_0x34cef0 === 0 ? "plantDark" : "plantLight", _0xb25a0d);
    }
    this.cylUV("plantLight", _0x4b657f, _0x3b4f98, 0.18 * _0xb8a55, 0.18 * _0xb8a55, 0.44 * _0xb8a55, 0.92 * _0xb8a55, 10);
  }
  placePlanterStrip(_0x42336d, _0x2d6142, _0x4280af, _0xeeac3) {
    const _0x26e429 = a0_0x5df3f;
    let _0x476ed1 = _0x4280af - _0x42336d;
    if (_0x476ed1 < 0.8) return;
    let _0x476df6 = Math.max(_0x2d6142, _0xeeac3 - 0.34);
    this.boxUV("mullion", _0x42336d, _0x476df6, _0x4280af, _0xeeac3, 0.06, 0.36);
    let _0x53196e = Math.max(4, Math.round(_0x476ed1 / 0.42));
    for (let _0x58a77e = 0; _0x58a77e < _0x53196e; _0x58a77e++) {
      let _0x39ee99 = _0x42336d + (_0x58a77e + 0.5) / _0x53196e * _0x476ed1, _0x105f0e = (_0x476df6 + _0xeeac3) * 0.5, _0x326bf3 = 0.58 + _0x58a77e % 3 * 0.18, _0xd27e07 = 0.18 + _0x58a77e % 2 * 0.05;
      this.cylUV(_0x58a77e % 2 === 0 ? "plantDark" : "plantLight", _0x39ee99, _0x105f0e, _0xd27e07, _0xd27e07 * 0.82, 0.34, _0x326bf3, 10);
    }
  }
  placeBalcLounger(_0x3573a7, _0x59f2b9, _0x2bf614, _0x39912b, _0x830082 = "left") {
    const _0x5cb82b = a0_0x5df3f;
    let _0x36ff85 = (_0x3573a7 + _0x2bf614) * 0.5, _0x325416 = (_0x59f2b9 + _0x39912b) * 0.5, _0x1a9775 = Math.min(1.55, (_0x2bf614 - _0x3573a7) * 0.88), _0x1e3b53 = Math.min(0.62, (_0x39912b - _0x59f2b9) * 0.72);
    if (_0x1a9775 < 0.7 || _0x1e3b53 < 0.36) return;
    let _0x19ea86 = _0x36ff85 - _0x1a9775 * 0.5, _0x1a7008 = _0x36ff85 + _0x1a9775 * 0.5, _0x1e15f2 = _0x325416 - _0x1e3b53 * 0.5, _0x202b92 = _0x325416 + _0x1e3b53 * 0.5;
    this.aoRectUV(_0x19ea86, _0x1e15f2, _0x1a7008, _0x202b92, 0.04, 0.058), this.boxUV("woodDark", _0x19ea86, _0x1e15f2, _0x1a7008, _0x202b92, 0.08, 0.26), this.boxUV("sheet", _0x19ea86 + 0.04, _0x1e15f2 + 0.04, _0x1a7008 - 0.04, _0x202b92 - 0.04, 0.26, 0.35);
    let [_0x1a8b45, _0x48c448] = this.uvToXZ(_0x830082 === "left" ? _0x19ea86 + 0.22 : _0x1a7008 - 0.22, _0x325416);
    this.addBoxRaw("sheet", _0x1a8b45, this.baseY + 0.46, _0x48c448, 0.42, 0.09, _0x1e3b53 - 0.08, this.angleY, 0, _0x830082 === "left" ? -0.52 : 0.52);
  }
  placeBalcBistro(_0x21ec42, _0x478a73, _0x45c0d2, _0x1dd3e1) {
    const _0x2e4004 = a0_0x5df3f;
    let _0x5cbfe0 = (_0x21ec42 + _0x45c0d2) * 0.5, _0x592b66 = (_0x478a73 + _0x1dd3e1) * 0.5, _0x179190 = Math.min(0.28, (_0x1dd3e1 - _0x478a73) * 0.34);
    _0x179190 < 0.14 || (this.cylUV("mullion", _0x5cbfe0, _0x592b66, 0.05, 0.05, 0.06, 0.62, 10), this.cylUV("wood", _0x5cbfe0, _0x592b66, _0x179190, _0x179190, 0.62, 0.66, 14), _0x45c0d2 - _0x21ec42 > 0.95 && (this.cylUV("sofa", _0x5cbfe0 - _0x179190 - 0.22, _0x592b66, 0.18, 0.18, 0.06, 0.44, 12), this.cylUV("sofa", _0x5cbfe0 + _0x179190 + 0.22, _0x592b66, 0.18, 0.18, 0.06, 0.44, 12)));
  }
  placeItem(_0x243d00) {
    const _0x3d863c = a0_0x5df3f;
    let _0x1bf93d = _0x243d00.x0 * this.W, _0x52fa45 = _0x243d00.x1 * this.W, _0x15b057 = _0x243d00.y0 * this.D, _0x11b2ab = _0x243d00.y1 * this.D;
    switch (_0x243d00.type) {
      case "bed":
        this.placeBed(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "left", _0x243d00);
        break;
      case "sofa":
        this.placeSofa(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "left", _0x243d00);
        break;
      case "accentChair":
        this.placeAccentChair(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "left");
        break;
      case "coffeeTable":
        this.placeCoffeeTable(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab);
        break;
      case "tvWall":
        this.placeTVWall(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "left");
        break;
      case "diningRound":
        this.placeDiningRound(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.seats || 4);
        break;
      case "diningRect":
        this.placeDiningRect(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.seats || 4);
        break;
      case "kitchen":
        this.placeKitchen(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "bottom");
        break;
      case "wardrobe":
        this.placeWardrobe(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "bottom");
        break;
      case "studyDesk":
        this.placeStudyDesk(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "bottom", _0x243d00);
        break;
      case "ovalTub":
        this.placeOvalTub(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "v");
        break;
      case "shower":
        this.placeShower(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "left");
        break;
      case "toilet":
        this.placeToilet(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "left");
        break;
      case "vanity":
        this.placeVanity(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "bottom");
        break;
      case "plant":
        this.placePlant(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.size || "md");
        break;
      case "planterStrip":
        this.placePlanterStrip(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab);
        break;
      case "balcLounger":
        this.placeBalcLounger(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab, _0x243d00.dir || "left");
        break;
      case "balcBistro":
        this.placeBalcBistro(_0x1bf93d, _0x15b057, _0x52fa45, _0x11b2ab);
        break;
      default:
        break;
    }
  }
  addLabel(_0x236d51, _0x4df7d1, _0x23ec0c, _0xc7c8b1 = 2.02) {
    const _0x4026cd = a0_0x5df3f;
    if (!this.isInside(_0x4df7d1, _0x23ec0c, 0.03)) return;
    let [_0x313baa, _0x44371c] = this.uvToXZ(_0x4df7d1, _0x23ec0c);
    this.roomLabels.push({ text: _0x236d51, localPos: new _0x4a4900.Vector3(_0x313baa, this.baseY + _0xc7c8b1, _0x44371c) });
  }
};
function Fn({ floorGroup: _0x3703f1, fp: _0x31daf0, floorElev: _0x2627b9, rotCW: _0x383915 = 0, svgLoader: _0x5530d1, slug: _0x39d915 = "" }) {
  const _0x3a3aa8 = a0_0x5df3f;
  let _0x7dfa84 = new _0x4a4900.Group();
  _0x7dfa84.name = "qt3d-floor-interiors";
  let _0x39c62a = [];
  for (let _0x17c817 of _0x31daf0.shapes || []) {
    let _0x34adb9 = _0x17c817.getPoints(6).map((_0x593142) => [_0x593142.x, -_0x593142.y]), _0x183830 = un(_0x34adb9);
    _0x183830.length >= 3 && _0x39c62a.push(_0x183830);
  }
  let _0x1e62fb = [], _0x409222 = _0x3703f1.units || [], _0x2f8717 = _0x5530d1 || new _0x39d794();
  for (let _0xeb512 = 0; _0xeb512 < _0x409222.length; _0xeb512++) {
    let _0x50e591 = _0x409222[_0xeb512];
    if (!_0x50e591.svgPath) {
      _0x1e62fb.push(null);
      continue;
    }
    try {
      let _0x527cbc = _0x2f8717.parse('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '.concat(_0x31daf0.vbW, " ").concat(_0x31daf0.vbH, '"><path d="').concat(_0x50e591.svgPath, '" fill="#fff"/></svg>')), _0x5ea622 = [];
      for (let _0x597464 of _0x527cbc.paths) _0x5ea622.push(..._0x39d794.createShapes(_0x597464));
      if (!_0x5ea622.length) {
        _0x1e62fb.push(null);
        continue;
      }
      let _0x362e52 = _0x5ea622[0], _0x250f01 = -1;
      for (let _0xc3b371 of _0x5ea622) {
        let _0xc2168e = _0xc3b371.getPoints(6).map((_0x13f15a) => [(_0x13f15a.x - _0x31daf0.bcx) * _0x31daf0.mPerPx, (_0x13f15a.y - _0x31daf0.bcy) * _0x31daf0.mPerPx]), _0x53c721 = Math.abs(fn(_0xc2168e));
        _0x53c721 > _0x250f01 && (_0x250f01 = _0x53c721, _0x362e52 = _0xc3b371);
      }
      let _0x436b4d = _0x362e52.getPoints(8).map((_0x416850) => [(_0x416850.x - _0x31daf0.bcx) * _0x31daf0.mPerPx, (_0x416850.y - _0x31daf0.bcy) * _0x31daf0.mPerPx]), _0x52d02e = un(_0x436b4d);
      _0x1e62fb.push(_0x52d02e.length >= 3 ? _0x52d02e : null);
    } catch {
      _0x1e62fb.push(null);
    }
  }
  let _0x1cf3f4 = _0x1e62fb.filter(Boolean), _0x5c1435 = _0x2627b9 + 0.13, _0x23e36c = 1.92, _0x3dc6a4 = /* @__PURE__ */ new Map(), _0x5ed91c = /* @__PURE__ */ new Map();
  for (let _0x1b36e6 = 0; _0x1b36e6 < _0x409222.length; _0x1b36e6++) {
    let _0x224d49 = _0x1e62fb[_0x1b36e6], _0x395f5a = _0x409222[_0x1b36e6];
    if (!_0x224d49 || _0x224d49.length < 3) continue;
    let _0x392ad3 = [];
    for (let _0x8682d5 = 0; _0x8682d5 < _0x224d49.length; _0x8682d5++) {
      let _0xdb86b5 = _0x224d49[_0x8682d5], _0x46108b = _0x224d49[(_0x8682d5 + 1) % _0x224d49.length], _0x5c4800 = Math.hypot(_0x46108b[0] - _0xdb86b5[0], _0x46108b[1] - _0xdb86b5[1]);
      if (_0x5c4800 > 0.6) {
        let _0x42864f = Math.atan2(_0x46108b[1] - _0xdb86b5[1], _0x46108b[0] - _0xdb86b5[0]);
        _0x42864f = (_0x42864f % (Math.PI / 2) + Math.PI / 2) % (Math.PI / 2), _0x392ad3.push({ ang: _0x42864f, len: _0x5c4800 });
      }
    }
    let _0x22a711 = 0;
    if (_0x392ad3.length) {
      let _0x1be041 = 0, _0x49de32 = 0;
      for (let _0x956cb7 of _0x392ad3) _0x1be041 += Math.cos(_0x956cb7.ang * 4) * _0x956cb7.len, _0x49de32 += Math.sin(_0x956cb7.ang * 4) * _0x956cb7.len;
      _0x22a711 = Math.atan2(_0x49de32, _0x1be041) / 4;
    }
    let _0x26cce6 = [Math.cos(_0x22a711), Math.sin(_0x22a711)], _0x5a702c = [-Math.sin(_0x22a711), Math.cos(_0x22a711)], _0x1e6780 = _o(_0x395f5a.balconyDir || _0x395f5a.direction).map((_0x2cb388) => jo(_0x2cb388[0], _0x2cb388[1], _0x383915)), _0x222c4a = [];
    for (let _0x54bcc6 = 0; _0x54bcc6 < _0x224d49.length; _0x54bcc6++) {
      let _0x10843f = _0x224d49[_0x54bcc6], _0x90e663 = _0x224d49[(_0x54bcc6 + 1) % _0x224d49.length], _0x5854bb = _0x90e663[0] - _0x10843f[0], _0x8a0a3a = _0x90e663[1] - _0x10843f[1], _0x344cd7 = Math.hypot(_0x5854bb, _0x8a0a3a);
      if (_0x344cd7 < 0.25) continue;
      let _0x2ae4ab = _0x8a0a3a / _0x344cd7, _0x3c5732 = -_0x5854bb / _0x344cd7, _0x407f41 = (_0x10843f[0] + _0x90e663[0]) * 0.5, _0x22982e = (_0x10843f[1] + _0x90e663[1]) * 0.5;
      $e(_0x407f41 + _0x2ae4ab * 0.15, _0x22982e + _0x3c5732 * 0.15, _0x224d49) && (_0x2ae4ab = -_0x2ae4ab, _0x3c5732 = -_0x3c5732);
      let _0x38bba9 = _0x407f41 + _0x2ae4ab * 1.1, _0x46dedc = _0x22982e + _0x3c5732 * 1.1, _0x5e9157 = _0x407f41 + _0x2ae4ab * 3.8, _0x1a2d7a = _0x22982e + _0x3c5732 * 3.8, _0x44effa = hn(_0x38bba9, _0x46dedc, _0x1cf3f4, _0x1cf3f4.indexOf(_0x224d49)), _0x5c6953 = _0x39c62a.length ? hn(_0x38bba9, _0x46dedc, _0x39c62a) : !0, _0x25d6ef = _0x39c62a.length ? hn(_0x5e9157, _0x1a2d7a, _0x39c62a) : !0, _0x4775bc = 0;
      if (!_0x44effa && !_0x5c6953 ? _0x4775bc += 120 : !_0x44effa && !_0x25d6ef ? _0x4775bc += 75 : _0x44effa || (_0x4775bc += 12), _0x1e6780.length) {
        let _0x1219c5 = -1;
        for (let _0x35c9b2 of _0x1e6780) {
          let _0x125da1 = _0x2ae4ab * _0x35c9b2[0] + _0x3c5732 * _0x35c9b2[1];
          _0x125da1 > _0x1219c5 && (_0x1219c5 = _0x125da1);
        }
        _0x4775bc += (!_0x44effa && (!_0x5c6953 || !_0x25d6ef) ? 85 : 28) * _0x1219c5;
      }
      _0x4775bc += Math.min(18, _0x344cd7 * 2.2);
      let _0x1ac8e8 = !_0x44effa && (!_0x5c6953 || !_0x25d6ef) && _0x344cd7 >= 1.25;
      _0x222c4a.push({ i: _0x54bcc6, a: _0x10843f, b: _0x90e663, mx: _0x407f41, mz: _0x22982e, len: _0x344cd7, nx: _0x2ae4ab, nz: _0x3c5732, score: _0x4775bc, isExterior: _0x1ac8e8 });
    }
    _0x222c4a.sort((_0x1e76a5, _0x47d17a) => _0x47d17a.score - _0x1e76a5.score);
    let _0x3de058 = _0x222c4a[0], _0x3c64c7 = _0x3de058 ? [_0x3de058.nx, _0x3de058.nz] : _0x5a702c, _0x3ed0c6 = [_0x26cce6, [-_0x26cce6[0], -_0x26cce6[1]], _0x5a702c, [-_0x5a702c[0], -_0x5a702c[1]]], _0x272fdf = _0x3ed0c6[0], _0x43e84e = -2;
    for (let _0x406646 of _0x3ed0c6) {
      let _0x8e9855 = _0x406646[0] * _0x3c64c7[0] + _0x406646[1] * _0x3c64c7[1];
      _0x8e9855 > _0x43e84e && (_0x43e84e = _0x8e9855, _0x272fdf = _0x406646);
    }
    _0x3c64c7 = _0x272fdf;
    let _0xa86181 = [-_0x3c64c7[1], _0x3c64c7[0]], _0x4cad94 = 1e9, _0x1d7f21 = -1e9, _0x4da2e7 = 1e9, _0x2f0db3 = -1e9;
    for (let _0x339277 of _0x224d49) {
      let _0x50bf56 = _0x339277[0] * _0xa86181[0] + _0x339277[1] * _0xa86181[1], _0x39b278 = _0x339277[0] * _0x3c64c7[0] + _0x339277[1] * _0x3c64c7[1];
      _0x50bf56 < _0x4cad94 && (_0x4cad94 = _0x50bf56), _0x50bf56 > _0x1d7f21 && (_0x1d7f21 = _0x50bf56), _0x39b278 < _0x4da2e7 && (_0x4da2e7 = _0x39b278), _0x39b278 > _0x2f0db3 && (_0x2f0db3 = _0x39b278);
    }
    let _0x44381d = _0x1d7f21 - _0x4cad94, _0x528146 = _0x2f0db3 - _0x4da2e7, _0x32d8f3 = _0x4cad94 * _0xa86181[0] + _0x4da2e7 * _0x3c64c7[0], _0x599c83 = _0x4cad94 * _0xa86181[1] + _0x4da2e7 * _0x3c64c7[1], _0x547d0c = null, _0xf7e35e = _0x222c4a.filter((_0x49e18d) => _0x49e18d.isExterior && Math.abs(_0x49e18d.nx * _0x3c64c7[0] + _0x49e18d.nz * _0x3c64c7[1]) < 0.45 && _0x49e18d.len >= 2).sort((_0x56b682, _0x5845e1) => _0x5845e1.len - _0x56b682.len);
    _0xf7e35e.length && (_0x547d0c = _0xf7e35e[0].nx * _0xa86181[0] + _0xf7e35e[0].nz * _0xa86181[1] >= 0 ? "right" : "left");
    let _0x5f2503 = null, _0xa7f5a = (_0x1235e1, _0x5446d1) => {
      let _0x2eb458 = _0x32d8f3 + _0x1235e1 * _0x44381d * _0xa86181[0] + _0x5446d1 * _0x528146 * _0x3c64c7[0], _0xa79802 = _0x599c83 + _0x1235e1 * _0x44381d * _0xa86181[1] + _0x5446d1 * _0x528146 * _0x3c64c7[1];
      return $e(_0x2eb458, _0xa79802, _0x224d49);
    };
    !_0xa7f5a(0.86, 0.14) && _0xa7f5a(0.18, 0.14) ? _0x5f2503 = "br" : !_0xa7f5a(0.14, 0.14) && _0xa7f5a(0.82, 0.14) ? _0x5f2503 = "bl" : !_0xa7f5a(0.14, 0.86) && _0xa7f5a(0.82, 0.86) ? _0x5f2503 = "tl" : !_0xa7f5a(0.86, 0.86) && _0xa7f5a(0.18, 0.86) && (_0x5f2503 = "tr");
    let _0x59bb58 = mn(_0x395f5a), { theme: _0x260d0c, bp: _0x41d1bd } = In({ slug: _0x39d915, unit: _0x395f5a, spec: _0x59bb58, W: _0x44381d, D: _0x528146, flankSide: _0x547d0c, notchCorner: _0x5f2503 }), _0x546c31 = zo(_0x260d0c), _0xfa6fbf = new gn(_0x32d8f3, _0x599c83, _0xa86181, _0x3c64c7, _0x5c1435, _0x224d49, _0x44381d, _0x528146, _0x260d0c);
    _0xfa6fbf.addZoneFloorUV("floorLiving", -0.05, -0.05, _0x44381d + 0.05, _0x528146 + 0.05, 0.018, 2.4);
    for (let _0x2a494e of _0x222c4a) {
      let _0x1c1fd2 = _0x2a494e.nx * _0x3c64c7[0] + _0x2a494e.nz * _0x3c64c7[1], _0x47f104 = (_0x2a494e.mx - _0x32d8f3) * _0x3c64c7[0] + (_0x2a494e.mz - _0x599c83) * _0x3c64c7[1], _0x405b10 = _0x2a494e.isExterior && _0x1c1fd2 > 0.72 && _0x2a494e.len >= 1.4 && _0x47f104 >= _0x528146 - 0.85, _0x3cd5bf = _0x2a494e.isExterior && !_0x405b10 && _0x2a494e.len >= 2.8 && Math.abs(_0x1c1fd2) < 0.45;
      _0x405b10 ? _0xfa6fbf.addBalconyRailingXZ(_0x2a494e.a[0], _0x2a494e.a[1], _0x2a494e.b[0], _0x2a494e.b[1]) : _0x3cd5bf ? _0xfa6fbf.addWindowWallXZ(_0x2a494e.a[0], _0x2a494e.a[1], _0x2a494e.b[0], _0x2a494e.b[1], _0x23e36c) : _0xfa6fbf.addWallSegXZ(_0x2a494e.a[0], _0x2a494e.a[1], _0x2a494e.b[0], _0x2a494e.b[1], 0.13, _0x23e36c, 0, !0);
    }
    _0xfa6fbf.boxUV("woodDark", _0x44381d * 0.43, 0.01, Math.min(_0x44381d - 0.2, _0x44381d * 0.43 + 0.94), 0.14, 0.04, _0x23e36c - 0.06, !1);
    let _0x303394 = _0x41d1bd.balcY || 0.855, _0x291fcc = _0x528146 * (1 - _0x303394);
    if (_0x44381d >= 2 && _0x528146 >= 3) {
      for (let _0x4fe83a of _0x41d1bd.zones || []) {
        let _0x3db0e3 = _0x4fe83a.mat === "floorBath" ? 1.5 : _0x4fe83a.mat === "floorBed" && _0x260d0c.bedFloorStyle === "herringbone" ? 1.9 : 2.1;
        _0xfa6fbf.addZoneFloorUV(_0x4fe83a.mat, _0x4fe83a.x0 * _0x44381d, _0x4fe83a.y0 * _0x528146, _0x4fe83a.x1 * _0x44381d, _0x4fe83a.y1 * _0x528146, 0.036, _0x3db0e3);
      }
      for (let _0x28cc3c of _0x41d1bd.glassWalls || []) _0xfa6fbf.glassWallUV(_0x28cc3c[0] * _0x44381d, _0x28cc3c[1] * _0x528146, _0x28cc3c[2] * _0x44381d, _0x28cc3c[3] * _0x528146, _0x23e36c + 0.08);
      for (let _0xe85a20 of _0x41d1bd.walls || []) _0xfa6fbf.wallUVClipped(_0xe85a20.x0 * _0x44381d, _0xe85a20.y0 * _0x528146, _0xe85a20.x1 * _0x44381d, _0xe85a20.y1 * _0x528146, _0x23e36c, typeof _0xe85a20.doorPos == "number" ? _0xe85a20.doorPos : -1, _0xe85a20.doorW || 0.8);
      for (let _0x599e8f of _0x41d1bd.items || []) _0xfa6fbf.placeItem(_0x599e8f);
      for (let _0x25c6a0 of _0x41d1bd.labels || []) _0xfa6fbf.addLabel(_0x25c6a0.text, _0x25c6a0.x * _0x44381d, _0x25c6a0.y * _0x528146, _0x25c6a0.yH || 2.04);
    }
    let _0x234f7b = new _0x4a4900.Group();
    _0x234f7b.name = "unit3d-".concat(_0x1b36e6);
    for (let [_0x51ec24, _0x3e841c] of Object.entries(_0xfa6fbf.buckets)) {
      let _0x10e637 = Oo(_0x3e841c);
      for (let _0x3b555a of _0x3e841c) _0x3b555a.dispose();
      if (!_0x10e637 || !_0x546c31[_0x51ec24]) continue;
      let _0xfbfc92 = new _0x4a4900.Mesh(_0x10e637, _0x546c31[_0x51ec24]);
      _0xfbfc92.renderOrder = _0x51ec24 === "glass" ? 14 : _0x51ec24 === "aoShadow" ? 9 : 8, _0x234f7b.add(_0xfbfc92);
    }
    let _0x4f9322 = new _0x4a4900.Group();
    if (_0x4f9322.name = "unit-sel-".concat(_0x1b36e6), _0x224d49.length >= 3) {
      let _0x26a170 = new _0x4a4900.Shape();
      _0x26a170.moveTo(_0x224d49[0][0], -_0x224d49[0][1]);
      for (let _0x355914 = 1; _0x355914 < _0x224d49.length; _0x355914++) _0x26a170.lineTo(_0x224d49[_0x355914][0], -_0x224d49[_0x355914][1]);
      _0x26a170.closePath();
      let _0x48c79a = new _0x4a4900.ShapeGeometry(_0x26a170);
      _0x48c79a.rotateX(-Math.PI / 2);
      let _0x5d683a = new _0x4a4900.Mesh(_0x48c79a, new _0x4a4900.MeshBasicMaterial({ color: "#f97316", transparent: !0, opacity: 0.24, depthWrite: !1, side: _0x4a4900.DoubleSide }));
      _0x5d683a.position.y = _0x5c1435 + 0.09, _0x5d683a.renderOrder = 25, _0x4f9322.add(_0x5d683a);
      let _0x227cf6 = new _0x4a4900.ShapeGeometry(_0x26a170);
      _0x227cf6.rotateX(-Math.PI / 2);
      let _0x560d3a = new _0x4a4900.Mesh(_0x227cf6, new _0x4a4900.MeshBasicMaterial({ color: "#fb923c", transparent: !0, opacity: 0.3, depthWrite: !1, side: _0x4a4900.DoubleSide, polygonOffset: !0, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      _0x560d3a.position.y = _0x5c1435 + _0x23e36c + 0.04, _0x560d3a.renderOrder = 26, _0x4f9322.add(_0x560d3a);
      let _0x268019 = [], _0x159b9a = [], _0x11e707 = 0.36, _0x21eecc = _0x5c1435 + 0.04, _0x477808 = _0x5c1435 + _0x23e36c + 0.06;
      for (let _0x2ee3b3 = 0; _0x2ee3b3 < _0x224d49.length; _0x2ee3b3++) {
        let _0x410375 = _0x224d49[_0x2ee3b3], _0x3c2aa9 = _0x224d49[(_0x2ee3b3 + 1) % _0x224d49.length], _0x5ec94a = _0x3c2aa9[0] - _0x410375[0], _0x2075d0 = _0x3c2aa9[1] - _0x410375[1], _0x39dc7e = Math.hypot(_0x5ec94a, _0x2075d0);
        if (_0x39dc7e < 0.02) continue;
        _0x268019.push(_0x410375[0], _0x21eecc, _0x410375[1], _0x3c2aa9[0], _0x21eecc, _0x3c2aa9[1], _0x3c2aa9[0], _0x477808, _0x3c2aa9[1], _0x410375[0], _0x21eecc, _0x410375[1], _0x3c2aa9[0], _0x477808, _0x3c2aa9[1], _0x410375[0], _0x477808, _0x410375[1]);
        let _0x365c79 = -_0x2075d0 / _0x39dc7e * (_0x11e707 * 0.5), _0x3034a2 = _0x5ec94a / _0x39dc7e * (_0x11e707 * 0.5);
        _0x159b9a.push(_0x410375[0] - _0x365c79, _0x477808, _0x410375[1] - _0x3034a2, _0x3c2aa9[0] - _0x365c79, _0x477808, _0x3c2aa9[1] - _0x3034a2, _0x3c2aa9[0] + _0x365c79, _0x477808, _0x3c2aa9[1] + _0x3034a2, _0x410375[0] - _0x365c79, _0x477808, _0x410375[1] - _0x3034a2, _0x3c2aa9[0] + _0x365c79, _0x477808, _0x3c2aa9[1] + _0x3034a2, _0x410375[0] + _0x365c79, _0x477808, _0x410375[1] + _0x3034a2);
      }
      if (_0x268019.length) {
        let _0x7ec87f = new _0x4a4900.BufferGeometry();
        _0x7ec87f.setAttribute("position", new _0x4a4900.Float32BufferAttribute(_0x268019, 3));
        let _0x572022 = new _0x4a4900.Mesh(_0x7ec87f, new _0x4a4900.MeshBasicMaterial({ color: "#f97316", transparent: !0, opacity: 0.3, depthWrite: !1, side: _0x4a4900.DoubleSide }));
        _0x572022.renderOrder = 27, _0x4f9322.add(_0x572022);
      }
      if (_0x159b9a.length) {
        let _0x19ad52 = new _0x4a4900.BufferGeometry();
        _0x19ad52.setAttribute("position", new _0x4a4900.Float32BufferAttribute(_0x159b9a, 3));
        let _0x16dc1a = new _0x4a4900.Mesh(_0x19ad52, new _0x4a4900.MeshBasicMaterial({ color: "#ea580c", transparent: !0, opacity: 0.94, depthWrite: !1, side: _0x4a4900.DoubleSide }));
        _0x16dc1a.renderOrder = 28, _0x4f9322.add(_0x16dc1a);
      }
    }
    let _0x4adb38 = _0x224d49.map((_0x1033ba) => new _0x4a4900.Vector3(_0x1033ba[0], _0x5c1435 + _0x23e36c + 0.09, _0x1033ba[1]));
    _0x4adb38.push(_0x4adb38[0].clone());
    let _0x355ba0 = new _0x4a4900.Line(new _0x4a4900.BufferGeometry().setFromPoints(_0x4adb38), new _0x4a4900.LineBasicMaterial({ color: "#fef08a", transparent: !0, opacity: 0.98, depthTest: !1 }));
    _0x355ba0.renderOrder = 30, _0x4f9322.add(_0x355ba0), _0x4f9322.visible = !1, _0x234f7b.add(_0x4f9322), _0x7dfa84.add(_0x234f7b), _0x5ed91c.set(_0x1b36e6, _0x234f7b);
    let [_0x2dcd9c, _0x10f266] = _0xfa6fbf.uvToXZ(_0x44381d * 0.5, _0x528146 * 0.5), [_0x24ab98, _0x282d49] = _0xfa6fbf.uvToXZ(_0x44381d * 0.5, _0x528146 - _0x291fcc * 0.35), _0x47c2e5 = Un(_0x3c64c7[0], _0x3c64c7[1], _0x383915), _0x3469f9 = (_0x47c2e5 + 180) % 360, _0x4fe970 = null, _0x3f8892 = "", _0x4a6335 = _0x222c4a.filter((_0x55fac3) => _0x55fac3.isExterior && Math.abs(_0x55fac3.nx * _0x3c64c7[0] + _0x55fac3.nz * _0x3c64c7[1]) < 0.45 && _0x55fac3.len >= 2.2).sort((_0x5bd3dd, _0x3d419d) => _0x3d419d.len - _0x5bd3dd.len);
    _0x4a6335.length && (_0x4fe970 = Un(_0x4a6335[0].nx, _0x4a6335[0].nz, _0x383915), _0x3f8892 = ge(_0x4fe970)), _0x3dc6a4.set(_0x1b36e6, { idx: _0x1b36e6, poly: _0x224d49, widthM: _0x44381d, depthM: _0x528146, uAxis: _0xa86181, vAxis: _0x3c64c7, centerLocal: new _0x4a4900.Vector3(_0x2dcd9c, _0x5c1435 + 1.05, _0x10f266), balconyLocal: new _0x4a4900.Vector3(_0x24ab98, _0x5c1435 + 1.62, _0x282d49), balconyBearingDeg: _0x47c2e5, balconyDirText: ge(_0x47c2e5), secondaryBearingDeg: _0x4fe970, secondaryDirText: _0x3f8892, doorBearingDeg: _0x3469f9, doorDirText: ge(_0x3469f9), roomLabels: _0xfa6fbf.roomLabels, unitGroup: _0x234f7b, selRing: _0x4f9322, spec: _0x59bb58, blueprintId: _0x41d1bd.id });
  }
  return { rootGroup: _0x7dfa84, unitMeta: _0x3dc6a4, allUnitGroups: _0x5ed91c, setFocusedUnit(_0x374eb2, _0x9d1b3a = {}) {
    const _0x5d0bb1 = _0x3a3aa8;
    let _0x3b7ebd = !!_0x9d1b3a.hideHighlight;
    for (let [_0x2e2e05, _0x392d60] of _0x3dc6a4.entries()) {
      let _0x3963de = _0x2e2e05 === _0x374eb2;
      _0x392d60.selRing && (_0x392d60.selRing.visible = _0x3963de && !_0x3b7ebd), _0x392d60.unitGroup.position.y = _0x374eb2 >= 0 && _0x3963de ? 0.05 : 0;
    }
  } };
}
import * as _0x3f8192 from "three";
var Je = { qtopia: { headerBg: "#27533b", headerBg2: "#1f4430", headerSub: "#cbe2d2", accentGold: "#e8b84b", areaBorder: "#6ea888", areaText: "#1f4a36", defaultPromo: "CSBH 16/12/2026 · HTLS 0% 27T · BOM TẤN 63T (HTLS 36T SAU BG)" }, alora: { headerBg: "#193556", headerBg2: "#122742", headerSub: "#c6daf0", accentGold: "#e5b75a", areaBorder: "#5d86b0", areaText: "#193556", defaultPromo: "VỐN 10% (136–200 TR) · HTLS 0% ĐẾN 31/03/2029" }, monrei: { headerBg: "#1d3759", headerBg2: "#152944", headerSub: "#c8d9f0", accentGold: "#e3b95c", areaBorder: "#5a82b5", areaText: "#1d3759", defaultPromo: "CHỈ 15% KÝ HĐMB · HTLS 0% 18 THÁNG" }, lusso: { headerBg: "#641b21", headerBg2: "#4c1318", headerSub: "#f0cfd2", accentGold: "#e5be6a", areaBorder: "#a8656b", areaText: "#641b21", defaultPromo: "BRANDED RESIDENCES · WORLDHOTELS 5★" }, orbis: { headerBg: "#0f2a47", headerBg2: "#091c31", headerSub: "#cfe2f7", accentGold: "#e2b659", areaBorder: "#5b84b0", areaText: "#0f2a47", defaultPromo: "~178 TR/M² · 5%/QUÝ ĐẾN Q3/2030 · BOOKING 300TR / VIP 5 TỶ" } };
function Xo(_0x26595f = "") {
  const _0x1410e2 = a0_0x5df3f;
  let _0x15cd5b = String(_0x26595f).toLowerCase();
  return _0x15cd5b.includes("orbis") || _0x15cd5b.includes("metronas") ? Je.orbis : _0x15cd5b.includes("lusso") ? Je.lusso : _0x15cd5b.includes("monrei") ? Je.monrei : _0x15cd5b.includes("alora") ? Je.alora : Je.qtopia;
}
function bn(_0x453f67) {
  return new Promise((_0xb19801) => {
    const _0x3d0e23 = a0_0x4940;
    if (!_0x453f67) {
      _0xb19801(null);
      return;
    }
    let _0x32ca89 = new Image();
    _0x32ca89.crossOrigin = "anonymous";
    let _0x4d2e00 = setTimeout(() => _0xb19801(null), 9e3);
    _0x32ca89.onload = () => {
      clearTimeout(_0x4d2e00), _0xb19801(_0x32ca89);
    }, _0x32ca89.onerror = () => {
      clearTimeout(_0x4d2e00), _0xb19801(null);
    }, _0x32ca89.src = _0x453f67;
  });
}
function ne(_0x1dc910, _0x5c9699, _0x42f6d6, _0x3b3532, _0x47a358, _0x3434da) {
  const _0x7474ec = a0_0x5df3f;
  let _0x273988 = Math.min(_0x3434da, _0x3b3532 * 0.5, _0x47a358 * 0.5);
  _0x1dc910.beginPath(), _0x1dc910.moveTo(_0x5c9699 + _0x273988, _0x42f6d6), _0x1dc910.arcTo(_0x5c9699 + _0x3b3532, _0x42f6d6, _0x5c9699 + _0x3b3532, _0x42f6d6 + _0x47a358, _0x273988), _0x1dc910.arcTo(_0x5c9699 + _0x3b3532, _0x42f6d6 + _0x47a358, _0x5c9699, _0x42f6d6 + _0x47a358, _0x273988), _0x1dc910.arcTo(_0x5c9699, _0x42f6d6 + _0x47a358, _0x5c9699, _0x42f6d6, _0x273988), _0x1dc910.arcTo(_0x5c9699, _0x42f6d6, _0x5c9699 + _0x3b3532, _0x42f6d6, _0x273988), _0x1dc910.closePath();
}
function Wn(_0x19ff1b, _0x5c5620, _0x4fa855, _0x21b17d = 2) {
  const _0x5c9f99 = a0_0x5df3f;
  let _0x4c4730 = String(_0x5c5620 || "").trim().split(/\s+/).filter(Boolean);
  if (!_0x4c4730.length) return [];
  let _0x353c42 = [], _0x3ac0f0 = _0x4c4730[0];
  for (let _0x388dbd = 1; _0x388dbd < _0x4c4730.length; _0x388dbd++) {
    let _0x531596 = _0x3ac0f0 + " " + _0x4c4730[_0x388dbd];
    if (_0x19ff1b.measureText(_0x531596).width <= _0x4fa855) _0x3ac0f0 = _0x531596;
    else if (_0x353c42.push(_0x3ac0f0), _0x3ac0f0 = _0x4c4730[_0x388dbd], _0x353c42.length >= _0x21b17d - 1) {
      let _0x5961d2 = _0x4c4730.slice(_0x388dbd).join(" "), _0x58447b = _0x5961d2;
      for (; _0x58447b.length > 4 && _0x19ff1b.measureText(_0x58447b + "…").width > _0x4fa855; ) _0x58447b = _0x58447b.slice(0, -1);
      return _0x353c42.push(_0x58447b === _0x5961d2 ? _0x5961d2 : _0x58447b + "…"), _0x353c42;
    }
  }
  return _0x353c42.push(_0x3ac0f0), _0x353c42;
}
function Yo(_0x48aa47) {
  const _0x53a8d7 = a0_0x5df3f;
  if (!_0x48aa47) return null;
  try {
    let _0x5046fc = "http://www.w3.org/2000/svg", _0x196bb1 = document.createElementNS(_0x5046fc, "svg");
    _0x196bb1.style.cssText = "position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;";
    let _0x521b98 = document.createElementNS(_0x5046fc, "path");
    _0x521b98.setAttribute("d", _0x48aa47), _0x196bb1.appendChild(_0x521b98), document.body.appendChild(_0x196bb1);
    let _0x38a664 = _0x521b98.getBBox();
    if (_0x196bb1.remove(), _0x38a664 && _0x38a664.width > 0 && _0x38a664.height > 0) return { x: _0x38a664.x, y: _0x38a664.y, w: _0x38a664.width, h: _0x38a664.height };
  } catch {
  }
  let _0x2278fe = (_0x48aa47.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  if (_0x2278fe.length < 4) return null;
  let _0x33ecd3 = 1e9, _0x5cb3ca = -1e9, _0x5a7414 = 1e9, _0xb99b8c = -1e9;
  for (let _0x285f52 = 0; _0x285f52 + 1 < _0x2278fe.length; _0x285f52 += 2) _0x2278fe[_0x285f52] < _0x33ecd3 && (_0x33ecd3 = _0x2278fe[_0x285f52]), _0x2278fe[_0x285f52] > _0x5cb3ca && (_0x5cb3ca = _0x2278fe[_0x285f52]), _0x2278fe[_0x285f52 + 1] < _0x5a7414 && (_0x5a7414 = _0x2278fe[_0x285f52 + 1]), _0x2278fe[_0x285f52 + 1] > _0xb99b8c && (_0xb99b8c = _0x2278fe[_0x285f52 + 1]);
  return { x: _0x33ecd3, y: _0x5a7414, w: _0x5cb3ca - _0x33ecd3, h: _0xb99b8c - _0x5a7414 };
}
function yn(_0x154c6d, _0x5cc871, _0x2fe9b8, _0x58c36c, _0xd01046) {
  const _0x341e19 = a0_0x5df3f;
  _0x154c6d.save(), _0x154c6d.beginPath(), _0x154c6d.arc(_0x58c36c + 22, _0xd01046 + 20, 22, 0, Math.PI * 2), _0x154c6d.fillStyle = "#e86a24", _0x154c6d.fill(), _0x154c6d.font = '800 26px "Be Vietnam Pro", system-ui, sans-serif', _0x154c6d.fillStyle = "#ffffff", _0x154c6d.textAlign = "center", _0x154c6d.textBaseline = "middle", _0x154c6d.fillText(String(_0x5cc871), _0x58c36c + 22, _0xd01046 + 21), _0x154c6d.textAlign = "left", _0x154c6d.textBaseline = "middle", _0x154c6d.font = '800 32px "Be Vietnam Pro", system-ui, sans-serif', _0x154c6d.fillStyle = "#1a2433", _0x154c6d.fillText(_0x2fe9b8, _0x58c36c + 58, _0xd01046 + 21), _0x154c6d.restore();
}
function we(_0x496a35, _0x3b0a29, _0x569eeb, _0x5c3b86, _0x2cfe15, _0x1d7a19 = "#ffffff", _0x490c55 = 24, _0x3c79c9 = 540, _0x3042bf = null) {
  const _0x5e0bef = a0_0x5df3f;
  _0x496a35.save(), _0x496a35.font = "800 ".concat(_0x490c55, 'px "Be Vietnam Pro", system-ui, sans-serif');
  let _0x4c5df8 = String(_0x3b0a29 || "").trim();
  for (; _0x4c5df8.length > 8 && _0x496a35.measureText(_0x4c5df8).width > _0x3c79c9 - 44; ) _0x4c5df8 = _0x4c5df8.slice(0, -2) + "…";
  let _0x3369c0 = _0x496a35.measureText(_0x4c5df8).width, _0x42a82c = Math.min(_0x3c79c9, _0x3369c0 + 48), _0x25739f = Math.round(_0x490c55 * 2.08), _0xec5ab5 = _0x569eeb - _0x42a82c * 0.5, _0x5c754d = _0x5c3b86 - _0x25739f * 0.5;
  return _0x3042bf && (_0xec5ab5 = Math.max(_0x3042bf.x + 18, Math.min(_0x3042bf.x + _0x3042bf.w - _0x42a82c - 18, _0xec5ab5)), _0x5c754d = Math.max(_0x3042bf.y + 18, Math.min(_0x3042bf.y + _0x3042bf.h - _0x25739f - 18, _0x5c754d))), _0x496a35.shadowColor = "rgba(15, 23, 42, 0.36)", _0x496a35.shadowBlur = 18, _0x496a35.shadowOffsetY = 6, ne(_0x496a35, _0xec5ab5, _0x5c754d, _0x42a82c, _0x25739f, _0x25739f * 0.5), _0x496a35.fillStyle = _0x2cfe15, _0x496a35.fill(), _0x496a35.shadowColor = "transparent", _0x496a35.lineWidth = 2.5, _0x496a35.strokeStyle = "rgba(255,255,255,0.65)", _0x496a35.stroke(), _0x496a35.fillStyle = _0x1d7a19, _0x496a35.textAlign = "center", _0x496a35.textBaseline = "middle", _0x496a35.fillText(_0x4c5df8, _0xec5ab5 + _0x42a82c * 0.5, _0x5c754d + _0x25739f * 0.52), _0x496a35.restore(), { x: _0xec5ab5, y: _0x5c754d, w: _0x42a82c, h: _0x25739f, cx: _0xec5ab5 + _0x42a82c * 0.5, cy: _0x5c754d + _0x25739f * 0.5 };
}
function zn(_0x2518e0, _0x1a382b, _0x2bcab9, _0x25c9b0 = 46) {
  const _0x363db6 = a0_0x5df3f;
  _0x2518e0.save(), _0x2518e0.beginPath(), _0x2518e0.arc(_0x1a382b, _0x2bcab9, _0x25c9b0, 0, Math.PI * 2), _0x2518e0.fillStyle = "rgba(15, 23, 42, 0.80)", _0x2518e0.fill(), _0x2518e0.lineWidth = 3, _0x2518e0.strokeStyle = "rgba(232, 184, 75, 0.85)", _0x2518e0.stroke(), _0x2518e0.beginPath(), _0x2518e0.moveTo(_0x1a382b, _0x2bcab9 - _0x25c9b0 * 0.62), _0x2518e0.lineTo(_0x1a382b - _0x25c9b0 * 0.16, _0x2bcab9), _0x2518e0.lineTo(_0x1a382b + _0x25c9b0 * 0.16, _0x2bcab9), _0x2518e0.closePath(), _0x2518e0.fillStyle = "#ef4444", _0x2518e0.fill(), _0x2518e0.beginPath(), _0x2518e0.moveTo(_0x1a382b, _0x2bcab9 + _0x25c9b0 * 0.62), _0x2518e0.lineTo(_0x1a382b - _0x25c9b0 * 0.16, _0x2bcab9), _0x2518e0.lineTo(_0x1a382b + _0x25c9b0 * 0.16, _0x2bcab9), _0x2518e0.closePath(), _0x2518e0.fillStyle = "#cbd5e1", _0x2518e0.fill(), _0x2518e0.font = '800 18px "Be Vietnam Pro", system-ui, sans-serif', _0x2518e0.fillStyle = "#fef08a", _0x2518e0.textAlign = "center", _0x2518e0.textBaseline = "bottom", _0x2518e0.fillText("B", _0x1a382b, _0x2bcab9 - _0x25c9b0 * 0.62 - 2), _0x2518e0.restore();
}
function On(_0x29ca9d, _0x167c25, _0x1eea04) {
  const _0x373474 = a0_0x5df3f;
  let _0x2efbd6 = (_0x1eea04.rotCW || 0) * Math.PI / 180, _0x404610 = Math.cos(_0x2efbd6), _0x4c06c1 = Math.sin(_0x2efbd6), _0x18f7f4 = _0x29ca9d * _0x404610 - _0x167c25 * _0x4c06c1, _0x12b0e1 = _0x29ca9d * _0x4c06c1 + _0x167c25 * _0x404610, _0x52dc27 = _0x1eea04.lat - _0x12b0e1 / 111320, _0xfddf8e = _0x1eea04.lon + _0x18f7f4 / (111320 * Math.cos(_0x1eea04.lat * Math.PI / 180));
  return [_0x52dc27, _0xfddf8e];
}
function Kn(_0x3d092f, _0x445502, _0x43b26c, _0x2085fd, _0x550285, _0x390056, _0xeee57f, _0x3afc34) {
  const _0x1706b3 = a0_0x5df3f;
  let _0x576837 = (_0x2085fd - 90) * Math.PI / 180, _0x5d39ab = _0x390056 * Math.PI / 180, _0x1b8318 = _0x576837 - _0x5d39ab, _0x2d1427 = _0x576837 + _0x5d39ab, _0x73d99f = _0x445502 + Math.cos(_0x576837) * _0x550285, _0x513e26 = _0x43b26c + Math.sin(_0x576837) * _0x550285;
  _0x3d092f.save();
  let _0x3451f3 = _0x3d092f.createLinearGradient(_0x445502, _0x43b26c, _0x73d99f, _0x513e26);
  _0x3451f3.addColorStop(0, "rgba(".concat(_0xeee57f, ", 0.56)")), _0x3451f3.addColorStop(0.55, "rgba(".concat(_0xeee57f, ", 0.26)")), _0x3451f3.addColorStop(1, "rgba(".concat(_0xeee57f, ", 0.03)")), _0x3d092f.beginPath(), _0x3d092f.moveTo(_0x445502, _0x43b26c), _0x3d092f.arc(_0x445502, _0x43b26c, _0x550285, _0x1b8318, _0x2d1427), _0x3d092f.closePath(), _0x3d092f.fillStyle = _0x3451f3, _0x3d092f.fill(), _0x3d092f.strokeStyle = "rgba(".concat(_0xeee57f, ", 0.55)"), _0x3d092f.lineWidth = 2.5, _0x3d092f.beginPath(), _0x3d092f.moveTo(_0x445502, _0x43b26c), _0x3d092f.lineTo(_0x445502 + Math.cos(_0x1b8318) * _0x550285 * 0.92, _0x43b26c + Math.sin(_0x1b8318) * _0x550285 * 0.92), _0x3d092f.moveTo(_0x445502, _0x43b26c), _0x3d092f.lineTo(_0x445502 + Math.cos(_0x2d1427) * _0x550285 * 0.92, _0x43b26c + Math.sin(_0x2d1427) * _0x550285 * 0.92), _0x3d092f.stroke();
  let _0x173243 = _0x550285 * 0.68, _0x952282 = _0x445502 + Math.cos(_0x576837) * _0x173243, _0x2c9be9 = _0x43b26c + Math.sin(_0x576837) * _0x173243;
  _0x3d092f.strokeStyle = _0x3afc34, _0x3d092f.lineWidth = 5, _0x3d092f.beginPath(), _0x3d092f.moveTo(_0x445502, _0x43b26c), _0x3d092f.lineTo(_0x952282, _0x2c9be9), _0x3d092f.stroke();
  let _0x5f3ada = 18;
  return _0x3d092f.fillStyle = _0x3afc34, _0x3d092f.beginPath(), _0x3d092f.moveTo(_0x952282 + Math.cos(_0x576837) * 10, _0x2c9be9 + Math.sin(_0x576837) * 10), _0x3d092f.lineTo(_0x952282 - Math.cos(_0x576837 - 0.5) * _0x5f3ada, _0x2c9be9 - Math.sin(_0x576837 - 0.5) * _0x5f3ada), _0x3d092f.lineTo(_0x952282 - Math.cos(_0x576837 + 0.5) * _0x5f3ada, _0x2c9be9 - Math.sin(_0x576837 + 0.5) * _0x5f3ada), _0x3d092f.closePath(), _0x3d092f.fill(), _0x3d092f.restore(), { tipX: _0x445502 + Math.cos(_0x576837) * (_0x550285 * 0.72), tipY: _0x43b26c + Math.sin(_0x576837) * (_0x550285 * 0.72) };
}
async function _n({ slug: _0x2452cb, data: _0x8505f6, assetsBase: _0x3ab990, info: _0x55f316, floorGroup: _0x2806cc, unitMeta: _0x8b911b, liveCanvas: _0x2061a9 = null, custom: _0x660b4a = {}, hotlineDisplay: _0xc1517f = "Tham khảo 3D", brandFooter: _0x47b8d2 = null }) {
  const _0x5e4e17 = a0_0x5df3f;
  let _0x28ce7c = Xo(_0x2452cb), _0x3422b4 = document.createElement("canvas");
  _0x3422b4.width = 2560, _0x3422b4.height = 1440;
  let _0x242151 = _0x3422b4.getContext("2d"), _0x5a75dd = _0x2806cc?.planImg ? _0x3ab990 + _0x2806cc.planImg : "", _0x44fc35 = _0x55f316.layoutImg || "", _0x57a735 = _0x8505f6?.geo?.["masterplanImage"] ? _0x3ab990 + _0x8505f6.geo.masterplanImage : "", [_0xcaf3c7, _0x5403df, _0x454837] = await Promise.all([bn(_0x5a75dd), bn(_0x44fc35), _0x660b4a.mapMode === "3d" ? Promise.resolve(null) : bn(_0x57a735)]);
  _0x242151.fillStyle = "#f6f8fa", _0x242151.fillRect(0, 0, 2560, 1440);
  let _0x451219 = _0x242151.createLinearGradient(0, 0, 2560, 136);
  _0x451219.addColorStop(0, _0x28ce7c.headerBg), _0x451219.addColorStop(1, _0x28ce7c.headerBg2), _0x242151.fillStyle = _0x451219, _0x242151.fillRect(0, 0, 2560, 134), _0x242151.fillStyle = _0x28ce7c.accentGold, _0x242151.fillRect(0, 134, 2560, 7);
  let _0x51f4d4 = String(_0x660b4a.title || _0x55f316.type || "CĂN HỘ").toUpperCase();
  _0x242151.font = '900 46px "Be Vietnam Pro", system-ui, sans-serif', _0x242151.fillStyle = "#ffffff", _0x242151.textAlign = "left", _0x242151.textBaseline = "alphabetic", _0x242151.fillText(_0x51f4d4, 56, 68);
  let _0x219a58 = "".concat(_0x8505f6?.name || "Qtopia Phước Hải 3D", " · ").concat(_0x55f316.tower.shortName, " · ").concat(_0x55f316.floorDisp, " · Căn số ").concat(_0x55f316.unit.code);
  _0x242151.font = '600 24px "Be Vietnam Pro", system-ui, sans-serif', _0x242151.fillStyle = _0x28ce7c.headerSub, _0x242151.fillText(_0x219a58, 56, 108);
  let _0x233052 = "MÃ CĂN: ".concat(_0x55f316.dispCode);
  _0x242151.font = '800 30px "Be Vietnam Pro", system-ui, sans-serif';
  let _0x1c4f6b = Math.max(290, _0x242151.measureText(_0x233052).width + 68), _0xacaea0 = 2504 - _0x1c4f6b;
  ne(_0x242151, _0xacaea0, 32, _0x1c4f6b, 72, 36), _0x242151.fillStyle = "rgba(0, 0, 0, 0.22)", _0x242151.fill(), _0x242151.lineWidth = 3, _0x242151.strokeStyle = _0x28ce7c.accentGold, _0x242151.stroke(), _0x242151.fillStyle = "#f6d88a", _0x242151.textAlign = "center", _0x242151.textBaseline = "middle", _0x242151.fillText(_0x233052, _0xacaea0 + _0x1c4f6b * 0.5, 69), yn(_0x242151, 1, "Vị trí trên tầng", 56, 170);
  let _0x2a2595 = 56, _0x5ec24c = 228, _0x2cb4da = 1168, _0x5a1e13 = 374;
  if (_0x242151.save(), _0x242151.shadowColor = "rgba(15, 23, 42, 0.08)", _0x242151.shadowBlur = 24, _0x242151.shadowOffsetY = 8, ne(_0x242151, _0x2a2595, _0x5ec24c, _0x2cb4da, _0x5a1e13, 26), _0x242151.fillStyle = "#ffffff", _0x242151.fill(), _0x242151.shadowColor = "transparent", _0x242151.lineWidth = 2, _0x242151.strokeStyle = "#e2e8f0", _0x242151.stroke(), _0xcaf3c7) {
    let _0x13a187 = _0x2806cc?.viewBox?.[0] || _0xcaf3c7.naturalWidth, _0x8f27d2 = _0x2806cc?.viewBox?.[1] || _0xcaf3c7.naturalHeight, _0x4fcd11 = _0x2806cc?.["footprintBBox"], _0x5dabd5 = _0x4fcd11 ? (_0x4fcd11[2] - _0x4fcd11[0]) * 0.04 : 0, _0x4ef45d = _0x4fcd11 ? (_0x4fcd11[3] - _0x4fcd11[1]) * 0.06 : 0, _0x4beee1 = _0x4fcd11 ? Math.max(0, _0x4fcd11[0] - _0x5dabd5) : 0, _0x551abe = _0x4fcd11 ? Math.max(0, _0x4fcd11[1] - _0x4ef45d) : 0, _0x1b9be9 = _0x4fcd11 ? Math.min(_0x13a187 - _0x4beee1, _0x4fcd11[2] - _0x4fcd11[0] + _0x5dabd5 * 2) : _0x13a187, _0x212cb2 = _0x4fcd11 ? Math.min(_0x8f27d2 - _0x551abe, _0x4fcd11[3] - _0x4fcd11[1] + _0x4ef45d * 2) : _0x8f27d2, _0x29600e = _0xcaf3c7.naturalWidth / _0x13a187, _0x5ae8cc = _0xcaf3c7.naturalHeight / _0x8f27d2, _0x55e010 = 24, _0x44bc29 = _0x2cb4da - _0x55e010 * 2, _0x40f416 = _0x5a1e13 - _0x55e010 * 2, _0x345f8c = Math.min(_0x44bc29 / _0x1b9be9, _0x40f416 / _0x212cb2), _0x4a1dbe = _0x1b9be9 * _0x345f8c, _0x5918bc = _0x212cb2 * _0x345f8c, _0x1a879d = _0x2a2595 + (_0x2cb4da - _0x4a1dbe) * 0.5, _0x4b25a3 = _0x5ec24c + (_0x5a1e13 - _0x5918bc) * 0.5;
    if (_0x242151.save(), ne(_0x242151, _0x2a2595 + 6, _0x5ec24c + 6, _0x2cb4da - 12, _0x5a1e13 - 12, 22), _0x242151.clip(), _0x242151.drawImage(_0xcaf3c7, _0x4beee1 * _0x29600e, _0x551abe * _0x5ae8cc, _0x1b9be9 * _0x29600e, _0x212cb2 * _0x5ae8cc, _0x1a879d, _0x4b25a3, _0x4a1dbe, _0x5918bc), _0x55f316.unit?.svgPath) {
      _0x242151.save(), _0x242151.translate(_0x1a879d - _0x4beee1 * _0x345f8c, _0x4b25a3 - _0x551abe * _0x345f8c), _0x242151.scale(_0x345f8c, _0x345f8c);
      try {
        let _0x11487c = new Path2D(_0x55f316.unit.svgPath);
        _0x242151.fillStyle = "rgba(220, 38, 38, 0.32)", _0x242151.fill(_0x11487c), _0x242151.lineWidth = Math.max(4, 6 / _0x345f8c), _0x242151.strokeStyle = "#dc2626", _0x242151.stroke(_0x11487c);
      } catch {
      }
      _0x242151.restore();
      let _0x3c0825 = Yo(_0x55f316.unit.svgPath);
      if (_0x3c0825) {
        let _0x1c1909 = _0x1a879d + (_0x3c0825.x - _0x4beee1) * _0x345f8c - 10, _0x2b5012 = _0x4b25a3 + (_0x3c0825.y - _0x551abe) * _0x345f8c - 10, _0x576ac0 = _0x3c0825.w * _0x345f8c + 20, _0x3180af = _0x3c0825.h * _0x345f8c + 20;
        _0x242151.shadowColor = "rgba(220, 38, 38, 0.45)", _0x242151.shadowBlur = 16, ne(_0x242151, _0x1c1909, _0x2b5012, _0x576ac0, _0x3180af, 14), _0x242151.lineWidth = 7, _0x242151.strokeStyle = "#dc2626", _0x242151.stroke(), _0x242151.shadowColor = "transparent";
      }
    }
    _0x242151.restore();
  }
  _0x242151.restore(), yn(_0x242151, 2, "Bên trong căn", 56, 636);
  let _0xb6e816 = 56, _0x207fe7 = 696, _0x4151df = 556, _0x1dc486 = 638;
  if (_0x242151.save(), _0x242151.shadowColor = "rgba(15, 23, 42, 0.08)", _0x242151.shadowBlur = 24, _0x242151.shadowOffsetY = 8, ne(_0x242151, _0xb6e816, _0x207fe7, _0x4151df, _0x1dc486, 26), _0x242151.fillStyle = "#ffffff", _0x242151.fill(), _0x242151.shadowColor = "transparent", _0x242151.lineWidth = 2, _0x242151.strokeStyle = "#e2e8f0", _0x242151.stroke(), _0x5403df) {
    let _0x1617ca = Math.min((_0x4151df - 44) / _0x5403df.naturalWidth, (_0x1dc486 - 44) / _0x5403df.naturalHeight), _0x20f641 = _0x5403df.naturalWidth * _0x1617ca, _0x420ba6 = _0x5403df.naturalHeight * _0x1617ca;
    _0x242151.drawImage(_0x5403df, _0xb6e816 + (_0x4151df - _0x20f641) * 0.5, _0x207fe7 + (_0x1dc486 - _0x420ba6) * 0.5, _0x20f641, _0x420ba6);
  }
  _0x242151.restore();
  let _0x19ec6e = 642, _0xb80f26 = 582, _0x310722 = 22, _0xfef240 = (_0xb80f26 - _0x310722) * 0.5, _0x53949b = 148;
  [{ lbl: "Diện tích tim tường", val: _0x55f316.nfa || "—" }, { lbl: "Diện tích sử dụng", val: _0x55f316.nsa || "—" }].forEach((_0x595e7c, _0x443a2f) => {
    const _0x53a4aa = _0x5e4e17;
    let _0x35fcaf = _0x19ec6e + _0x443a2f * (_0xfef240 + _0x310722);
    _0x242151.save(), ne(_0x242151, _0x35fcaf, 696, _0xfef240, _0x53949b, 22), _0x242151.fillStyle = "#ffffff", _0x242151.fill(), _0x242151.lineWidth = 2.5, _0x242151.strokeStyle = _0x28ce7c.areaBorder, _0x242151.stroke(), _0x242151.textAlign = "left", _0x242151.textBaseline = "alphabetic", _0x242151.font = '600 22px "Be Vietnam Pro", system-ui, sans-serif', _0x242151.fillStyle = "#475569", _0x242151.fillText(_0x595e7c.lbl, _0x35fcaf + 26, 742);
    let _0x9f8c78 = String(_0x595e7c.val).split("(")[0].trim(), _0xcb312b = _0x9f8c78.length > 10 ? 34 : 44;
    _0x242151.font = "900 ".concat(_0xcb312b, 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x242151.fillStyle = _0x28ce7c.areaText, _0x242151.fillText(_0x9f8c78, _0x35fcaf + 26, 808), _0x242151.restore();
  });
  let _0x39f484 = 876, _0x203f15 = 190;
  _0x242151.save(), _0x242151.shadowColor = "rgba(207, 50, 59, 0.28)", _0x242151.shadowBlur = 24, _0x242151.shadowOffsetY = 10;
  let _0x2962c1 = _0x242151.createLinearGradient(_0x19ec6e, _0x39f484, _0x19ec6e + _0xb80f26, _0x39f484 + _0x203f15);
  _0x2962c1.addColorStop(0, "#d6353e"), _0x2962c1.addColorStop(1, "#bd2630"), ne(_0x242151, _0x19ec6e, _0x39f484, _0xb80f26, _0x203f15, 26), _0x242151.fillStyle = _0x2962c1, _0x242151.fill(), _0x242151.shadowColor = "transparent", _0x242151.textAlign = "left", _0x242151.textBaseline = "alphabetic", _0x242151.font = '600 24px "Be Vietnam Pro", system-ui, sans-serif', _0x242151.fillStyle = "#ffd5d8", _0x242151.fillText(_0x660b4a.priceLabel || "Giá dự kiến", _0x19ec6e + 34, _0x39f484 + 54);
  let _0x5197f1 = _0x660b4a.priceText && _0x660b4a.priceText.trim() || _0x55f316.priceFormatted || "Liên hệ nhận giá Đợt 1", _0x4713dd = 52;
  for (_0x242151.font = "900 ".concat(_0x4713dd, 'px "Be Vietnam Pro", system-ui, sans-serif'); _0x4713dd > 30 && _0x242151.measureText(_0x5197f1).width > _0xb80f26 - 68; ) _0x4713dd -= 2, _0x242151.font = "900 ".concat(_0x4713dd, 'px "Be Vietnam Pro", system-ui, sans-serif');
  _0x242151.fillStyle = "#ffffff", _0x242151.fillText(_0x5197f1, _0x19ec6e + 34, _0x39f484 + 134), _0x242151.restore();
  let _0x2103d0 = 1098, _0x259123 = 86, _0x43e06e = _0x660b4a.promoText && _0x660b4a.promoText.trim() || _0x55f316.note && _0x55f316.note.trim() || _0x28ce7c.defaultPromo;
  _0x242151.save(), ne(_0x242151, _0x19ec6e, _0x2103d0, _0xb80f26, _0x259123, 20), _0x242151.fillStyle = "#fdf1ce", _0x242151.fill(), _0x242151.lineWidth = 3, _0x242151.strokeStyle = "#e4b64d", _0x242151.stroke();
  let _0x7d1b02 = 23, _0x5024ad = "★  ".concat(_0x43e06e.toUpperCase());
  for (_0x242151.font = "800 ".concat(_0x7d1b02, 'px "Be Vietnam Pro", system-ui, sans-serif'); _0x7d1b02 > 16 && _0x242151.measureText(_0x5024ad).width > _0xb80f26 - 44; ) _0x7d1b02 -= 1, _0x242151.font = "800 ".concat(_0x7d1b02, 'px "Be Vietnam Pro", system-ui, sans-serif');
  _0x242151.fillStyle = "#7c4a03", _0x242151.textAlign = "center", _0x242151.textBaseline = "middle", _0x242151.fillText(_0x5024ad, _0x19ec6e + _0xb80f26 * 0.5, _0x2103d0 + _0x259123 * 0.52), _0x242151.restore(), _0x242151.save(), _0x242151.textAlign = "left", _0x242151.textBaseline = "alphabetic";
  let _0x4e903c = "".concat(_0x55f316.beds === "Studio" ? "Studio · ".concat(_0x55f316.baths, " WC") : "".concat(_0x55f316.beds, " phòng ngủ · ").concat(_0x55f316.baths, " WC"), " · Ban công ").concat(_0x55f316.balcDir, " · Cửa ").concat(_0x55f316.doorDir);
  _0x242151.font = '700 23px "Be Vietnam Pro", system-ui, sans-serif', _0x242151.fillStyle = "#1e293b";
  let _0x56a02e = Wn(_0x242151, _0x4e903c, _0xb80f26, 1);
  _0x242151.fillText(_0x56a02e[0] || _0x4e903c, _0x19ec6e + 4, 1236);
  let _0x1037bb = "Góc nhìn: ".concat(_0x660b4a.viewText || _0x55f316.view || "Toàn cảnh dự án");
  _0x242151.font = '500 22px "Be Vietnam Pro", system-ui, sans-serif', _0x242151.fillStyle = "#475569", Wn(_0x242151, _0x1037bb, _0xb80f26, 2).forEach((_0x5393f2, _0x3a0025) => _0x242151.fillText(_0x5393f2, _0x19ec6e + 4, 1276 + _0x3a0025 * 32)), _0x242151.restore(), yn(_0x242151, 3, "Căn nhìn về đâu?", 1264, 170);
  let _0x142aaf = 1264, _0x3a10fe = 228, _0x3a0068 = 1240, _0x578bda = 1106, _0x20c303 = { x: _0x142aaf, y: _0x3a10fe, w: _0x3a0068, h: _0x578bda };
  if (_0x242151.save(), _0x242151.shadowColor = "rgba(15, 23, 42, 0.12)", _0x242151.shadowBlur = 28, _0x242151.shadowOffsetY = 10, ne(_0x242151, _0x142aaf, _0x3a10fe, _0x3a0068, _0x578bda, 26), _0x242151.fillStyle = "#e8eef2", _0x242151.fill(), _0x242151.shadowColor = "transparent", _0x242151.clip(), _0x660b4a.mapMode === "3d" || !_0x454837 || !_0x8505f6?.geo?.["masterplanCoords"] || !_0x55f316.tower?.geo) {
    if (_0x2061a9 && _0x2061a9.width > 0 && _0x2061a9.height > 0) {
      let _0x19db6d = _0x2061a9.width, _0x4030be = _0x2061a9.height, _0x5db217 = _0x3a0068 / _0x578bda, _0x255420 = _0x19db6d / _0x4030be, _0x440c13 = 0, _0x22cf3a = 0, _0x478a04 = _0x19db6d, _0x9f68fe = _0x4030be;
      _0x255420 > _0x5db217 ? (_0x478a04 = _0x4030be * _0x5db217, _0x440c13 = (_0x19db6d - _0x478a04) * 0.5) : (_0x9f68fe = _0x19db6d / _0x5db217, _0x22cf3a = (_0x4030be - _0x9f68fe) * 0.36), _0x242151.drawImage(_0x2061a9, _0x440c13, _0x22cf3a, _0x478a04, _0x9f68fe, _0x142aaf, _0x3a10fe, _0x3a0068, _0x578bda), we(_0x242151, "Góc 3D thực tế · Căn ".concat(_0x55f316.dispCode, " (").concat(_0x55f316.floorDisp, ")"), _0x142aaf + 300, _0x3a10fe + 56, "#dc2626", "#ffffff", 23, 560, _0x20c303), we(_0x242151, "Ban công ".concat(_0x55f316.balcDir, " → ").concat(_0x660b4a.viewText || _0x55f316.view), _0x142aaf + _0x3a0068 * 0.5, _0x3a10fe + _0x578bda - 56, "#d97706", "#ffffff", 24, 700, _0x20c303), zn(_0x242151, _0x142aaf + _0x3a0068 - 74, _0x3a10fe + 78, 44);
    }
  } else {
    let _0x2d06a7 = _0x8505f6.geo.masterplanCoords, _0x4e2073 = _0x2d06a7[0][0], _0x9ba9a1 = _0x2d06a7[0][1], _0x4df397 = _0x2d06a7[1][0], _0x2b8379 = _0x2d06a7[2][1], _0x36cab6 = _0x454837.naturalWidth, _0xfd2d9 = _0x454837.naturalHeight, _0x18e1f0 = _0x55f316.tower.geo, _0x11a454 = (_0x2e2cc4, _0x1f462a) => [(_0x1f462a - _0x4e2073) / (_0x4df397 - _0x4e2073) * _0x36cab6, (_0x9ba9a1 - _0x2e2cc4) / (_0x9ba9a1 - _0x2b8379) * _0xfd2d9], [_0x21d74a, _0x4747b] = _0x11a454(_0x18e1f0.lat, _0x18e1f0.lon), _0x4d53ea = _0x21d74a, _0x500dfb = _0x4747b;
    if (_0x8b911b?.["centerLocal"]) {
      let [_0x217040, _0x46d995] = On(_0x8b911b.centerLocal.x, _0x8b911b.centerLocal.z, _0x18e1f0);
      [_0x4d53ea, _0x500dfb] = _0x11a454(_0x217040, _0x46d995);
    }
    let _0x224139 = typeof _0x8b911b?.["balconyBearingDeg"] == "number" ? _0x8b911b.balconyBearingDeg : 45, _0x369c1e = (_0x224139 - 90) * Math.PI / 180, _0xcc5941 = Math.cos(_0x18e1f0.lat * Math.PI / 180), _0x1c0314 = _0x36cab6 / Math.max(10, (_0x4df397 - _0x4e2073) * 111320 * _0xcc5941), _0x4daf0e = Math.max(190, Math.min(340, (_0x18e1f0.widthM || 65) * 3.8)), _0x5e26b8 = Math.min(_0x36cab6 * 0.96, _0x4daf0e * _0x1c0314), _0x463ed6 = _0x5e26b8 * (_0x578bda / _0x3a0068);
    _0x463ed6 > _0xfd2d9 * 0.96 && (_0x463ed6 = _0xfd2d9 * 0.96, _0x5e26b8 = _0x463ed6 * (_0x3a0068 / _0x578bda));
    let _0x2ca21d = Math.min(_0x5e26b8, _0x463ed6) * 0.14, _0x45c906 = _0x4d53ea + Math.cos(_0x369c1e) * _0x2ca21d, _0x172332 = _0x500dfb + Math.sin(_0x369c1e) * _0x2ca21d;
    _0x45c906 = Math.max(_0x5e26b8 * 0.5, Math.min(_0x36cab6 - _0x5e26b8 * 0.5, _0x45c906)), _0x172332 = Math.max(_0x463ed6 * 0.5, Math.min(_0xfd2d9 - _0x463ed6 * 0.5, _0x172332));
    let _0x274338 = _0x45c906 - _0x5e26b8 * 0.5, _0x1c5d1d = _0x172332 - _0x463ed6 * 0.5, _0x236b25 = _0x3a0068 / _0x5e26b8, _0x243285 = (_0x59bac9, _0x3a55d7) => [_0x142aaf + (_0x59bac9 - _0x274338) * _0x236b25, _0x3a10fe + (_0x3a55d7 - _0x1c5d1d) * _0x236b25];
    if (_0x242151.drawImage(_0x454837, _0x274338, _0x1c5d1d, _0x5e26b8, _0x463ed6, _0x142aaf, _0x3a10fe, _0x3a0068, _0x578bda), _0xcaf3c7 && _0x2806cc?.["footprintBBox"] && _0x18e1f0.widthM) {
      let _0x268126 = _0x2806cc.footprintBBox, _0x27dd43 = _0x2806cc.viewBox?.[0] || _0xcaf3c7.naturalWidth, _0xdd13f1 = _0x2806cc.viewBox?.[1] || _0xcaf3c7.naturalHeight, _0x8c34b9 = _0x268126[2] - _0x268126[0], _0x34d4e5 = _0x268126[3] - _0x268126[1], _0x40c645 = _0x18e1f0.widthM / _0x8c34b9, _0xea622f = _0x1c0314 * _0x236b25, _0x1e9347 = _0x8c34b9 * _0x40c645 * _0xea622f, _0x1d3d15 = _0x34d4e5 * _0x40c645 * _0xea622f, [_0xa7f246, _0x377f96] = _0x243285(_0x21d74a, _0x4747b);
      _0x242151.save(), _0x242151.translate(_0xa7f246, _0x377f96), _0x242151.rotate((_0x18e1f0.rotCW || 0) * Math.PI / 180), _0x242151.globalAlpha = 0.92, _0x242151.fillStyle = "rgba(255, 255, 255, 0.88)", _0x242151.fillRect(-_0x1e9347 * 0.5 - 3, -_0x1d3d15 * 0.5 - 3, _0x1e9347 + 6, _0x1d3d15 + 6), _0x242151.drawImage(_0xcaf3c7, _0x268126[0] / _0x27dd43 * _0xcaf3c7.naturalWidth, _0x268126[1] / _0xdd13f1 * _0xcaf3c7.naturalHeight, _0x8c34b9 / _0x27dd43 * _0xcaf3c7.naturalWidth, _0x34d4e5 / _0xdd13f1 * _0xcaf3c7.naturalHeight, -_0x1e9347 * 0.5, -_0x1d3d15 * 0.5, _0x1e9347, _0x1d3d15), _0x242151.strokeStyle = "rgba(30, 41, 59, 0.72)", _0x242151.lineWidth = 3, _0x242151.strokeRect(-_0x1e9347 * 0.5, -_0x1d3d15 * 0.5, _0x1e9347, _0x1d3d15), _0x242151.restore();
    }
    let [_0x32e940, _0x459b05] = _0x243285(_0x4d53ea, _0x500dfb);
    _0x8b911b?.poly?.length >= 3 ? (_0x242151.save(), _0x242151.beginPath(), _0x8b911b.poly.forEach((_0x48910f, _0x5ea8ec) => {
      const _0x5cc196 = _0x5e4e17;
      let [_0x5032e3, _0x1d8ef3] = On(_0x48910f[0], _0x48910f[1], _0x18e1f0), [_0x2af137, _0x149616] = _0x11a454(_0x5032e3, _0x1d8ef3), [_0x40b01f, _0x39fd81] = _0x243285(_0x2af137, _0x149616);
      _0x5ea8ec === 0 ? _0x242151.moveTo(_0x40b01f, _0x39fd81) : _0x242151.lineTo(_0x40b01f, _0x39fd81);
    }), _0x242151.closePath(), _0x242151.fillStyle = "rgba(220, 38, 38, 0.44)", _0x242151.fill(), _0x242151.lineWidth = 5.5, _0x242151.strokeStyle = "#dc2626", _0x242151.stroke(), _0x242151.restore()) : (_0x242151.save(), _0x242151.beginPath(), _0x242151.arc(_0x32e940, _0x459b05, 16, 0, Math.PI * 2), _0x242151.fillStyle = "#dc2626", _0x242151.fill(), _0x242151.lineWidth = 4, _0x242151.strokeStyle = "#ffffff", _0x242151.stroke(), _0x242151.restore());
    let _0x11fad9 = Math.min(_0x3a0068, _0x578bda) * 0.44, _0x3c4020 = Kn(_0x242151, _0x32e940, _0x459b05, _0x224139, _0x11fad9, 22, "245, 158, 11", "#f59e0b"), _0x1726e0 = null;
    typeof _0x8b911b?.["secondaryBearingDeg"] == "number" && (_0x1726e0 = Kn(_0x242151, _0x32e940, _0x459b05, _0x8b911b.secondaryBearingDeg, _0x11fad9 * 0.84, 20, "37, 99, 235", "#2563eb"));
    let _0x4cef00 = _0x369c1e + Math.PI, _0x38028a = _0x32e940 + Math.cos(_0x4cef00) * 96, _0x4496de = _0x459b05 + Math.sin(_0x4cef00) * 74;
    we(_0x242151, "Căn ".concat(_0x55f316.dispCode), _0x38028a, _0x4496de, "#dc2626", "#ffffff", 25, 320, _0x20c303);
    let _0x3373c1 = _0x660b4a.viewPill || "Ban công ".concat(_0x55f316.balcDir, " → ").concat(_0x660b4a.viewText || _0x55f316.view || "Toàn cảnh");
    if (we(_0x242151, _0x3373c1, _0x3c4020.tipX, _0x3c4020.tipY, "#d97706", "#ffffff", 23, 720, _0x20c303), _0x1726e0) {
      let _0x4bf881 = _0x8b911b.secondaryDirText || "";
      we(_0x242151, "Mặt thoáng góc → hướng ".concat(_0x4bf881), _0x1726e0.tipX, _0x1726e0.tipY, "#1d4ed8", "#ffffff", 22, 540, _0x20c303);
    }
    let [_0x102c33, _0x361dd8] = _0x243285(_0x21d74a, _0x4747b);
    Math.hypot(_0x102c33 - _0x38028a, _0x361dd8 - _0x4496de) > 130 && we(_0x242151, _0x55f316.tower.shortName.toUpperCase(), _0x102c33, _0x361dd8, "rgba(15, 23, 42, 0.82)", "#f8fafc", 20, 260, _0x20c303), zn(_0x242151, _0x142aaf + _0x3a0068 - 74, _0x3a10fe + 78, 44);
  }
  ne(_0x242151, _0x142aaf, _0x3a10fe, _0x3a0068, _0x578bda, 26), _0x242151.lineWidth = 2.5, _0x242151.strokeStyle = "#cbd5e1", _0x242151.stroke(), _0x242151.restore(), _0x242151.fillStyle = "#ffffff", _0x242151.fillRect(0, 1368, 2560, 72), _0x242151.fillStyle = "#e2e8f0", _0x242151.fillRect(0, 1368, 2560, 2), _0x242151.textAlign = "left", _0x242151.textBaseline = "middle", _0x242151.font = '800 27px "Be Vietnam Pro", system-ui, sans-serif', _0x242151.fillStyle = "#c82832";
  let _0x162aa9 = _0x47b8d2 !== null ? _0x47b8d2 : "Sa bàn 3D & bảng tính tham khảo · ".concat(_0xc1517f);
  return _0x242151.fillText(_0x162aa9, 56, 1405), _0x242151.textAlign = "right", _0x242151.font = 'italic 500 18px "Be Vietnam Pro", system-ui, sans-serif', _0x242151.fillStyle = "#64748b", _0x242151.fillText("Hình ảnh, mặt bằng, hướng nhìn, giá mang tính tham khảo. Thông tin chính thức theo hợp đồng mua bán.", 2504, 1405), _0x3422b4;
}
function fe(_0x3f091f = "") {
  const _0x1d6c09 = a0_0x5df3f;
  let _0x443f44 = String(_0x3f091f).toLowerCase();
  return _0x443f44.includes("orbis") || _0x443f44.includes("metronas") ? "orbis" : _0x443f44.includes("alora") ? "alora" : _0x443f44.includes("monrei") ? "monrei" : _0x443f44.includes("lusso") ? "lusso" : "qtopia";
}
function Ct(_0x3b3829) {
  const _0x381f24 = a0_0x5df3f;
  let _0x1d924b = Math.round(Number(_0x3b3829) || 0);
  return _0x1d924b ? _0x1d924b.toLocaleString("vi-VN") + " đ" : "0 đ";
}
function _t(_0x50207b) {
  const _0x4be126 = a0_0x5df3f;
  let _0x53811f = Number(_0x50207b) || 0;
  return _0x53811f >= 1e9 ? (_0x53811f / 1e9).toFixed(2).replace(".", ",") + " tỷ" : _0x53811f >= 1e6 ? Math.round(_0x53811f / 1e6).toLocaleString("vi-VN") + " triệu" : Ct(_0x53811f);
}
function ie(_0x2e0f7a) {
  const _0x48fb14 = a0_0x5df3f;
  if (typeof _0x2e0f7a == "number" && Number.isFinite(_0x2e0f7a)) return _0x2e0f7a;
  let _0x2c6088 = String(_0x2e0f7a || "").replace(",", ".").match(/\d+(?:\.\d+)?/);
  return _0x2c6088 ? parseFloat(_0x2c6088[0]) : 0;
}
function Te(_0x3ffc72) {
  const _0x3ba323 = a0_0x5df3f;
  if (typeof _0x3ffc72 == "number" && Number.isFinite(_0x3ffc72)) return _0x3ffc72;
  let _0x4b5737 = String(_0x3ffc72 || "").trim().toLowerCase();
  if (!_0x4b5737) return 0;
  if (_0x4b5737.includes("tỷ") || _0x4b5737.includes("ty")) {
    let _0x3fd6d8 = _0x4b5737.replace(",", ".").match(/\d+(?:\.\d+)?/);
    return _0x3fd6d8 ? Math.round(parseFloat(_0x3fd6d8[0]) * 1e9) : 0;
  }
  let _0x1a905e = _0x4b5737.replace(/[^\d]/g, "");
  return _0x1a905e ? Number(_0x1a905e) : 0;
}
function Lt(_0x15de78, _0x873417) {
  const _0x5c3a13 = a0_0x5df3f;
  let _0x24c3c0 = _0x15de78 ? /* @__PURE__ */ new Date(_0x15de78 + "T00:00:00") : /* @__PURE__ */ new Date();
  if (Number.isNaN(_0x24c3c0.getTime())) return "—";
  _0x24c3c0.setDate(_0x24c3c0.getDate() + _0x873417);
  let _0x22eddf = String(_0x24c3c0.getDate()).padStart(2, "0"), _0x67c175 = String(_0x24c3c0.getMonth() + 1).padStart(2, "0");
  return "".concat(_0x22eddf, "/").concat(_0x67c175, "/").concat(_0x24c3c0.getFullYear());
}
var jn = { qtopia: { key: "qtopia", name: "Qtopia Phước Hải", policyLabel: "CSBH (TB số 14/2026) ngày 16/12/2026 · Qtopia Phước Hải", headerBg: "#27533b", accentGold: "#e8b84b", qsdPerM2: 0, qsdBase: "nfa", fullNtPerM2: 69e5, noBlRate: 0.015, noPqlRate: 0.01, bookingRate: 0, depositVnd: 5e7, plans: [{ id: "vay500", short: "HTLS 27T (500 KH)", label: "3. Vay 70% – HTLS 500 KH tiên phong (Giá A · 0% · Vốn 10% HĐMB)", priceSlot: "htls", delta: 0, ckPttt: 0, isLoan: !0, loanPct: 0.7, khInitPct: 0.1 }, { id: "vaytc", short: "HTLS 27T (KH thường)", label: "4. Vay 70% – HTLS KH thông thường (Giá A · 0% · Vốn 15% HĐMB)", priceSlot: "htls", delta: 0, ckPttt: 0, isLoan: !0, loanPct: 0.7, khInitPct: 0.15 }, { id: "chuan", short: "Thanh toán chuẩn", label: "1. Thanh toán chuẩn (Giá A − 2% · 29 đợt giãn nhẹ)", priceSlot: "chuan", delta: -0.02, ckPttt: 0, isLoan: !1, khInitPct: 0.1 }, { id: "tts70", short: "TTS 70%", label: "2. Thanh toán nhanh 70% trong 30 ngày (Giá A − 8%)", priceSlot: "tts", delta: -0.08, ckPttt: 0, isLoan: !1, khInitPct: 0.7 }, { id: "bomtan63", short: "Bom tấn 63T (HTLS 36T)", label: "5. Vay 45% – Bom tấn 63 tháng (HTLS 36T kể từ ngày bàn giao)", priceSlot: "bomtan", delta: 0.14, ckPttt: 0, isLoan: !0, loanPct: 0.45, khInitPct: 0.1 }], fields: [{ id: "handover", label: "Tiêu chuẩn bàn giao", type: "select", options: [{ value: "coban", label: "Cơ bản (+0đ)" }, { value: "full", label: "Full nội thất (+6,9 tr/m² tim tường)" }], default: "coban" }, { id: "hasBL", label: "Bảo lãnh Ngân hàng (CSBH)", type: "select", options: [{ value: "no", label: "Không nhận BL ngân hàng (CK -1,5%)" }, { value: "yes", label: "Có nhận BL ngân hàng (0%)" }], default: "no" }, { id: "hasPql", label: "Miễn phí PQL 5 năm (CSBH)", type: "select", options: [{ value: "yes", label: "Miễn phí 5 năm PQL (Mặc định · 0%)" }, { value: "no", label: "Không nhận MP PQL 5 năm (CK -1,0%)" }], default: "yes" }, { id: "extraPct", label: "Chiết khấu bổ sung khác (%)", type: "number", default: 0, step: 0.5, min: 0, max: 20 }], getGiftNote: (_0x50a03a, _0x70770b) => _0x70770b === "tts70" ? "Thanh toán trước hạn 70% (Giá A − 8%) · Chỉ áp dụng vốn tự có, không áp dụng đồng thời HTLS" : _0x70770b === "chuan" ? "Tiến độ chuẩn (Giá A − 2%) · 29 đợt giãn nhẹ 1%/tháng · Dự kiến bàn giao 31/03/2029" : _0x70770b === "bomtan63" ? "Vay 45% tối đa 25 năm · HTLS 0% trong 36 tháng kể từ ngày CĐT thông báo nhận bàn giao · Ân hạn gốc tối đa 36 tháng" : _0x70770b === "vaytc" ? "Vay 70% tối đa 25 năm · Vốn 15% ký HĐMB · HTLS 0% trong 27 tháng (hoặc đến bàn giao) · Ân hạn gốc tối đa 36 tháng" : "Vay 70% tối đa 25 năm · 500 KH tiên phong (10% ký HĐMB) · HTLS 0% trong 27 tháng (hoặc đến bàn giao) · Ân hạn gốc tối đa 36 tháng" }, alora: { key: "alora", name: "Alora Nha Trang", policyLabel: "CSBH TB 0409.2 & Quà Tặng Vàng 28/10/2026", headerBg: "#193556", accentGold: "#e5b75a", qsdPerM2: 1201100, qsdBase: "nfa", fullNtPerM2: 69e5, noBlRate: 0.015, bookingRate: 0.03, depositVnd: 5e7, plans: [{ id: "vay_tp", label: "PA 3.1: Vay HTLS 40% Tiên Phong (VTC 10% · HTLS 0% đến 31/03/2029)", priceSlot: "htls", ckPttt: 0, isLoan: !0, loanPct: 0.65, khInitPct: 0.1 }, { id: "vay_tc", label: "PA 3.2: Vay HTLS 40% Tiêu Chuẩn (10% HĐMB + 10% 15/09/2027)", priceSlot: "htls", ckPttt: 0, isLoan: !0, loanPct: 0.65, khInitPct: 0.1 }, { id: "chuan", label: "PA 1: Tiến độ chuẩn (10% HĐMB + 5%/quý · Bàn giao 31/03/2029)", priceSlot: "chuan", ckPttt: 0, isLoan: !1, khInitPct: 0.1 }, { id: "tts70", label: "PA 2: Thanh toán nhanh 70% trong 30 ngày", priceSlot: "tts", ckPttt: 0, fallbackCk: 0.06, isLoan: !1, khInitPct: 0.7 }], fields: [{ id: "hasBL", label: "Có nhận Bảo lãnh Ngân hàng?", type: "select", options: [{ value: "no", label: "Không nhận BL Ngân hàng (CK -1,5%)" }, { value: "yes", label: "Có nhận BL Ngân hàng (0%)" }], default: "no" }, { id: "handover", label: "Tiêu chuẩn bàn giao", type: "select", options: [{ value: "coban", label: "Hoàn thiện cơ bản (+0đ)" }, { value: "full", label: "Full nội thất (+6,9 tr/m² tim tường)" }], default: "coban" }, { id: "booking", label: "Chiết khấu Booking sớm", type: "select", options: [{ value: "no", label: "Không áp dụng (0%)" }, { value: "yes", label: "Có Booking sớm (CK -3,0%)" }], default: "no" }, { id: "extraPct", label: "Chiết khấu khác (%)", type: "number", default: 0, step: 0.5, min: 0, max: 20 }], getGiftNote: (_0x395b61 = "") => /studio/i.test(_0x395b61) ? "🎁 Tặng 01 Lượng Vàng (TB 28/10/2026) · HTLS 0% đến 31/03/2029" : "🎁 Tặng 02 Lượng Vàng (TB 28/10/2026) · HTLS 0% đến 31/03/2029" }, monrei: { key: "monrei", name: "Monrei Saigon", policyLabel: "Áp dụng theo CSBH Monrei Saigon (28/11/2026)", headerBg: "#1d3759", accentGold: "#e3b95c", qsdPerM2: 1.1807481798339873e6, qsdBase: "nsa", fullNtPerM2: 0, noBlRate: 0.018, goldVnd: 725e5, depositVnd: 5e7, plans: [{ id: "htls", short: "Vay 70% (VCB/VP/MBV/ACB)", label: "1. Vay 70% – HTLS 0% (VCB / VP / MBV / ACB · VTC 15% HĐMB)", priceSlot: "htls", delta: 0, ckPttt: 0, isLoan: !0, loanPct: 0.7, khInitPct: 0.15 }, { id: "htls75", short: "Vay 75% (BIDV/MB Bank)", label: "1b. Vay 75% – HTLS 0% (BIDV / MB Bank · VTC 15% HĐMB)", priceSlot: "htls", delta: 0, ckPttt: 0, isLoan: !0, loanPct: 0.75, khInitPct: 0.15 }, { id: "chuan18", short: "Tiến độ chuẩn 18T", label: "2. Tiến độ chuẩn 18 tháng (Giá HTLS − 4% · 16–19 đợt)", priceSlot: "chuan", delta: -0.04, ckPttt: 0, fallbackCk: 0.04, isLoan: !1, khInitPct: 0.15 }, { id: "tts50", short: "TTS 50% (15 ngày)", label: "3. Thanh toán sớm 50% trong 15 ngày (Giá HTLS − 6%)", priceSlot: "tts", delta: -0.06, ckPttt: 0, fallbackCk: 0.06, isLoan: !1, khInitPct: 0.5 }, { id: "kyquy", short: "Chính sách Ký quỹ", label: "4. Chính sách Ký quỹ (50tr TTKQ · 5% Đ2 · 15% HĐMB)", priceSlot: "htls", delta: 0, ckPttt: 0, isLoan: !1, khInitPct: 0.15 }], fields: [{ id: "hasBL", label: "Không nhận bảo lãnh (CSBH)", type: "select", options: [{ value: "no", label: "Không nhận bảo lãnh (CK -1,8%)" }, { value: "yes", label: "Có nhận bảo lãnh (0%)" }], default: "no" }, { id: "gold5", label: "Tặng 5 chỉ vàng (trừ giá)", type: "select", options: [{ value: "yes", label: "Áp dụng (-72.500.000đ)" }, { value: "no", label: "Không áp dụng (0đ)" }], default: "yes" }, { id: "extraPct", label: "Chiết khấu bổ sung (%)", type: "number", default: 0, step: 0.5, min: 0, max: 20 }], getGiftNote: (_ut = "", _pid = "") => _pid === "chuan18" ? "Tiến độ chuẩn 18 tháng (CK -4% so với giá HTLS) · Thanh toán định kỳ ngày 20 hằng tháng (20/01/2027 đến trước bàn giao) · Tặng 5 chỉ vàng (72,5 triệu)" : _pid === "tts50" ? "Thanh toán trước hạn 50% trong vòng 15 ngày kể từ ký HĐMB (CK -6% so với giá HTLS) · Chỉ áp dụng vốn tự có · Tặng 5 chỉ vàng (72,5 triệu)" : _pid === "htls75" ? "Vay ngân hàng BIDV / MB Bank lên đến 75% GTCH · Vốn tự có 15% ký HĐMB · HTLS 0% 18–19 tháng · Tặng 5 chỉ vàng (72,5 triệu)" : _pid === "kyquy" ? "Chính sách Ký quỹ tham khảo: Đợt 1 đặt 50 triệu ký TTKQ · Đợt 2 (+7 ngày) đủ 5% giá chưa VAT · Đợt 3 ký HĐMB đủ 15% giá gồm VAT" : "Vay ngân hàng VCB / VPBank / MBV / ACB lên đến 70% GTCH · Vốn tự có 15% ký HĐMB · HTLS 0% 18–19 tháng · Tặng 5 chỉ vàng (72,5 triệu)" }, lusso: { key: "lusso", name: "Lusso Saigon & D’Arte", policyLabel: "CSBH A1–A2–B2 (17/10/2026) · WorldHotels 5★", headerBg: "#641b21", accentGold: "#e5be6a", qsdPerM2: 2263082, qsdBase: "nsa", fullNtPerM2: 0, noBlRate: 0.01, depositVnd: 5e7, plans: [{ id: "vay75", label: "PA 1: Vay ưu đãi HTLS 0% 24T (Vay 75% · Ân hạn gốc 60T · 10% HĐMB)", priceSlot: "htls", ckPttt: 0, isLoan: !0, loanPct: 0.75, khInitPct: 0.1 }, { id: "chuan18", label: "PA 2: Tiến độ chuẩn 18 tháng (CK -10%)", priceSlot: "htls", ckPttt: 0.1, isLoan: !1, khInitPct: 0.1 }, { id: "tts50", label: "PA 3: Thanh toán sớm 50% trong 30 ngày (CK -11,5%)", priceSlot: "htls", ckPttt: 0.115, isLoan: !1, khInitPct: 0.5 }, { id: "tts70", label: "PA 4: Thanh toán sớm 70% trong 30 ngày (CK -13,5%)", priceSlot: "htls", ckPttt: 0.135, isLoan: !1, khInitPct: 0.7 }, { id: "gian30", label: "PA 5: Tiến độ giãn 30 tháng (CK 0%)", priceSlot: "htls", ckPttt: 0, isLoan: !1, khInitPct: 0.1 }], fields: [{ id: "hasBL", label: "Có nhận Bảo lãnh Ngân hàng?", type: "select", options: [{ value: "no", label: "Không nhận BL Ngân hàng (CK -1,0%)" }, { value: "yes", label: "Có nhận BL Ngân hàng (0%)" }], default: "no" }, { id: "oldCust", label: "Khách hàng cũ mua thêm", type: "select", options: [{ value: "no", label: "Không (0%)" }, { value: "yes", label: "KH cũ mua thêm (CK -1,0%)" }], default: "no" }, { id: "multiUnit", label: "Khách mua từ 2 căn trở lên", type: "select", options: [{ value: "no", label: "Mua 1 căn (0%)" }, { value: "yes", label: "Mua ≥ 2 căn (CK -1,0%)" }], default: "no" }, { id: "bookingVnd", label: "CK Booking sớm (VNĐ)", type: "number", default: 0, step: 5e6, min: 0, max: 5e8 }], getGiftNote: () => "🎁 Tặng Voucher nghỉ dưỡng Best Western 500 USD · HTLS 0% 24T · Ân hạn gốc 60T" }, orbis: { key: "orbis", name: "The Orbis · Metronas Thủ Thiêm", policyLabel: "Chính sách Kick-off SonKim Land (14/12/2026) · 5%/quý đến Q3/2030", headerBg: "#0f2a47", accentGold: "#e2b659", qsdPerM2: 185e5, qsdBase: "nsa", fullNtPerM2: 0, noBlRate: 0, bookingRate: 0.01, depositVnd: 3e8, plans: [{ id: "chuan30", label: "PA 1: Tiến độ siêu giãn 2027–2030 (Chỉ 5%/quý · Bàn giao Q3/2030)", priceSlot: "chuan", ckPttt: 0, isLoan: !1, khInitPct: 0.05 }, { id: "vip5b", label: "PA 2: Gói Tư vấn VIP 5 Tỷ (CK -3% VIP + LS 7% đến sự kiện VIP)", priceSlot: "chuan", ckPttt: 0.03, isLoan: !1, khInitPct: 0.1 }, { id: "vay_orbis", label: "PA 3: Hỗ trợ vay ngân hàng (Dự kiến VTC 30% · Ân hạn đến nhận nhà)", priceSlot: "htls", ckPttt: 0, isLoan: !0, loanPct: 0.7, khInitPct: 0.1 }], fields: [{ id: "booking", label: "Đăng ký sớm trước 25/01/2027", type: "select", options: [{ value: "yes", label: "Có đăng ký sớm (CK -1,0%)" }, { value: "no", label: "Không áp dụng (0%)" }], default: "yes" }, { id: "oldCust", label: "Khách hàng hiện hữu SonKim Land", type: "select", options: [{ value: "no", label: "Khách hàng mới (0%)" }, { value: "yes", label: "KH hiện hữu SonKim Land (CK -1,0%)" }], default: "no" }, { id: "extraPct", label: "Chiết khấu ưu đãi khác (%)", type: "number", default: 0, step: 0.5, min: 0, max: 15 }], getGiftNote: () => "🎁 Bàn giao hàng hiệu Bosch (Đức), Blanco, Franke, LG, Axent · Lịch thanh toán 5%/quý đến Q3/2030" } };
function ke(_0x26abc5) {
  const _0x31639f = a0_0x5df3f;
  return jn[fe(_0x26abc5)] || jn.qtopia;
}
function Ve({ slug: _0x588402, planId: _0x4e00b0, basePriceEx: _0x2f0d58, sheetPrices: _0x43c2a5 = null, nfa: _0x14cd8b = 0, nsa: _0xb8b2e6 = 0, unitType: _0x1ca624 = "", depositDate: _0xa213d3 = "", opts: _0xe86d1e = {}, unitCode: _qtUnitCode = "" }) {
  const _0x4d5e85 = a0_0x5df3f;
  let _0x54e303 = ke(_0x588402), _0x504507 = _0x54e303.plans.find((_0x1c074b) => _0x1c074b.id === _0x4e00b0) || _0x54e303.plans[0], _0x39fc19 = _0xa213d3 || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), _0x52e7e2 = Number(_0x2f0d58) || 0, _0x3f1d51 = !1, _0x18fe43 = _0x52e7e2, _0x5c454d = "";
  if (_0x54e303.key === "qtopia" || _0x54e303.key === "monrei") {
    let _0x1bae17 = _0x43c2a5 && _0x43c2a5.htls > 1e7 ? _0x43c2a5.htls : 0, _0x4cce67 = _0x52e7e2 > 1e7 ? _0x52e7e2 : _0x1bae17;
    _0x18fe43 = _0x4cce67;
    let _0x487d5a = _0x43c2a5 && _0x43c2a5[_0x504507.priceSlot] > 1e7 ? Math.round(_0x43c2a5[_0x504507.priceSlot]) : 0;
    if (_0x487d5a > 0 && (!_0x52e7e2 || Math.abs(_0x52e7e2 - _0x1bae17) < 5)) {
      _0x52e7e2 = _0x487d5a, _0x3f1d51 = !0;
      let _0x23f6ba = _0x4cce67 > 0 ? (_0x487d5a / _0x4cce67 - 1) * 100 : (_0x504507.delta || 0) * 100;
      const _qtBaseLbl = _0x54e303.key === "monrei" ? "Giá HTLS" : "Giá A";
      _0x5c454d = Math.abs(_0x23f6ba) < 0.05 ? _qtBaseLbl + " (0%)" : _0x23f6ba > 0 ? "+" + _0x23f6ba.toFixed(Math.abs(_0x23f6ba - Math.round(_0x23f6ba)) < 0.05 ? 0 : 2).replace(".", ",") + "% (bảng CĐT)" : _0x23f6ba.toFixed(0) + "%";
    } else if (_0x4cce67 > 0) {
      const _qtBaseLbl = _0x54e303.key === "monrei" ? "Giá HTLS" : "Giá A";
      let _0x55fded = _0x504507.delta || 0;
      _0x52e7e2 = Math.round(_0x4cce67 * (1 + _0x55fded)), _0x5c454d = _0x55fded === 0 ? _qtBaseLbl + " (0%)" : _qtBaseLbl + " " + (_0x55fded > 0 ? "+" : "") + Math.round(_0x55fded * 100) + "%";
    }
  } else if (_0x43c2a5) {
    let _0x422adf = _0x43c2a5[_0x504507.priceSlot];
    _0x422adf && _0x422adf > 1e7 ? (_0x52e7e2 = _0x422adf, _0x3f1d51 = !0) : _0x52e7e2 || (_0x52e7e2 = _0x43c2a5.htls || _0x43c2a5.chuan || _0x43c2a5.tts || 0);
  }
  let _0x4e0ea0 = _0x504507.ckPttt || 0;
  _0x54e303.key === "lusso" && !_0x43c2a5?.htls && _0x43c2a5?.chuan && _0x52e7e2 === _0x43c2a5.chuan && (_0x52e7e2 = Math.round(_0x52e7e2 / 0.9)), !_0x3f1d51 && _0x504507.fallbackCk && _0x4e0ea0 === 0 && _0x52e7e2 > 0 && _0x43c2a5 && !_0x43c2a5[_0x504507.priceSlot] && (_0x4e0ea0 = _0x504507.fallbackCk);
  let _0x3e5fef = [], _0x1e28b0 = _0x52e7e2, _0xf49d70 = 0;
  _0x54e303.fullNtPerM2 > 0 && _0xe86d1e.handover === "full" && _0x14cd8b > 0 && (_0xf49d70 = Math.round(_0x14cd8b * _0x54e303.fullNtPerM2), _0x1e28b0 += _0xf49d70, _0x3e5fef.push({ label: "Nâng cấp Full nội thất (+6,9 tr/m² × ".concat(_0x14cd8b, " m²)"), amount: _0xf49d70, isAdd: !0 }));
  let _0x9e0cc2 = _0x1e28b0;
  if (_0x4e0ea0 > 0) {
    let _0xae402a = Math.round(_0x1e28b0 * _0x4e0ea0);
    _0x1e28b0 -= _0xae402a, _0x3e5fef.push({ label: "Chiết khấu PTTT (".concat((_0x4e0ea0 * 100).toFixed(1).replace(".0", ""), "%)"), amount: -_0xae402a });
  }
  if (_0xe86d1e.hasBL === "no" && _0x54e303.noBlRate > 0) {
    let _0x4b1c5c = Math.round(_0x1e28b0 * _0x54e303.noBlRate);
    _0x1e28b0 -= _0x4b1c5c, _0x3e5fef.push({ label: "Không nhận Bảo lãnh Ngân hàng (-".concat((_0x54e303.noBlRate * 100).toFixed(1), "%)"), amount: -_0x4b1c5c });
  }
  if (_0xe86d1e.hasPql === "no" && _0x54e303.noPqlRate > 0) {
    let _0x1b5c62 = Math.round(_0x9e0cc2 * _0x54e303.noPqlRate);
    _0x1e28b0 -= _0x1b5c62, _0x3e5fef.push({ label: "Không nhận miễn phí PQL 5 năm (-" + (_0x54e303.noPqlRate * 100).toFixed(1).replace(".0", "") + "%)", amount: -_0x1b5c62 });
  }
  if (_0xe86d1e.booking === "yes" && _0x54e303.bookingRate > 0) {
    let _0x1779fe = Math.round(_0x1e28b0 * _0x54e303.bookingRate);
    _0x1e28b0 -= _0x1779fe, _0x3e5fef.push({ label: "Chiết khấu Booking sớm (-".concat((_0x54e303.bookingRate * 100).toFixed(1), "%)"), amount: -_0x1779fe });
  }
  if (_0xe86d1e.oldCust === "yes") {
    let _0x40cb04 = Math.round(_0x1e28b0 * 0.01);
    _0x1e28b0 -= _0x40cb04, _0x3e5fef.push({ label: "Khách hàng cũ mua thêm (-1%)", amount: -_0x40cb04 });
  }
  if (_0xe86d1e.multiUnit === "yes") {
    let _0x4dc194 = Math.round(_0x1e28b0 * 0.01);
    _0x1e28b0 -= _0x4dc194, _0x3e5fef.push({ label: "Khách hàng mua từ 2 căn trở lên (-1%)", amount: -_0x4dc194 });
  }
  _0xe86d1e.gold5 === "yes" && _0x54e303.goldVnd > 0 && (_0x1e28b0 = Math.max(0, _0x1e28b0 - _0x54e303.goldVnd), _0x3e5fef.push({ label: "Quà tặng 5 chỉ vàng (trừ giá trước VAT)", amount: -_0x54e303.goldVnd }));
  let _0x37cfe4 = Number(_0xe86d1e.extraPct) || 0;
  if (_0x37cfe4 > 0) {
    let _0x47da49 = Math.round(_0x1e28b0 * (_0x37cfe4 / 100));
    _0x1e28b0 -= _0x47da49, _0x3e5fef.push({ label: "Chiết khấu bổ sung (-".concat(_0x37cfe4, "%)"), amount: -_0x47da49 });
  }
  let _0x3b5f4f = Number(_0xe86d1e.bookingVnd) || 0;
  _0x3b5f4f > 0 && (_0x1e28b0 = Math.max(0, _0x1e28b0 - _0x3b5f4f), _0x3e5fef.push({ label: "Chiết khấu Booking sớm (VNĐ)", amount: -_0x3b5f4f }));
  let _0x57c645 = Math.max(0, Math.round(_0x1e28b0)), _0x5c8fbb = _0x54e303.qsdBase === "nsa" ? _0xb8b2e6 || _0x14cd8b : _0x14cd8b || _0xb8b2e6, _0x53c764 = Math.round(_0x5c8fbb * _0x54e303.qsdPerM2), _0x4bb665 = _0x57c645 > 0 ? Math.max(0, Math.round((_0x57c645 - _0x53c764) * 0.1)) : 0, _0x4a3e14 = Math.round(_0x57c645 * 0.02), _0x5591db = _0x57c645 + _0x4bb665, _0x3ba158 = _0x5591db + _0x4a3e14, _0x2b5703 = _0x54e303.depositVnd, _0x506aa4 = [], _0x516546 = Lt(_0x39fc19, 7);
  _0x54e303.key === "orbis" ? (_0x506aa4.push({ stt: "BK", name: "Phí đăng ký tư vấn / Booking chuẩn (hoặc Gói VIP 5 tỷ)", date: Lt(_0x39fc19, 0), pct: "Booking", kh: _0x504507.id === "vip5b" ? 5e9 : _0x2b5703, bank: 0 }), _0x506aa4.push({ stt: "1–4", name: "Năm 2027 · 4 đợt thanh toán (Q1: 5% · Mỗi 2T 5% ×2 · Q4: 5%)", date: "2027 (Q1–Q4)", pct: "20%", kh: Math.max(0, Math.round(_0x5591db * 0.2) - (_0x504507.id === "vip5b" ? 5e9 : _0x2b5703)), bank: 0 }), _0x506aa4.push({ stt: "5–8", name: "Năm 2028 · 4 đợt × 5%/quý (Q1 · Q2 · Q3 · Q4)", date: "2028 (Q1–Q4)", pct: "20%", kh: _0x504507.isLoan ? 0 : Math.round(_0x5591db * 0.2), bank: _0x504507.isLoan ? Math.round(_0x5591db * 0.2) : 0 }), _0x506aa4.push({ stt: "9–12", name: "Năm 2029 · 4 đợt × 5%/quý (Q1 · Q2 · Q3 · Q4)", date: "2029 (Q1–Q4)", pct: "20%", kh: _0x504507.isLoan ? 0 : Math.round(_0x5591db * 0.2), bank: _0x504507.isLoan ? Math.round(_0x5591db * 0.2) : 0 }), _0x506aa4.push({ stt: "13–14", name: "Năm 2030 · Q1: 5% + Q2: 5% trước bàn giao", date: "Q1–Q2/2030", pct: "10%", kh: (_0x504507.isLoan, Math.round(_0x5591db * 0.1)), bank: 0 }), _0x506aa4.push({ stt: "15", name: "Bàn giao căn hộ Q3/2030 (25% + 2% KPBT + 5% VAT)", date: "Quý 3/2030", pct: "25%+KPBT", kh: _0x504507.isLoan ? Math.round(_0x4a3e14 + _0x4bb665 * 0.05) : Math.round(_0x5591db * 0.25 + _0x4a3e14 + _0x4bb665 * 0.05), bank: _0x504507.isLoan ? Math.round(_0x5591db * 0.25) : 0 }), _0x506aa4.push({ stt: "16", name: "Nhận Sổ hồng lâu dài (5% giá chưa VAT)", date: "Theo TB CĐT", pct: "5%", kh: Math.round(_0x57c645 * 0.05), bank: 0 })) : _0x54e303.key === "lusso" ? (_0x506aa4.push({ stt: "ĐC", name: "Ký Thỏa thuận đặt cọc", date: Lt(_0x39fc19, 0), pct: "Cọc", kh: _0x2b5703, bank: 0 }), _0x504507.id === "vay75" ? (_0x506aa4.push({ stt: "1", name: "Ký HĐMB (đủ 10% gồm cọc)", date: _0x516546, pct: "10%", kh: Math.max(0, Math.round(_0x5591db * 0.1) - _0x2b5703), bank: 0 }), _0x506aa4.push({ stt: "2", name: "NH giải ngân đợt 1 (HTLS 0% 24T)", date: Lt(_0x39fc19, 22), pct: "40% NH", kh: 0, bank: Math.round(_0x5591db * 0.4) }), _0x506aa4.push({ stt: "3", name: "Bàn giao CH (+100% KPBT + 5% VAT)", date: Lt(_0x39fc19, 547), pct: "10% KH + 35% NH", kh: Math.round(_0x5591db * 0.1 + _0x4a3e14 + _0x4bb665 * 0.05), bank: Math.round(_0x5591db * 0.35) }), _0x506aa4.push({ stt: "4", name: "Nhận GCN / Sổ hồng (5% chưa VAT)", date: "Theo TB CĐT", pct: "5%", kh: Math.round(_0x57c645 * 0.05), bank: 0 })) : _0x504507.id === "tts70" ? (_0x506aa4.push({ stt: "1", name: "Ký HĐMB (đủ 10% gồm cọc)", date: _0x516546, pct: "10%", kh: Math.max(0, Math.round(_0x5591db * 0.1) - _0x2b5703), bank: 0 }), _0x506aa4.push({ stt: "2", name: "Thanh toán sớm 60% (Lần 1 + 30 ngày)", date: Lt(_0x39fc19, 37), pct: "60%", kh: Math.round(_0x5591db * 0.6), bank: 0 }), _0x506aa4.push({ stt: "3", name: "Bàn giao CH (+100% KPBT + 5% VAT)", date: Lt(_0x39fc19, 547), pct: "25%+KPBT", kh: Math.round(_0x5591db * 0.25 + _0x4a3e14 + _0x4bb665 * 0.05), bank: 0 }), _0x506aa4.push({ stt: "4", name: "Nhận GCN / Sổ hồng (5% chưa VAT)", date: "Theo TB CĐT", pct: "5%", kh: Math.round(_0x57c645 * 0.05), bank: 0 })) : _0x504507.id === "tts50" ? (_0x506aa4.push({ stt: "1", name: "Ký HĐMB (đủ 10% gồm cọc)", date: _0x516546, pct: "10%", kh: Math.max(0, Math.round(_0x5591db * 0.1) - _0x2b5703), bank: 0 }), _0x506aa4.push({ stt: "2", name: "Thanh toán sớm 40% (Lần 1 + 30 ngày)", date: Lt(_0x39fc19, 37), pct: "40%", kh: Math.round(_0x5591db * 0.4), bank: 0 }), _0x506aa4.push({ stt: "3–9", name: "Đợt 3–9: 6 đợt × 3% + 1 đợt × 2% (tháng 10–16)", date: Lt(_0x39fc19, 307), pct: "20%", kh: Math.round(_0x5591db * 0.2), bank: 0 }), _0x506aa4.push({ stt: "10", name: "Bàn giao CH (+100% KPBT + 5% VAT)", date: Lt(_0x39fc19, 547), pct: "25%+KPBT", kh: Math.round(_0x5591db * 0.25 + _0x4a3e14 + _0x4bb665 * 0.05), bank: 0 }), _0x506aa4.push({ stt: "11", name: "Nhận GCN / Sổ hồng (5% chưa VAT)", date: "Theo TB CĐT", pct: "5%", kh: Math.round(_0x57c645 * 0.05), bank: 0 })) : _0x504507.id === "gian30" ? (_0x506aa4.push({ stt: "1", name: "Ký HĐMB (đủ 10% gồm cọc)", date: _0x516546, pct: "10%", kh: Math.max(0, Math.round(_0x5591db * 0.1) - _0x2b5703), bank: 0 }), _0x506aa4.push({ stt: "2–4", name: "Đợt 2–4: 3 tháng đầu × 4%/tháng", date: Lt(_0x39fc19, 37), pct: "12%", kh: Math.round(_0x5591db * 0.12), bank: 0 }), _0x506aa4.push({ stt: "5–7", name: "Đợt 5–7: 3 tháng tiếp × 3%/tháng", date: Lt(_0x39fc19, 127), pct: "9%", kh: Math.round(_0x5591db * 0.09), bank: 0 }), _0x506aa4.push({ stt: "8–23", name: "Đợt 8–23: 16 tháng × 2%/tháng", date: Lt(_0x39fc19, 217), pct: "32%", kh: Math.round(_0x5591db * 0.32), bank: 0 }), _0x506aa4.push({ stt: "24–30", name: "Đợt 24–30: 7 tháng × 1%/tháng", date: Lt(_0x39fc19, 697), pct: "7%", kh: Math.round(_0x5591db * 0.07), bank: 0 }), _0x506aa4.push({ stt: "31", name: "Bàn giao CH (+100% KPBT + 5% VAT)", date: Lt(_0x39fc19, 907), pct: "25%+KPBT", kh: Math.round(_0x5591db * 0.25 + _0x4a3e14 + _0x4bb665 * 0.05), bank: 0 }), _0x506aa4.push({ stt: "32", name: "Nhận GCN / Sổ hồng (5% chưa VAT)", date: "Theo TB CĐT", pct: "5%", kh: Math.round(_0x57c645 * 0.05), bank: 0 })) : (_0x506aa4.push({ stt: "1", name: "Ký HĐMB (đủ 10% gồm cọc)", date: _0x516546, pct: "10%", kh: Math.max(0, Math.round(_0x5591db * 0.1) - _0x2b5703), bank: 0 }), _0x506aa4.push({ stt: "2–12", name: "Đợt 2–12: Xen kẽ 5% / 3% mỗi tháng (11 đợt)", date: Lt(_0x39fc19, 37), pct: "45%", kh: Math.round(_0x5591db * 0.45), bank: 0 }), _0x506aa4.push({ stt: "13–17", name: "Đợt 13–17: 5 tháng tiếp × 3%/tháng", date: Lt(_0x39fc19, 367), pct: "15%", kh: Math.round(_0x5591db * 0.15), bank: 0 }), _0x506aa4.push({ stt: "18", name: "Bàn giao CH (+100% KPBT + 5% VAT)", date: Lt(_0x39fc19, 547), pct: "25%+KPBT", kh: Math.round(_0x5591db * 0.25 + _0x4a3e14 + _0x4bb665 * 0.05), bank: 0 }), _0x506aa4.push({ stt: "19", name: "Nhận GCN / Sổ hồng (5% chưa VAT)", date: "Theo TB CĐT", pct: "5%", kh: Math.round(_0x57c645 * 0.05), bank: 0 }))) : _0x54e303.key === "monrei" ? (() => {
    const _uStr = String(_qtUnitCode || _0xe86d1e?.tower || "").toUpperCase(), _isA3 = /^A3\b/.test(_uStr), _bgDate = _isA3 ? "08/05/2028" : "23/02/2028", _noBl = _0xe86d1e?.hasBL === "yes" ? 0 : _0x54e303.noBlRate || 0, _g5 = _0xe86d1e?.gold5 === "no" ? 0 : _0x54e303.goldVnd || 0, _exP = (Number(_0xe86d1e?.extraPct) || 0) / 100, _exF = Math.max(0, _0x52e7e2 * (1 - _noBl) * (1 - _exP) - _g5), _qsdF = _0x5c8fbb * _0x54e303.qsdPerM2, _vatF = _exF > 0 ? Math.max(0, (_exF - _qsdF) * 0.1) : 0, _kpbtF = _exF * 0.02, _incF = _exF + _vatF, _totF = _incF + _kpbtF;
    _0x57c645 = Math.round(_exF), _0x53c764 = Math.round(_qsdF), _0x4bb665 = Math.round(_vatF), _0x4a3e14 = Math.round(_kpbtF), _0x5591db = Math.round(_incF), _0x3ba158 = Math.round(_totF);
    const _fmtD = (_dt) => String(_dt.getDate()).padStart(2, "0") + "/" + String(_dt.getMonth() + 1).padStart(2, "0") + "/" + _dt.getFullYear(), _addD = (_dt, _days) => {
      const _x = new Date(_dt.getTime());
      return _x.setDate(_x.getDate() + _days), _x;
    }, _depDt = _0x39fc19 ? /* @__PURE__ */ new Date(_0x39fc19 + "T00:00:00") : /* @__PURE__ */ new Date(), _d1Dt = _addD(_depDt, 7), _d2Dt = _addD(_d1Dt, 15), _d1Label = _isA3 ? "Đợt 1: Ký HĐMB theo thông báo của CĐT. (không bao gồm tiền cọc)" : "Đợt 1: Ký HĐMB trong vòng 07 ngày kể ngày ký TTĐC hoặc theo thông báo của CĐT. (không bao gồm tiền cọc)", _d1LabelInc = _isA3 ? "Đợt 1: Ký HĐMB theo thông báo của CĐT. (Gồm đặt cọc nếu có)" : "Đợt 1: Ký HĐMB trong vòng 07 ngày kể ngày ký TTĐC hoặc theo thông báo của CĐT. (Gồm đặt cọc nếu có)", _bgLabel = "Đợt Bàn giao: Bàn giao CH/TMDV theo thông báo bàn giao của CĐT. (Dự kiến ngày " + _bgDate + ")", _endLabel = "Đợt cuối: Theo thông báo của Bên Bán khi CH/TMDV được cấp GCN quyền sở hữu.", _pid = _0x504507.id;
    if (_pid === "htls") {
      const _kh1 = Math.max(0, Math.round(_incF * 0.15 - _0x2b5703)), _nh2 = Math.round(_incF * 0.35), _kh4 = Math.round(_exF * 0.05), _nh3 = Math.round(_incF * 0.35), _kh3 = _0x3ba158 - (_0x2b5703 + _kh1 + _nh2 + _nh3 + _kh4);
      _0x506aa4.push({ stt: "0", name: "Ký Thỏa thuận đặt cọc", date: _fmtD(_depDt), pct: "", khPct: "", nhPct: "", kh: _0x2b5703, bank: 0 }), _0x506aa4.push({ stt: "1", name: _d1Label, date: _fmtD(_d1Dt), pct: "15%", khPct: "15%", nhPct: "", kh: _kh1, bank: 0 }), _0x506aa4.push({ stt: "2", name: "Đợt 2: Lần 1 + 15 ngày.", date: _fmtD(_d2Dt), pct: "35% NH", khPct: "", nhPct: "35%", kh: 0, bank: _nh2 }), _0x506aa4.push({ stt: "3", name: _bgLabel, date: "Theo thông báo", pct: "10% KH + 35% NH", khPct: "10%", nhPct: "35%", kh: _kh3, bank: _nh3 }), _0x506aa4.push({ stt: "4", name: _endLabel, date: "Theo thông báo", pct: "5%", khPct: "5%", nhPct: "", kh: _kh4, bank: 0 });
    } else if (_pid === "htls75") {
      const _kh1 = Math.max(0, Math.round(_incF * 0.15 - _0x2b5703)), _nh2 = Math.round(_incF * 0.35);
      if (_0x506aa4.push({ stt: "0", name: "Ký Thỏa thuận đặt cọc", date: _fmtD(_depDt), pct: "", khPct: "", nhPct: "", kh: _0x2b5703, bank: 0 }), _0x506aa4.push({ stt: "1", name: _d1Label, date: _fmtD(_d1Dt), pct: "15%", khPct: "15%", nhPct: "", kh: _kh1, bank: 0 }), _0x506aa4.push({ stt: "2", name: "Đợt 2: Lần 1 + 15 ngày.", date: _fmtD(_d2Dt), pct: "35% NH", khPct: "", nhPct: "35%", kh: 0, bank: _nh2 }), _isA3) {
        const _nh3 = Math.round(_incF * 0.35), _nh4 = Math.round(_exF * 0.05), _kh3 = _0x3ba158 - (_0x2b5703 + _kh1 + _nh2 + _nh3 + _nh4);
        _0x506aa4.push({ stt: "3", name: _bgLabel, date: "Theo thông báo", pct: "10% KH + 35% NH", khPct: "10%", nhPct: "35%", kh: _kh3, bank: _nh3 }), _0x506aa4.push({ stt: "4", name: _endLabel, date: "Theo thông báo", pct: "5% NH", khPct: "", nhPct: "5%", kh: 0, bank: _nh4 });
      } else {
        const _nh3 = Math.round(_incF * 0.4), _kh4 = Math.round(_exF * 0.05), _kh3 = _0x3ba158 - (_0x2b5703 + _kh1 + _nh2 + _nh3 + _kh4);
        _0x506aa4.push({ stt: "3", name: _bgLabel, date: "Theo thông báo", pct: "5% KH + 40% NH", khPct: "5%", nhPct: "40%", kh: _kh3, bank: _nh3 }), _0x506aa4.push({ stt: "4", name: _endLabel, date: "Theo thông báo", pct: "5%", khPct: "5%", nhPct: "", kh: _kh4, bank: 0 });
      }
    } else if (_pid === "tts50") {
      const _kh1 = Math.max(0, Math.round(_incF * 0.15 - _0x2b5703)), _kh2 = Math.round(_incF * 0.35), _kh4 = Math.round(_exF * 0.05), _kh3 = _0x3ba158 - (_0x2b5703 + _kh1 + _kh2 + _kh4);
      _0x506aa4.push({ stt: "0", name: "Ký Thỏa thuận đặt cọc", date: _fmtD(_depDt), pct: "", kh: _0x2b5703, bank: 0 }), _0x506aa4.push({ stt: "1", name: _d1LabelInc, date: _fmtD(_d1Dt), pct: "15%", kh: _kh1, bank: 0 }), _0x506aa4.push({ stt: "2", name: "Đợt 2: Lần 1 + 15 ngày.", date: _fmtD(_d2Dt), pct: "35%", kh: _kh2, bank: 0 }), _0x506aa4.push({ stt: "3", name: _bgLabel, date: "Theo thông báo", pct: "45%", kh: _kh3, bank: 0 }), _0x506aa4.push({ stt: "4", name: _endLabel, date: "Theo thông báo", pct: "5%", kh: _kh4, bank: 0 });
    } else if (_pid === "kyquy") {
      const _d2Amt = Math.max(0, Math.round(_0x52e7e2 * 0.05 - _0x2b5703)), _d3Amt = Math.max(0, Math.round(_incF * 0.15) - (_0x2b5703 + _d2Amt));
      _0x506aa4.push({ stt: "0", name: "Đợt 1: Ngay khi ký TTKQ", date: _fmtD(_depDt), pct: "", kh: _0x2b5703, bank: 0 }), _0x506aa4.push({ stt: "1", name: "Đợt 2: Trong vòng 07 ngày kể từ Đợt 1 (Đã trừ Đợt 1)", date: _fmtD(_d1Dt), pct: "5%", kh: _d2Amt, bank: 0 }), _0x506aa4.push({ stt: "2", name: "Đợt 3: Ký HĐMB theo Thông báo của CĐT (Đã trừ Đợt 1 và Đợt 2)", date: "Theo thông báo", pct: "15%", kh: _d3Amt, bank: 0 });
    } else {
      const _steps = _isA3 ? [[2027, 1, 0.02], [2027, 2, 0.05], [2027, 3, 0.02], [2027, 4, 0.05], [2027, 5, 0.02], [2027, 6, 0.05], [2027, 7, 0.02], [2027, 8, 0.02], [2027, 9, 0.02], [2027, 10, 0.02], [2027, 11, 0.01], [2027, 12, 0.01], [2028, 1, 0.01], [2028, 2, 0.01], [2028, 3, 0.01], [2028, 4, 0.01]] : [[2027, 1, 0.02], [2027, 2, 0.05], [2027, 3, 0.02], [2027, 4, 0.05], [2027, 5, 0.02], [2027, 6, 0.05], [2027, 7, 0.02], [2027, 8, 0.02], [2027, 9, 0.02], [2027, 10, 0.02], [2027, 11, 0.02], [2027, 12, 0.02], [2028, 1, 0.02]], _kh1 = Math.max(0, Math.round(_incF * 0.15 - _0x2b5703));
      _0x506aa4.push({ stt: "0", name: "Ký Thỏa thuận đặt cọc", date: _fmtD(_depDt), pct: "", kh: _0x2b5703, bank: 0 }), _0x506aa4.push({ stt: "1", name: _d1LabelInc, date: _fmtD(_d1Dt), pct: "15%", kh: _kh1, bank: 0 });
      let _sumPrev = _0x2b5703 + _kh1, _prevDt = _d1Dt;
      _steps.forEach(([_yr, _mo, _pct], _idx) => {
        const _stdDt = new Date(_yr, _mo - 1, 20);
        let _effDt;
        _idx === 0 ? _effDt = Math.round((_stdDt - _d1Dt) / 864e5) < 20 ? _addD(_d1Dt, 20) : _stdDt : _effDt = _prevDt - _stdDt > 0 ? _addD(_prevDt, 1) : _stdDt, _prevDt = _effDt;
        const _amt = Math.round(_incF * _pct);
        _sumPrev += _amt;
        const _dn = _idx + 2;
        _0x506aa4.push({ stt: String(_dn), name: "Đợt " + _dn + ": Ngày 20/" + String(_mo).padStart(2, "0") + "/" + _yr, date: _fmtD(_effDt), pct: Math.round(_pct * 100) + "%", kh: _amt, bank: 0 });
      });
      const _endAmt = Math.round(_exF * 0.05), _bgAmt = _0x3ba158 - (_sumPrev + _endAmt), _bgStt = String(_steps.length + 2), _endStt = String(_steps.length + 3);
      _0x506aa4.push({ stt: _bgStt, name: _bgLabel, date: "Theo thông báo", pct: "45%", kh: _bgAmt, bank: 0 }), _0x506aa4.push({ stt: _endStt, name: _endLabel, date: "Theo thông báo", pct: "5%", kh: _endAmt, bank: 0 });
    }
  })() : _0x54e303.key === "alora" ? (_0x506aa4.push({ stt: "ĐC", name: "Ký Thỏa thuận đặt cọc", date: Lt(_0x39fc19, 0), pct: "Cọc", kh: _0x2b5703, bank: 0 }), _0x504507.id === "vay_tp" ? (_0x506aa4.push({ stt: "1", name: "Ký HĐMB (đủ 10% gồm cọc)", date: _0x516546, pct: "10%", kh: Math.max(0, Math.round(_0x5591db * 0.1) - _0x2b5703), bank: 0 }), _0x506aa4.push({ stt: "2", name: "NH giải ngân HTLS 0% đến 31/03/2029", date: Lt(_0x39fc19, 37), pct: "40% NH", kh: 0, bank: Math.round(_0x5591db * 0.4) }), _0x506aa4.push({ stt: "3", name: "Bàn giao CH (+100% KPBT + 5% VAT)", date: "31/03/2029", pct: "20% KH + 25% NH", kh: Math.round(_0x5591db * 0.2 + _0x4a3e14 + _0x4bb665 * 0.05), bank: Math.round(_0x5591db * 0.25) }), _0x506aa4.push({ stt: "4", name: "Nhận GCN / Sổ (5% chưa VAT)", date: "Theo TB CĐT", pct: "5% NH", kh: 0, bank: Math.round(_0x57c645 * 0.05) })) : _0x504507.id === "vay_tc" ? (_0x506aa4.push({ stt: "1", name: "Ký HĐMB (đủ 10% gồm cọc)", date: _0x516546, pct: "10%", kh: Math.max(0, Math.round(_0x5591db * 0.1) - _0x2b5703), bank: 0 }), _0x506aa4.push({ stt: "2", name: "NH giải ngân HTLS 0% đến 31/03/2029", date: Lt(_0x39fc19, 37), pct: "40% NH", kh: 0, bank: Math.round(_0x5591db * 0.4) }), _0x506aa4.push({ stt: "3", name: "KH đóng bổ sung Đợt 3", date: "15/09/2027", pct: "10%", kh: Math.round(_0x5591db * 0.1), bank: 0 }), _0x506aa4.push({ stt: "4", name: "Bàn giao CH (+100% KPBT + 5% VAT)", date: "31/03/2029", pct: "10% KH + 25% NH", kh: Math.round(_0x5591db * 0.1 + _0x4a3e14 + _0x4bb665 * 0.05), bank: Math.round(_0x5591db * 0.25) }), _0x506aa4.push({ stt: "5", name: "Nhận GCN / Sổ (5% chưa VAT)", date: "Theo TB CĐT", pct: "5% NH", kh: 0, bank: Math.round(_0x57c645 * 0.05) })) : _0x504507.id === "tts70" ? (_0x506aa4.push({ stt: "1", name: "Ký HĐMB (đủ 10% gồm cọc)", date: _0x516546, pct: "10%", kh: Math.max(0, Math.round(_0x5591db * 0.1) - _0x2b5703), bank: 0 }), _0x506aa4.push({ stt: "2", name: "Thanh toán nhanh 60% (Lần 1 + 30 ngày)", date: Lt(_0x39fc19, 37), pct: "60%", kh: Math.round(_0x5591db * 0.6), bank: 0 }), _0x506aa4.push({ stt: "3", name: "Bàn giao CH (+100% KPBT + 5% VAT)", date: "31/03/2029", pct: "25%+KPBT", kh: Math.round(_0x5591db * 0.25 + _0x4a3e14 + _0x4bb665 * 0.05), bank: 0 }), _0x506aa4.push({ stt: "4", name: "Nhận GCN / Sổ (5% chưa VAT)", date: "Theo TB CĐT", pct: "5%", kh: Math.round(_0x57c645 * 0.05), bank: 0 })) : (_0x506aa4.push({ stt: "1", name: "Ký HĐMB (đủ 10% gồm cọc)", date: _0x516546, pct: "10%", kh: Math.max(0, Math.round(_0x5591db * 0.1) - _0x2b5703), bank: 0 }), _0x506aa4.push({ stt: "2", name: "Đợt 2: Thi công cọc, đại trà móng", date: "15/12/2026", pct: "10%", kh: Math.round(_0x5591db * 0.1), bank: 0 }), _0x506aa4.push({ stt: "3–9", name: "Đợt 3–9: 7 quý liên tiếp × 5%/quý", date: "03/2027–09/2028", pct: "35%", kh: Math.round(_0x5591db * 0.35), bank: 0 }), _0x506aa4.push({ stt: "10", name: "Đợt 10: Hoàn thiện nội thất", date: "15/12/2028", pct: "15%", kh: Math.round(_0x5591db * 0.15), bank: 0 }), _0x506aa4.push({ stt: "11", name: "Bàn giao CH (+100% KPBT + 5% VAT)", date: "31/03/2029", pct: "25%+KPBT", kh: Math.round(_0x5591db * 0.25 + _0x4a3e14 + _0x4bb665 * 0.05), bank: 0 }), _0x506aa4.push({ stt: "12", name: "Nhận GCN / Sổ (5% chưa VAT)", date: "Theo TB CĐT", pct: "5%", kh: Math.round(_0x57c645 * 0.05), bank: 0 }))) : (() => {
    let _0x165f0b = null;
    const _0x2e2633 = _0x39fc19, _0x570383 = _0x2b5703, _0x2bd462 = _0x5591db, _0x2ef752 = _0x57c645, _0x4e39e6 = _0x4bb665, _0x9526ee = _0x4a3e14;
    if (_0x506aa4.push({ stt: "0", name: "Ký Thỏa thuận đặt cọc", date: Lt(_0x2e2633, 0), pct: "Cọc", kh: _0x570383, bank: 0 }), _0x504507.id === "vay500" || _0x504507.id === "vay300") {
      const _0x2a7931 = Math.max(0, Math.round(_0x2bd462 * 0.1) - _0x570383), _0x275d2d = Math.round(_0x2bd462 * 0.4), _0x438c87 = Math.round(_0x2bd462 * 0.3), _0xda855a = Math.round(_0x2ef752 * 0.05), _0x57cf86 = _0x3ba158 - (_0x570383 + _0x2a7931 + _0x275d2d + _0x438c87 + _0xda855a);
      _0x506aa4.push({ stt: "1", name: "Ký HĐMB trong 07 ngày (KH đủ 10% gồm cọc)", date: Lt(_0x2e2633, 7), pct: "10% KH", kh: _0x2a7931, bank: 0 }), _0x506aa4.push({ stt: "2", name: "Lần 2 (L1 + 30 ngày): Ngân hàng giải ngân 40%", date: Lt(_0x2e2633, 37), pct: "40% NH", kh: 0, bank: _0x275d2d }), _0x506aa4.push({ stt: "3", name: "Lần 3 (Bàn giao CH): KH 15% + KPBT + 5% VAT; NH 30%", date: "Dự kiến 31/03/2029", pct: "15% KH + 30% NH", kh: _0x57cf86, bank: _0x438c87 }), _0x506aa4.push({ stt: "4", name: "Lần 4 (Cấp GCN quyền sở hữu): KH 5% chưa VAT", date: "Theo thông báo", pct: "5% KH", kh: _0xda855a, bank: 0 });
    } else if (_0x504507.id === "vaytc" || _0x504507.id === "vay15") {
      const _0x388538 = Math.max(0, Math.round(_0x2bd462 * 0.15) - _0x570383), _0x48c88b = Math.round(_0x2bd462 * 0.35), _0x5f2e66 = Math.round(_0x2bd462 * 0.3), _0x56f2da = Math.round(_0x2ef752 * 0.05), _0x2a72ee = _0x3ba158 - (_0x570383 + _0x388538 + _0x48c88b + _0x5f2e66 + _0x56f2da);
      _0x506aa4.push({ stt: "1", name: "Ký HĐMB trong 07 ngày (KH đủ 15% gồm cọc)", date: Lt(_0x2e2633, 7), pct: "15% KH", kh: _0x388538, bank: 0 }), _0x506aa4.push({ stt: "2", name: "Lần 2 (L1 + 30 ngày): Ngân hàng giải ngân 35%", date: Lt(_0x2e2633, 37), pct: "35% NH", kh: 0, bank: _0x48c88b }), _0x506aa4.push({ stt: "3", name: "Lần 3 (Bàn giao CH): KH 15% + KPBT + 5% VAT; NH 30%", date: "Dự kiến 31/03/2029", pct: "15% KH + 30% NH", kh: _0x2a72ee, bank: _0x5f2e66 }), _0x506aa4.push({ stt: "4", name: "Lần 4 (Cấp GCN quyền sở hữu): NH giải ngân 5% chưa VAT", date: "Theo thông báo", pct: "5% NH", kh: 0, bank: _0x56f2da });
    } else if (_0x504507.id === "tts70") {
      const _0x756a50 = Math.max(0, Math.round(_0x2bd462 * 0.1) - _0x570383), _0x571633 = Math.round(_0x2bd462 * 0.6), _0x39d690 = Math.round(_0x2ef752 * 0.05), _0x39df6f = _0x3ba158 - (_0x570383 + _0x756a50 + _0x571633 + _0x39d690);
      _0x506aa4.push({ stt: "1", name: "Lần 1: Ký HĐMB trong 07 ngày (10% gồm VAT, gồm cọc)", date: Lt(_0x2e2633, 7), pct: "10%", kh: _0x756a50, bank: 0 }), _0x506aa4.push({ stt: "2", name: "Lần 2 (L1 + 30 ngày): Thanh toán sớm 60% gồm VAT", date: Lt(_0x2e2633, 37), pct: "60%", kh: _0x571633, bank: 0 }), _0x506aa4.push({ stt: "3", name: "Lần 3 (Bàn giao CH): 25% gồm VAT + 100% KPBT + 5% VAT", date: "Dự kiến 31/03/2029", pct: "25%+KPBT", kh: _0x39df6f, bank: 0 }), _0x506aa4.push({ stt: "4", name: "Lần 4 (Cấp GCN quyền sở hữu): 5% giá bán chưa VAT", date: "Theo thông báo", pct: "5%", kh: _0x39d690, bank: 0 });
    } else if (_0x504507.id === "bomtan63") {
      const _0xa8d6a5 = Math.max(0, Math.round(_0x2bd462 * 0.1) - _0x570383), _0x27f9a2 = Math.round(_0x2bd462 * 0.04), _0x5ad978 = Math.round(_0x2bd462 * 0.03), _0x273f36 = Math.round(_0x2bd462 * 0.05), _0x4f0c5d = Math.round(_0x2bd462 * 0.01), _0x716413 = Math.round(_0x9526ee + _0x4e39e6 * 0.05), _0x4ed376 = Math.round(_0x2bd462 * 0.45), _0x28abb3 = Math.round(_0x2ef752 * 0.05), _0x541f92 = _0x3ba158 - _0x716413 - _0x4ed376 - _0x28abb3 - (_0x570383 + _0xa8d6a5 + 2 * _0x27f9a2 + 2 * _0x5ad978 + _0x273f36 + 20 * _0x4f0c5d);
      _0x506aa4.push({ stt: "1", name: "Lần 1: Ký HĐMB trong 07 ngày (10% gồm cọc)", date: Lt(_0x2e2633, 7), pct: "10% KH", kh: _0xa8d6a5, bank: 0 }), _0x506aa4.push({ stt: "2", name: "Lần 2: Lần 1 + 30 ngày", date: Lt(_0x2e2633, 37), pct: "4% KH", kh: _0x27f9a2, bank: 0 }), _0x506aa4.push({ stt: "3", name: "Lần 3: Lần 1 + 60 ngày", date: Lt(_0x2e2633, 67), pct: "4% KH", kh: _0x27f9a2, bank: 0 }), _0x506aa4.push({ stt: "4", name: "Lần 4: Lần 1 + 90 ngày", date: Lt(_0x2e2633, 97), pct: "3% KH", kh: _0x5ad978, bank: 0 }), _0x506aa4.push({ stt: "5", name: "Lần 5: Lần 1 + 120 ngày", date: Lt(_0x2e2633, 127), pct: "3% KH", kh: _0x5ad978, bank: 0 }), _0x506aa4.push({ stt: "6", name: "Lần 6: Lần 1 + 150 ngày", date: Lt(_0x2e2633, 157), pct: "5% KH", kh: _0x273f36, bank: 0 });
      for (let _0x5955e1 = 7; _0x5955e1 <= 27; _0x5955e1++) {
        let _0x4b2df2 = 7 + (_0x5955e1 - 1) * 30;
        _0x506aa4.push({ stt: String(_0x5955e1), name: "Lần " + _0x5955e1 + ": Lần 1 + " + (_0x5955e1 - 1) * 30 + " ngày", date: Lt(_0x2e2633, _0x4b2df2), pct: "1% KH", kh: _0x5955e1 === 27 ? _0x541f92 : _0x4f0c5d, bank: 0 });
      }
      _0x506aa4.push({ stt: "28", name: "Lần 28 (Bàn giao CH): NH giải ngân 45% gồm VAT; KH đóng 100% KPBT + 5% VAT", date: "Dự kiến 31/03/2029", pct: "45% NH + KPBT", kh: _0x716413, bank: _0x4ed376 }), _0x506aa4.push({ stt: "29", name: "Lần 29 (Cấp GCN quyền sở hữu): KH 5% chưa VAT", date: "Theo thông báo", pct: "5% KH", kh: _0x28abb3, bank: 0 });
      const _0x5e6ba5 = Math.round(_0x2bd462 * 0.08), _0x4a7d64 = Math.round(_0x2bd462 * 0.06), _0x2f1383 = _0x3ba158 - _0x716413 - _0x4ed376 - _0x28abb3 - (_0x570383 + _0xa8d6a5 + _0x5e6ba5 + _0x4a7d64 + _0x273f36);
      _0x165f0b = [{ stt: "0", name: "Ký Thỏa thuận đặt cọc", date: Lt(_0x2e2633, 0), pct: "Cọc", kh: _0x570383, bank: 0 }, { stt: "1", name: "Ký HĐMB trong 07 ngày (10% gồm cọc)", date: Lt(_0x2e2633, 7), pct: "10% KH", kh: _0xa8d6a5, bank: 0 }, { stt: "2–3", name: "Lần 2–3 (L1+30 & +60 ngày · 4%/đợt)", date: Lt(_0x2e2633, 37), pct: "8% KH", kh: _0x5e6ba5, bank: 0 }, { stt: "4–5", name: "Lần 4–5 (L1+90 & +120 ngày · 3%/đợt)", date: Lt(_0x2e2633, 97), pct: "6% KH", kh: _0x4a7d64, bank: 0 }, { stt: "6", name: "Lần 6 (L1 + 150 ngày)", date: Lt(_0x2e2633, 157), pct: "5% KH", kh: _0x273f36, bank: 0 }, { stt: "7–27", name: "21 đợt × 1%/30 ngày (" + Ct(_0x4f0c5d) + "/đợt)", date: Lt(_0x2e2633, 187), pct: "21% KH", kh: _0x2f1383, bank: 0 }, { stt: "28", name: "Bàn giao CH: NH 45% (HTLS 36T) + KH KPBT", date: "31/03/2029", pct: "45% NH + KPBT", kh: _0x716413, bank: _0x4ed376 }, { stt: "29", name: "Cấp GCN quyền sở hữu (5% chưa VAT)", date: "Theo TB CĐT", pct: "5% KH", kh: _0x28abb3, bank: 0 }];
    } else {
      const _0x53494c = Math.max(0, Math.round(_0x2bd462 * 0.1) - _0x570383), _0x14d6e6 = Math.round(_0x2bd462 * 0.04), _0x48bd73 = Math.round(_0x2bd462 * 0.03), _0x1981c9 = Math.round(_0x2bd462 * 0.05), _0x574c09 = Math.round(_0x2bd462 * 0.01), _0x4cd7eb = Math.round(_0x2ef752 * 0.05), _0x427028 = _0x3ba158 - (_0x570383 + _0x53494c + 2 * _0x14d6e6 + 2 * _0x48bd73 + _0x1981c9 + 21 * _0x574c09 + _0x4cd7eb);
      _0x506aa4.push({ stt: "1", name: "Lần 1: Ký HĐMB trong 07 ngày (10% gồm cọc)", date: Lt(_0x2e2633, 7), pct: "10%", kh: _0x53494c, bank: 0 }), _0x506aa4.push({ stt: "2", name: "Lần 2: Lần 1 + 30 ngày", date: Lt(_0x2e2633, 37), pct: "4%", kh: _0x14d6e6, bank: 0 }), _0x506aa4.push({ stt: "3", name: "Lần 3: Lần 1 + 60 ngày", date: Lt(_0x2e2633, 67), pct: "4%", kh: _0x14d6e6, bank: 0 }), _0x506aa4.push({ stt: "4", name: "Lần 4: Lần 1 + 90 ngày", date: Lt(_0x2e2633, 97), pct: "3%", kh: _0x48bd73, bank: 0 }), _0x506aa4.push({ stt: "5", name: "Lần 5: Lần 1 + 120 ngày", date: Lt(_0x2e2633, 127), pct: "3%", kh: _0x48bd73, bank: 0 }), _0x506aa4.push({ stt: "6", name: "Lần 6: Lần 1 + 150 ngày", date: Lt(_0x2e2633, 157), pct: "5%", kh: _0x1981c9, bank: 0 });
      for (let _0x143a7e = 7; _0x143a7e <= 27; _0x143a7e++) {
        let _0x18bfc6 = 7 + (_0x143a7e - 1) * 30;
        _0x506aa4.push({ stt: String(_0x143a7e), name: "Lần " + _0x143a7e + ": Lần 1 + " + (_0x143a7e - 1) * 30 + " ngày", date: Lt(_0x2e2633, _0x18bfc6), pct: "1%", kh: _0x574c09, bank: 0 });
      }
      _0x506aa4.push({ stt: "28", name: "Lần 28 (Bàn giao CH): 45% gồm VAT + 100% KPBT + 5% VAT", date: "Dự kiến 31/03/2029", pct: "45%+KPBT", kh: _0x427028, bank: 0 }), _0x506aa4.push({ stt: "29", name: "Lần 29 (Cấp GCN quyền sở hữu): 5% giá bán chưa VAT", date: "Theo thông báo", pct: "5%", kh: _0x4cd7eb, bank: 0 });
      const _0x1ce283 = Math.round(_0x2bd462 * 0.08), _0x486a0c = Math.round(_0x2bd462 * 0.06), _0x329c22 = Math.round(_0x2bd462 * 0.21), _0xc8e314 = _0x3ba158 - (_0x570383 + _0x53494c + _0x1ce283 + _0x486a0c + _0x1981c9 + _0x329c22 + _0x4cd7eb);
      _0x165f0b = [{ stt: "0", name: "Ký Thỏa thuận đặt cọc", date: Lt(_0x2e2633, 0), pct: "Cọc", kh: _0x570383, bank: 0 }, { stt: "1", name: "Ký HĐMB trong 07 ngày (10% gồm cọc)", date: Lt(_0x2e2633, 7), pct: "10%", kh: _0x53494c, bank: 0 }, { stt: "2–3", name: "Lần 2–3 (L1+30 & +60 ngày · 4%/đợt)", date: Lt(_0x2e2633, 37), pct: "8%", kh: _0x1ce283, bank: 0 }, { stt: "4–5", name: "Lần 4–5 (L1+90 & +120 ngày · 3%/đợt)", date: Lt(_0x2e2633, 97), pct: "6%", kh: _0x486a0c, bank: 0 }, { stt: "6", name: "Lần 6 (L1 + 150 ngày)", date: Lt(_0x2e2633, 157), pct: "5%", kh: _0x1981c9, bank: 0 }, { stt: "7–27", name: "21 đợt × 1%/30 ngày (" + Ct(_0x574c09) + "/đợt)", date: Lt(_0x2e2633, 187), pct: "21%", kh: _0x329c22, bank: 0 }, { stt: "28", name: "Bàn giao CH: 45% + 100% KPBT + 5% VAT", date: "31/03/2029", pct: "45%+KPBT", kh: _0xc8e314, bank: 0 }, { stt: "29", name: "Cấp GCN quyền sở hữu (5% chưa VAT)", date: "Theo TB CĐT", pct: "5%", kh: _0x4cd7eb, bank: 0 }];
    }
    _0x506aa4._compactRows = _0x165f0b;
  })();
  let _0xf06b85 = Math.round(_0x5591db * (_0x504507.khInitPct || 0.1));
  return { schema: _0x54e303, plan: _0x504507, giaA: _0x18fe43, deltaLabel: _0x5c454d, rawBase: _0x52e7e2, afterHandover: _0x9e0cc2, lines: _0x3e5fef, priceEx: _0x57c645, qsdDeduct: _0x53c764, vat: _0x4bb665, kpbt: _0x4a3e14, priceIncVat: _0x5591db, priceTotal: _0x3ba158, initEquity: _0xf06b85, rows: _0x506aa4, compactRows: _0x506aa4._compactRows || null, giftNote: _0x54e303.getGiftNote(_0x1ca624, _0x504507.id), unitCode: String(_qtUnitCode || ""), towerGroup: /^A3\b/i.test(String(_qtUnitCode || "")) ? "A3" : "A1", handoverDate: /^A3\b/i.test(String(_qtUnitCode || "")) ? "08/05/2028" : "23/02/2028", isKyQuy: _0x504507.id === "kyquy" };
}
function qtRenderExcelQuoteCanvas({ slug: _slug, data: _data, info: _info, ptg: _ptg, customerName: _custName = "", agentName: _agentName = "" }) {
  const _GOLD = "#FFC000", _YEL = "#FFFF00", _BLK = "#000000", _GRID = "#222222", _SF = '"Times New Roman", "Noto Serif", Georgia, serif', _sch = _ptg.schema || {}, _pl = _ptg.plan || {}, _pid = String(_pl.id || ""), _isMonrei = _sch.key === "monrei" || fe(_slug) === "monrei", _dispCode = String(_isMonrei && _info?.invItem?.code || _info?.dispCode || _ptg?.unitCode || ""), _isA3 = _isMonrei && (/^A3\b/i.test(_dispCode) || _ptg?.towerGroup === "A3"), _towerTag = _isA3 ? "THÁP A3" : "THÁP A1", _isKyQuy = _isMonrei && _pid === "kyquy", _isDualLoan = _pid === "vay500" || _pid === "vaytc" || _pid === "vay300" || _pid === "vay15" || _pid === "bomtan63" || _pid === "htls" || _pid === "htls75", _fmtN = (_v) => Math.round(Number(_v) || 0).toLocaleString("vi-VN"), _fmtArea = (_v) => {
    let _n2 = ie(_v);
    return _n2 ? _n2.toFixed(2).replace(".", ",") : String(_v || "—");
  }, _todayD = (() => {
    let _d = /* @__PURE__ */ new Date();
    return String(_d.getDate()).padStart(2, "0") + "/" + String(_d.getMonth() + 1).padStart(2, "0") + "/" + _d.getFullYear();
  })(), _depDate = _ptg.rows?.[0]?.date || _todayD, _handoverLabel = _ptg.afterHandover > _ptg.rawBase ? "Full nội thất" : "Cơ bản", _mainTitle = _isKyQuy ? "PHIẾU TÍNH GIÁ KÝ QUỸ THAM KHẢO" : "PHIẾU TÍNH GIÁ CĂN HỘ THAM KHẢO", _subTitle = _isMonrei ? _pid === "htls" ? "-THEO TIẾN ĐỘ VAY NGÂN HÀNG 70% (VCB / VP / MBV / ACB)-" : _pid === "htls75" ? "-THEO TIẾN ĐỘ VAY NGÂN HÀNG 75% (BIDV / MB BANK)-" : _pid === "chuan18" ? "-THEO TIẾN ĐỘ CHUẨN 18 THÁNG (" + _towerTag + ")-" : _pid === "tts50" ? "-THEO TIẾN ĐỘ THANH TOÁN TRƯỚC HẠN 50% TRONG VÒNG 15 NGÀY-" : _pid === "kyquy" ? "-THEO CHÍNH SÁCH KÝ QUỸ (" + _towerTag + ")-" : "-" + String(_pl.short || _pl.label || "THEO TIẾN ĐỘ").toUpperCase() + "-" : _pid === "chuan" ? "-THEO TIẾN ĐỘ CHUẨN -" : _pid === "tts70" ? "-THEO TIẾN ĐỘ THANH TOÁN SỚM -" : _pid === "vay500" ? "-THEO TIẾN ĐỘ VAY (VAY 70% · VTC 10%) -" : _pid === "vaytc" ? "-THEO TIẾN ĐỘ VAY (VAY 70% · VTC 15%) -" : _pid === "bomtan63" ? "-THEO TIẾN ĐỘ VAY (CS ĐẶC BIỆT · VAY 45%) -" : "-" + String(_pl.short || _pl.label || "THEO TIẾN ĐỘ").toUpperCase() + "-", _eTitle = _isMonrei ? _pid === "htls" ? "TIẾN ĐỘ THANH TOÁN - THEO TIẾN ĐỘ VAY 70% (" + _towerTag + ")" : _pid === "htls75" ? "TIẾN ĐỘ THANH TOÁN - THEO TIẾN ĐỘ VAY 75% (" + _towerTag + ")" : _pid === "chuan18" ? "TIẾN ĐỘ THANH TOÁN - THEO TIẾN ĐỘ CHUẨN 18 THÁNG (" + _towerTag + ")" : _pid === "tts50" ? "TIẾN ĐỘ THANH TOÁN - THANH TOÁN SỚM 50% TRONG 15 NGÀY" : _pid === "kyquy" ? "TIẾN ĐỘ THANH TOÁN - THEO CHÍNH SÁCH KÝ QUỸ" : "TIẾN ĐỘ THANH TOÁN" : _pid === "chuan" ? "TIẾN ĐỘ THANH TOÁN - THEO TIẾN ĐỘ CHUẨN" : _pid === "tts70" ? "TIẾN ĐỘ THANH TOÁN - THEO TIẾN ĐỘ THANH TOÁN SỚM" : _pid === "vay500" ? "TIẾN ĐỘ THANH TOÁN - THEO TIẾN ĐỘ VAY (VTC 10%)" : _pid === "vaytc" ? "TIẾN ĐỘ THANH TOÁN - THEO TIẾN ĐỘ VAY (VTC 15%)" : _pid === "bomtan63" ? "TIẾN ĐỘ THANH TOÁN - THEO TIẾN ĐỘ VAY (CS ĐẶC BIỆT)" : "TIẾN ĐỘ THANH TOÁN", _discLines = [], _monreiC = [];
  if (_isMonrei) {
    let _noBlAmt = 0, _noBlPct = "0%", _g5Amt = 0, _extraList = [];
    for (const _ln of _ptg.lines || [])
      if (_ln.amount < 0) {
        const _lb = String(_ln.label || "");
        if (/bảo lãnh/i.test(_lb))
          _noBlAmt = Math.abs(Math.round(_ln.amount)), _noBlPct = "1,8%";
        else if (/chỉ vàng/i.test(_lb))
          _g5Amt = Math.abs(Math.round(_ln.amount));
        else {
          const _pm = _lb.match(/(\d+(?:[.,]\d+)?)\s*%/);
          _extraList.push({ name: _lb.replace(/\s*\([^)]*\)\s*/g, "").trim(), unit: _pm ? _pm[1].replace(".", ",") + "%" : "VND", amt: Math.abs(Math.round(_ln.amount)) });
        }
      }
    _monreiC.push({ stt: "1", name: "Không nhận bảo lãnh", mid: _noBlPct, val: _noBlAmt > 0 ? _fmtN(_noBlAmt) : "0" }), _monreiC.push({ stt: "2", name: "Tặng 5 chỉ vàng", mid: "VND", val: _g5Amt > 0 ? _fmtN(_g5Amt) : "0" }), _extraList.forEach((_ex, _idx) => _monreiC.push({ stt: String(3 + _idx), name: _ex.name, mid: _ex.unit, val: _fmtN(_ex.amt) }));
  } else {
    for (const _ln of _ptg.lines || [])
      if (_ln.amount < 0) {
        const _pm = String(_ln.label || "").match(/(\d+(?:[.,]\d+)?)\s*%/), _nm = String(_ln.label || "").replace(/\s*\([^)]*\)\s*/g, "").trim();
        _discLines.push({ name: _nm, pct: _pm ? _pm[1].replace(".", ",") + "%" : "", amt: Math.abs(Math.round(_ln.amount)) });
      }
    _discLines.length || _discLines.push({ name: "Không nhận bảo lãnh", pct: "0%", amt: 0 });
  }
  const _srcRows = _ptg.rows || [], _eRows = [];
  _isMonrei ? _isDualLoan ? _srcRows.forEach((_r, _i) => {
    _eRows.push({
      stt: String(_r.stt ?? _i),
      desc: String(_r.name || ""),
      date: String(_r.date || ""),
      khPct: String(_r.khPct || ""),
      khAmt: Math.round(_r.kh || 0),
      nhPct: String(_r.nhPct || ""),
      nhAmt: Math.round(_r.bank || 0)
    });
  }) : _srcRows.forEach((_r, _i) => {
    _eRows.push({
      stt: String(_r.stt ?? _i),
      desc: String(_r.name || ""),
      date: String(_r.date || ""),
      pct: String(_r.pct || ""),
      amt: Math.round((_r.kh || 0) + (_r.bank || 0))
    });
  }) : _pid === "chuan" ? _srcRows.forEach((_r, _i) => {
    let _desc = _r.name || "";
    _i === 0 ? _desc = "Ký Thỏa thuận đặt cọc" : _i === 1 ? _desc = "Lần 1: Ký HĐMB trong vòng 07 ngày kể ngày ký TTĐC hoặc theo thông báo của CĐT. (Gồm đặt cọc nếu có)" : _i === _srcRows.length - 2 ? _desc = "Lần 28: Lần 1 + 810 ngày. Bàn giao CH theo thông báo bàn giao của CĐT (Dự kiến ngày 31/3/2029)" : _i === _srcRows.length - 1 && (_desc = "Lần 29: Theo thông báo của Bên Bán khi CH được cấp GCN quyền sở hữu");
    let _pct = _i === 0 ? "" : _i === 1 ? "10%" : _i === 2 || _i === 3 ? "4%" : _i === 4 || _i === 5 ? "3%" : _i === 6 ? "5%" : _i === _srcRows.length - 2 ? "45%" : _i === _srcRows.length - 1 ? "5%" : "1%", _dt = _i === _srcRows.length - 2 ? "31/03/2029" : _r.date || "";
    _eRows.push({ stt: String(_i), desc: _desc, date: _dt, pct: _pct, amt: Math.round((_r.kh || 0) + (_r.bank || 0)) });
  }) : _pid === "tts70" ? _srcRows.forEach((_r, _i) => {
    let _desc = _r.name || "";
    _i === 0 ? _desc = "Ký Thỏa thuận đặt cọc" : _i === 1 ? _desc = "Lần 1: Ký HĐMB trong vòng 07 ngày kể ngày ký TTĐC hoặc theo thông báo của CĐT. (Gồm đặt cọc nếu có)" : _i === 2 ? _desc = "Lần 2: Thanh toán trước hạn giá bán căn hộ trong vòng 30 ngày kể từ ngày ký HĐMB" : _i === 3 ? _desc = "Lần 3: Lần 1 + 810 ngày. Bàn giao CH theo thông báo bàn giao của CĐT (Dự kiến ngày 31/3/2029)" : _i === 4 && (_desc = "Lần 4: Theo thông báo của Bên Bán khi CH được cấp GCN quyền sở hữu");
    let _pct = _i === 0 ? "" : _i === 1 ? "10%" : _i === 2 ? "60%" : _i === 3 ? "25%" : "5%", _dt = _i === 3 ? "31/03/2029" : _r.date || "";
    _eRows.push({ stt: String(_i), desc: _desc, date: _dt, pct: _pct, amt: Math.round((_r.kh || 0) + (_r.bank || 0)) });
  }) : _pid === "vay500" || _pid === "vay300" ? _srcRows.forEach((_r, _i) => {
    let _desc = _r.name || "", _kp = "", _np = "";
    _i === 0 ? _desc = "Ký Thỏa thuận đặt cọc" : _i === 1 ? (_desc = "Lần 1: Ký HĐMB trong vòng 07 ngày kể ngày ký TTĐC hoặc theo thông báo của CĐT. (Gồm đặt cọc nếu có)", _kp = "10%") : _i === 2 ? (_desc = "Lần 2: Lần 1 + 30 ngày.", _np = "40%") : _i === 3 ? (_desc = "Lần 3: Lần 1 + 810 ngày. Bàn giao CH theo thông báo bàn giao của CĐT (Dự kiến ngày 31/3/2029)", _kp = "15%", _np = "30%") : _i === 4 && (_desc = "Lần 4: Theo thông báo của Bên Bán khi CH được cấp GCN quyền sở hữu", _kp = "5%");
    let _dt = _i === 3 ? "31/03/2029" : _r.date || "";
    _eRows.push({ stt: String(_i), desc: _desc, date: _dt, khPct: _kp, khAmt: Math.round(_r.kh || 0), nhPct: _np, nhAmt: Math.round(_r.bank || 0) });
  }) : _pid === "vaytc" || _pid === "vay15" ? _srcRows.forEach((_r, _i) => {
    let _desc = _r.name || "", _kp = "", _np = "";
    _i === 0 ? _desc = "Ký Thỏa thuận đặt cọc" : _i === 1 ? (_desc = "Lần 1: Ký HĐMB trong vòng 07 ngày kể ngày ký TTĐC hoặc theo thông báo của CĐT. (Gồm đặt cọc nếu có)", _kp = "15%") : _i === 2 ? (_desc = "Lần 2: Lần 1 + 30 ngày.", _np = "35%") : _i === 3 ? (_desc = "Lần 3: Lần 1 + 810 ngày. Bàn giao CH theo thông báo bàn giao của CĐT (Dự kiến ngày 31/3/2029)", _kp = "15%", _np = "30%") : _i === 4 && (_desc = "Lần 4: Theo thông báo của Bên Bán khi CH được cấp GCN quyền sở hữu", _kp = "5%");
    let _dt = _i === 3 ? "31/03/2029" : _r.date || "";
    _eRows.push({ stt: String(_i), desc: _desc, date: _dt, khPct: _kp, khAmt: Math.round(_r.kh || 0), nhPct: _np, nhAmt: Math.round(_r.bank || 0) });
  }) : _pid === "bomtan63" ? _srcRows.forEach((_r, _i) => {
    let _desc = _r.name || "", _kp = "", _np = "";
    _i === 0 ? _desc = "Ký Thỏa thuận đặt cọc" : _i === 1 ? (_desc = "Lần 1: Ký HĐMB trong vòng 07 ngày kể ngày ký TTĐC hoặc theo thông báo của CĐT. (Gồm đặt cọc nếu có)", _kp = "10%") : _i === 2 || _i === 3 ? _kp = "4%" : _i === 4 || _i === 5 ? _kp = "3%" : _i === 6 ? _kp = "5%" : _i >= 7 && _i <= 27 ? _kp = "1%" : _i === 28 ? (_desc = "Lần 28: Lần 1 + 810 ngày. Bàn giao CH theo thông báo bàn giao của CĐT (Dự kiến ngày 31/3/2029)", _kp = "", _np = "45%") : _i === 29 && (_desc = "Lần 29: Theo thông báo của Bên Bán khi CH được cấp GCN quyền sở hữu", _kp = "5%", _np = "");
    let _dt = _i === 28 ? "31/03/2029" : _r.date || "";
    _eRows.push({ stt: String(_i), desc: _desc, date: _dt, khPct: _kp, khAmt: Math.round(_r.kh || 0), nhPct: _np, nhAmt: Math.round(_r.bank || 0) });
  }) : _srcRows.forEach((_r, _i) => {
    _eRows.push({ stt: String(_r.stt ?? _i), desc: _r.name || "", date: _r.date || "", pct: _r.pct || "", amt: Math.round((_r.kh || 0) + (_r.bank || 0)) });
  });
  const _mctx = document.createElement("canvas").getContext("2d"), _wrapTxt = (_txt, _font, _maxW) => {
    _mctx.font = _font;
    const _ws = String(_txt || "").split(/\s+/), _out = [];
    let _cur = "";
    for (const _w of _ws) {
      const _t2 = _cur ? _cur + " " + _w : _w;
      _mctx.measureText(_t2).width > _maxW && _cur ? (_out.push(_cur), _cur = _w) : _cur = _t2;
    }
    return _cur && _out.push(_cur), _out.length ? _out : [""];
  }, _isLongList = _eRows.length > 12, _topRowH = _isLongList ? 37 : 41, _topBoxH = (_isMonrei ? 9 + (1 + _monreiC.length) + 6 : 11 + (2 + _discLines.length) + 6) * _topRowH, _eDescMaxW = _isDualLoan ? 592 : 740, _eFont = _isLongList ? "400 18.5px " + _SF : "400 20px " + _SF, _lineH = _isLongList ? 23 : 26, _eRowHeights = _eRows.map((_r) => {
    const _ls = _wrapTxt(_r.desc, _eFont, _eDescMaxW);
    return _r._lines = _ls, Math.max(_isLongList ? 34 : 44, _ls.length * _lineH + 14);
  }), _noteTxt = _isMonrei ? "Quý khách hàng cần lưu ý: Trường hợp có sự sai lệch số liệu tính toán so với Chính sách bán hàng, Hợp đồng và các Phụ lục liên quan (nếu có), Bên còn lại có trách nhiệm chấp thuận điều chỉnh dựa trên các căn cứ chứng minh phù hợp." : String(_ptg.giftNote || "").trim(), _noteLines = _noteTxt ? _wrapTxt(_isMonrei ? _noteTxt : "Ghi chú: " + _noteTxt, "italic 400 18.5px " + _SF, 1524) : [], _eHeadH = _isDualLoan ? 84 : 80, _eBodyH = _eRowHeights.reduce((a, b) => a + b, 0), _eFootH = 44, _eBoxH = _eHeadH + _eBodyH + _eFootH, _noteH = _noteLines.length ? _noteLines.length * 24 + 20 : 0, _H = 154 + _topBoxH + 20 + _eBoxH + _noteH + 28, _cv = document.createElement("canvas");
  _cv.width = 1600, _cv.height = _H;
  const _ctx = _cv.getContext("2d");
  _ctx.fillStyle = "#FFFFFF", _ctx.fillRect(0, 0, 1600, _H);
  let _y = 24;
  _ctx.fillStyle = _BLK, _ctx.textAlign = "center", _ctx.textBaseline = "middle", _ctx.font = "700 38px " + _SF, _ctx.fillText(_mainTitle, 1600 / 2, _y + 28), _ctx.font = "italic 700 28px " + _SF, _ctx.fillText(_subTitle, 1600 / 2, _y + 68, 1496), _y += 92, _ctx.textAlign = "left", _ctx.font = "italic 700 21px " + _SF, _ctx.fillStyle = _BLK;
  const _polTxt = _sch.key === "qtopia" ? "Áp dụng theo CSBH (TB số 14/2026) ngày 16/12/2026" : _isMonrei ? "Áp dụng theo CSBH Monrei Saigon · " + (_isA3 ? "Tháp A3 (BG dự kiến 08/05/2028)" : "Tháp A1 (BG dự kiến 23/02/2028)") : String(_sch.policyLabel || "");
  _ctx.fillText(_polTxt, 34, _y + 20, 1256), _ctx.textAlign = "right", _ctx.font = "700 21px " + _SF, _ctx.fillText("Ngày: " + _todayD, 1566, _y + 20), _y += 38;
  const _topY0 = _y, _cStt = 32, _cLbl = 108, _cMid = 832, _cVal = 1316, _cEnd = 1568, _hLine = (_yy) => {
    _ctx.strokeStyle = _GRID, _ctx.lineWidth = 1, _ctx.beginPath(), _ctx.moveTo(32, _yy), _ctx.lineTo(_cEnd, _yy), _ctx.stroke();
  }, _vSeg = (_vx, _ya, _yb) => {
    _ctx.strokeStyle = _GRID, _ctx.lineWidth = 1, _ctx.beginPath(), _ctx.moveTo(_vx, _ya), _ctx.lineTo(_vx, _yb), _ctx.stroke();
  }, _drawSec = (_code, _title) => {
    _ctx.fillStyle = _GOLD, _ctx.fillRect(32, _y, 1536, _topRowH), _ctx.fillStyle = _BLK, _ctx.font = "700 21px " + _SF, _ctx.textBaseline = "middle", _ctx.textAlign = "center", _ctx.fillText(_code, _cStt + 38, _y + _topRowH / 2 + 1), _ctx.textAlign = "left", _ctx.fillText(_title, _cLbl + 12, _y + _topRowH / 2 + 1), _vSeg(_cLbl, _y, _y + _topRowH), _y += _topRowH, _hLine(_y);
  }, _drawTopRow = (_stt, _lbl, _mid, _val, { yel = !1, boldVal = !1, boldLbl = !1, italicLbl = !1, italicVal = !1, alignVal = "right" } = {}) => {
    yel && (_ctx.fillStyle = _YEL, _ctx.fillRect(_cVal, _y, _cEnd - _cVal, _topRowH)), _ctx.fillStyle = _BLK, _ctx.textBaseline = "middle", _stt && (_ctx.font = "400 20px " + _SF, _ctx.textAlign = "center", _ctx.fillText(_stt, _cStt + 38, _y + _topRowH / 2 + 1)), _ctx.font = (italicLbl ? "italic " : "") + (boldLbl ? "700" : "400") + " 20px " + _SF, _ctx.textAlign = "left", _ctx.fillText(_lbl, _cLbl + 12, _y + _topRowH / 2 + 1, _cMid - _cLbl - 20), _mid && (_ctx.font = "italic 400 20px " + _SF, _ctx.textAlign = "left", _ctx.fillText(_mid, _cMid + 14, _y + _topRowH / 2 + 1)), _val !== "" && _val !== null && _val !== void 0 && (_ctx.font = (italicVal ? "italic " : "") + (boldVal ? "700" : "400") + " 20.5px " + _SF, alignVal === "center" ? (_ctx.textAlign = "center", _ctx.fillText(String(_val), (_cVal + _cEnd) / 2, _y + _topRowH / 2 + 1, _cEnd - _cVal - 16)) : (_ctx.textAlign = "right", _ctx.fillText(String(_val), _cEnd - 14, _y + _topRowH / 2 + 1, _cEnd - _cVal - 24))), _vSeg(_cLbl, _y, _y + _topRowH), _vSeg(_cVal, _y, _y + _topRowH), _y += _topRowH, _hLine(_y);
  };
  if (_drawSec("A", "THÔNG TIN KHÁCH HÀNG"), _drawTopRow("1", "Khách hàng", "", _custName, { yel: !0, boldVal: !0, alignVal: "center" }), _drawTopRow("2", "Ngày cọc dự kiến", "", _depDate, { yel: !0, boldVal: !0, alignVal: "center" }), _drawTopRow("3", "Đại lý", "", _agentName, { yel: !0, boldVal: !0, alignVal: "center" }), _drawSec("B", "THÔNG TIN SẢN PHẨM"), _drawTopRow("1", "Mã căn hộ", "", _dispCode, { yel: !0, boldVal: !0, alignVal: "center" }), _drawTopRow("2", "Diện tích tim tường", "m2", _fmtArea(_info?.nfa), { yel: !0, alignVal: "center" }), _drawTopRow("3", "Diện tích thông thủy", "m2", _fmtArea(_info?.nsa), { yel: !0, alignVal: "center" }), _drawTopRow("4", "Tổng giá bán (chưa bao gồm chiết khấu, thuế GTGT và KPBT)", "VND", _fmtN(_ptg.rawBase), { yel: !0, boldVal: !0, alignVal: "right" }), _isMonrei || (_drawTopRow("5", "Tiêu chuẩn bàn giao", "", _handoverLabel, { yel: !0, boldVal: !0, alignVal: "center" }), _drawTopRow("6", "Tổng giá bán sau khi chọn tiêu chuẩn bàn giao", "VND", _fmtN(_ptg.afterHandover || _ptg.rawBase), { yel: !0, boldVal: !0, alignVal: "right" })), _drawSec("C", "CHÍNH SÁCH BÁN HÀNG - CHIẾT KHẤU ƯU ĐÃI"), _isMonrei)
    for (const _mc of _monreiC)
      _drawTopRow(_mc.stt, _mc.name, _mc.mid, _mc.val, { italicLbl: !0, boldVal: !0, italicVal: !0, alignVal: "right" });
  else {
    _drawTopRow("1", "Chiết khấu áp dụng theo CSBH (trừ vào giá trước VAT và KPBT)", "", "", { italicLbl: !0 });
    for (const _dl of _discLines)
      _ctx.fillStyle = _BLK, _ctx.textBaseline = "middle", _ctx.font = "italic 400 20px " + _SF, _ctx.textAlign = "right", _ctx.fillText(_dl.name, _cMid - 20, _y + _topRowH / 2 + 1, _cMid - _cLbl - 30), _ctx.textAlign = "left", _ctx.fillText(_dl.pct, _cMid + 14, _y + _topRowH / 2 + 1), _ctx.textAlign = "right", _ctx.fillText(_fmtN(_dl.amt), _cEnd - 14, _y + _topRowH / 2 + 1), _vSeg(_cLbl, _y, _y + _topRowH), _vSeg(_cVal, _y, _y + _topRowH), _y += _topRowH, _hLine(_y);
  }
  _drawSec("D", "GIÁ CĂN HỘ SAU CHIẾT KHẤU"), _drawTopRow("", "Tổng giá bán chưa bao gồm thuế GTGT và KPBT", "", _fmtN(_ptg.priceEx), { boldVal: !0 }), _drawTopRow("", "- Thuế GTGT (tạm tính)", "", _fmtN(_ptg.vat), { italicLbl: !0, italicVal: !0 }), _drawTopRow("", "- KPBT", "", _fmtN(_ptg.kpbt), { italicLbl: !0, italicVal: !0 }), _drawTopRow("", "Tổng giá bán bao gồm thuế GTGT", "", _fmtN(_ptg.priceIncVat), { boldVal: !0 }), _drawTopRow("", "Tổng giá bán bao gồm thuế GTGT và KPBT", "", _fmtN(_ptg.priceTotal), { boldVal: !0 }), _ctx.strokeStyle = _BLK, _ctx.lineWidth = 2.4, _ctx.strokeRect(32, _topY0, 1536, _y - _topY0), _y += 20;
  const _eY0 = _y;
  if (_isDualLoan) {
    const _x7 = _cEnd;
    _ctx.fillStyle = _GOLD, _ctx.fillRect(32, _y, 1536, 40), _ctx.fillStyle = _BLK, _ctx.font = "700 20px " + _SF, _ctx.textBaseline = "middle", _ctx.textAlign = "center", _ctx.fillText("E", 134 / 2, _y + 20), _ctx.textAlign = "left", _ctx.fillText(_eTitle, 112, _y + 20, 790), _ctx.textAlign = "center", _ctx.fillText("KHÁCH HÀNG", 2144 / 2, _y + 20), _ctx.fillText("NGÂN HÀNG", (1236 + _x7) / 2, _y + 20), _y += 40, _hLine(_y), _ctx.fillStyle = _GOLD, _ctx.fillRect(32, _y, 1536, 44), _ctx.fillStyle = _BLK, _ctx.font = "700 18.5px " + _SF, _ctx.textAlign = "center", _ctx.textBaseline = "middle", _ctx.fillText("STT", 134 / 2, _y + 22), _ctx.fillText("Tiến độ thanh toán", 818 / 2, _y + 22), _ctx.font = "700 17px " + _SF, _ctx.fillText("Ngày thanh toán", 1624 / 2, _y + 13), _ctx.fillText("(dự kiến)", 1624 / 2, _y + 32), _ctx.font = "700 18px " + _SF, _ctx.fillText("Tỷ lệ", 1912 / 2, _y + 22), _ctx.fillText("Số tiền (dự kiến)", 2240 / 2, _y + 22), _ctx.fillText("Tỷ lệ", 2568 / 2, _y + 22), _ctx.fillText("Số tiền (dự kiến)", (1332 + _x7) / 2, _y + 22), _y += 44, _hLine(_y);
    let _sumKh = 0, _sumNh = 0;
    _eRows.forEach((_r, _idx) => {
      const _rh = _eRowHeights[_idx];
      _sumKh += _r.khAmt, _sumNh += _r.nhAmt, _ctx.fillStyle = _BLK, _ctx.textBaseline = "middle", _ctx.font = _eFont, _ctx.textAlign = "center", _ctx.fillText(_r.stt, 134 / 2, _y + _rh / 2), _ctx.textAlign = "left";
      const _ty0 = _y + (_rh - _r._lines.length * _lineH) / 2 + _lineH / 2;
      _r._lines.forEach((_ln, _li) => _ctx.fillText(_ln, 112, _ty0 + _li * _lineH)), _ctx.textAlign = "center", _ctx.fillText(_r.date, 1624 / 2, _y + _rh / 2, 182), _ctx.fillText(_r.khPct || "", 1912 / 2, _y + _rh / 2), _ctx.textAlign = "right", _ctx.fillText(_r.khAmt > 0 ? _fmtN(_r.khAmt) : "—", 1224, _y + _rh / 2), _ctx.textAlign = "center", _ctx.fillText(_r.nhPct || "", 2568 / 2, _y + _rh / 2), _ctx.textAlign = "right", _ctx.fillText(_r.nhAmt > 0 ? _fmtN(_r.nhAmt) : "—", _x7 - 12, _y + _rh / 2), _y += _rh, _hLine(_y);
    });
    const _khTotPct = _pid === "bomtan63" ? "55%" : _pid === "htls75" ? "25%" : "30%", _nhTotPct = _pid === "bomtan63" ? "45%" : _pid === "htls75" ? "75%" : "70%";
    _ctx.fillStyle = _GOLD, _ctx.fillRect(32, _y, 1536, _eFootH), _ctx.fillStyle = _BLK, _ctx.font = "700 20px " + _SF, _ctx.textBaseline = "middle", _ctx.textAlign = "center", _ctx.fillText("TỔNG CỘNG (100%: " + _fmtN(_sumKh + _sumNh) + "đ)", 940 / 2, _y + _eFootH / 2 + 1), _ctx.fillText(_khTotPct, 1912 / 2, _y + _eFootH / 2 + 1), _ctx.textAlign = "right", _ctx.fillText(_fmtN(_sumKh), 1224, _y + _eFootH / 2 + 1), _ctx.textAlign = "center", _ctx.fillText(_nhTotPct, 2568 / 2, _y + _eFootH / 2 + 1), _ctx.textAlign = "right", _ctx.fillText(_fmtN(_sumNh), _x7 - 12, _y + _eFootH / 2 + 1), _y += _eFootH, _ctx.strokeStyle = _GRID, _ctx.lineWidth = 1, [[102, _eY0, _y - _eFootH], [716, _eY0 + 40, _y - _eFootH], [908, _eY0, _y], [1004, _eY0 + 40, _y], [1236, _eY0, _y], [1332, _eY0 + 40, _y]].forEach(([_vx, _ya, _yb]) => {
      _ctx.beginPath(), _ctx.moveTo(_vx, _ya), _ctx.lineTo(_vx, _yb), _ctx.stroke();
    }), _ctx.strokeStyle = _BLK, _ctx.lineWidth = 2.4, _ctx.strokeRect(32, _eY0, 1536, _y - _eY0);
  } else {
    const _x5 = _cEnd;
    _ctx.fillStyle = _GOLD, _ctx.fillRect(32, _y, 1536, 38), _ctx.fillStyle = _BLK, _ctx.font = "700 20.5px " + _SF, _ctx.textBaseline = "middle", _ctx.textAlign = "center", _ctx.fillText("E", 140 / 2, _y + 19), _ctx.textAlign = "left", _ctx.fillText(_eTitle, 120, _y + 19, 1440), _y += 38, _hLine(_y), _ctx.fillStyle = _GOLD, _ctx.fillRect(32, _y, 1536, 42), _ctx.fillStyle = _BLK, _ctx.font = "700 19px " + _SF, _ctx.textAlign = "center", _ctx.textBaseline = "middle", _ctx.fillText("STT", 140 / 2, _y + 21), _ctx.fillText("Tiến độ thanh toán", 1e3 / 2, _y + 21), _ctx.fillText("Ngày thanh toán (dự kiến)", 2034 / 2, _y + 21, 238), _ctx.fillText(_isKyQuy ? "Tỷ lệ lũy tiến" : "Tỷ lệ", 2434 / 2, _y + 21, 142), _ctx.fillText("Số tiền (dự kiến)", (1292 + _x5) / 2, _y + 21), _y += 42, _hLine(_y);
    let _sumAmt = 0;
    _eRows.forEach((_r, _idx) => {
      const _rh = _eRowHeights[_idx];
      _sumAmt += _r.amt, _ctx.fillStyle = _BLK, _ctx.textBaseline = "middle", _ctx.font = _eFont, _ctx.textAlign = "center", _ctx.fillText(_r.stt, 140 / 2, _y + _rh / 2), _ctx.textAlign = "left";
      const _ty0 = _y + (_rh - _r._lines.length * _lineH) / 2 + _lineH / 2;
      _r._lines.forEach((_ln, _li) => _ctx.fillText(_ln, 120, _ty0 + _li * _lineH)), _ctx.textAlign = "center", _ctx.fillText(_r.date, 2034 / 2, _y + _rh / 2, 238), _ctx.fillText(_r.pct, 2434 / 2, _y + _rh / 2), _ctx.textAlign = "right", _ctx.fillText(_fmtN(_r.amt), _x5 - 14, _y + _rh / 2), _y += _rh, _hLine(_y);
    }), _ctx.fillStyle = _GOLD, _ctx.fillRect(32, _y, 1536, _eFootH), _ctx.fillStyle = _BLK, _ctx.font = "700 21px " + _SF, _ctx.textBaseline = "middle", _ctx.textAlign = "center", _ctx.fillText("TỔNG CỘNG", 1174 / 2, _y + _eFootH / 2 + 1), _ctx.fillText(_isKyQuy ? "15%" : "100%", 2434 / 2, _y + _eFootH / 2 + 1), _ctx.textAlign = "right", _ctx.fillText(_fmtN(_sumAmt), _x5 - 14, _y + _eFootH / 2 + 1), _y += _eFootH, _ctx.strokeStyle = _GRID, _ctx.lineWidth = 1, [[108, _eY0, _y - _eFootH], [892, _eY0 + 38, _y - _eFootH], [1142, _eY0 + 38, _y], [1292, _eY0 + 38, _y]].forEach(([_vx, _ya, _yb]) => {
      _ctx.beginPath(), _ctx.moveTo(_vx, _ya), _ctx.lineTo(_vx, _yb), _ctx.stroke();
    }), _ctx.strokeStyle = _BLK, _ctx.lineWidth = 2.4, _ctx.strokeRect(32, _eY0, 1536, _y - _eY0);
  }
  return _noteLines.length && (_y += 16, _ctx.fillStyle = "#222222", _ctx.font = "italic 400 18.5px " + _SF, _ctx.textAlign = "left", _ctx.textBaseline = "top", _noteLines.forEach((_ln, _li) => _ctx.fillText(_ln, 36, _y + _li * 24))), _cv;
}
function tn({ slug: _0x38304f, data: _0xa5a19d, info: _0x1b0b16, ptg: _0x2fc6bc, hotlineDisplay: _0x5bc193 = "Tham khảo 3D", brandFooter: _0xc96644 = null }) {
  if (fe(_0x38304f) === "qtopia" || fe(_0x38304f) === "monrei" || _0x2fc6bc && _0x2fc6bc.schema && (_0x2fc6bc.schema.key === "qtopia" || _0x2fc6bc.schema.key === "monrei"))
    return qtRenderExcelQuoteCanvas({ slug: _0x38304f, data: _0xa5a19d, info: _0x1b0b16, ptg: _0x2fc6bc, customerName: document.querySelector("#qt3d-ptg-cust")?.value?.trim() || "", agentName: document.querySelector("#qt3d-ptg-agent")?.value?.trim() || "" });
  const _0x672a0 = a0_0x5df3f;
  let _0x3c7f89 = document.createElement("canvas");
  _0x3c7f89.width = 2560, _0x3c7f89.height = 1440;
  let _0x189164 = _0x3c7f89.getContext("2d"), _0x37f397 = _0x2fc6bc.schema, _0xef0cf4 = (_0x1c8265, _0x2af814, _0x314e31, _0x5ab456, _0x2c0c39) => {
    const _0x14e460 = _0x672a0;
    let _0x5748a4 = Math.min(_0x2c0c39, _0x314e31 * 0.5, _0x5ab456 * 0.5);
    _0x189164.beginPath(), _0x189164.moveTo(_0x1c8265 + _0x5748a4, _0x2af814), _0x189164.arcTo(_0x1c8265 + _0x314e31, _0x2af814, _0x1c8265 + _0x314e31, _0x2af814 + _0x5ab456, _0x5748a4), _0x189164.arcTo(_0x1c8265 + _0x314e31, _0x2af814 + _0x5ab456, _0x1c8265, _0x2af814 + _0x5ab456, _0x5748a4), _0x189164.arcTo(_0x1c8265, _0x2af814 + _0x5ab456, _0x1c8265, _0x2af814, _0x5748a4), _0x189164.arcTo(_0x1c8265, _0x2af814, _0x1c8265 + _0x314e31, _0x2af814, _0x5748a4), _0x189164.closePath();
  };
  _0x189164.fillStyle = "#f5f7fa", _0x189164.fillRect(0, 0, 2560, 1440), _0x189164.fillStyle = _0x37f397.headerBg, _0x189164.fillRect(0, 0, 2560, 136), _0x189164.fillStyle = _0x37f397.accentGold, _0x189164.fillRect(0, 136, 2560, 7), _0x189164.fillStyle = "#ffffff", _0x189164.font = '900 44px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText("PHIẾU TÍNH GIÁ CHI TIẾT · ".concat((_0xa5a19d?.name || _0x37f397.name).toUpperCase()), 56, 68), _0x189164.fillStyle = "#d7e6dc", _0x189164.font = '600 23px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText("".concat(_0x37f397.policyLabel, " · ").concat(_0x2fc6bc.plan.label), 56, 108);
  let _0x3010a6 = "MÃ CĂN: ".concat(_0x1b0b16.dispCode);
  _0x189164.font = '800 30px "Be Vietnam Pro", system-ui, sans-serif';
  let _0x19fbb8 = Math.max(290, _0x189164.measureText(_0x3010a6).width + 64);
  _0xef0cf4(2504 - _0x19fbb8, 32, _0x19fbb8, 72, 36), _0x189164.fillStyle = "rgba(0,0,0,0.24)", _0x189164.fill(), _0x189164.strokeStyle = _0x37f397.accentGold, _0x189164.lineWidth = 3, _0x189164.stroke(), _0x189164.fillStyle = "#f6d88a", _0x189164.textAlign = "center", _0x189164.textBaseline = "middle", _0x189164.fillText(_0x3010a6, 2504 - _0x19fbb8 * 0.5, 69), _0x189164.textAlign = "left", _0x189164.textBaseline = "alphabetic";
  let _0x19efdd = 56, _0x4b4060 = 180, _0xa85fcb = 1080, _0x23a77f = 1152;
  _0xef0cf4(_0x19efdd, _0x4b4060, _0xa85fcb, _0x23a77f, 24), _0x189164.fillStyle = "#ffffff", _0x189164.fill(), _0x189164.strokeStyle = "#e2e8f0", _0x189164.lineWidth = 2, _0x189164.stroke(), _0xef0cf4(_0x19efdd + 28, _0x4b4060 + 28, _0xa85fcb - 56, 114, 18), _0x189164.fillStyle = "#f8fafc", _0x189164.fill(), _0x189164.strokeStyle = "#cbd5e1", _0x189164.stroke(), _0x189164.fillStyle = "#0f172a", _0x189164.font = '800 28px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText("".concat(_0x1b0b16.dispCode, " — ").concat(_0x1b0b16.type), _0x19efdd + 52, _0x4b4060 + 74), _0x189164.fillStyle = "#475569", _0x189164.font = '600 22px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText("Tim tường: ".concat(_0x1b0b16.nfa, "  ·  Thông thủy: ").concat(_0x1b0b16.nsa, "  ·  Ban công: ").concat(_0x1b0b16.balcDir), _0x19efdd + 52, _0x4b4060 + 116);
  let _0x242625 = _0x4b4060 + 198, _0x82c650 = (_0x40e41e, _0x3b5c25, _0x157fc0 = !1, _0x1942f8 = "#1e293b", _0x33ab1b = null) => {
    const _0x2e86e4 = _0x672a0;
    _0x33ab1b && (_0xef0cf4(_0x19efdd + 28, _0x242625 - 40, _0xa85fcb - 56, 62, 14), _0x189164.fillStyle = _0x33ab1b, _0x189164.fill()), _0x189164.fillStyle = _0x1942f8, _0x189164.font = "".concat(_0x157fc0 ? "800" : "600", " ").concat(_0x157fc0 ? 25 : 22, 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x189164.textAlign = "left", _0x189164.fillText(_0x40e41e, _0x19efdd + 48, _0x242625), _0x189164.textAlign = "right", _0x189164.fillText(_0x3b5c25, _0x19efdd + _0xa85fcb - 48, _0x242625), _0x189164.textAlign = "left", _0x242625 += _0x157fc0 ? 68 : 54;
  };
  _0x82c650("Giá bán gốc (chưa CK, VAT, KPBT)", Ct(_0x2fc6bc.rawBase), !0, "#0f172a");
  for (let _0x49086e of _0x2fc6bc.lines) _0x82c650(_0x49086e.label, (_0x49086e.amount >= 0 ? "+" : "") + Ct(_0x49086e.amount), !1, _0x49086e.amount < 0 ? "#15803d" : "#b45309");
  _0x189164.strokeStyle = "#e2e8f0", _0x189164.lineWidth = 2, _0x189164.beginPath(), _0x189164.moveTo(_0x19efdd + 40, _0x242625 - 26), _0x189164.lineTo(_0x19efdd + _0xa85fcb - 40, _0x242625 - 26), _0x189164.stroke(), _0x242625 += 16, _0x82c650("Giá sau chiết khấu (chưa VAT & KPBT)", Ct(_0x2fc6bc.priceEx), !0, "#0f172a"), _0x82c650("Thuế GTGT 10% (đã trừ QSDĐ ".concat(Ct(_0x2fc6bc.qsdDeduct), ")"), Ct(_0x2fc6bc.vat), !1, "#475569"), _0x82c650("Kinh phí bảo trì (KPBT 2%)", Ct(_0x2fc6bc.kpbt), !1, "#475569"), _0x242625 += 10, _0x82c650("TỔNG GIÁ BÁN GỒM VAT", Ct(_0x2fc6bc.priceIncVat), !0, "#1e3a8a", "#eff6ff"), _0x242625 += 10, _0xef0cf4(_0x19efdd + 28, _0x242625 - 34, _0xa85fcb - 56, 134, 22), _0x189164.fillStyle = "#cf323b", _0x189164.fill(), _0x189164.fillStyle = "#ffd6d8", _0x189164.font = '700 23px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText("TỔNG TRỌN GÓI (ĐÃ GỒM VAT & KPBT 2%)", _0x19efdd + 56, _0x242625 + 10), _0x189164.fillStyle = "#ffffff", _0x189164.font = '900 48px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText(Ct(_0x2fc6bc.priceTotal), _0x19efdd + 56, _0x242625 + 74), _0x242625 += 130, _0xef0cf4(_0x19efdd + 28, _0x4b4060 + _0x23a77f - 178, _0xa85fcb - 56, 148, 20), _0x189164.fillStyle = "#fdf1ce", _0x189164.fill(), _0x189164.strokeStyle = "#e4b64d", _0x189164.lineWidth = 3, _0x189164.stroke(), _0x189164.fillStyle = "#7c4a03", _0x189164.font = '800 24px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText("💰 Vốn tự có ký HĐMB (".concat(Math.round((_0x2fc6bc.plan.khInitPct || 0.1) * 100), "%): ").concat(Ct(_0x2fc6bc.initEquity)), _0x19efdd + 52, _0x4b4060 + _0x23a77f - 122), _0x189164.font = '700 21px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText(_0x2fc6bc.giftNote, _0x19efdd + 52, _0x4b4060 + _0x23a77f - 68);
  let _0x3864c8 = 1172, _0x4c1ed0 = 180, _0x3204b9 = 1332, _0xb32538 = 1152;
  _0xef0cf4(_0x3864c8, _0x4c1ed0, _0x3204b9, _0xb32538, 24), _0x189164.fillStyle = "#ffffff", _0x189164.fill(), _0x189164.strokeStyle = "#e2e8f0", _0x189164.lineWidth = 2, _0x189164.stroke(), _0x189164.fillStyle = "#0f172a", _0x189164.font = '900 30px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText("LỊCH THANH TOÁN DỰ KIẾN CHI TIẾT", _0x3864c8 + 36, _0x4c1ed0 + 62);
  let _0x4d4ae7 = _0x4c1ed0 + 96;
  _0xef0cf4(_0x3864c8 + 28, _0x4d4ae7, _0x3204b9 - 56, 58, 12), _0x189164.fillStyle = _0x37f397.headerBg, _0x189164.fill(), _0x189164.fillStyle = "#ffffff", _0x189164.font = '700 20px "Be Vietnam Pro", system-ui, sans-serif';
  let _0x51e4ea = _0x2fc6bc.plan.isLoan, _0x7f7a4a = _0x3864c8 + 44, _0x10b2bf = _0x3864c8 + 110, _0xa96b18 = _0x3864c8 + (_0x51e4ea ? 560 : 660), _0x3ae1af = _0x3864c8 + (_0x51e4ea ? 720 : 845), _0xd91cf2 = _0x3864c8 + (_0x51e4ea ? 1088 : _0x3204b9 - 44), _0x8e0ae4 = _0x3864c8 + _0x3204b9 - 44;
  _0x189164.fillText("Đợt", _0x7f7a4a, _0x4d4ae7 + 37), _0x189164.fillText("Nội dung thanh toán", _0x10b2bf, _0x4d4ae7 + 37), _0x189164.fillText("Ngày dự kiến", _0xa96b18, _0x4d4ae7 + 37), _0x189164.fillText("Tỷ lệ", _0x3ae1af, _0x4d4ae7 + 37), _0x189164.textAlign = "right", _0x189164.fillText(_0x51e4ea ? "KH đóng" : "Số tiền dự kiến", _0xd91cf2, _0x4d4ae7 + 37), _0x51e4ea && _0x189164.fillText("NH giải ngân", _0x8e0ae4, _0x4d4ae7 + 37), _0x189164.textAlign = "left";
  let _0x4b9ab4 = _0x4d4ae7 + 84, _0xe09540 = Math.min(82, Math.floor((_0xb32538 - 220) / Math.max(4, (_0x2fc6bc.compactRows || _0x2fc6bc.rows).length + 1)));
  (_0x2fc6bc.compactRows || _0x2fc6bc.rows).forEach((_0x386b25, _0x3355ab) => {
    const _0x1e16ac = _0x672a0;
    _0x3355ab % 2 === 1 && (_0x189164.fillStyle = "#f8fafc", _0x189164.fillRect(_0x3864c8 + 28, _0x4b9ab4 - 34, _0x3204b9 - 56, _0xe09540)), _0x189164.fillStyle = "#0f172a", _0x189164.font = '700 20px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText(_0x386b25.stt, _0x7f7a4a, _0x4b9ab4, 58), _0x189164.font = '600 19.5px "Be Vietnam Pro", system-ui, sans-serif';
    let _0x307efd = _0xa96b18 - _0x10b2bf - 18, _0x289f62 = _0x386b25.name.length > 40 ? _0x386b25.name.slice(0, 39) + "…" : _0x386b25.name;
    _0x189164.fillText(_0x289f62, _0x10b2bf, _0x4b9ab4, _0x307efd), _0x189164.fillStyle = "#475569", _0x189164.fillText(_0x386b25.date, _0xa96b18, _0x4b9ab4, _0x3ae1af - _0xa96b18 - 14), _0x189164.fillStyle = "#1d4ed8", _0x189164.font = '700 19px "Be Vietnam Pro", system-ui, sans-serif';
    let _0x1f7a68 = String(_0x386b25.pct || "").replace(/\s*KH\s*\+\s*/i, "+").replace(/\s*NH/i, " NH"), _0x2207d6 = _0x51e4ea ? 162 : 185;
    _0x189164.fillText(_0x1f7a68, _0x3ae1af, _0x4b9ab4, _0x2207d6), _0x189164.textAlign = "right", _0x189164.font = '700 19.5px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillStyle = "#0f172a", _0x189164.fillText(_0x386b25.kh > 0 ? Ct(_0x386b25.kh) : "—", _0xd91cf2, _0x4b9ab4, 200), _0x51e4ea && (_0x189164.fillStyle = "#15803d", _0x189164.fillText(_0x386b25.bank > 0 ? Ct(_0x386b25.bank) : "—", _0x8e0ae4, _0x4b9ab4, 200)), _0x189164.textAlign = "left", _0x4b9ab4 += _0xe09540;
  }), _0xef0cf4(_0x3864c8 + 28, _0x4c1ed0 + _0xb32538 - 96, _0x3204b9 - 56, 66, 14), _0x189164.fillStyle = "#eff6ff", _0x189164.fill(), _0x189164.fillStyle = "#0f172a", _0x189164.font = '800 23px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText("TỔNG CỘNG (100% + VAT + KPBT 2%)", _0x3864c8 + 48, _0x4c1ed0 + _0xb32538 - 55), _0x189164.textAlign = "right", _0x189164.fillStyle = "#cf323b", _0x189164.font = '900 28px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillText(Ct(_0x2fc6bc.priceTotal), _0x3864c8 + _0x3204b9 - 48, _0x4c1ed0 + _0xb32538 - 55), _0x189164.textAlign = "left", _0x189164.fillStyle = "#ffffff", _0x189164.fillRect(0, 1368, 2560, 72), _0x189164.fillStyle = "#e2e8f0", _0x189164.fillRect(0, 1368, 2560, 2), _0x189164.font = '800 27px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillStyle = "#c82832", _0x189164.textBaseline = "middle";
  let _0xfd66df = _0xc96644 !== null ? _0xc96644 : "Sa bàn 3D & bảng tính tham khảo · ".concat(_0x5bc193);
  return _0x189164.fillText(_0xfd66df, 56, 1405), _0x189164.textAlign = "right", _0x189164.font = 'italic 500 18px "Be Vietnam Pro", system-ui, sans-serif', _0x189164.fillStyle = "#64748b", _0x189164.fillText("Số liệu tính theo công thức Phiếu Tính Giá CĐT mang tính tham khảo. Thông tin chính thức theo HĐMB.", 2504, 1405), _0x3c7f89;
}
var Zo = { alora: { cdtUrl: "", exclUrl: "" }, monrei: { cdtUrl: "", exclUrl: "" }, lusso: { cdtUrl: "", exclUrl: "" }, qtopia: { cdtUrl: "", exclUrl: "" } };
function Zn(_0x3aaef2) {
  const _0x5220a2 = a0_0x5df3f;
  return "qt3d_inv_urls_v1_".concat(_0x3aaef2);
}
function xn(_0x5e9286) {
  const _0x391032 = a0_0x5df3f;
  let _0x2d4e27 = fe(_0x5e9286), _0x5a0684 = Zo[_0x2d4e27] || { cdtUrl: "", exclUrl: "" };
  try {
    let _0x509789 = JSON.parse(localStorage.getItem(Zn(_0x2d4e27)) || "null");
    if (_0x509789 && typeof _0x509789 == "object") {
      let _vU = typeof _0x509789.exclUrl == "string" ? _0x509789.exclUrl : _0x5a0684.exclUrl;
      return _0x2d4e27 === "monrei" && _vU.includes("1w0r4TfPBa2QWF2sTIJR2fol1zol-DsnR") && (_vU = ""), { cdtUrl: typeof _0x509789.cdtUrl == "string" ? _0x509789.cdtUrl : _0x5a0684.cdtUrl, exclUrl: _vU };
    }
  } catch {
  }
  return { ..._0x5a0684 };
}
function Qn(_0x4309f7, _0x4af56b) {
  const _0xf21386 = a0_0x5df3f;
  let _0xa9ec36 = fe(_0x4309f7);
  try {
    localStorage.setItem(Zn(_0xa9ec36), JSON.stringify({ cdtUrl: String(_0x4af56b.cdtUrl || "").trim(), exclUrl: String(_0x4af56b.exclUrl || "").trim() }));
  } catch {
  }
}
function Xn(_0x2c3261) {
  const _0x2da4d1 = a0_0x5df3f;
  let _0xf8524e = String(_0x2c3261 || "").trim();
  if (!_0xf8524e) return "";
  let _0x1ba82f = _0xf8524e.match(/\/spreadsheets\/d\/([A-Za-z0-9_-]+)/);
  if (!_0x1ba82f) return _0xf8524e;
  let _0x1c7e21 = _0x1ba82f[1], _0x15aef0 = _0xf8524e.match(/[?&#]gid=(\d+)/), _0x14f479 = _0x15aef0 ? "&gid=".concat(_0x15aef0[1]) : "";
  return "https://docs.google.com/spreadsheets/d/".concat(_0x1c7e21, "/gviz/tq?tqx=out:csv").concat(_0x14f479);
}
function Qo(_0x26787f) {
  const _0xc7c7c5 = a0_0x5df3f;
  let _0x14068a = [], _0x331cd0 = [], _0x15ab02 = "", _0x46d67 = !1;
  for (let _0x864a74 = 0; _0x864a74 < _0x26787f.length; _0x864a74++) {
    let _0x44013b = _0x26787f[_0x864a74];
    if (_0x46d67) _0x44013b === '"' ? _0x26787f[_0x864a74 + 1] === '"' ? (_0x15ab02 += '"', _0x864a74++) : _0x46d67 = !1 : _0x15ab02 += _0x44013b;
    else if (_0x44013b === '"') _0x46d67 = !0;
    else if (_0x44013b === ",") _0x331cd0.push(_0x15ab02), _0x15ab02 = "";
    else {
      if (_0x44013b === "\r") continue;
      _0x44013b === `
` ? (_0x331cd0.push(_0x15ab02), _0x331cd0.some((_0x4a27ef) => _0x4a27ef.trim() !== "") && _0x14068a.push(_0x331cd0), _0x331cd0 = [], _0x15ab02 = "") : _0x15ab02 += _0x44013b;
    }
  }
  return (_0x15ab02.length || _0x331cd0.length) && (_0x331cd0.push(_0x15ab02), _0x331cd0.some((_0x4cc128) => _0x4cc128.trim() !== "") && _0x14068a.push(_0x331cd0)), _0x14068a;
}
function Me(_0x230e3d) {
  const _0x57978d = a0_0x5df3f;
  return String(_0x230e3d || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/\s+/g, " ").trim();
}
function Ae(_0x4f27ca) {
  const _0x1a2b74 = a0_0x5df3f;
  let _0xbaf580 = String(_0x4f27ca || "").trim();
  if (!_0xbaf580 || /check|lien he|lock|ban/i.test(Me(_0xbaf580))) return 0;
  let _0xb4f6ed = _0xbaf580.replace(/[^\d]/g, "");
  if (!_0xb4f6ed) return 0;
  let _0x222978 = Number(_0xb4f6ed);
  return _0x222978 >= 5e8 ? _0x222978 : 0;
}
function Jo(_0x5324a1, _0xd6a181 = "", _0x330b63 = "", _0x56aaba = "") {
  const _0x1992c9 = a0_0x5df3f;
  let _0x275452 = String(_0x5324a1 || "").trim().toUpperCase(), _0x1537d7 = _0x275452.split(/[.\-/\s]+/).filter(Boolean), _0x21d0b2 = String(_0xd6a181 || "").trim().toUpperCase(), _0x14c68e = String(_0x330b63 || "").trim(), _0x353981 = String(_0x56aaba || "").trim(), _0x3d5d70 = _0x275452.match(/^([A-Z0-9]+(?:-[A-Z0-9]+)?)[.\s/]+(\d+[A-Z]?)[.\s/]+(\d+[A-Z]?)$/);
  _0x3d5d70 ? (_0x21d0b2 = _0x21d0b2 || _0x3d5d70[1], _0x14c68e = _0x14c68e || _0x3d5d70[2], _0x353981 = _0x353981 || _0x3d5d70[3]) : _0x1537d7.length >= 3 && (_0x21d0b2 = _0x21d0b2 || _0x1537d7[0], _0x14c68e = _0x14c68e || _0x1537d7[1], _0x353981 = _0x353981 || _0x1537d7[2]);
  let _0x1b6e2f = parseInt(_0x14c68e.replace(/[^\d]/g, ""), 10) || 0, _0x2b0178 = _0x353981.replace(/[^\d]/g, "") ? String(parseInt(_0x353981.replace(/[^\d]/g, ""), 10)).padStart(2, "0") : _0x353981;
  return { code: _0x275452, towerRaw: _0x21d0b2, floorNum: _0x1b6e2f, floorRaw: _0x14c68e, unitCode: _0x2b0178 };
}
function ta(_0x1c6464, _0x3e3943, _0x46fa7a = []) {
  const _0x4527a0 = a0_0x5df3f;
  if (!_0x46fa7a.length) return -1;
  let _0x1ffc46 = String(_0x3e3943 || "").toUpperCase().trim();
  if (_0x1c6464 === "alora") return 0;
  let _0x357cdf = _0x46fa7a.findIndex((_0x2c0cc6) => String(_0x2c0cc6.id || "").toUpperCase() === _0x1ffc46);
  if (_0x357cdf >= 0) return _0x357cdf;
  let _0x441d15 = _0x1ffc46.split("-")[0];
  return _0x357cdf = _0x46fa7a.findIndex((_0x4125cd) => String(_0x4125cd.id || "").toUpperCase() === _0x441d15), _0x357cdf >= 0 || (_0x357cdf = _0x46fa7a.findIndex((_0x4a3c6e) => String(_0x4a3c6e.shortName || "").toUpperCase().includes(_0x441d15))), _0x357cdf;
}
function Jn(_0xf100f0) {
  const _0x2ba985 = a0_0x5df3f;
  let _0x85dcfd = Me(_0xf100f0);
  return _0x85dcfd.includes("studio") || _0x85dcfd.includes("mio") || _0x85dcfd.includes("office") ? "studio" : _0x85dcfd.includes("3pn") || _0x85dcfd.includes("3 pn") || _0x85dcfd.includes("rico") || _0x85dcfd.includes("penthouse") || _0x85dcfd.includes("sky") || _0x85dcfd.includes("4pn") ? "3pn" : _0x85dcfd.includes("2pn") || _0x85dcfd.includes("2 pn") || _0x85dcfd.includes("nido") || _0x85dcfd.includes("amo") ? "2pn" : _0x85dcfd.includes("1pn") || _0x85dcfd.includes("1 pn") ? "1pn" : "other";
}
function Yn(_0x4cbcfd, _0x23a02f, _0x15b740, _0x20a960) {
  const _0x5a5e57 = a0_0x5df3f;
  let _0x3bf874 = Qo(_0x4cbcfd);
  if (_0x3bf874.length < 2) return [];
  let _0x1c8269 = 0;
  for (let _0x20e900 = 0; _0x20e900 < Math.min(5, _0x3bf874.length); _0x20e900++) {
    let _0x2fb109 = _0x3bf874[_0x20e900].map(Me).join(" | ");
    if (_0x2fb109.includes("ma can") || _0x2fb109.includes("toa") && _0x2fb109.includes("tang")) {
      _0x1c8269 = _0x20e900;
      break;
    }
  }
  let _0x3d59db = _0x3bf874[_0x1c8269].map(Me), _0x7861c1 = (_0x1dda2d) => {
    const _0x4da4ef = _0x5a5e57;
    for (let _0x5dc3ef of _0x1dda2d) {
      let _0x439aeb = _0x3d59db.findIndex((_0x466a37) => _0x5dc3ef(_0x466a37));
      if (_0x439aeb >= 0) return _0x439aeb;
    }
    return -1;
  }, _0x376088 = _0x7861c1([(_0x2e8016) => _0x2e8016 === "toa" || _0x2e8016.endsWith(" toa")]), _0x3c2013 = _0x7861c1([(_0x235196) => _0x235196 === "tang"]), _0x179967 = _0x7861c1([(_0x299b3b) => _0x299b3b === "can" || _0x299b3b === "so can"]), _0x39fdae = _0x7861c1([(_0x89b244) => _0x89b244.includes("ma can")]), _0x27d75e = _0x7861c1([(_0x271dd8) => _0x271dd8.includes("tim tuong")]), _0x4c0c69 = _0x7861c1([(_0x59e97a) => _0x59e97a.includes("thong thuy")]), _0x1cb4a4 = _0x7861c1([(_0x8f4ce) => _0x8f4ce.includes("loai can") || _0x8f4ce.includes("loai san pham")]), _0xe43b6 = _0x7861c1([(_0x2ce612) => _0x2ce612.includes("ban giao")]), _0x23b14b = _0x7861c1([(_0x475d2a) => (_0x475d2a.includes("chuan") || _0x475d2a.includes("18t") || _0x475d2a.includes("18 thang")) && !_0x475d2a.includes("stacking")]), _0x41412b = _0x7861c1([(_0x2e4f72) => (_0x2e4f72.includes("htls") || _0x2e4f72.includes("thanh toan vay") || _0x2e4f72.includes("gia vay")) && !_0x2e4f72.includes("chinh sach") && !_0x2e4f72.includes("4 so")]), _0x5ed698 = _0x7861c1([(_0x5ee4ac) => _0x5ee4ac.includes("som") || _0x5ee4ac.includes("tts")]), _0x54529a = _0x7861c1([(_0xb720db) => _0xb720db.includes("tong gia ban") || _0xb720db.includes("gia ban chua vat")]), _0x12fa9d = _0x7861c1([(_0x558983) => _0x558983.includes("chinh sach htls")]), _0xc7f21 = _0x7861c1([(_0x364207) => _0x364207.includes("dai ly ban"), (_0x251d01) => _0x251d01.includes("tinh trang"), (_0x5db4aa) => _0x5db4aa === "note" || _0x5db4aa.includes("ghi chu")]), _0x461a8e = _0x7861c1([(_0x1c1e60) => _0x1c1e60.includes("dai ly code") || _0x1c1e60.includes("gio hang")]), _0x251c49 = [];
  for (let _0x433c04 = _0x1c8269 + 1; _0x433c04 < _0x3bf874.length; _0x433c04++) {
    let _0x560711 = _0x3bf874[_0x433c04], _0x5a8b39 = _0x39fdae >= 0 ? _0x560711[_0x39fdae] : "", _0xebd8be = _0x376088 >= 0 ? _0x560711[_0x376088] : "", _0x18af1f = _0x3c2013 >= 0 ? _0x560711[_0x3c2013] : "", _0x3e732d = _0x179967 >= 0 ? _0x560711[_0x179967] : "", _0x5c0bcf = Jo(_0x5a8b39 || (_0xebd8be && _0x18af1f && _0x3e732d ? "".concat(_0xebd8be, ".").concat(_0x18af1f, ".").concat(_0x3e732d) : ""), _0xebd8be, _0x18af1f, _0x3e732d);
    if (!_0x5c0bcf.code || !_0x5c0bcf.floorNum || !_0x5c0bcf.unitCode) continue;
    let _0xa60e7c = _0x23b14b >= 0 ? Ae(_0x560711[_0x23b14b]) : 0, _0x1844e3 = _0x41412b >= 0 ? Ae(_0x560711[_0x41412b]) : 0, _0x4e97eb = _0x5ed698 >= 0 ? Ae(_0x560711[_0x5ed698]) : 0;
    if (_0x12fa9d >= 0 && !_0x1844e3 && _0x560711[_0x12fa9d + 1] && (_0x1844e3 = Ae(_0x560711[_0x12fa9d + 1])), !_0xa60e7c && !_0x1844e3 && _0x54529a >= 0) {
      let _0x1d26d6 = Ae(_0x560711[_0x54529a]);
      _0x15b740 === "lusso" ? _0xa60e7c = _0x1d26d6 : _0x1844e3 = _0x1d26d6;
    }
    let _0x4edb4a = _0xc7f21 >= 0 ? String(_0x560711[_0xc7f21] || "").trim() : "", _0x12f80e = Me(_0x4edb4a), _0x29b5da = !1;
    _0x12f80e && (_0x12f80e.includes("da ban") || _0x12f80e.includes("coc") || _0x12f80e.includes("lock") || _0x12f80e.includes("het") || _0x12f80e.includes("khong con") || _0x23a02f === "cdt" && _0x3d59db[_0xc7f21]?.includes("dai ly ban")) && (_0x29b5da = !0);
    let _0x10b6f2 = _0x27d75e >= 0 ? ie(_0x560711[_0x27d75e]) : 0, _0x2d4c73 = _0x4c0c69 >= 0 ? ie(_0x560711[_0x4c0c69]) : 0, _0x566d84 = _0x1cb4a4 >= 0 ? String(_0x560711[_0x1cb4a4] || "").trim() : "", _0x3c9bf6 = _0xe43b6 >= 0 ? String(_0x560711[_0xe43b6] || "").trim() : "", _0x59bcf1 = _0x12fa9d >= 0 ? String(_0x560711[_0x12fa9d] || "").trim() : "", _0x11c5fe = _0x461a8e >= 0 ? String(_0x560711[_0x461a8e] || "").trim() : "", _0x32901d = _0x23a02f === "excl" || Me(_0x11c5fe).includes("quỹ chọn lọc"), _0x15291c = ta(_0x15b740, _0x5c0bcf.towerRaw, _0x20a960), _0x285c59 = String(_0x5c0bcf.floorRaw || _0x5c0bcf.floorNum).toUpperCase().replace(/^0+(?=\d)/, ""), _0x2cc500 = _0x5c0bcf.floorNum, _0x4c118f = _0x15291c >= 0 ? _0x20a960[_0x15291c] : null;
    if (_0x4c118f?.["floorLabels"]) {
      let _0x2430b7 = Object.entries(_0x4c118f.floorLabels).find(([, _0x1f7699]) => String(_0x1f7699 || "").toUpperCase() === _0x285c59);
      _0x2430b7 && (_0x2cc500 = Number(_0x2430b7[0]) || _0x2cc500);
    }
    if (_0x15b740 === "monrei" && (_0x29b5da || (/* @__PURE__ */ new Set(["A1-1.25.16", "A1-1.34.07", "A1-1.36.02", "A1-1.36.13", "A1-2.13.03", "A1-2.34.13", "A3.26.11", "A3.05.19"])).has(String(_0x5c0bcf.code || "").toUpperCase())))
      continue;
    let _0x22c1d6 = _0x15b740 === "monrei" ? _0x1844e3 || _0xa60e7c || _0x4e97eb || 0 : _0xa60e7c || _0x1844e3 || _0x4e97eb || 0;
    const _qtKeyTw = _0x15b740 === "monrei" ? _0x5c0bcf.towerRaw : _0x5c0bcf.towerRaw.split("-")[0];
    _0x251c49.push({ key: "".concat(_qtKeyTw, "|").concat(_0x2cc500, "|").concat(_0x5c0bcf.unitCode), code: _0x5c0bcf.code, towerRaw: _0x5c0bcf.towerRaw, towerIdx: _0x15291c, floorNum: _0x2cc500, floorRaw: _0x285c59, unitCode: _0x5c0bcf.unitCode, nfa: _0x10b6f2, nsa: _0x2d4c73, type: _0x566d84 || "Căn hộ", typeBucket: Jn(_0x566d84), handover: _0x3c9bf6, htlsPolicy: _0x59bcf1, prices: { chuan: _0xa60e7c, htls: _0x1844e3, tts: _0x4e97eb }, bestPrice: _0x22c1d6, source: _0x23a02f, isExcl: _0x32901d, isSold: _0x29b5da, statusNote: _0x4edb4a });
  }
  return _0x251c49;
}
function ea(_0x5cc029, _0x12e5a5) {
  const _0x3f6177 = [], _0x464f79 = { studio: 1195e6, "1pn": 215e7, "2pn": 345e7, "3pn": 425e7 };
  if (_0x5cc029 === "qtopia") {
    const _0x29fe1e = _0x12e5a5?.towers || [], _0x29d8ca = [["Q6", 5, "27", "Studio", 28.88, 25.62, 1303772741, 1277697286, 1199470922, 1513169884], ["Q6", 5, "28", "Studio", 28.88, 25.62, 1303772741, 1277697286, 1199470922, 1513169884], ["Q6", 8, "07", "Studio", 28.69, 25.48, 1587918709, 1556160335, 1460885213, 1842952145], ["Q6", 8, "26", "Studio", 28.88, 25.62, 1324485690, 1297995976, 1218526835, 1537209512], ["Q6", 8, "29", "Studio", 28.88, 25.62, 1337061410, 1310320181, 1230096497, 1551805e3], ["Q6", 10, "19", "Studio", 28.88, 25.68, 1359253856, 1332068778, 1250513547, 1577561744], ["Q6", 10, "36", "Studio", 28.6, 25.39, 1561288411, 1530062642, 1436385338, 1812044791], ["Q6", 10, "37", "Studio", 28.65, 25.42, 1569409929, 1538021730, 1443857135, 1821470695], ["Q6", 10, "38", "Studio", 29.33, 25.37, 1611636294, 1579403568, 1482705391, 1870478979], ["Q6", 12, "02", "Studio", 28.88, 25.68, 1587890556, 1556132745, 1460859312, 1842919470], ["Q6", 12, "03", "Studio", 28.88, 25.68, 1593369451, 1561502062, 1465899895, 1849278323], ["Q6", 12, "21", "Studio", 28.88, 25.68, 1356294863, 1329168966, 1247791274, 1574127512], ["Q6", 16, "07", "Studio", 28.69, 25.48, 1646709224, 1613775039, 1514972486, 1911184923], ["Q6", 16, "26", "Studio", 28.88, 25.62, 1413255474, 1384990364, 1300195036, 1640236488], ["Q6", 18, "23", "Studio", 28.88, 25.76, 1410296481, 1382090551, 1297472763, 1636802256], ["Q6", 18, "24", "Studio", 28.88, 25.43, 1448023639, 1419063166, 1332181748, 1680588721], ["Q6", 19, "04", "Studio", 28.88, 25.68, 1638055001, 1605293901, 1507010601, 1901140758], ["Q6", 19, "22", "Studio", 28.88, 25.48, 1421392704, 1392964850, 1307681288, 1649680628], ["Q7", 4, "20", "Studio", 28.88, 25.62, 1564440053, 1533151251, 1439284848, 1815702614], ["Q7", 4, "21", "Studio", 28.88, 25.62, 1571242708, 1539817854, 1445543291, 1823597834], ["Q7", 4, "25", "1 PN+", 48.52, 44.65, 2605275462, 2553169953, 2396853425, 3023705164], ["Q7", 6, "32", "Studio", 28.39, 25.5, 1292967857, 1267108500, 1189530428, 1500629643], ["Q7", 6, "33", "Studio", 28.39, 25.1, 1255880806, 1230763190, 1155410342, 1457586092], ["Q7", 6, "34", "Studio", 28.88, 25.62, 1277129640, 1251587047, 1174959269, 1482247672], ["Q7", 11, "05", "Studio", 28.88, 25.66, 1345186474, 1318282744, 1237571556, 1561235020], ["Q7", 11, "15", "Studio", 28.72, 25.19, 1548568469, 1517597100, 1424682991, 1797281917], ["Q7", 11, "22", "Studio", 28.88, 25.43, 1604676298, 1572582772, 1476302194, 1862401147], ["Q7", 13, "20", "Studio", 28.88, 25.62, 1631017390, 1598397042, 1500535999, 1892972846], ["Q7", 13, "21", "Studio", 28.88, 25.62, 1637820045, 1605063644, 1506794442, 1900868066], ["Q7", 13, "31", "Studio", 28.65, 25.49, 1381637366, 1354004619, 1271106377, 1603540240], ["Q7", 15, "24", "Studio", 28.88, 25.43, 1673022975, 1639562515, 1539181137, 1941724890], ["Q7", 20, "18", "Studio", 28.88, 25.63, 1669194454, 1635810564, 1535658897, 1937281475], ["Q7", 20, "33", "Studio", 28.39, 25.1, 1408592190, 1380420347, 1295904815, 1634824241], ["Q7", 20, "34", "Studio", 28.88, 25.62, 1432476761, 1403827226, 1317878620, 1662544880], ["Q7", 20, "35", "Studio", 29.33, 25.43, 1492726583, 1462872051, 1373308456, 1732471343]];
    for (const _0x4f7a50 of _0x29d8ca) {
      const _0x3c2996 = _0x4f7a50[0], _0x367018 = _0x4f7a50[1], _0x2f65a9 = _0x4f7a50[2], _0x21e2c4 = _0x4f7a50[3], _0x363125 = _0x4f7a50[4], _0x371673 = _0x4f7a50[5], _0x1430f1 = _0x4f7a50[6], _0xb76926 = _0x4f7a50[7], _0x11381d = _0x4f7a50[8], _0x244f67 = _0x4f7a50[9], _0x413315 = String(_0x367018).padStart(2, "0"), _0x35ec38 = _0x29fe1e.findIndex((_0x273e84) => String(_0x273e84.id || "").toUpperCase() === _0x3c2996);
      _0x3f6177.push({ key: _0x3c2996 + "|" + _0x367018 + "|" + _0x2f65a9, code: _0x3c2996 + "." + _0x413315 + "." + _0x2f65a9, towerRaw: _0x3c2996, towerIdx: _0x35ec38 >= 0 ? _0x35ec38 : _0x3c2996 === "Q6" ? 1 : 2, floorNum: _0x367018, floorRaw: _0x413315, unitCode: _0x2f65a9, nfa: _0x363125, nsa: _0x371673, type: _0x21e2c4, typeBucket: Jn(_0x21e2c4), handover: "Cơ bản", htlsPolicy: "CSBH TB 14/2026 (16/12/2026) · HTLS 27T · Bom tấn 63T", prices: { htls: _0x1430f1, chuan: _0xb76926, tts: _0x11381d, bomtan: _0x244f67 }, bestPrice: _0x1430f1, source: "cdt", isExcl: !1, isSold: !1, statusNote: "Bảng giá CĐT Qtopia Q6–Q7 · CSBH 16/12/2026 (chưa VAT & KPBT)" });
    }
    return _0x3f6177;
  }
  return (_0x12e5a5?.towers || []).forEach((_0x6fbbc6, _0x2b1ba3) => {
    const _0x45d847 = String(_0x6fbbc6.id || "").toUpperCase();
    if (_0x5cc029 === "orbis") {
      (_0x6fbbc6.floorGroups || []).forEach((_0x2bc155) => {
        _0x2bc155.isAmenity || (_0x2bc155.floors || []).forEach((_0x7d0767) => {
          (_0x2bc155.units || []).forEach((_0x3acb7b) => {
            let _0x59603e = String(_0x3acb7b.typeKey || "").toLowerCase(), _0x5008b0 = String(_0x3acb7b.code || "").padStart(2, "0"), _0x580fea = ie(_0x3acb7b.nsa) || 60, _0x324d3b = ie(_0x3acb7b.nfa) || 70, _0x3f0224 = 0.94 + 0.14 * Math.min(1, Math.max(0, (_0x7d0767 - 8) / 52)), _0x57a013 = /sông|quận 1|panorama|360/i.test(_0x3acb7b.view || "") ? 1.03 : 1, _0x5b5f20 = Math.round(_0x580fea * 178e6 * _0x3f0224 * _0x57a013 / 1e6) * 1e6;
            _0x3f6177.push({ key: _0x45d847 + "|" + _0x7d0767 + "|" + _0x5008b0, code: _0x6fbbc6.id + "." + String(_0x7d0767).padStart(2, "0") + "." + _0x5008b0, towerRaw: _0x6fbbc6.id, towerIdx: _0x2b1ba3, floorNum: _0x7d0767, unitCode: _0x5008b0, nfa: _0x324d3b, nsa: _0x580fea, type: _0x3acb7b.type || "Căn hộ", typeBucket: Jn(_0x3acb7b.type || _0x59603e), handover: "Hoàn thiện hàng hiệu (Bosch, Blanco, LG, Axent)", htlsPolicy: "~178 Tr/m² · 5%/quý đến Q3/2030 · Booking 300Tr / VIP 5 Tỷ", prices: { chuan: _0x5b5f20, htls: Math.round(_0x5b5f20 * 1.02), tts: Math.round(_0x5b5f20 * 0.97) }, bestPrice: _0x5b5f20, source: "catalog", isExcl: !1, isSold: !1, statusNote: "Đơn giá Kick-off dự kiến ~178 Tr/m² (chưa VAT & KPBT)" });
          });
        });
      });
      return;
    }
    let _0x1721f6 = _0x6fbbc6.defaultFloor || 10, _0x5f46ae = (_0x6fbbc6.floorGroups || []).find((_0x140c9d) => (_0x140c9d.floors || []).includes(_0x1721f6)) || _0x6fbbc6.floorGroups?.[0];
    _0x5f46ae && (_0x5f46ae.units || []).forEach((_0x3f74c4) => {
      let _0xbbbfe2 = String(_0x3f74c4.typeKey || "").toLowerCase(), _0x35a66c = _0x464f79[_0xbbbfe2] || 0, _0x2bb04a = String(_0x3f74c4.code || "").padStart(2, "0");
      _0x3f6177.push({ key: _0x45d847 + "|" + _0x1721f6 + "|" + _0x2bb04a, code: _0x6fbbc6.id + "." + String(_0x1721f6).padStart(2, "0") + "." + _0x2bb04a, towerRaw: _0x6fbbc6.id, towerIdx: _0x2b1ba3, floorNum: _0x1721f6, unitCode: _0x2bb04a, nfa: ie(_0x3f74c4.nfa), nsa: ie(_0x3f74c4.nsa), type: _0x3f74c4.type || "Căn hộ", typeBucket: Jn(_0x3f74c4.type || _0xbbbfe2), handover: "Cơ bản", htlsPolicy: "VTC 10% / 15% nhận nhà · HTLS 0% 24T", prices: { chuan: _0x35a66c, htls: _0x35a66c, tts: Math.round(_0x35a66c * 0.94) }, bestPrice: _0x35a66c, source: "catalog", isExcl: !1, isSold: !1, statusNote: "Giá tham khảo (dán link Giỏ hàng để đồng bộ live)" });
    });
  }), _0x3f6177;
}
async function to(_0x279cd1, _0x31db40) {
  const _0x27964e = a0_0x5df3f;
  let _0x16d9bb = fe(_0x279cd1), _0x4050be = xn(_0x279cd1), _0x25cfa0 = _0x31db40?.towers || [], _0x2e5391 = [];
  _0x4050be.cdtUrl && _0x2e5391.push(fetch(Xn(_0x4050be.cdtUrl)).then((_0x2e3f59) => _0x2e3f59.ok ? _0x2e3f59.text() : "").then((_0x6784cc) => ({ kind: "cdt", items: _0x6784cc ? Yn(_0x6784cc, "cdt", _0x16d9bb, _0x25cfa0) : [], ok: !!_0x6784cc })).catch(() => ({ kind: "cdt", items: [], ok: !1 }))), _0x4050be.exclUrl && _0x2e5391.push(fetch(Xn(_0x4050be.exclUrl)).then((_0x2095cb) => _0x2095cb.ok ? _0x2095cb.text() : "").then((_0x3180b9) => ({ kind: "excl", items: _0x3180b9 ? Yn(_0x3180b9, "excl", _0x16d9bb, _0x25cfa0) : [], ok: !!_0x3180b9 })).catch(() => ({ kind: "excl", items: [], ok: !1 })));
  let _0x124c2a = await Promise.all(_0x2e5391), _0x3e1531 = /* @__PURE__ */ new Map(), _0x3dbb21 = 0, _0x48119c = 0;
  for (let _0x2df4ce of _0x124c2a) for (let _0x13b04a of _0x2df4ce.items) {
    _0x2df4ce.kind === "cdt" && _0x3dbb21++, _0x2df4ce.kind === "excl" && _0x48119c++;
    let _0x5287f9 = _0x3e1531.get(_0x13b04a.key);
    _0x5287f9 ? (_0x5287f9.isExcl = _0x5287f9.isExcl || _0x13b04a.isExcl, _0x13b04a.source === "excl" && (_0x5287f9.exclPool = !0), !_0x5287f9.prices.chuan && _0x13b04a.prices.chuan && (_0x5287f9.prices.chuan = _0x13b04a.prices.chuan), !_0x5287f9.prices.htls && _0x13b04a.prices.htls && (_0x5287f9.prices.htls = _0x13b04a.prices.htls), !_0x5287f9.prices.tts && _0x13b04a.prices.tts && (_0x5287f9.prices.tts = _0x13b04a.prices.tts), _0x5287f9.bestPrice = _0x5287f9.prices.chuan || _0x5287f9.prices.htls || _0x5287f9.prices.tts || _0x5287f9.bestPrice, !_0x5287f9.nfa && _0x13b04a.nfa && (_0x5287f9.nfa = _0x13b04a.nfa), !_0x5287f9.nsa && _0x13b04a.nsa && (_0x5287f9.nsa = _0x13b04a.nsa)) : _0x3e1531.set(_0x13b04a.key, _0x13b04a);
  }
  let _0xfe77e0 = Array.from(_0x3e1531.values()), _0x1cd743 = !1;
  !_0xfe77e0.length && (_0xfe77e0 = ea(_0x16d9bb, _0x31db40), _0xfe77e0.forEach((_0x444e28) => _0x3e1531.set(_0x444e28.key, _0x444e28)), _0x16d9bb === "qtopia" ? (_0x3dbb21 = _0xfe77e0.length, _0x1cd743 = !1) : _0x1cd743 = !0);
  let _0x2351f9 = { projKey: _0x16d9bb, urls: _0x4050be, items: _0xfe77e0, byKey: _0x3e1531, cdtCount: _0x3dbb21, exclCount: _0x48119c, isFallback: _0x1cd743, syncedAt: /* @__PURE__ */ new Date() }, _0x2574e5 = await qtInvFetchServer(_0x16d9bb);
  return qtApplyCustomOverlay(_0x2351f9, _0x25cfa0, _0x2574e5);
}
function qtInvCustKey(_0x207492) {
  return "qt3d_inv_custom_v1_" + _0x207492;
}
function qtInvReadLocal(_0x1314d0) {
  try {
    let _0x5abf42 = JSON.parse(localStorage.getItem(qtInvCustKey(_0x1314d0)) || "null");
    if (_0x5abf42 && typeof _0x5abf42 == "object") return { sold: _0x5abf42.sold && typeof _0x5abf42.sold == "object" ? _0x5abf42.sold : {}, customUnits: Array.isArray(_0x5abf42.customUnits) ? _0x5abf42.customUnits : [] };
  } catch {
  }
  return { sold: {}, customUnits: [] };
}
function qtInvWriteLocal(_0x3cfb73, _0x2812e7) {
  try {
    localStorage.setItem(qtInvCustKey(_0x3cfb73), JSON.stringify({ sold: _0x2812e7.sold || {}, customUnits: _0x2812e7.customUnits || [] }));
  } catch {
  }
}
async function qtInvFetchServer(_0x269c5b) {
  let _0x4bf10b = qtInvReadLocal(_0x269c5b);
  try {
    let _0x5c8681 = await fetch("./assets/data/inventory.json?_t="+Date.now(), { cache: "no-store" });
    if (_0x5c8681.ok) {
      let _0x5eae00 = await _0x5c8681.json();
      if (_0x5eae00 && _0x5eae00.ok) {
        let _0x176b00 = { sold: _0x5eae00.sold && typeof _0x5eae00.sold == "object" ? _0x5eae00.sold : {}, customUnits: Array.isArray(_0x5eae00.customUnits) ? _0x5eae00.customUnits : [] };
        return qtInvWriteLocal(_0x269c5b, _0x176b00), _0x176b00;
      }
    }
  } catch {
  }
  return _0x4bf10b;
}
async function qtInvSaveAll(_0x39593b, _0x5debd5) {
  qtInvWriteLocal(_0x39593b, _0x5debd5);
  try {
    let _0x47abae = await fetch("./assets/data/inventory.json?proj=" + encodeURIComponent(_0x39593b), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ proj: _0x39593b, sold: _0x5debd5.sold || {}, customUnits: _0x5debd5.customUnits || [] }) });
    if (_0x47abae.ok) {
      let _0x210aef = await _0x47abae.json();
      if (_0x210aef && _0x210aef.ok) return { ok: !0, synced: !0 };
    }
  } catch {
  }
  return { ok: !0, synced: !1 };
}
function qtParseNumVnd(_0x33468c) {
  let _0x52cdfa = String(_0x33468c || "").trim();
  if (!_0x52cdfa) return 0;
  let _0x1bc0d1 = _0x52cdfa.replace(/[^\d]/g, "");
  if (!_0x1bc0d1) return 0;
  let _0xc4ce54 = Number(_0x1bc0d1);
  return _0xc4ce54 >= 1e8 ? _0xc4ce54 : 0;
}
function qtParseArea(_0x35bb7d) {
  let _0x387934 = String(_0x35bb7d || "").trim().replace(/m2|m²/gi, "").replace(",", "."), _0x38c944 = _0x387934.match(/(\d+(?:\.\d+)?)/);
  if (!_0x38c944) return 0;
  let _0x4806b6 = parseFloat(_0x38c944[1]);
  return _0x4806b6 >= 12 && _0x4806b6 <= 400 ? Math.round(_0x4806b6 * 100) / 100 : 0;
}
function qtLookupTowerArea(_0x5498d4, _0x2ed263, _0x18cfcb, _0x2e7cdd) {
  let _0x2b98a9 = _0x5498d4[_0x2ed263];
  if (!_0x2b98a9) return null;
  let _0x5aecf2 = String(_0x2e7cdd).replace(/^0+/, ""), _0xb1da45 = (_0x2b98a9.floorGroups || []).find((_0x4fcf87) => (_0x4fcf87.floors || []).includes(_0x18cfcb)) || (_0x2b98a9.floorGroups || []).find((_0x4092d3) => !_0x4092d3.isAmenity), _0x534ef6 = _0xb1da45?.units?.find((_0x541b69) => String(_0x541b69.code || "").replace(/^0+/, "") === _0x5aecf2);
  return _0x534ef6 ? { nfa: ie(_0x534ef6.nfa) || 0, nsa: ie(_0x534ef6.nsa) || 0, type: _0x534ef6.type || "" } : null;
}
function qtBuildCustomUnit(_0x499bf7, _0x147e77, _0x59e7c4) {
  let _0x132c49 = String(_0x499bf7.towerRaw || "").toUpperCase().trim(), _0x2fff44 = parseInt(_0x499bf7.floorNum, 10) || 0, _0x51ccff = String(_0x499bf7.unitCode || "").trim(), _0x30cf9a = /^\d+$/.test(_0x51ccff) ? _0x51ccff.padStart(2, "0") : _0x51ccff.toUpperCase(), _0x3928fd = String(_0x2fff44).padStart(2, "0"), _0x2a3374 = (_0x147e77 || []).findIndex((_0x49e3a6) => String(_0x49e3a6.id || "").toUpperCase() === _0x132c49);
  _0x2a3374 < 0 && (_0x2a3374 = (_0x147e77 || []).findIndex((_0x49e3a6) => String(_0x49e3a6.id || "").toUpperCase() === _0x132c49.split("-")[0])), _0x2a3374 < 0 && (_0x2a3374 = _0x132c49 === "Q5" ? 0 : _0x132c49 === "Q6" ? 1 : _0x132c49 === "Q7" ? 2 : 0);
  let _0x3458e0 = qtLookupTowerArea(_0x147e77 || [], _0x2a3374, _0x2fff44, _0x30cf9a), _0x17f96b = Number(_0x499bf7.nfa) || _0x3458e0?.nfa || 0, _0x54a40f = Number(_0x499bf7.nsa) || _0x3458e0?.nsa || 0, _0x1fe838 = String(_0x499bf7.type || "").trim() || _0x3458e0?.type || "Studio", _0x14426f = String(_0x499bf7.handover || "").trim() || "Cơ bản", _0x37f7e0 = _0x499bf7.prices || {}, _0x182578 = Number(_0x37f7e0.htls) || 0, _0x465433 = Number(_0x37f7e0.chuan) || (_0x182578 ? Math.round(_0x182578 * 0.98) : 0), _0x537c0a = Number(_0x37f7e0.tts) || (_0x182578 ? Math.round(_0x182578 * 0.92) : 0), _0x2319f6 = Number(_0x37f7e0.bomtan) || (_0x182578 && _0x59e7c4 === "qtopia" ? Math.round(_0x182578 * 1.1606086217) : 0), _0x16cbc0 = _0x182578 || _0x465433 || _0x537c0a || _0x2319f6 || 0, _0x12678a = String(_0x499bf7.code || "").trim() || _0x132c49 + "." + _0x3928fd + "." + _0x30cf9a;
  return { key: _0x132c49 + "|" + _0x2fff44 + "|" + _0x30cf9a, code: _0x12678a, towerRaw: _0x132c49, towerIdx: _0x2a3374, floorNum: _0x2fff44, floorRaw: _0x3928fd, unitCode: _0x30cf9a, nfa: _0x17f96b, nsa: _0x54a40f, type: _0x1fe838, typeBucket: Jn(_0x1fe838), handover: _0x14426f, htlsPolicy: _0x59e7c4 === "qtopia" ? "CSBH TB 14/2026 (16/12/2026) · HTLS 27T · Bom tấn 63T" : "Giá nhập từ Giỏ hàng", prices: { htls: _0x182578, chuan: _0x465433, tts: _0x537c0a, bomtan: _0x2319f6 }, bestPrice: _0x16cbc0, source: "cdt", isExcl: !1, isSold: !1, isCustom: !0, statusNote: "Căn nhập bổ sung vào Giỏ hàng (chưa VAT & KPBT)" };
}
function qtParsePastedRows(_0x20c769, _0xd7a944, _0x37d7d) {
  let _0x1faab0 = String(_0x20c769 || "").split(/\r?\n/), _0x382454 = [], _0x19a99d = [];
  for (let _0x531b74 = 0; _0x531b74 < _0x1faab0.length; _0x531b74++) {
    let _0x3a924b = _0x1faab0[_0x531b74].trim();
    if (!_0x3a924b || /mã căn|tổng giá bán|diện tích tim|loại sản phẩm|htls 27 tháng/i.test(_0x3a924b) && !/\d{3}[,.]\d{3}[,.]\d{3}/.test(_0x3a924b)) continue;
    let _0x2c4e55 = _0x3a924b.split(/\t+/).map((_0x6cae2d) => _0x6cae2d.trim());
    for (; _0x2c4e55.length && !_0x2c4e55[_0x2c4e55.length - 1]; ) _0x2c4e55.pop();
    let _0x5d1142 = "", _0x58ecd0 = 0, _0x4017db = "", _0xd957ae = "", _0x4eff21 = "", _0x5417fd = 0, _0x1250d1 = 0, _0x3523af = "Cơ bản", _0xa08d85 = [];
    if (_0x2c4e55.length >= 6 && /^[A-Za-z][A-Za-z0-9-]{0,5}$/.test(_0x2c4e55[0]) && /^\d{1,2}$/.test(_0x2c4e55[1]) && /^\d{1,2}[A-Za-z]?$/.test(_0x2c4e55[2])) {
      _0x5d1142 = _0x2c4e55[0].toUpperCase(), _0x58ecd0 = parseInt(_0x2c4e55[1], 10), _0x4017db = _0x2c4e55[2].replace(/^0+/, "").padStart(2, "0");
      let _0x517a29 = 3;
      _0x2c4e55[_0x517a29] && (/[.\-_]/.test(_0x2c4e55[_0x517a29]) || _0x2c4e55[_0x517a29].toUpperCase().startsWith(_0x5d1142)) ? (_0xd957ae = _0x2c4e55[_0x517a29], _0x517a29++) : _0xd957ae = _0x5d1142 + "." + String(_0x58ecd0).padStart(2, "0") + "." + _0x4017db, _0x2c4e55[_0x517a29] && !qtParseArea(_0x2c4e55[_0x517a29]) && !qtParseNumVnd(_0x2c4e55[_0x517a29]) && (_0x4eff21 = _0x2c4e55[_0x517a29], _0x517a29++);
      for (let _0x4e9d75 = _0x517a29; _0x4e9d75 < _0x2c4e55.length; _0x4e9d75++) {
        let _0x55ac1e = _0x2c4e55[_0x4e9d75], _0x3a54cc = qtParseNumVnd(_0x55ac1e);
        if (_0x3a54cc) {
          _0xa08d85.push(_0x3a54cc);
          continue;
        }
        if (/cơ bản|full|nội thất|thô|hoàn thiện/i.test(_0x55ac1e)) {
          _0x3523af = _0x55ac1e;
          continue;
        }
        let _0x578810 = qtParseArea(_0x55ac1e);
        if (_0x578810) {
          _0x5417fd ? _0x1250d1 || (_0x1250d1 = _0x578810) : _0x5417fd = _0x578810;
          continue;
        }
        !_0x4eff21 && /[a-zA-Z]/.test(_0x55ac1e) && (_0x4eff21 = _0x55ac1e);
      }
    } else if (_0x2c4e55.length >= 3 && /^([A-Za-z][A-Za-z0-9-]{0,5})[.\-_](\d{1,2})[.\-_](\d{1,2}[A-Za-z]?)$/.test(_0x2c4e55[0])) {
      let _0x1949da = _0x2c4e55[0].match(/^([A-Za-z][A-Za-z0-9-]{0,5})[.\-_](\d{1,2})[.\-_](\d{1,2}[A-Za-z]?)$/);
      _0x5d1142 = _0x1949da[1].toUpperCase(), _0x58ecd0 = parseInt(_0x1949da[2], 10), _0x4017db = _0x1949da[3].replace(/^0+/, "").padStart(2, "0"), _0xd957ae = _0x2c4e55[0];
      for (let _0x483361 = 1; _0x483361 < _0x2c4e55.length; _0x483361++) {
        let _0x259f5d = _0x2c4e55[_0x483361], _0x12f396 = qtParseNumVnd(_0x259f5d);
        if (_0x12f396) {
          _0xa08d85.push(_0x12f396);
          continue;
        }
        if (/cơ bản|full|nội thất|thô|hoàn thiện/i.test(_0x259f5d)) {
          _0x3523af = _0x259f5d;
          continue;
        }
        let _0xb5c4e9 = qtParseArea(_0x259f5d);
        if (_0xb5c4e9) {
          _0x5417fd ? _0x1250d1 || (_0x1250d1 = _0xb5c4e9) : _0x5417fd = _0xb5c4e9;
          continue;
        }
        !_0x4eff21 && /[a-zA-Z]/.test(_0x259f5d) && (_0x4eff21 = _0x259f5d);
      }
    } else {
      let _0x27b8c9 = _0x3a924b.match(/\b([A-Za-z]\d?[A-Za-z]?)[.\-_](\d{1,2})[.\-_](\d{1,2})\b/);
      if (_0x27b8c9) _0x5d1142 = _0x27b8c9[1].toUpperCase(), _0x58ecd0 = parseInt(_0x27b8c9[2], 10), _0x4017db = _0x27b8c9[3].padStart(2, "0"), _0xd957ae = _0x27b8c9[0];
      else {
        let _0x16953d = _0x3a924b.match(/^([A-Za-z]\d?[A-Za-z]?)\s+(\d{1,2})\s+(\d{1,2})\b/);
        _0x16953d && (_0x5d1142 = _0x16953d[1].toUpperCase(), _0x58ecd0 = parseInt(_0x16953d[2], 10), _0x4017db = _0x16953d[3].padStart(2, "0"), _0xd957ae = _0x5d1142 + "." + String(_0x58ecd0).padStart(2, "0") + "." + _0x4017db);
      }
      if (_0x5d1142 && _0x58ecd0 > 0 && _0x4017db) {
        let _0x44148e = _0x3a924b.match(/\d{1,3}(?:[,.]\d{3}){2,3}/g) || [];
        for (let _0xc662b0 of _0x44148e) {
          let _0x39f55 = qtParseNumVnd(_0xc662b0);
          _0x39f55 && _0xa08d85.push(_0x39f55);
        }
        let _0x58ecc4 = _0x3a924b.match(/(1\s*PN\+?|2\s*PN\+?|3\s*PN\+?|Studio|Duplex|Shophouse|Sky\s*Villa)/i);
        _0x58ecc4 && (_0x4eff21 = _0x58ecc4[1].replace(/\s+/g, " ").trim());
        let _0x24fbae = _0x3a924b.match(/(Full\s*nội\s*thất|Cơ\s*bản|Hoàn\s*thiện[^\d]*)/i);
        _0x24fbae && (_0x3523af = _0x24fbae[1].trim());
        let _0x1628bf = _0x3a924b.replace(/\d{1,3}(?:[,.]\d{3}){2,3}/g, " ").replace(_0xd957ae, " "), _0x834f59 = _0x1628bf.match(/\b\d{2,3}[.,]\d{1,2}\b/g) || [];
        _0x834f59[0] && (_0x5417fd = qtParseArea(_0x834f59[0])), _0x834f59[1] && (_0x1250d1 = qtParseArea(_0x834f59[1]));
      }
    }
    if (!_0x5d1142 || !_0x58ecd0 || !_0x4017db || !_0xa08d85.length) {
      _0x19a99d.push("Dòng " + (_0x531b74 + 1) + ": không đọc được mã căn hoặc giá (" + _0x3a924b.slice(0, 55) + ")");
      continue;
    }
    let _0x199eaf = _0xa08d85[0] || 0, _0x416453 = _0xa08d85[1] || Math.round(_0x199eaf * 0.98), _0x47c4bb = _0xa08d85[2] || Math.round(_0x199eaf * 0.92), _0x4faa7e = _0xa08d85[3] || (_0x37d7d === "qtopia" ? Math.round(_0x199eaf * 1.1606086217) : 0);
    _0x382454.push(qtBuildCustomUnit({ towerRaw: _0x5d1142, floorNum: _0x58ecd0, unitCode: _0x4017db, code: _0xd957ae, type: _0x4eff21, nfa: _0x5417fd, nsa: _0x1250d1, handover: _0x3523af, prices: { htls: _0x199eaf, chuan: _0x416453, tts: _0x47c4bb, bomtan: _0x4faa7e } }, _0xd7a944, _0x37d7d));
  }
  return { units: _0x382454, errors: _0x19a99d };
}
function qtApplyCustomOverlay(_0x3a32ef, _0x4bc63d, _0x138ce0) {
  if (!_0x3a32ef) return _0x3a32ef;
  let _0xf51b96 = _0x3a32ef._baseItems || _0x3a32ef.items.map((_0x1202e8) => ({ ..._0x1202e8, prices: { ..._0x1202e8.prices || {} } }));
  _0x3a32ef._baseItems = _0xf51b96;
  let _0x59fde8 = _0x138ce0 && _0x138ce0.sold && typeof _0x138ce0.sold == "object" ? _0x138ce0.sold : {}, _0x43023c = _0x138ce0 && Array.isArray(_0x138ce0.customUnits) ? _0x138ce0.customUnits : [];
  _0x3a32ef._custom = { sold: { ..._0x59fde8 }, customUnits: _0x43023c.slice() };
  let _0x166467 = /* @__PURE__ */ new Map(), _0x377fde = /* @__PURE__ */ new Set();
  for (let _0x53bda5 of _0xf51b96) {
    let _0x4636a8 = { ..._0x53bda5, prices: { ..._0x53bda5.prices || {} }, isSold: !!_0x59fde8[_0x53bda5.key] || !!_0x53bda5.isSold, isCustom: !1, isUpdated: !1 };
    _0x59fde8[_0x53bda5.key] === !0 ? _0x4636a8.isSold = !0 : _0x59fde8[_0x53bda5.key] === !1 && (_0x4636a8.isSold = !1), _0x166467.set(_0x4636a8.key, _0x4636a8), _0x377fde.add(_0x4636a8.key);
  }
  for (let _0x3086e8 of _0x43023c) {
    let _0x5b15a0 = qtBuildCustomUnit(_0x3086e8, _0x4bc63d, _0x3a32ef.projKey);
    _0x5b15a0.isSold = !!_0x59fde8[_0x5b15a0.key], _0x5b15a0.isCustom = !0, _0x5b15a0.isUpdated = _0x377fde.has(_0x5b15a0.key), _0x166467.set(_0x5b15a0.key, _0x5b15a0);
  }
  let _0x4ff3d7 = Array.from(_0x166467.values());
  return _0x3a32ef.items = _0x4ff3d7, _0x3a32ef.byKey = _0x166467, _0x3a32ef.cdtCount = _0x4ff3d7.filter((_0x321312) => _0x321312.source === "cdt" || _0x321312.source === "catalog").length, _0x3a32ef.soldCount = _0x4ff3d7.filter((_0x398fe2) => _0x398fe2.isSold).length, _0x3a32ef.availCount = _0x4ff3d7.filter((_0x10696d) => !_0x10696d.isSold).length, _0x3a32ef;
}
function eo(_0x5b772c, _0x3418e0, _0x120ebd, _0x5f5b0d) {
  const _0x1e95ae = a0_0x5df3f;
  if (!_0x5b772c?.items?.length || !_0x3418e0 || !_0x5f5b0d) return null;
  let _0x170b25 = String(_0x5f5b0d.code || "").replace(/[^\d]/g, "").padStart(2, "0"), _qtWingM = String(_0x5f5b0d.unitCode || "").toUpperCase().match(/^(A1-[12])\b/), _0x3025dd = _qtWingM ? _qtWingM[1] : String(_0x3418e0.id || "").toUpperCase().split("-")[0], _0x31dca2 = Number(_0x120ebd) || 0, _0x5705b = _0x5b772c.byKey.get("".concat(_0x3025dd, "|").concat(_0x31dca2, "|").concat(_0x170b25));
  if (_0x5705b) return _0x5705b;
  if (_0x5b772c.projKey === "alora") {
    let _0x3e60f2 = _0x5b772c.byKey.get("VA|".concat(_0x31dca2, "|").concat(_0x170b25));
    if (_0x3e60f2) return _0x3e60f2;
  }
  return _0x5b772c.items.find((_0x12cb45) => _0x12cb45.floorNum === _0x31dca2 && _0x12cb45.unitCode === _0x170b25 && (_qtWingM ? _0x12cb45.towerRaw.toUpperCase() === _0x3025dd : _0x12cb45.towerRaw.startsWith(_0x3025dd) || _0x5b772c.projKey === "alora")) || null;
}
var no = { qtopia: { name: "Qtopia Phước Hải", tagline: "Thành phố cuối tuần 24/7 mặt tiền biển Phước Hải · Phát Đạt (PDR)", badge: "Mở bán Đợt 1 · Từ 1,195 Tỷ", kpis: [{ label: "Giá đợt 1 (Studio AMA)", val: "Từ 1,195 tỷ", sub: "Chưa VAT (~42–50 tr/m²)", tone: "amber" }, { label: "Vốn ký HĐMB", val: "Chỉ 10% (~120tr)", sub: "Đóng 10% đến lúc nhận nhà", tone: "blue" }, { label: "Hỗ trợ lãi suất", val: "0% trong 24T", sub: "Vay 70% · Ân hạn gốc 48T", tone: "emerald" }, { label: "Quy mô & Thầu", val: "7,3 ha · 9 Tháp", sub: "Tổng thầu Central · 20 tầng", tone: "rose" }], overview: [["Tên thương mại", "Qtopia Phước Hải (tên cũ: Serenity Phước Hải / The Quậy Complex)"], ["Chủ đầu tư / Phát triển", "Tập đoàn Phát Đạt (HOSE: PDR) · Pháp nhân: Công ty CP Đầu tư Serenity"], ["Tổng thầu thi công", "Central (Central Cons) — công nghệ BIM & kết cấu chống ăn mòn muối biển"], ["Vị trí", "Mặt tiền đường Võ Thị Sáu (ĐT44A), xã Phước Hải, cụm ven biển Long Hải – Phước Hải – Hồ Tràm"], ["Quy mô quỹ đất", "7,3 ha (73.842 m²) — gồm Khu phía núi (>5,5 ha) & Khu thương mại – dịch vụ sát biển"], ["Mật độ xây dựng", "~25% (hệ số sử dụng đất tối đa 4,02) — ưu tiên hồ bơi Oasis & cảnh quan biển"], ["Quy mô tháp & Sản phẩm", "9 tòa tháp 20 tầng (~4.500–6.000 căn hộ du lịch Flex Home, Shophouse, Khách sạn). Đợt 1 mở bán cụm đẹp nhất Q5 – Q6 – Q7"], ["Các dòng căn hộ", "AMA Studio (28,6–33,5m²), MIRA 1PN+ (47,4–48,5m²), VITA 2PN (62,9–69,7m²), ARIA 3PN (80,96m²)"], ["Vận hành & Khai thác", "CBRE / Wyndham & mô hình Flex Home linh hoạt tự ở hoặc ủy thác cho thuê"], ["Tiến độ & Bàn giao", "Khởi công 5 tháp đầu Q5–Q9 ngày 06/11/2026 (Central) · Dự kiến bàn giao từ 2028"], ["Ngân hàng đồng hành", "MB Bank bảo lãnh & tài trợ gói vay 70% HTLS 0% 24 tháng"]], usps: ["Tổng giá đợt 1 dễ tiếp cận nhất cung biển gần TP.HCM: Studio chỉ từ 1,195 tỷ, vốn tự có 10% (~120–145 triệu) đến khi nhận nhà.", 'Địa thế phong thủy "Lưng tựa núi Minh Đạm – Mặt hướng Biển Đông", bước chân qua đường Võ Thị Sáu là chạm bãi biển Phước Hải & Quảng trường biển.', "Cách TP.HCM chỉ 75–85 phút (Cao tốc Biên Hòa – Vũng Tàu + đường ven biển 42m 6 làn) và cách Sân bay Long Thành 30–35 phút.", "Mô hình Entertainment Complex 24/7 đầu tiên tại Phước Hải: Ocean Galaxy, Oasis Pool, Aqua Funny Park, Rooftop Bar giữ chân khách cuối tuần.", "Bảo chứng thi công từ Tổng thầu Central & Phát Đạt (PDR), đất TMDV trả tiền 1 lần minh bạch."], locationSummary: "Tọa lạc tại mặt tiền đại lộ ven biển Võ Thị Sáu (ĐT44A), ngay tâm điểm trục du lịch Long Hải – Phước Hải – Hồ Tràm. Đón trọn luồng du khách cuối tuần từ TP.HCM & khách quốc tế qua Sân bay Long Thành (30–35 phút).", connections: [{ place: "Bãi biển Phước Hải & Quảng trường biển", time: "1 – 2 phút đi bộ", note: "Qua trục Võ Thị Sáu nối thẳng khu dịch vụ sát biển" }, { place: "KDL Núi Minh Đạm & Đèo Nước Ngọt", time: "3 – 5 phút", note: "Lưng tựa trực tiếp sườn núi Minh Đạm xanh mát" }, { place: "Thủ phủ resort Hồ Tràm & The Grand Casino", time: "15 – 20 phút", note: "Trục ven biển ĐT994 mở rộng 42m (6 làn xe)" }, { place: "Long Hải & TP. Vũng Tàu", time: "10 – 25 phút", note: "Kết nối thẳng Tỉnh lộ 44A & cung đường biển" }, { place: "Sân bay Quốc tế Long Thành (GĐ1)", time: "30 – 35 phút", note: "Cao tốc Biên Hòa – Vũng Tàu" }, { place: "Trung tâm TP.HCM & TP. Thủ Đức", time: "75 – 85 phút", note: "Cao tốc TP.HCM – Long Thành – Dầu Giây + Biên Hòa – Vũng Tàu" }], productLines: [{ code: "AMA · Studio", area: "28,6 – 33,5 m²", price: "Từ 1,195 – 1,55 tỷ", desc: "Suất đầu tư mềm nhất, vốn 10% ~120 triệu. Cực dễ lấp đầy cặp đôi & khách công tác cuối tuần." }, { code: "MIRA · 1PN+", area: "47,4 – 48,5 m²", price: "Từ 2,05 – 2,40 tỷ", desc: "Thêm không gian đa năng (+1) bố trí sofa bed / giường phụ, tối ưu khai thác nhóm 3–4 khách." }, { code: "VITA · 2PN 2WC", area: "62,9 – 69,7 m²", price: "Từ 3,20 – 3,90 tỷ", desc: "Căn góc 2 mặt thoáng (bồn tắm oval Master), chuẩn Second Home cho gia đình 4–6 người." }, { code: "ARIA · 3PN (Tháp Q7)", area: "80,96 m²", price: "Từ 4,10 – 4,70 tỷ", desc: "Căn góc giới hạn tại Q7 với 2 ban công riêng biệt, tầm nhìn kép Biển Đông – Núi Minh Đạm." }], masterAmenities: ["Tổ hợp giải trí biển 24/7 Ocean Galaxy & Quảng trường lễ hội sát biển", "Hệ hồ bơi nghỉ dưỡng trung tâm Oasis Pool & Pool Bar", "Công viên nước chủ đề Aqua Funny Park cho gia đình & trẻ em", "Phố thương mại – ẩm thực đêm Quậy Station & Shophouse mặt tiền Võ Thị Sáu", "Hệ thống Gym, Spa, Kid Club & Sảnh đón chuẩn resort tại khối đế 3 tầng"], towerNotes: { Q5: { tag: "Sát Biển & Trung tâm Giải trí", highlights: ["Gần biển & quảng trường nhất trong cụm 3 tòa đợt 1", "38 căn/sàn, 2 mặt view trực diện biển & hồ bơi Oasis", "Tầng mái có Pavilion Bar kiến trúc tổ chim, Ocean Lounge & Galaxy Walk"] }, Q6: { tag: "Lõi Hồ Bơi Oasis & Ngắm Sao", highlights: ["Ôm trọn lõi hồ bơi resort Oasis Pool sôi động nhất nội khu", "38 căn/sàn, tối ưu tầm nhìn kép nội khu – biển", "Tầng mái nổi bật với vòm kính ngắm sao Galaxy Dome & Cafeteria Dome trên mây"] }, Q7: { tag: "View Xuyên Tâm Biển & Căn Góc 3PN ARIA", highlights: ["Mật độ thoáng hơn (35 căn/sàn), sở hữu độc quyền căn góc 3PN ARIA 80,96m²", "Hướng nhìn xuyên tâm ra biển & trọn sườn núi Minh Đạm yên tĩnh", "Khối đế kết nối trực tiếp công viên & chuỗi tiện ích thể thao ngoài trời"] } }, csbhHighlights: ["Gói Tiên phong 300–500 suất đầu: Chỉ đóng 10% (~120–145 triệu) ký HĐMB cho đến khi nhận nhà.", "Ngân hàng MB Bank hỗ trợ vay 70%, HTLS 0% trong 24 tháng & ân hạn nợ gốc tới 48 tháng.", "Linh hoạt bàn giao: Hoàn thiện cơ bản (+0đ) hoặc gói Full nội thất chuẩn khai thác (+6,9 triệu/m² tim tường).", "Không nhận chứng thư Bảo lãnh Ngân hàng: chiết khấu thêm -1,5% trên giá bán chưa VAT.", "Booking sớm trước ngày mở bán: hưởng ưu đãi chiết khấu trực tiếp lên tới -3% theo thông báo CĐT."], csbhCompare: [["PA Vay 300 căn (10% nhận nhà)", "10% ký HĐMB (~120tr)", "Vay 70% · HTLS 0% 24T · Ân hạn gốc 48T", "Nhà đầu tư vốn mỏng, giữ tiền mặt"], ["Tiến độ Chuẩn", "10% ký HĐMB + 3,75%/tháng", "Không vay ngân hàng", "Khách có dòng tiền thu nhập đều hàng tháng"], ["Thanh toán Sớm 70%", "70% trong 30 ngày", "Hưởng mức chiết khấu trực tiếp cao nhất", "Khách sẵn tiền mặt săn giá gốc tốt nhất"]], legalDocs: [{ status: "ok", title: "Quy hoạch chi tiết 1/500 & GCN Đăng ký đầu tư", desc: "Đã phê duyệt hoàn chỉnh cho toàn khu 7,3 ha (Công ty CP Đầu tư Serenity – Tập đoàn Phát Đạt)." }, { status: "ok", title: "Đất Thương mại – Dịch vụ trả tiền 1 lần", desc: "Thời hạn 50 năm tính từ 08/04/2019 đến 08/04/2069; hết hạn được xem xét gia hạn theo Luật Đất đai hiện hành." }, { status: "ok", title: "Lễ khởi công 5 tháp đầu Q5–Q9 (06/11/2026)", desc: "Tổng thầu Central chính thức thi công đại trà, cam kết tiến độ bàn giao từ năm 2028." }, { status: "info", title: "Bảo lãnh & Tài trợ tài chính MB Bank", desc: "MB Bank đồng hành bảo lãnh dự án và triển khai gói vay HTLS 0% 24 tháng cho khách hàng." }], handoverSpecs: ["Gói Hoàn thiện cơ bản: Trần thạch cao, sàn gạch/gỗ cao cấp, thiết bị vệ sinh bồn tắm/lavabo hoàn thiện, cửa chống cháy khóa từ thông minh, hệ kính chịu gió biển.", "Gói Full Nội Thất (+6,9 triệu/m²): Bàn giao đầy đủ giường, tủ, sofa, bếp, tivi, rèm, điều hòa chuẩn vận hành nghỉ dưỡng — nhận nhà là khai thác cho thuê ngay."], faqs: [{ q: "Pháp lý 50 năm (đến 08/04/2069) hết hạn thì khách hàng có mất nhà không?", a: "Không. Đây là đất TMDV trả tiền 1 lần; khi hết hạn sử dụng đất, chủ sở hữu được Nhà nước xem xét gia hạn theo đúng quy định Luật Đất đai hiện hành (đóng nghĩa vụ tài chính theo bảng giá thời điểm gia hạn) nếu công trình còn đảm bảo chất lượng." }, { q: "Biển Phước Hải có tắm được không? Khai thác cho thuê có ổn định không?", a: "Biển Phước Hải nước trong, bãi cát thoải sạch đẹp, cách dự án chỉ ~200m đi bộ. Lợi thế lớn nhất là gần TP.HCM (75–85 phút) nên đón khách cuối tuần đều quanh năm chứ không bị lệch mùa." }, { q: "Mua xong có bắt buộc giao CĐT vận hành không?", a: "Không bắt buộc. Qtopia áp dụng mô hình Flex Home linh hoạt: khách có thể tự ở nghỉ dưỡng cuối tuần, tự vận hành Airbnb hoặc ký gửi đơn vị vận hành chuyên nghiệp." }] }, alora: { name: "Alora Nha Trang", tagline: "Nightlife Landmark 33 tầng mặt vịnh Bãi Tiên · KDI Holdings × Sunset Dubai × lyf by Ascott", badge: "Tháp 33 Tầng · Vốn 10% (136 Tr)", kpis: [{ label: "Giá bán Studio Blue", val: "Từ 1,36 – 1,88 tỷ", sub: "Đã có giỏ hàng live 139 căn", tone: "amber" }, { label: "Vốn ký HĐMB", val: "Chỉ 10% (~140tr)", sub: "Đóng 10% nhận nhà · Vay 40–65%", tone: "blue" }, { label: "HTLS 0% dài kỷ lục", val: "Đến 31/03/2029", sub: "Tặng thêm 1–2 Lượng Vàng", tone: "emerald" }, { label: "Pháp lý CT01", val: "TB 164 Đủ ĐK Bán", sub: "1/500 · GPXD · Sổ đỏ Khu B", tone: "rose" }], overview: [["Tên thương mại", "Alora Nha Trang (Vega Alora Residences — Lô CT01, Quần thể 44 ha Libera Nha Trang)"], ["Chủ đầu tư", "Công ty Cổ phần Vega City (Thành viên Tập đoàn KDI Holdings)"], ["Vị trí", "Đại lộ Phạm Văn Đồng (Trần Phú nối dài), Vịnh Bãi Tiên, P. Vĩnh Hòa (Bắc Nha Trang), Khánh Hòa"], ["Diện tích & Mật độ", "8.543 m² · Mật độ xây dựng khối tháp chỉ ~25%"], ["Quy mô tòa tháp", "1 tòa tháp 33 tầng nổi + 1 tầng hầm + 1 tầng tum áp mái"], ["Tổng sản phẩm", "1.268 sản phẩm (1.248 căn hộ du lịch biển + 20 Shophouse thương mại khối đế)"], ["Quản lý lưu trú", "The Ascott Limited (Singapore) — vận hành thương hiệu khách sạn lyf (tầng 4–7 & chuẩn quốc tế)"], ["Vận hành giải trí 24/7", "Sunset Hospitality Group (Dubai) — tổ hợp Beach Club, Sky Lounge & ẩm thực giải trí đêm"], ["Cơ cấu dòng căn", "Blue Studio (~70%, 25–35m²), Wave 1PN (38–51m²), Coral 2PN (61–66m²), Ocean 3PN (~90m²), Penthouse (118–122m²)"], ["Bàn giao dự kiến", "Cuối 2028 – Quý I/2029 (linh hoạt Cơ bản hoặc Full nội thất 5★ chuẩn lyf by Ascott)"], ["Ngân hàng tài trợ", "VietinBank & các ngân hàng đối tác (HTLS 0% đến 31/03/2029)"]], usps: ["Nằm trong quần thể 44 ha Libera Nha Trang đã hình thành hiện hữu (Nhà hát Đó đón >700.000 khách, 2 bãi tắm riêng san hô, Gran Meliá 6★).", "Bộ đôi vận hành quốc tế hiếm có: lyf by Ascott (Singapore) đảm bảo công suất phòng + Sunset Hospitality (Dubai) kiến tạo điểm đến giải trí đêm Nightlife Landmark.", "Pháp lý cực kỳ đầy đủ: đã có Thông báo số 164 đủ điều kiện đưa vào kinh doanh CT01, Sổ đỏ tổng khu B và QĐ 570 chuyển trả tiền 1 lần.", "Chính sách TB 0409.2 & Quà tặng 28/10/2026 siêu mạnh: Vốn tự có chỉ 10% ký HĐMB, HTLS 0% đến 31/03/2029, tặng ngay 01 Lượng Vàng (Studio) hoặc 02 Lượng Vàng (1PN–3PN)!", "Không nhận Bảo lãnh Ngân hàng được chiết khấu thẳng thêm -1,5% theo đúng công thức PTG CĐT."], locationSummary: "Tọa lạc tại Lô CT01 ngay mặt tiền đại lộ ven biển đẹp nhất Việt Nam Phạm Văn Đồng – Trần Phú nối dài, ôm trọn Vịnh Bãi Tiên và 2 bãi tắm riêng trong quần thể 44 ha Libera Nha Trang.", connections: [{ place: "Nhà hát Đó (Do Theater) & 2 Bãi tắm riêng", time: "1 – 2 phút đi bộ", note: "Ngay nội khu quần thể 44 ha Libera Nha Trang" }, { place: "Núi Cô Tiên (điểm trekking ngắm vịnh)", time: "3 phút", note: "Liền kề phía sau lưng tòa tháp Alora" }, { place: "Bến du thuyền quốc tế Ana Marina", time: "5 phút (~2,5 km)", note: "Thẳng đại lộ ven biển Phạm Văn Đồng" }, { place: "Tháp Bà Po Nagar & Khu tắm bùn I-Resort", time: "8 phút (~6 km)", note: "Phạm Văn Đồng – Cầu Trần Phú" }, { place: "Quảng trường 2/4 & Trung tâm Nha Trang", time: "15 phút (~12 km)", note: "Cung đường biển Phạm Văn Đồng – Trần Phú" }, { place: "Sân bay Quốc tế Cam Ranh", time: "45 phút (~48 km)", note: "Phạm Văn Đồng – Đại lộ Nguyễn Tất Thành" }], productLines: [{ code: "Blue · Studio Biển", area: "25 – 35 m²", price: "1,36 – 1,88 tỷ", desc: "Chiếm ~70% giỏ hàng, tổng giá mềm, tặng 01 Lượng Vàng. Tối ưu dòng tiền khai thác qua Ascott." }, { code: "Wave · 1PN", area: "38 – 51 m²", price: "1,95 – 2,65 tỷ", desc: "Tách biệt phòng ngủ & khách, tặng 02 Lượng Vàng. Hợp khách dài ngày / Digital Nomad." }, { code: "Coral · 2PN", area: "61 – 66 m²", price: "3,80 – 4,60 tỷ", desc: "Không gian gia đình chuẩn 5★ view Vịnh Bãi Tiên, tặng 02 Lượng Vàng." }, { code: "Ocean 3PN & Penthouse", area: "90 – 122 m²", price: "5,50 – 15,0 tỷ", desc: "Phiên bản giới hạn tầng cao & Tầng 33 ôm trọn panorama Vịnh Bãi Tiên – Núi Cô Tiên." }], masterAmenities: ["Nhà hát Đó (Do Theater) với show diễn Rối Mơ danh tiếng đón >700K lượt khách/năm", "2 bãi tắm riêng cát trắng & Công viên San Hô Vạn San Đảo (2 ha) ngay nội khu", "Tổ hợp Beach Club, nhà hàng ẩm thực & bar đêm 24/7 do Sunset Hospitality (Dubai) vận hành", "Phố thương mại Downtown Nightlife & 20 Shophouse khối đế sầm uất", "Bến du thuyền Vega Yacht & không gian cộng đồng chuẩn khách sạn quốc tế lyf by Ascott"], towerNotes: { CT01: { tag: "Tòa Tháp Biểu Tượng 33 Tầng · Nightlife Landmark", highlights: ["Tầng 1–3: Đại sảnh 5★, 20 Shophouse thương mại & nhà hàng ẩm thực quốc tế", "Tầng 4–7: Khu khách sạn & không gian tiện ích cộng đồng lyf by Ascott (Co-living, Pool, Gym, Bar, Sunset Deck)", "Tầng 8–32: 1.248 căn hộ du lịch biển (tầng 12A là tầng đặc thù có phòng lánh nạn PCCC)", "Tầng 33: Bộ sưu tập Penthouse Sandy / Poseidon & Sky Lounge ngắm trọn Vịnh Bãi Tiên về đêm"] } }, csbhHighlights: ["Chính sách TB 0409.2: 3 nhóm phương án cực linh hoạt (PA 1 Chuẩn · PA 2 Thanh toán sớm · PA 3.1/3.2 Vay HTLS 0% đến 31/03/2029).", "Quà tặng đặc biệt (TB 28/10/2026): Tặng 01 Lượng Vàng cho căn Studio & 02 Lượng Vàng cho căn 1PN – 3PN!", "Không nhận Bảo lãnh Ngân hàng: Chiết khấu trực tiếp -1,5% trên giá gốc chưa VAT.", "Vốn ban đầu siêu nhẹ: Chỉ 10% ký HĐMB (PA 3.1 Vay 40% Tiên phong), nhận nhà mới thanh toán tiếp."], csbhCompare: [["PA 3.1: Vay HTLS 40% Tiên Phong", "Chỉ 10% ký HĐMB", "NH giải ngân 40% · HTLS 0% đến 31/03/2029", "Nhà đầu tư muốn vốn vào cực thấp (~140–210tr)"], ["PA 3.2: Vay HTLS 65%", "15% ký HĐMB", "NH giải ngân 65% · HTLS 0% đến 31/03/2029", "Tối đa hóa đòn bẩy ngân hàng"], ["PA 1: Tiến độ Chuẩn", "Đóng giãn <2%/tháng", "Giá gốc ưu đãi thấp hơn gói vay ~10%", "Khách dòng tiền đều không vay"], ["PA 2: Thanh toán Sớm", "Đóng nhanh 70%–95%", "Giá tốt nhất (thấp hơn gói vay ~15%)", "Khách sẵn tiền mặt săn biên lợi nhuận tối đa"]], legalDocs: [{ status: "ok", title: "Thông báo số 164 — Đủ điều kiện đưa vào kinh doanh CT01", desc: "Sở Xây dựng xác nhận tòa CT01 Alora đủ điều kiện bán nhà ở / căn hộ du lịch hình thành trong tương lai." }, { status: "ok", title: "Sổ đỏ tổng Khu B & QĐ 570 (27/02/2025)", desc: "Đã cấp GCN QSDĐ Khu B; QĐ 570/QĐ-UBND chuyển hình thức trả tiền 1 lần lô KT1; QĐ 1445/QĐ-UBND (30/05/2025) điều chỉnh thời hạn thuê đất đến 2071." }, { status: "ok", title: "QĐ 131/QĐ-UBND (18/03/2025) — Phê duyệt QHCT 1/500", desc: "Hoàn thiện quy hoạch chi tiết 1/500 Champarama / Vega City & QĐ 2545 chấp thuận chủ trương đầu tư." }, { status: "ok", title: "GPXD & Thông báo khởi công CT01", desc: "Đã thẩm định BCNCKT CT01, cấp GPXD và thông báo khởi công triển khai thi công thực địa." }], handoverSpecs: ["Gói Hoàn thiện cơ bản: Sàn, trần, tường, hệ kính Low-E cách nhiệt muối biển, thiết bị vệ sinh cao cấp, khóa từ thông minh.", "Gói Full Nội Thất 5★ chuẩn lyf by Ascott: Đồng bộ nội thất rời & thiết bị điện tử theo tiêu chuẩn quốc tế để bàn giao khai thác vận hành ngay."], faqs: [{ q: "Pháp lý Alora là 50 năm đến năm nào? Có an toàn để ký HĐMB không?", a: "Tòa CT01 đã có đầy đủ Sổ đỏ tổng Khu B, QĐ 570 trả tiền 1 lần, GPXD và đặc biệt là Thông báo số 164 đủ điều kiện kinh doanh CT01 nên khách ký HĐMB trực tiếp an toàn tuyệt đối (thời hạn đất TMDV đến 2071, được xem xét gia hạn theo Luật Đất đai)." }, { q: "Nếu không nhận Bảo lãnh Ngân hàng thì sao?", a: "Khách hàng có toàn quyền chọn Có hoặc Không nhận chứng thư bảo lãnh ngân hàng theo PTG: nếu chọn Không nhận BL sẽ được trừ thẳng -1,5% vào giá bán chưa VAT (tiết kiệm ~25–60 triệu/căn)." }, { q: "Alora khác gì Flex Home / Paramount trong cùng Libera?", a: "Alora là tòa tháp định vị cao nhất — Nightlife Landmark 33 tầng — với sự tham gia vận hành trực tiếp của lyf by Ascott (Singapore) ở tầng 4–7 và Sunset Hospitality (Dubai) tạo hệ giải trí đêm 24/7." }] }, monrei: { name: "Monrei Saigon", tagline: "Thành phố nước Thủy liệu chuẩn Nhật · Mitsubishi (56%) × Tokyu Land (24%) × Phát Đạt (20%)", badge: "Chỉ 15% Ký HĐMB · Sổ Hồng Lâu Dài", kpis: [{ label: "Giá trọn gói từ", val: "Từ 2,07 tỷ", sub: "Mio Studio ~38–42 tr/m² (VAT)", tone: "amber" }, { label: "Vốn ký HĐMB", val: "Chỉ 15% (~310tr)", sub: "HTLS 0% 18–19T · Ân hạn gốc", tone: "blue" }, { label: "Ưu đãi đặc biệt", val: "Tặng 5 Chỉ Vàng", sub: "Trừ 72,5tr + Không BL -1,8%", tone: "emerald" }, { label: "Pháp lý & Tiến độ", val: "Sổ Hồng Lâu Dài", sub: "A1 lên T22 · Bàn giao Q1/2028", tone: "rose" }], overview: [["Tên thương mại / Pháp lý", "Monrei Saigon (Tên pháp lý: Khu nhà ở phức hợp cao tầng Thuận An 1)"], ["Liên danh Chủ đầu tư", "Mitsubishi Corporation (56%) · Tokyu Land Corporation (24%) · Tập đoàn Phát Đạt – PDR (20%)"], ["Vị trí", "Mặt tiền đường Nguyễn Thị Minh Khai, P. Thuận Giao, cửa ngõ Đông Bắc TP.HCM (giáp QL13 & Mỹ Phước Tân Vạn)"], ["Quy mô toàn khu", "4,46 ha — Phân khu 1 mở bán rộng 1,82 ha chuẩn Luxury Compound 4 lớp an ninh"], ["Mật độ xây dựng", "Chỉ ~37,5% — ưu tiên tối đa mặt nước, sông lười & 8 Pods thủy liệu chuẩn Nhật"], ["Quy mô 3 tháp", "Tháp A1 Onsen (36 tầng, đã lên tầng 22) · Tháp A2 Detox 1 (39 tầng) · Tháp A3 Detox 2 (39 tầng) + 3–4 tầng hầm"], ["Tổng sản phẩm", "~2.700 căn hộ cao cấp (Mio Studio, Nido 2PN 1WC, Amo 2PN 2WC, Rico 3PN Góc, Shophouse, Garden House)"], ["Pháp lý & Sở hữu", "Sổ hồng sở hữu lâu dài (VN) · 50 năm (NNN) — Tháp A1 đã đủ điều kiện ký HĐMB"], ["Thời gian bàn giao", "Dự kiến Quý I/2028 (Tháng 01/2028)"]], usps: ["Bảo chứng thương hiệu Nhật Bản cực hiếm ở phân khúc ~37–42 tr/m²: Mitsubishi (56%) & Tokyu Land (24%) nắm 80% cổ phần phát triển chuẩn Urban Hydrotherapy City.", "Mỗi tòa sở hữu cả một tầng 20 Thủy liệu trên không độc bản: Tháp A1 có Khoáng nóng Onsen nam/nữ & Hồ bơi tràn bờ; Tháp A2–A3 có Hồ bơi Aquatonic, Kneipp & Aqua Gym!", "Tháp A1 đã thi công thực tế lên tới tầng 22, pháp lý hoàn chỉnh GPXD cả 3 tháp & văn bản đủ điều kiện bán nhà hình thành trong tương lai.", "Chính sách 28/11/2026 quá tốt: Chỉ 15% ký HĐMB (~310–400 triệu), HTLS 0% 18–19 tháng, tặng 5 chỉ vàng (trừ 72,5 triệu trước VAT) & không nhận BL giảm thêm -1,8%!", "Sở hữu Giỏ hàng Quỹ căn chọn lọc (35+ căn đẹp tầng cao) song song Giỏ hàng CĐT."], locationSummary: "Nằm ngay mặt tiền Nguyễn Thị Minh Khai kết nối trực tiếp trục Quốc lộ 13 mở rộng 60m & Mỹ Phước Tân Vạn. Chỉ 3–5 phút tới AEON Mall Canary, Sân Golf Sông Bé và KCN VSIP 1 (nguồn chuyên gia Nhật/Hàn thuê cực mạnh).", connections: [{ place: "AEON Mall Canary & Sân Golf Sông Bé", time: "3 – 5 phút", note: "Trục Nguyễn Thị Minh Khai – Quốc lộ 13" }, { place: "KCN VSIP 1, BV Quốc tế Columbia & Becamex", time: "3 – 7 phút", note: "Đường Hữu Nghị / Quốc lộ 13" }, { place: "Lotte Mart & BV Quốc tế Hạnh Phúc", time: "8 – 10 phút", note: "Đại lộ Bình Dương (QL13 mở rộng 60m)" }, { place: "Nút giao Vành đai 3 & Làng Đại học QG", time: "10 – 15 phút", note: "Trục Mỹ Phước Tân Vạn – Vành đai 3" }, { place: "TP. Thủ Đức & Giga Mall Phạm Văn Đồng", time: "18 – 22 phút", note: "Quốc lộ 13 – Đại lộ Phạm Văn Đồng" }, { place: "Sân bay Tân Sơn Nhất & Ngã tư Hàng Xanh", time: "25 – 30 phút", note: "Thẳng QL13 mở rộng & quy hoạch Metro số 2" }], productLines: [{ code: "Mio · Studio", area: "34,8 – 38,3 m²", price: "2,07 – 2,25 tỷ (VAT)", desc: "Vốn 15% ~310–338 triệu. Cực kỳ hút chuyên gia Nhật/Hàn làm việc tại VSIP 1." }, { code: "Nido · 2PN 1WC", area: "51,8 – 54,5 m²", price: "2,45 – 2,75 tỷ (VAT)", desc: "2 phòng ngủ riêng biệt dưới 2,8 tỷ, sản phẩm chủ lực dễ mua nhất cho gia đình trẻ." }, { code: "Amo · 2PN 2WC", area: "64,2 – 66,6 m²", price: "2,65 – 3,15 tỷ (VAT)", desc: "Bếp mở + 2 WC + bản góc 2 mặt thoáng đối lưu gió trời cực mạnh." }, { code: "Rico · 3PN Góc", area: "88,5 – 88,7 m²", price: "3,65 – 4,10 tỷ (VAT)", desc: "Căn góc rộng thoáng chuẩn sống Nhật cho gia đình đa thế hệ." }], masterAmenities: ["8 Pods trị liệu mặt đất chuẩn Nhật & Sông lười cảnh quan bao quanh 3 tháp", "Mô hình Luxury Compound khép kín 4 lớp an ninh chuẩn Nhật Bản", "Công viên nội khu, vườn thiền Zen, khu vui chơi trẻ em & phố Shophouse khối đế 3 tầng", "3–4 tầng hầm đỗ xe thông minh đáp ứng thoải mái nhu cầu cư dân"], towerNotes: { A1: { tag: "Tháp A1 Onsen (36 Tầng · Đã lên tầng 22)", highlights: ["Tiến độ nhanh nhất dự án (đã lên tầng 22, đủ điều kiện ký HĐMB)", "Tầng 20 Onsen Trên Không (21 tiện ích): Khoáng nóng Onsen Nam/Nữ, Hồ bơi tràn bờ, Jacuzzi, Aqua Gym", "Tầng 30 Sky Terrace & BBQ riêng · Tầng Mái Vườn Trên Mây & Ngắm Sao"] }, A2: { tag: "Tháp A2 Detox 1 (39 Tầng)", highlights: ["Mật độ cực thoáng chỉ 21 căn/sàn dọc sông lười", "Tầng 20 Detox Aquatonic (10 tiện ích): Hồ bơi Aquatonic, Đường dạo liệu pháp Kneipp, Vườn thiền trên mây", "Tầng 30 Sky Terrace & BBQ riêng · Tầng Mái Rạp Phim Ngoài Trời & Vườn Võng"] }, A3: { tag: "Tháp A3 Detox 2 Aquatonic (39 Tầng · Đang mở bán mạnh)", highlights: ["Trực diện dòng sông lười cảnh quan, chỉ 21 căn/sàn cực kỳ riêng tư", "Tầng 20 Detox Aquatonic: Hồ bơi Aquatonic, Aqua Gym thủy lực, Sàn Yoga & Kneipp", "Tầng 30 Sky Terrace & BBQ · Tầng Mái Rạp Chiếu Phim Ngoài Trời & Khán đài ngắm thành phố"] } }, csbhHighlights: ["Chính sách 28/11/2026: Quà tặng 05 Chỉ Vàng (trừ thẳng 72.500.000đ vào giá trước VAT)!", "Không nhận Bảo lãnh Ngân hàng: Chiết khấu thêm -1,8% trên giá bán chưa VAT.", "PA 1 Vay HTLS 0% trong 18–19 tháng: Chỉ đóng 15% ký HĐMB, ngân hàng giải ngân 70% (35% + 35%).", "Thanh toán sớm / tiến độ chuẩn hưởng giá bán ưu đãi trực tiếp theo đúng bảng giá live trên Giỏ hàng."], csbhCompare: [["PA 1: Vay HTLS 0% 18–19T", "Chỉ 15% ký HĐMB (~310–450tr)", "NH giải ngân 70% · HTLS 0% 18–19T", "Gia đình trẻ vốn nhẹ hoặc nhà đầu tư dùng đòn bẩy"], ["PA 2: Tiến độ Chuẩn", "Đóng giãn theo tiến độ xây dựng", "Giá chuẩn thấp hơn gói vay ~4%", "Khách dòng tiền đều không muốn vay NH"], ["PA 3: Thanh toán Sớm (TTS)", "Đóng nhanh đợt đầu", "Giá thấp nhất (tiết kiệm ~6–7% so với vay)", "Khách sẵn tiền mặt săn biên độ tốt nhất"]], legalDocs: [{ status: "ok", title: "Quy hoạch chi tiết 1/500 & Chấp thuận Chủ trương đầu tư", desc: "Pháp lý dự án Khu nhà ở phức hợp cao tầng Thuận An 1 đã phê duyệt đầy đủ." }, { status: "ok", title: "Giấy phép xây dựng đủ cả 2 giai đoạn", desc: "GPXD GĐ1 (móng, cọc, tường vây) và GPXD GĐ2 (phần hầm & phần thân cho cả 3 tháp A1, A2, A3)." }, { status: "ok", title: "Đủ điều kiện bán nhà ở hình thành trong tương lai (Tháp A1)", desc: "Đã ký HĐMB trực tiếp; Tháp A1 đã thi công lên tầng 22." }, { status: "ok", title: "Hình thức sở hữu: Sổ hồng Lâu dài", desc: "Sở hữu lâu dài đối với công dân Việt Nam · 50 năm đối với người nước ngoài." }], handoverSpecs: ["Cửa chính gỗ công nghiệp chống cháy PCCC + Khóa thông minh 4 chức năng (vân tay, mã số, thẻ từ, chìa cơ).", "Tủ bếp trên & dưới chống ẩm, mặt đá nhân tạo, chậu + vòi inox 304, bếp từ & máy hút mùi thương hiệu Âu/Nhật.", "Thiết bị vệ sinh hoàn thiện cao cấp, sàn gỗ phòng ngủ ấm cúng chuẩn căn hộ Nhật Bản."], faqs: [{ q: "Khác biệt lớn nhất của Monrei Saigon so với các dự án quanh QL13 là gì?", a: "Monrei có 80% vốn phát triển trực tiếp từ Nhật Bản (Mitsubishi 56% + Tokyu Land 24%), mô hình compound khép kín yên tĩnh chuẩn Thủy liệu Onsen/Aquatonic tầng 20 nhưng mức giá chỉ từ ~37–42 triệu/m²." }, { q: "Tháp A1 và A3 khác nhau thế nào để chọn cho khách?", a: "Tháp A1 Onsen (36 tầng) đã lên tới tầng 22, có khoáng nóng Onsen T20 và ký HĐMB ngay; Tháp A3 Detox 2 (39 tầng) mật độ siêu thoáng chỉ 21 căn/sàn dọc sông lười với hồ bơi Aquatonic & Rạp phim tầng mái." }, { q: "Tổng vốn ban đầu cần chuẩn bị cho căn 2PN Nido là bao nhiêu?", a: "Căn 2PN Nido (~2,5 tỷ trọn gói) theo PA Vay chỉ cần chuẩn bị 15% ký HĐMB (~365–390 triệu, gồm 50 triệu cọc) và được miễn lãi 0% suốt 18–19 tháng đến sát ngày nhận nhà Q1/2028." }] }, lusso: { name: "Lusso Saigon & Lusso d’Arte", tagline: "Tổ hợp Branded Residences WorldHotels™ 5★ lớn nhất Châu Á – Thái Bình Dương · Trực diện Ga C9 Metro số 2", badge: "WorldHotels™ 5★ · Trực diện Ga Metro C9", kpis: [{ label: "Đơn giá 2PN từ", val: "Từ 43,4 tr/m²", sub: "1PN từ 2,16 tỷ · OfficeTel 1,61 tỷ", tone: "amber" }, { label: "Vốn ký HĐMB", val: "Chỉ 10% (~240tr)", sub: "Vay 75% · HTLS 0% 24T · ÂHG 60T", tone: "blue" }, { label: "Chiết khấu TTS", val: "Lên tới 14,5%", sub: "PA 1–5 + KH cũ + Mua ≥2 căn", tone: "emerald" }, { label: "Pháp lý & Bàn giao", val: "14 Sổ Đỏ · Lâu Dài", sub: "A1–A2 giao 12/2027 · Central", tone: "rose" }], overview: [["Tên thương mại", "Lusso Saigon (Tháp A1–A2: 1.136 căn) & BST Lusso d’Arte (Tháp B1–B2: 1.201 căn) thuộc đại đô thị La Pura"], ["Chủ đầu tư / Phát triển", "Tập đoàn Phát Đạt (HOSE: PDR) · Tổng vốn đầu tư riêng phân khu ~4.000 tỷ đồng"], ["Quản lý vận hành 5★", "WorldHotels™ (thuộc BWH Hotels – Hoa Kỳ) — tổ hợp Branded Residences lớn nhất Châu Á – Thái Bình Dương"], ["Tổng thầu thi công", "CENTRAL (đã thi công dầm sàn phần thân tốc độ cao, dự kiến bàn giao A1–A2 tháng 12/2027)"], ["Vị trí TOD độc tôn", "300m mặt tiền Quốc lộ 13 mở rộng 60m (8–10 làn) · Trực diện Ga C9 Bình Hòa Metro số 2 (QĐ 6569/QĐ-UBND)"], ["Quy mô 4 tháp mặt tiền", "4 tháp cao 39–40 tầng + 3 tầng hầm + Khối đế TTTM Lusso Plaza 5 tầng (20.000 m² có Rạp chiếu phim)"], ["Mật độ siêu VIP", "Chỉ 16 căn/sàn · 7–9 thang máy tốc độ cao (trung bình ~2 căn/thang máy)"], ["Dòng sản phẩm", "OfficeTel, Prime/Prime Plus (1PN/1PN+), Residences (2PN 1WC), Grand Residences (2PN 2WC), Signature (3PN), Sky Loft (T19), Sky Villa (T38–39)"], ["Pháp lý & Sở hữu", "14 Sổ đỏ nền tảng, 1/500, GPXD, HĐ Bảo lãnh NH · Sổ hồng lâu dài (VN) / 50 năm (NNN)"]], usps: ["Đón đầu quy hoạch TOD lịch sử: QĐ 6569/QĐ-UBND (03/10/2026) chốt tuyến Metro số 2 (33,2 km · 24 ga) với Ga C9 Bình Hòa đặt ngay trước cổng dự án!", "Thương hiệu khách sạn 5★ Mỹ WorldHotels™ (BWH Hotels) trực tiếp vận hành, quy mô Branded Residences lớn nhất Châu Á – Thái Bình Dương.", "Mật độ sàn cực hiếm: Chỉ 16 căn/sàn với 7–9 thang máy, có rạp chiếu phim trong khối đế Lusso Plaza 20.000 m², Hồ bơi vô cực tầng 20 view Landmark 81 & Sân Sky Pickleball trên mái cao nhất Việt Nam!", "CSBH 80/2026/SGKL-TB (17/10/2026) cực khủng: Chỉ 10% (~240tr) ký HĐMB, MB Bank HTLS 0% 24T & ân hạn gốc 60T, hoặc TTS chiết khấu tới 13,5%–14,5% + KH cũ (-1%) + Mua ≥2 căn (-1%) + Không BL (-1%)!", "Đang có sẵn 40+ căn Quỹ căn chọn lọc (từ OfficeTel 1,61 tỷ đến 1PN–3PN tầng đẹp) đồng bộ live trên Tab Giỏ hàng."], locationSummary: "Sở hữu 300m mặt tiền Đại lộ Quốc lộ 13 mở rộng 60m và vị trí TOD đắt giá bậc nhất khi trực diện Ga C9 Bình Hòa (Tuyến Metro số 2 theo QĐ 6569/QĐ-UBND), di chuyển vào trung tâm TP.HCM chỉ 15–20 phút không kẹt xe.", connections: [{ place: "Lusso Plaza 5 tầng (20.000m²), Rạp phim & Ga Metro C9", time: "0 phút (ngay chân tháp)", note: "Mô hình TOD bước chân ra ga Metro số 2" }, { place: "AEON Mall Canary, Sân Golf Sông Bé, Lotte Mart", time: "3 – 5 phút", note: "Cùng cụm BV Quốc tế Becamex & Hạnh Phúc" }, { place: "KCN VSIP 1, Việt Hương, Sóng Thần, Đồng An", time: "10 phút", note: "Tập trung hàng chục nghìn chuyên gia quốc tế thuê ở" }, { place: "TP. Thủ Đức, Làng ĐH Quốc gia & Khu CNC", time: "15 phút", note: "Kết nối nhanh Quốc lộ 13 – Phạm Văn Đồng" }, { place: "Ngã tư Hàng Xanh, Cầu Ba Son & Sân bay TSN", time: "15 – 20 phút", note: "Kết nối thẳng tuyến Metro số 2 & trục QL13 60m" }], productLines: [{ code: "OfficeTel (T3–T4)", area: "28 – 31 m²", price: "Từ 1,61 tỷ (CL)", desc: "Tổng giá thấp nhất phân khu (đang có nhiều căn Quỹ căn chọn lọc)." }, { code: "Prime / Prime Plus (1PN/1PN+)", area: "45 – 56 m²", price: "Từ 2,16 – 2,85 tỷ", desc: "Linh hoạt không gian +1, hiệu suất cho thuê chuyên gia cao nhất phân khu." }, { code: "Residences & Grand (2PN 1–2WC)", area: "61 – 71 m²", price: "Từ 3,00 – 4,10 tỷ", desc: "Dòng sản phẩm chủ lực 2PN thoáng rộng chuẩn 5★ WorldHotels™." }, { code: "Signature 3PN & Sky Loft / Sky Villa", area: "80 – 130+ m²", price: "Từ 4,50 – 8,5+ tỷ", desc: "Căn góc view Landmark 81, Loft trần cao T19 & Sky Villa Duplex T38–39 giới hạn." }], masterAmenities: ["TTTM Lusso Plaza 5 tầng (20.000 m²) tích hợp Rạp chiếu phim, KidZania & Phố ẩm thực đa quốc gia", "Grand Lobby 5★ chuẩn khách sạn WorldHotels™ & Dịch vụ Concierge quốc tế", "Hệ sinh thái hơn 150 tiện ích đa tầng toàn đại đô thị dưỡng lành La Pura", "3 tầng hầm thông minh, trường học, phòng khám & công viên nội khu xanh mát"], towerNotes: { A1: { tag: "Tháp A1 · Lusso 1 · Lusso Plaza (39 Tầng)", highlights: ["Khối đế 5 tầng TTTM Lusso Plaza 20.000 m² & Rạp chiếu phim ngay dưới chân tháp", "Chỉ 16 căn/sàn · Có tầng 19 Loft trần cao & tầng 38–39 Sky Villa Duplex", "Tầng 20 Aqua Sky Pool & Sky Pool Bar view Landmark 81 · Tầng Mái Sky Pickleball & BBQ Gourmet"] }, A2: { tag: "Tháp A2 · Lusso 2 · WorldHotels™ (39 Tầng)", highlights: ["Tâm điểm vận hành chuẩn khách sạn quốc tế WorldHotels™ 5★, bàn giao dự kiến T12/2027", "Mặt tiền trực diện Ga C9 Metro số 2 · Chỉ 16 căn/sàn siêu riêng tư", "Tầng 20 Aqua Sky Pool, Sky Fitness, Yoga Mindness · Tầng Mái Skyview Stage & Sky Pickleball"] }, B1: { tag: "Tháp B1 · Lusso d'Arte 1 (39 Tầng)", highlights: ["Thuộc Bộ sưu tập nghệ thuật Lusso d’Arte mặt tiền QL13, thiết kế căn hộ tối ưu ánh sáng", "Tầng 20 Aqua Sky Pool & Khu Boardgame PlayJoy · Tầng Mái Vườn Ánh Sáng Luminos & Sky Pickleball"] }, B2: { tag: "Tháp B2 · Lusso d'Arte 2 (39 Tầng)", highlights: ["Sở hữu thêm căn đặc thù Sky Signature 4PN (Tầng 12–13) cực hiếm cho gia đình lớn", "Tầng 20 Aqua Sky Pool & Vườn Sunshine · Tầng Mái Secret Garden, Sky Pickleball & BBQ Gourmet"] } }, csbhHighlights: ["CSBH 80/2026/SGKL-TB (17/10/2026): 5 phương án thanh toán linh hoạt nhất thị trường!", "PA 1 Vay HTLS 0% 24 tháng (Vay tới 75%, Ân hạn nợ gốc tới 60 tháng): Chỉ đóng 10% (~240 triệu) ký HĐMB!", "Thanh toán Chuẩn (PA 2) chiết khấu ngay -10%; TTS 50% (PA 3) chiết khấu -11,5%; TTS 70% (PA 4) chiết khấu tới -13,5%!", "Cộng dồn ưu đãi: Không nhận BL (-1,0%) + KH cũ mua thêm (-1,0%) + Mua từ 2 căn (-1,0%) + Voucher 500 USD (13 triệu)!"], csbhCompare: [["PA 1: Vay HTLS 0% 24T", "Chỉ 10% ký HĐMB (~240tr)", "Vay 75% · HTLS 0% 24T · Ân hạn gốc 60T", "Nhà đầu tư đón sóng Metro C9 dùng đòn bẩy tối đa"], ["PA 2: Tiến độ Chuẩn", "Đóng giãn theo tiến độ", "Chiết khấu trực tiếp -10%", "Khách thu nhập đều, muốn giảm thẳng 10% giá"], ["PA 3 / PA 4: Thanh toán Sớm", "50% hoặc 70% đợt đầu", "Chiết khấu -11,5% đến -13,5% (+BL/KH cũ)", "Khách sẵn dòng tiền săn tổng CK tới 14,5%–16,5%"], ["PA 5: Giãn 1%/tháng", "Đóng siêu nhẹ 1%/tháng", "Áp lực dòng tiền thấp nhất không cần vay NH", "Khách trẻ tích lũy đều hàng tháng"]], legalDocs: [{ status: "ok", title: "14 Sổ đỏ nền tảng toàn đại đô thị La Pura", desc: "Quỹ đất sạch hoàn chỉnh, minh bạch pháp lý cốt lõi từ Tập đoàn Phát Đạt (PDR)." }, { status: "ok", title: "QĐ 6569/QĐ-UBND (03/10/2026) — Ga C9 Metro số 2", desc: "Chính thức chốt hướng tuyến Metro số 2 dài 33,2 km (24 ga) với vị trí Ga C9 Bình Hòa ngay trước cổng dự án." }, { status: "ok", title: "HĐ Bảo lãnh Ngân hàng nhà ở hình thành trong tương lai", desc: "Đã ký kết hợp đồng bảo lãnh ngân hàng theo đúng quy định pháp luật; khách không nhận chứng thư BL được CK thêm -1%." }, { status: "ok", title: "Sổ hồng sở hữu Lâu dài & Xác lập BWH Hotels (15/10/2026)", desc: "Sổ hồng lâu dài cho người Việt Nam (50 năm NNN); bàn giao A1–A2 dự kiến tháng 12/2027." }], handoverSpecs: ["Bàn giao chuẩn Branded Residences 5★ quốc tế WorldHotels™: kính Low-E cách âm nhiệt, điều hòa, thiết bị bếp & vệ sinh thương hiệu cao cấp châu Âu.", "Đa dạng danh mục bàn giao riêng cho từng dòng: Căn tiêu chuẩn, Căn hoàn thiện nội thất (1PN–3PN), Văn phòng đa năng (OfficeTel), Loft & Sky Villa."], faqs: [{ q: "Ga Metro C9 Bình Hòa đã có quyết định chính thức chưa hay chỉ là tin đồn?", a: "Đã có văn bản chính thức: QĐ 6569/QĐ-UBND ban hành ngày 03/10/2026 chốt tuyến Metro số 2 nối dài 33,2 km gồm 24 nhà ga, trong đó Ga C9 Bình Hòa nằm ngay trước cổng khu đô thị La Pura / Lusso Saigon." }, { q: "Nếu thanh toán sớm 70% kết hợp ưu đãi thì tổng chiết khấu lên được bao nhiêu?", a: "Theo CSBH 17/10/2026: PA 4 TTS 70% (-13,5%) + Không nhận BL (-1,0%) + KH cũ (-1,0%) + Mua từ 2 căn (-1,0%) — bạn có thể bấm trực tiếp vào tab CSBH & PTG trong Salekit này để tính ra số tiền từng đồng!" }, { q: "Tháp A1–A2 (Lusso) và B1–B2 (Lusso d’Arte) khác nhau gì?", a: "Cả 4 tháp đều mặt tiền QL13, chỉ 16 căn/sàn, chung chuẩn WorldHotels™ 5★ & tiện ích T20/Mái. A1–A2 gắn liền khối đế TTTM Lusso Plaza 5 tầng & dự kiến bàn giao sớm nhất (12/2027); B1–B2 có thêm dòng căn đặc thù 4PN Sky Signature." }] }, orbis: { name: "The Orbis · Metronas Thủ Thiêm", tagline: "Phân khu mở bán đầu tiên của đại đô thị TOD 5.0 Metronas Thủ Thiêm · Phát triển bởi SonKim Land", badge: "Kick-off ~178 Tr/m² · 5%/Quý đến Q3/2030", kpis: [{ label: "Đơn giá Kick-off", val: "~178 tr/m²", sub: "Chưa VAT · 1PN–4PN, Duplex, Penthouse", tone: "amber" }, { label: "Lịch thanh toán", val: "5% / quý", sub: "20%/năm 2027–2029 · Bàn giao Q3/2030", tone: "blue" }, { label: "Booking & Gói VIP", val: "300Tr / 5 Tỷ", sub: "CK sớm 1% · VIP CK 3% + LS 7%", tone: "emerald" }, { label: "Quy mô The Orbis", val: "2 Tháp 53–60T", sub: "~1.000 căn · 9 thang máy/sàn · Đậu xe 1:1", tone: "rose" }], overview: [["Tên phân khu & Đô thị", "The Orbis — Phân khu đầu tiên của Metronas Thủ Thiêm (Đô thị phức hợp TOD 5.0 Ga Thủ Thiêm)"], ["Nhà phát triển dự án", "SonKim Land (chủ nhân The Metropole Thủ Thiêm, The OpusK, The 9 Stellars)"], ["Vị trí kim cương", "Mặt tiền đường Dương Lâm & Đại lộ Mai Chí Thọ, kết nối trực tiếp Ga Thủ Thiêm (TP. Thủ Đức)"], ["Quy mô The Orbis", "2 tòa tháp cao 53 tầng (Tower 01) & 60 tầng (Tower 02), 2 hầm, khối đế 7 tầng nổi, ~1.000 căn hộ"], ["Đặc quyền vận hành", "9 thang máy/sàn (thang riêng cho 3PN–4PN), chỗ đậu xe ô tô tỷ lệ 1:1, mảng xanh công viên 2,8 ha"], ["Cơ cấu diện tích", "1PN (50–63m²), 2PN (74–110m²), 3PN (172–206m²), 4PN (249–266m²), Duplex (160–480m²), Penthouse (229–1.020m²)"], ["Tiêu chuẩn bàn giao", "Bếp, hút mùi, lò nướng, rửa chén, tủ lạnh Bosch (Đức); chậu Blanco; tủ rượu Franke; máy lạnh âm trần & giặt sấy LG; TBVS Axent"], ["Tiến độ & Bàn giao", "Lịch thanh toán siêu giãn 5%/quý trong 4 năm · Dự kiến bàn giao Quý 3/2030"]], usps: ["Mảnh ghép mở bán đầu tiên của đại đô thị TOD 5.0 Metronas Thủ Thiêm — kết nối trực tiếp Ga Thủ Thiêm (Metro số 2, Đường sắt tốc độ cao Bắc–Nam & Đường sắt Thủ Thiêm – Long Thành).", "Bảo chứng chất lượng & khả năng tăng giá từ SonKim Land — đơn vị tạo lập chuẩn mực giá trị dẫn đầu tại bán đảo Thủ Thiêm.", "Thông số sản phẩm hiếm có: 9 thang máy/sàn, thang máy riêng cho 3PN–4PN, chỗ đậu xe ô tô 1:1 và hệ 25 tiện ích Onsen + Hồ bơi vô cực tầng 7.", "Lịch thanh toán siêu giãn chỉ 5%/quý (20%/năm từ 2027–2029) đến Quý 3/2030, giúp tối ưu đòn bẩy dòng tiền giai đoạn đầu.", "Bàn giao hoàn thiện hàng hiệu Châu Âu đồng bộ: Bosch (Đức), Blanco, Franke, LG Air Fresher & thiết bị vệ sinh Axent."], locationSummary: "Tọa lạc ngay góc Tây Bắc đại đô thị Metronas Thủ Thiêm, mặt tiền đường Dương Lâm, liền kề Ga Thủ Thiêm và Đại lộ Mai Chí Thọ — tâm điểm giao thoa giữa Quận 1, KĐT Sala và Cảng Hàng không Quốc tế Long Thành.", connections: [{ place: "Ga Thủ Thiêm (TOD 5.0)", time: "2 phút đi bộ", note: "Kết nối cầu đi bộ tầng 2 tới Metro số 2 & Đường sắt Long Thành" }, { place: "KĐT Sala & Đại lộ Mai Chí Thọ", time: "2 – 3 phút", note: "Trục 12 làn thẳng về Hầm Thủ Thiêm & trung tâm tài chính" }, { place: "Trung tâm Quận 1 (Cầu Ba Son)", time: "5 – 7 phút", note: "Kết nối trực tiếp qua Cầu Ba Son hoặc Hầm sông Sài Gòn" }, { place: "Nút giao An Phú & Cao tốc Long Thành", time: "3 phút", note: "Cửa ngõ cao tốc đi Đông Nam Bộ & Sân bay Long Thành" }, { place: "Sân bay Quốc tế Long Thành", time: "20 – 25 phút", note: "Trực tiếp bằng Đường sắt Thủ Thiêm – Long Thành ngay tại ga" }], faqs: [{ q: "Đơn giá dự kiến & phí Booking The Orbis Thủ Thiêm bao nhiêu?", a: "Tại Lễ Kick-off 14/12/2026, SonKim Land công bố đơn giá dự kiến khoảng 178 triệu/m² (chưa VAT & KPBT). Phí đăng ký tư vấn (Booking chuẩn) 300 triệu VNĐ (đăng ký trước 25/01/2027 nhận CK 1%) hoặc Gói Tư vấn VIP 5 tỷ VNĐ (ưu tiên chọn căn đẹp, CK 3% + lãi suất 7%/năm)." }, { q: "Lịch thanh toán The Orbis kéo dài bao lâu?", a: "Cực kỳ giãn dòng tiền đến Quý 3/2030: chỉ 5%/quý (tương đương 20%/năm trong các năm 2027, 2028, 2029), năm 2030 đóng 35% (nhận nhà Q3/2030) và 5% khi nhận Sổ hồng." }, { q: "Tháp 1 và Tháp 2 The Orbis khác nhau điểm nào?", a: "Tháp 1 cao 53 tầng (liền kề phía Ga Thủ Thiêm), Tháp 2 cao 60 tầng (biểu tượng cao nhất, góc thoáng view Sông Sài Gòn – Quận 1 & Rạch Cá Trê). Cả hai dùng chung khối đế 7 tầng tiện ích Hồ bơi vô cực, Onsen Nam/Nữ, Gym, Golf Simulator & 9 thang máy/sàn." }] } };
function oo(_0x4377d4) {
  const _0x1bebb9 = a0_0x5df3f;
  let _0x4a41a7 = fe(_0x4377d4);
  return { key: _0x4a41a7, ...no[_0x4a41a7] || no.qtopia };
}
function J(_0x5f55bd) {
  const _0x480296 = a0_0x5df3f;
  return String(_0x5f55bd ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function ao({ SLUG: _0x1d46a8, CFG: _0x163071, ASSETS_BASE: _0x339b0b, state: _0x594819, dom: _0x3aa8b0, bridge: _0x28c7c9, studio: _0x3b80eb, showToast: _0x3b3b38, saveCanvasToDevice: _0x4f4aa3, openInventoryDrawer: _0x14017e, jumpToInventoryUnit: _0x2d40fe, syncInventory: _0x26c5b5, getBrandFooter: _0x5e2b5f, getSaleProfile: _0x439fd1 }) {
  const _0x283025 = a0_0x5df3f;
  let _0x33d6cf = oo(_0x1d46a8), _0x5cdf75 = "overview", _0x74b78f = 0, _0x3e56b7 = 0, _0x48fb9f = null;
  function _0x53cf7c() {
    const _0x3ebd41 = _0x283025;
    if (document.getElementById("qt3d-sk-css")) return;
    let _0xd789f8 = document.createElement("style");
    _0xd789f8.id = "qt3d-sk-css", _0xd789f8.textContent = `
      .qt3d-st-btn.is-sk-btn {
        background: linear-gradient(135deg, #2563eb 0%, #4f46e5 100%) !important;
        border: none !important;
        color: #ffffff !important;
        font-weight: 800 !important;
        box-shadow: 0 4px 14px rgba(37, 99, 235, 0.34);
      }
      .qt3d-st-btn.is-sk-btn:hover, .qt3d-st-btn.is-sk-btn.is-active {
        filter: brightness(1.07);
        box-shadow: 0 6px 18px rgba(79, 70, 229, 0.42);
      }
      #qt3d-salekit-modal {
        position: fixed; inset: 0; z-index: 86;
        background: rgba(15, 23, 42, 0.54); backdrop-filter: blur(10px);
        display: none; align-items: center; justify-content: center; padding: 14px;
      }
      #qt3d-salekit-modal.is-open { display: flex; }
      .qt3d-sk-shell {
        width: 100%; max-width: min(1040px, 96vw); height: min(88dvh, 840px);
        background: #ffffff; border-radius: 22px; overflow: hidden;
        box-shadow: 0 28px 72px rgba(15, 23, 42, 0.30);
        border: 1px solid rgba(15, 23, 42, 0.10);
        display: flex; flex-direction: column; color: #0f172a;
      }
      .qt3d-sk-head {
        background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 52%, #06b6d4 100%);
        padding: 14px 18px; display: flex; align-items: center; justify-content: space-between; gap: 10px;
        color: #ffffff; flex-shrink: 0;
      }
      .qt3d-sk-head-l { min-width: 0; }
      .qt3d-sk-kicker {
        display: inline-block; font-size: 10.5px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase;
        background: rgba(255, 255, 255, 0.18); border: 1px solid rgba(255, 255, 255, 0.32);
        padding: 2px 9px; border-radius: 99px; margin-bottom: 4px; color: #fef9c3;
      }
      .qt3d-sk-head h2 { margin: 0; font-size: 17px; font-weight: 900; line-height: 1.25; color: #ffffff; }
      .qt3d-sk-head p { margin: 2px 0 0; font-size: 11.5px; color: #e0f2fe; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .qt3d-sk-hacts { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
      .qt3d-sk-copyall {
        height: 32px; padding: 0 11px; border-radius: 99px; border: 1px solid rgba(255, 255, 255, 0.38);
        background: rgba(255, 255, 255, 0.16); color: #ffffff; font-family: inherit;
        font-size: 11.5px; font-weight: 800; cursor: pointer; white-space: nowrap;
      }
      .qt3d-sk-copyall:hover { background: rgba(255, 255, 255, 0.28); }
      .qt3d-sk-close {
        width: 32px; height: 32px; border-radius: 10px; border: none;
        background: rgba(255, 255, 255, 0.20); color: #ffffff; font-size: 15px; font-weight: 800; cursor: pointer;
      }
      .qt3d-sk-close:hover { background: rgba(255, 255, 255, 0.34); }

      /* 7 Pill Sub-Tabs */
      .qt3d-sk-nav {
        display: flex; align-items: center; gap: 6px; padding: 10px 16px;
        background: #f8fafc; border-bottom: 1.5px solid #e2e8f0;
        overflow-x: auto; scrollbar-width: none; flex-shrink: 0;
      }
      .qt3d-sk-nav::-webkit-scrollbar { display: none; }
      .qt3d-sk-tab {
        display: inline-flex; align-items: center; gap: 5px; height: 35px; padding: 0 13px;
        border-radius: 999px; border: 1.5px solid #cbd5e1; background: #ffffff;
        color: #1e293b; font-family: inherit; font-size: 12.5px; font-weight: 800;
        cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.16s ease;
      }
      .qt3d-sk-tab:hover { border-color: #3b82f6; color: #1d4ed8; background: #eff6ff; }
      .qt3d-sk-tab.is-active {
        background: linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%);
        border-color: transparent; color: #ffffff;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28);
      }

      /* Main Scrollable White Body */
      .qt3d-sk-body {
        flex: 1 1 auto; overflow-y: auto; padding: 16px 18px 22px; background: #ffffff;
      }
      .qt3d-sk-sec { display: flex; flex-direction: column; gap: 14px; }
      .qt3d-sk-stitle {
        margin: 0; font-size: 15px; font-weight: 900; color: #0f172a;
        display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
      }
      .qt3d-sk-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
      .qt3d-sk-kpi {
        border-radius: 14px; padding: 12px 13px; border: 1.5px solid #e2e8f0;
        display: flex; flex-direction: column; gap: 3px;
      }
      .qt3d-sk-kpi.is-amber { background: linear-gradient(135deg, #fffbeb, #ffedd5); border-color: #fdba74; }
      .qt3d-sk-kpi.is-blue  { background: linear-gradient(135deg, #eff6ff, #e0f2fe); border-color: #93c5fd; }
      .qt3d-sk-kpi.is-emerald { background: linear-gradient(135deg, #ecfdf5, #d1fae5); border-color: #6ee7b7; }
      .qt3d-sk-kpi.is-rose  { background: linear-gradient(135deg, #fff1f2, #ffe4e6); border-color: #fda4af; }
      .qt3d-sk-kpi span { font-size: 11px; font-weight: 800; color: #475569; text-transform: uppercase; }
      .qt3d-sk-kpi b { font-size: 16px; font-weight: 900; color: #0f172a; }
      .qt3d-sk-kpi small { font-size: 11px; font-weight: 700; color: #334155; }

      /* Clean White Tables & Info Cards */
      .qt3d-sk-card {
        background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 14px; padding: 13px 15px;
      }
      .qt3d-sk-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
      .qt3d-sk-table th, .qt3d-sk-table td {
        padding: 9px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; vertical-align: top; line-height: 1.45;
      }
      .qt3d-sk-table th { background: #f1f5f9; color: #1e293b; font-weight: 800; font-size: 12px; }
      .qt3d-sk-table td:first-child { font-weight: 800; color: #1e3a8a; width: 28%; }
      .qt3d-sk-table td { color: #0f172a; font-weight: 600; }
      .qt3d-sk-table tr:last-child td { border-bottom: none; }

      .qt3d-sk-ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; }
      .qt3d-sk-ul li {
        display: flex; gap: 9px; align-items: flex-start; font-size: 13px; font-weight: 700;
        color: #0f172a; line-height: 1.5; background: #ffffff; border: 1px solid #e2e8f0;
        padding: 9px 12px; border-radius: 11px;
      }
      .qt3d-sk-ul li i {
        font-style: normal; width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0;
        background: linear-gradient(135deg, #2563eb, #0ea5e9); color: #ffffff;
        display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 900;
      }

      /* Connections Grid */
      .qt3d-sk-conn-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
      .qt3d-sk-conn {
        background: #ffffff; border: 1.5px solid #e2e8f0; border-radius: 12px; padding: 10px 12px;
        display: flex; flex-direction: column; gap: 4px;
      }
      .qt3d-sk-conn-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
      .qt3d-sk-conn-top b { font-size: 13px; font-weight: 800; color: #0f172a; }
      .qt3d-sk-pill-time {
        background: linear-gradient(135deg, #f59e0b, #ea580c); color: #ffffff;
        font-size: 11px; font-weight: 800; padding: 2px 9px; border-radius: 99px; white-space: nowrap;
      }
      .qt3d-sk-conn small { font-size: 11.5px; font-weight: 600; color: #475569; }

      /* Image Cards (Zoomable!) */
      .qt3d-sk-imggrid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
      .qt3d-sk-imggrid.is-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .qt3d-sk-imgcard {
        background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 14px; overflow: hidden;
        display: flex; flex-direction: column; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
      }
      .qt3d-sk-imgbox {
        position: relative; background: #f8fafc; cursor: zoom-in; aspect-ratio: 16 / 10;
        display: flex; align-items: center; justify-content: center; overflow: hidden;
      }
      .qt3d-sk-imgbox img { width: 100%; height: 100%; object-fit: contain; display: block; }
      .qt3d-sk-imgbox.is-cover img { object-fit: cover; }
      .qt3d-sk-zoomtag {
        position: absolute; right: 8px; bottom: 8px; background: rgba(15, 23, 42, 0.78);
        color: #ffffff; font-size: 10.5px; font-weight: 800; padding: 3px 8px; border-radius: 99px;
      }
      .qt3d-sk-imgcap { padding: 10px 12px; display: flex; flex-direction: column; gap: 5px; }
      .qt3d-sk-imgcap b { font-size: 13px; font-weight: 800; color: #0f172a; }
      .qt3d-sk-imgcap small { font-size: 11.5px; font-weight: 600; color: #475569; line-height: 1.4; }

      /* Sub-Tower Selector Pills */
      .qt3d-sk-subpills { display: flex; flex-wrap: wrap; gap: 7px; }
      .qt3d-sk-subpill {
        height: 33px; padding: 0 13px; border-radius: 10px; border: 1.5px solid #cbd5e1;
        background: #ffffff; color: #1e293b; font-family: inherit; font-size: 12px; font-weight: 800; cursor: pointer;
      }
      .qt3d-sk-subpill.is-active {
        background: linear-gradient(135deg, #f59e0b, #ea580c); border-color: transparent; color: #ffffff;
        box-shadow: 0 4px 12px rgba(234, 88, 12, 0.28);
      }

      /* Amenity Chips */
      .qt3d-sk-amen-chips { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 8px; }
      .qt3d-sk-amen-chip {
        display: flex; align-items: center; gap: 7px; background: #ffffff; border: 1px solid #e2e8f0;
        border-radius: 9px; padding: 6px 9px; font-size: 12px; font-weight: 700; color: #0f172a;
      }
      .qt3d-sk-amen-chip span {
        width: 20px; height: 20px; border-radius: 50%; flex-shrink: 0;
        background: linear-gradient(135deg, #059669, #10b981); color: #ffffff;
        font-size: 10.5px; font-weight: 900; display: inline-flex; align-items: center; justify-content: center;
      }

      /* Legal & FAQ Cards */
      .qt3d-sk-legal-item {
        display: flex; gap: 11px; align-items: flex-start; background: #ffffff;
        border: 1.5px solid #e2e8f0; border-radius: 13px; padding: 11px 13px;
      }
      .qt3d-sk-legal-badge {
        flex-shrink: 0; padding: 3px 9px; border-radius: 99px; font-size: 11px; font-weight: 800; color: #ffffff;
        background: linear-gradient(135deg, #059669, #10b981);
      }
      .qt3d-sk-legal-badge.is-info { background: linear-gradient(135deg, #2563eb, #0ea5e9); }
      .qt3d-sk-faq {
        background: #ffffff; border: 1.5px solid #e2e8f0; border-radius: 12px; padding: 11px 13px;
      }
      .qt3d-sk-faq b { display: block; font-size: 13px; font-weight: 800; color: #1e3a8a; margin-bottom: 4px; }
      .qt3d-sk-faq p { margin: 0; font-size: 12.5px; font-weight: 600; color: #334155; line-height: 1.5; }

      /* Mobile Refinements (390px iPhone!) */
      @media (max-width: 780px) {
        #qt3d-salekit-modal { padding: 6px; }
        .qt3d-sk-shell { height: 93dvh; border-radius: 18px; }
        .qt3d-sk-head { padding: 12px 13px; }
        .qt3d-sk-head h2 { font-size: 15px; }
        .qt3d-sk-copyall span { display: none; }
        .qt3d-sk-nav { padding: 8px 10px; gap: 5px; }
        .qt3d-sk-tab { height: 32px; padding: 0 10px; font-size: 11.5px; }
        .qt3d-sk-body { padding: 12px 12px 20px; }
        .qt3d-sk-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .qt3d-sk-conn-grid, .qt3d-sk-imggrid, .qt3d-sk-imggrid.is-3, .qt3d-sk-amen-chips { grid-template-columns: 1fr; }
        .qt3d-sk-table td:first-child { width: 36%; }
        .qt3d-sk-table { font-size: 12px; }
      }
    `, document.head.appendChild(_0xd789f8);
  }
  function _0x4d9fd3(_0x55f7fd) {
    const _0x4a4c89 = _0x283025;
    _0x55f7fd && _0x3aa8b0.lightbox && _0x3aa8b0.lightboxImg && (_0x3aa8b0.lightboxImg.src = _0x55f7fd, _0x3aa8b0.lightbox.classList.add("is-open"));
  }
  function _0x4a55fd() {
    const _0x7254a3 = _0x283025;
    _0x48fb9f?.classList.remove("is-open");
  }
  function _0x478d2f() {
    const _0xd6e226 = _0x283025;
    let _0x9dcb4d = !!_0x3b80eb.isCleanMode, _0xc8c9ab = _0x439fd1?.() || {}, _0x9ee443 = _0x9dcb4d ? _0xc8c9ab.name ? "".concat(_0xc8c9ab.name, " gửi") : "Gửi" : "Gửi kèm", _0x4f063f = _0x9dcb4d ? _0xc8c9ab.name ? "👉 Mình muốn ".concat(_0xc8c9ab.name).concat(_0xc8c9ab.phone ? " (".concat(_0xc8c9ab.phone, ")") : "", " lọc căn đẹp & xuất phiếu tính giá thì nhắn nhé 😊") : "👉 Mình xem qua rồi nhắn lại để lọc căn đẹp & xuất phiếu tính giá chi tiết nhé 😊" : "👉 Mình muốn lọc căn đẹp tầng cao & xuất phiếu tính giá căn nào thì lưu lại nhé 😊", _0x45adcb = "".concat(window.location.origin).concat(window.location.pathname).concat(_0x9dcb4d ? "?clean=1" : "");
    return ["".concat(_0x9ee443, " mình bộ thông tin tóm tắt dự án ").concat(_0x33d6cf.name, " 👇"), "✨ ".concat(_0x33d6cf.tagline), ..._0x33d6cf.kpis.slice(0, 3).map((_0x1b61ab) => "• ".concat(_0x1b61ab.label, ": ").concat(_0x1b61ab.val, " (").concat(_0x1b61ab.sub, ")")), "🧊 Xem Sa bàn 3D & Mặt bằng từng căn: ".concat(_0x45adcb), _0x4f063f].join(`
`);
  }
  function _0x48be62(_0x19a770) {
    const _0x2462dd = _0x283025;
    let _0x4e848b = _0x3b80eb.isCleanMode ? _0x33d6cf.usps.filter((_0x45d6ad) => !/quỹ chọn lọc/i.test(_0x45d6ad)) : _0x33d6cf.usps;
    _0x19a770.innerHTML = `
      <div class="qt3d-sk-sec">
        <div class="qt3d-sk-kpis">
          `.concat(_0x33d6cf.kpis.map((_0xb53fbe) => `
            <div class="qt3d-sk-kpi is-`.concat(_0xb53fbe.tone, `">
              <span>`).concat(J(_0xb53fbe.label), `</span>
              <b>`).concat(J(_0xb53fbe.val), `</b>
              <small>`).concat(J(_0xb53fbe.sub), `</small>
            </div>
          `)).join(""), `
        </div>

        <h3 class="qt3d-sk-stitle">
          <span>🔥 Điểm Đắt Giá Chốt Khách (`).concat(J(_0x33d6cf.name), `)</span>
          <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-sk-copy-ov" style="flex:0 0 auto;height:32px;font-size:11.5px;">💬 Copy gửi khách Zalo</button>
        </h3>
        <ul class="qt3d-sk-ul">
          `).concat(_0x4e848b.map((_0x4bcd11, _0x5966d5) => "<li><i>".concat(_0x5966d5 + 1, "</i><span>").concat(J(_0x4bcd11), "</span></li>")).join(""), `
        </ul>

        <h3 class="qt3d-sk-stitle">📋 Thông Số Tổng Quan Chi Tiết</h3>
        <div class="qt3d-sk-card" style="padding:4px 10px;">
          <table class="qt3d-sk-table">
            <tbody>
              `).concat(_0x33d6cf.overview.map(([_0x59c7bb, _0x56ed43]) => "<tr><td>".concat(J(_0x59c7bb), "</td><td>").concat(J(_0x56ed43), "</td></tr>")).join(""), `
            </tbody>
          </table>
        </div>
      </div>
    `), _0x19a770.querySelector("#qt3d-sk-copy-ov").onclick = async () => {
      const _0x138ad9 = _0x2462dd;
      let _0x243de8 = _0x478d2f();
      try {
        await navigator.clipboard.writeText(_0x243de8), _0x3b3b38("Đã copy tóm tắt dự án gửi Zalo!");
      } catch {
        _0x3b3b38("Không thể copy tự động — vui lòng thử lại.");
      }
    };
  }
  function _0x30299e(_0x55e710) {
    const _0x2f2696 = _0x283025;
    let _0x588217 = _0x594819.data?.satImage ? _0x339b0b + _0x594819.data.satImage : "", _0x46b028 = _0x594819.data?.geo?.["masterplanImage"] ? _0x339b0b + _0x594819.data.geo.masterplanImage : "";
    _0x55e710.innerHTML = `
      <div class="qt3d-sk-sec">
        <div class="qt3d-sk-card" style="background:linear-gradient(135deg,#eff6ff,#f0f9ff);border-color:#93c5fd;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
            <b style="font-size:14px;color:#1e3a8a;">📍 Vị Trí Chiến Lược &amp; Hạ Tầng Đón Sóng</b>
            <button type="button" class="qt3d-ud-btn is-balcony" id="qt3d-sk-fly-map" style="flex:0 0 auto;height:32px;font-size:11.5px;">🗺️ Xem trực tiếp trên Sa bàn 3D</button>
          </div>
          <p style="margin:0;font-size:13px;font-weight:600;color:#1e293b;line-height:1.55;">`.concat(J(_0x33d6cf.locationSummary), `</p>
        </div>

        <h3 class="qt3d-sk-stitle">⏱️ Thời Gian Kết Nối Thực Tế</h3>
        <div class="qt3d-sk-conn-grid">
          `).concat(_0x33d6cf.connections.map((_0x5a70eb) => `
            <div class="qt3d-sk-conn">
              <div class="qt3d-sk-conn-top">
                <b>`.concat(J(_0x5a70eb.place), `</b>
                <span class="qt3d-sk-pill-time">`).concat(J(_0x5a70eb.time), `</span>
              </div>
              <small>`).concat(J(_0x5a70eb.note), `</small>
            </div>
          `)).join(""), `
        </div>

        `).concat(_0x588217 || _0x46b028 ? `
          <h3 class="qt3d-sk-stitle">🛰️ Bản Đồ Vệ Tinh &amp; Tổng Mặt Bằng (Chạm để phóng to)</h3>
          <div class="qt3d-sk-imggrid">
            `.concat(_0x46b028 ? `
              <div class="qt3d-sk-imgcard">
                <div class="qt3d-sk-imgbox is-cover" data-zoom="`.concat(J(_0x46b028), `">
                  <img src="`).concat(J(_0x46b028), '" alt="Tổng mặt bằng ').concat(J(_0x33d6cf.name), `" loading="lazy" />
                  <span class="qt3d-sk-zoomtag">🔍 Phóng to</span>
                </div>
                <div class="qt3d-sk-imgcap"><b>Tổng mặt bằng quy hoạch toàn khu</b><small>Đối chiếu vị trí từng tòa, trục đường &amp; tiện ích nội khu</small></div>
              </div>
            `) : "", `
            `).concat(_0x588217 ? `
              <div class="qt3d-sk-imgcard">
                <div class="qt3d-sk-imgbox is-cover" data-zoom="`.concat(J(_0x588217), `">
                  <img src="`).concat(J(_0x588217), '" alt="Vệ tinh ').concat(J(_0x33d6cf.name), `" loading="lazy" />
                  <span class="qt3d-sk-zoomtag">🔍 Phóng to</span>
                </div>
                <div class="qt3d-sk-imgcap"><b>Ảnh vệ tinh thực địa &amp; kết nối vùng</b><small>Góc nhìn toàn cảnh thực tế xung quanh dự án</small></div>
              </div>
            `) : "", `
          </div>
        `) : "", `
      </div>
    `), _0x55e710.querySelectorAll("[data-zoom]").forEach((_0x43cce1) => {
      const _0x23540e = _0x2f2696;
      _0x43cce1.onclick = () => _0x4d9fd3(_0x43cce1.dataset.zoom);
    }), _0x55e710.querySelector("#qt3d-sk-fly-map").onclick = () => {
      const _0x125843 = _0x2f2696;
      _0x4a55fd(), _0x28c7c9.exitFloorMode?.(), _0x3b3b38("Đã chuyển về Sa bàn 3D toàn cảnh & hạ tầng!");
    };
  }
  function _0x46fe94(_0x1873d4) {
    const _0x23a037 = _0x283025;
    let _0x5a8d25 = _0x594819.data?.towers || [];
    _0x74b78f >= _0x5a8d25.length && (_0x74b78f = 0);
    let _0x2b59d9 = _0x5a8d25[_0x74b78f], _0xc2fd0e = _0x594819.data?.geo?.["masterplanImage"] ? _0x339b0b + _0x594819.data.geo.masterplanImage : "", _0xaee99f = /* @__PURE__ */ new Set(), _0x3c0dee = [];
    for (let _0x463875 of _0x2b59d9?.["floorGroups"] || []) {
      if (_0x463875.isAmenity || !_0x463875.planImg) continue;
      let _0x2b4fae = "".concat(_0x463875.planImg, "|").concat(_0x463875.label);
      _0xaee99f.has(_0x2b4fae) || (_0xaee99f.add(_0x2b4fae), _0x3c0dee.push({ label: _0x463875.label, img: _0x339b0b + _0x463875.planImg, floor: _0x463875.floors?.[0] || _0x2b59d9.defaultFloor || 10, unitCount: (_0x463875.units || []).length }));
    }
    let _0x1555d7 = /* @__PURE__ */ new Map();
    for (let _0x1072e6 of _0x5a8d25) for (let _0x3a3255 of _0x1072e6.floorGroups || []) for (let _0x581671 of _0x3a3255.units || []) {
      if (!_0x581671.layoutImg) continue;
      let _0x3e3898 = "".concat(_0x581671.type, "|").concat(_0x581671.layoutImg);
      _0x1555d7.has(_0x3e3898) || _0x1555d7.set(_0x3e3898, { type: _0x581671.type, img: _0x339b0b + _0x581671.layoutImg, nfa: _0x581671.nfa || "", nsa: _0x581671.nsa || "", towerName: _0x1072e6.shortName || _0x1072e6.id });
    }
    let _0x1ad1fc = Array.from(_0x1555d7.values());
    _0x1873d4.innerHTML = `
      <div class="qt3d-sk-sec">
        <h3 class="qt3d-sk-stitle">🏢 Mặt Bằng Tầng Từng Tòa (Bấm mở thẳng tầng 3D)</h3>
        <div class="qt3d-sk-subpills" id="qt3d-sk-ptowers">
          `.concat(_0x5a8d25.map((_0x2ed540, _0x18d26e) => `
            <button type="button" class="qt3d-sk-subpill `.concat(_0x18d26e === _0x74b78f ? "is-active" : "", '" data-tidx="').concat(_0x18d26e, '">').concat(J(_0x2ed540.shortName || _0x2ed540.id), `</button>
          `)).join(""), `
        </div>

        <div class="qt3d-sk-imggrid">
          `).concat(_0x3c0dee.slice(0, 8).map((_0x2c0705) => `
            <div class="qt3d-sk-imgcard">
              <div class="qt3d-sk-imgbox" data-zoom="`.concat(J(_0x2c0705.img), `">
                <img src="`).concat(J(_0x2c0705.img), '" alt="').concat(J(_0x2c0705.label), `" loading="lazy" />
                <span class="qt3d-sk-zoomtag">🔍 Phóng to</span>
              </div>
              <div class="qt3d-sk-imgcap">
                <b>`).concat(J(_0x2c0705.label), `</b>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:2px;">
                  <small>`).concat(_0x2c0705.unitCount ? "".concat(_0x2c0705.unitCount, " căn/sàn") : "Bản vẽ CĐT chính thức", `</small>
                  <button type="button" class="qt3d-ud-btn is-balcony" data-open3d-t="`).concat(_0x74b78f, '" data-open3d-f="').concat(_0x2c0705.floor, `" style="flex:0 0 auto;height:29px;font-size:11px;padding:0 10px;">🧊 Xem tầng 3D</button>
                </div>
              </div>
            </div>
          `)).join(""), `
        </div>

        <h3 class="qt3d-sk-stitle">📐 Các Dòng Sản Phẩm &amp; Layout Chi Tiết</h3>
        <div class="qt3d-sk-card" style="padding:4px 10px;">
          <table class="qt3d-sk-table">
            <thead><tr><th>Dòng căn</th><th>Diện tích</th><th>Khung giá</th><th>Định vị &amp; Khai thác</th></tr></thead>
            <tbody>
              `).concat(_0x33d6cf.productLines.map((_0x59bea7) => {
      const _0x1ffe03 = _0x23a037;
      let _0x132710 = _0x3b80eb.isCleanMode ? String(_0x59bea7.price || "").replace(/\s*\(CL\)/gi, "") : _0x59bea7.price, _0x202953 = _0x3b80eb.isCleanMode ? String(_0x59bea7.desc || "").replace(/\s*\([^)]*Quỹ chọn lọc[^)]*\)/gi, "") : _0x59bea7.desc;
      return "<tr><td>".concat(J(_0x59bea7.code), "</td><td>").concat(J(_0x59bea7.area), '</td><td style="color:#c2410c;font-weight:800;">').concat(J(_0x132710), "</td><td>").concat(J(_0x202953), "</td></tr>");
    }).join(""), `
            </tbody>
          </table>
        </div>

        `).concat(_0x1ad1fc.length ? `
          <div class="qt3d-sk-imggrid is-3">
            `.concat(_0x1ad1fc.map((_0xb6c88) => `
              <div class="qt3d-sk-imgcard">
                <div class="qt3d-sk-imgbox" data-zoom="`.concat(J(_0xb6c88.img), `">
                  <img src="`).concat(J(_0xb6c88.img), '" alt="').concat(J(_0xb6c88.type), `" loading="lazy" />
                  <span class="qt3d-sk-zoomtag">🔍 Phóng to</span>
                </div>
                <div class="qt3d-sk-imgcap">
                  <b>`).concat(J(_0xb6c88.type), `</b>
                  <small>`).concat(_0xb6c88.nfa ? "Tim tường ".concat(J(_0xb6c88.nfa)) : "").concat(_0xb6c88.nsa ? " · TT ".concat(J(_0xb6c88.nsa)) : "", `</small>
                </div>
              </div>
            `)).join(""), `
          </div>
        `) : "", `

        `).concat(_0xc2fd0e ? `
          <h3 class="qt3d-sk-stitle">🗺️ Mặt Bằng Tổng Thể Dự Án</h3>
          <div class="qt3d-sk-imgcard">
            <div class="qt3d-sk-imgbox is-cover" style="aspect-ratio:16/9;" data-zoom="`.concat(J(_0xc2fd0e), `">
              <img src="`).concat(J(_0xc2fd0e), '" alt="Tổng mặt bằng ').concat(J(_0x33d6cf.name), `" loading="lazy" />
              <span class="qt3d-sk-zoomtag">🔍 Phóng to toàn màn hình</span>
            </div>
          </div>
        `) : "", `
      </div>
    `), _0x1873d4.querySelectorAll("#qt3d-sk-ptowers button").forEach((_0x4107f7) => {
      const _0x338944 = _0x23a037;
      _0x4107f7.onclick = () => {
        const _0x40f694 = _0x338944;
        _0x74b78f = Number(_0x4107f7.dataset.tidx), _0x46fe94(_0x1873d4);
      };
    }), _0x1873d4.querySelectorAll("[data-zoom]").forEach((_0x5272f8) => {
      const _0x120e2f = _0x23a037;
      _0x5272f8.onclick = () => _0x4d9fd3(_0x5272f8.dataset.zoom);
    }), _0x1873d4.querySelectorAll("[data-open3d-t]").forEach((_0x36aa3d) => {
      _0x36aa3d.onclick = () => {
        const _0x40bc56 = a0_0x4940;
        let _0x160a27 = Number(_0x36aa3d.dataset.open3dT), _0x323c1b = Number(_0x36aa3d.dataset.open3dF);
        _0x4a55fd(), _0x28c7c9.enterFloorMode?.(_0x160a27, _0x323c1b);
      };
    });
  }
  function _0x99c254(_0x365e4a) {
    const _0xe48ac1 = _0x283025;
    let _0x5338ff = _0x594819.data?.towers || [];
    _0x3e56b7 >= _0x5338ff.length && (_0x3e56b7 = 0);
    let _0x5b1599 = _0x5338ff[_0x3e56b7], _0xb8d83b = _0x33d6cf.towerNotes?.[_0x5b1599?.id] || null, _0x274fb4 = (_0x5b1599?.["floorGroups"] || []).filter((_0x1c65cf) => _0x1c65cf.isAmenity || _0x1c65cf.amenities && _0x1c65cf.amenities.length > 0);
    _0x365e4a.innerHTML = `
      <div class="qt3d-sk-sec">
        <div class="qt3d-sk-card" style="background:linear-gradient(135deg,#ecfdf5,#f0fdfa);border-color:#6ee7b7;">
          <b style="font-size:14px;color:#065f46;display:block;margin-bottom:8px;">🌿 Hệ Tiện Ích Toàn Khu &amp; Khối Đế (`.concat(J(_0x33d6cf.name), `)</b>
          <ul class="qt3d-sk-ul">
            `).concat(_0x33d6cf.masterAmenities.map((_0x4935aa, _0x537d5f) => '<li><i style="background:linear-gradient(135deg,#059669,#10b981);">'.concat(_0x537d5f + 1, "</i><span>").concat(J(_0x4935aa), "</span></li>")).join(""), `
          </ul>
        </div>

        <h3 class="qt3d-sk-stitle">🏙️ Tiện Ích Đặc Quyền Theo Từng Tòa</h3>
        <div class="qt3d-sk-subpills" id="qt3d-sk-atowers">
          `).concat(_0x5338ff.map((_0x3923b6, _0x2b52f8) => `
            <button type="button" class="qt3d-sk-subpill `.concat(_0x2b52f8 === _0x3e56b7 ? "is-active" : "", '" data-tidx="').concat(_0x2b52f8, '">').concat(J(_0x3923b6.shortName || _0x3923b6.id), `</button>
          `)).join(""), `
        </div>

        `).concat(_0xb8d83b ? `
          <div class="qt3d-sk-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <div>
                <b style="font-size:14.5px;color:#0f172a;">`.concat(J(_0x5b1599.name || _0x5b1599.shortName), `</b>
                <div style="font-size:12px;font-weight:800;color:#2563eb;margin-top:2px;">★ `).concat(J(_0xb8d83b.tag), `</div>
              </div>
              <button type="button" class="qt3d-ud-btn is-gold" data-open3d-t="`).concat(_0x3e56b7, '" data-open3d-f="').concat(_0x5b1599.defaultFloor || 10, '" style="flex:0 0 auto;height:31px;font-size:11.5px;padding:0 11px;">🧊 Mở 3D ').concat(J(_0x5b1599.shortName), `</button>
            </div>
            <ul class="qt3d-sk-ul">
              `).concat(_0xb8d83b.highlights.map((_0x4b4b88, _0x47149a) => "<li><i>".concat(_0x47149a + 1, "</i><span>").concat(J(_0x4b4b88), "</span></li>")).join(""), `
            </ul>
          </div>
        `) : "", `

        `).concat(_0x274fb4.map((_0x811002) => {
      const _0xaaacde = _0xe48ac1;
      let _0xfc0562 = _0x811002.amenityCgiImg ? _0x339b0b + _0x811002.amenityCgiImg : "", _0xd5e355 = _0x811002.amenityFullImg ? _0x339b0b + _0x811002.amenityFullImg : _0x811002.planImg ? _0x339b0b + _0x811002.planImg : "", _0x11f281 = _0x811002.floors?.[0] || _0x5b1599.defaultFloor || 20;
      return `
            <div class="qt3d-sk-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <div>
                  <b style="font-size:14px;color:#0f172a;">✨ `.concat(J(_0x811002.amenityTitle || _0x811002.label), `</b>
                  `).concat(_0x811002.amenitySubtitle ? '<div style="font-size:11.5px;font-weight:600;color:#475569;margin-top:2px;">'.concat(J(_0x811002.amenitySubtitle), "</div>") : "", `
                </div>
                <button type="button" class="qt3d-ud-btn is-balcony" data-open3d-t="`).concat(_0x3e56b7, '" data-open3d-f="').concat(_0x11f281, `" style="flex:0 0 auto;height:31px;font-size:11.5px;padding:0 11px;">🧊 Xem tầng 3D này</button>
              </div>
              `).concat(_0xfc0562 || _0xd5e355 ? `
                <div class="qt3d-sk-imggrid" style="margin-bottom:10px;">
                  `.concat(_0xfc0562 ? '<div class="qt3d-sk-imgcard"><div class="qt3d-sk-imgbox is-cover" data-zoom="'.concat(J(_0xfc0562), '"><img src="').concat(J(_0xfc0562), '" alt="Phối cảnh tiện ích" loading="lazy" /><span class="qt3d-sk-zoomtag">🔍 Phối cảnh 3D</span></div></div>') : "", `
                  `).concat(_0xd5e355 ? '<div class="qt3d-sk-imgcard"><div class="qt3d-sk-imgbox" data-zoom="'.concat(J(_0xd5e355), '"><img src="').concat(J(_0xd5e355), '" alt="Sơ đồ tiện ích" loading="lazy" /><span class="qt3d-sk-zoomtag">🔍 Mặt bằng tiện ích</span></div></div>') : "", `
                </div>
              `) : "", `
              `).concat(_0x811002.amenities && _0x811002.amenities.length ? `
                <div class="qt3d-sk-amen-chips">
                  `.concat(_0x811002.amenities.map((_0x18cd64) => '<div class="qt3d-sk-amen-chip"><span>'.concat(J(_0x18cd64.num), "</span>").concat(J(_0x18cd64.name), "</div>")).join(""), `
                </div>
              `) : "", `
            </div>
          `);
    }).join(""), `
      </div>
    `), _0x365e4a.querySelectorAll("#qt3d-sk-atowers button").forEach((_0x3781b8) => {
      const _0x17c7f8 = _0xe48ac1;
      _0x3781b8.onclick = () => {
        const _0x2fbdcf = _0x17c7f8;
        _0x3e56b7 = Number(_0x3781b8.dataset.tidx), _0x99c254(_0x365e4a);
      };
    }), _0x365e4a.querySelectorAll("[data-zoom]").forEach((_0x4ba0e8) => {
      const _0x2c4e65 = _0xe48ac1;
      _0x4ba0e8.onclick = () => _0x4d9fd3(_0x4ba0e8.dataset.zoom);
    }), _0x365e4a.querySelectorAll("[data-open3d-t]").forEach((_0xc6d4d1) => {
      const _0x53691b = _0xe48ac1;
      _0xc6d4d1.onclick = () => {
        const _0x4d8826 = _0x53691b;
        _0x4a55fd(), _0x28c7c9.enterFloorMode?.(Number(_0xc6d4d1.dataset.open3dT), Number(_0xc6d4d1.dataset.open3dF));
      };
    });
  }
  function _0x436f1a(_0xaf1d3a) {
    const _0x1013f9 = _0x283025;
    let _0x45345b = ke(_0x1d46a8), _0x5a632a = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), _0x4c782b = {};
    for (let _0x58d627 of _0x45345b.fields) _0x4c782b[_0x58d627.id] = _0x58d627.default;
    let _0xd99d7d = [], _0x11f84d = (_0x3b80eb.inventory?.items || []).filter((_0x575a27) => !_0x575a27.isSold && _0x575a27.bestPrice > 1e8 && (!_0x3b80eb.isCleanMode || _0x575a27.source !== "excl"));
    if (_0x11f84d.length) {
      let _0x4fda6d = /* @__PURE__ */ new Set();
      for (let _0x527b01 of _0x11f84d) if (!_0x4fda6d.has(_0x527b01.typeBucket) && (_0x4fda6d.add(_0x527b01.typeBucket), _0xd99d7d.push({ label: "".concat(_0x527b01.code, " (").concat(_0x527b01.type, " · ").concat(_0x527b01.nfa || 50, "m²)"), code: _0x527b01.code, type: _0x527b01.type, nfa: _0x527b01.nfa || 50, nsa: _0x527b01.nsa || 45, price: _0x527b01.prices?.htls || _0x527b01.prices?.chuan || _0x527b01.bestPrice, prices: _0x527b01.prices }), _0xd99d7d.length >= 4)) break;
    }
    _0xd99d7d.length || _0xd99d7d.push({ label: "Studio mẫu (30m² · 1,2 tỷ)", code: "".concat(_0x33d6cf.name, " · Studio"), type: "Căn hộ Studio", nfa: 30, nsa: 26.5, price: 12e8 }, { label: "1PN+ mẫu (48m² · 2,15 tỷ)", code: "".concat(_0x33d6cf.name, " · 1PN+"), type: "Căn hộ 1PN+", nfa: 48, nsa: 43, price: 215e7 }, { label: "2PN mẫu (68m² · 3,5 tỷ)", code: "".concat(_0x33d6cf.name, " · 2PN"), type: "Căn hộ 2PN 2WC", nfa: 68, nsa: 62, price: 35e8 });
    let _0x393fe8 = _0x45345b.fields.map((_0xff2e4a) => _0xff2e4a.type === "select" ? '<label class="qt3d-ptg-f">'.concat(J(_0xff2e4a.label), '<select data-sk-opt="').concat(J(_0xff2e4a.id), '">').concat(_0xff2e4a.options.map((_0x47b869) => '<option value="'.concat(J(_0x47b869.value), '"').concat(_0x47b869.value === _0xff2e4a.default ? " selected" : "", ">").concat(J(_0x47b869.label), "</option>")).join(""), "</select></label>") : '<label class="qt3d-ptg-f">'.concat(J(_0xff2e4a.label), '<input type="number" data-sk-opt="').concat(J(_0xff2e4a.id), '" value="').concat(_0xff2e4a.default, '" step="').concat(_0xff2e4a.step || 1, '" min="').concat(_0xff2e4a.min || 0, '" max="').concat(_0xff2e4a.max || 999999999, '" /></label>')).join("");
    _0xaf1d3a.innerHTML = `
      <div class="qt3d-sk-sec">
        <div class="qt3d-sk-card" style="background:linear-gradient(135deg,#fffbeb,#ffedd5);border-color:#fdba74;">
          <b style="font-size:14px;color:#9a3412;display:block;margin-bottom:7px;">🎁 Điểm Nổi Bật `.concat(J(_0x45345b.policyLabel), `</b>
          <ul class="qt3d-sk-ul">
            `).concat(_0x33d6cf.csbhHighlights.map((_0x50d8ae, _0x1b8bb6) => '<li><i style="background:linear-gradient(135deg,#f59e0b,#ea580c);">'.concat(_0x1b8bb6 + 1, "</i><span>").concat(J(_0x50d8ae), "</span></li>")).join(""), `
          </ul>
        </div>

        <h3 class="qt3d-sk-stitle">📊 So Sánh Nhanh Các Phương Án Thanh Toán</h3>
        <div class="qt3d-sk-card" style="padding:4px 10px;overflow-x:auto;">
          <table class="qt3d-sk-table">
            <thead><tr><th>Phương án</th><th>Vốn ban đầu</th><th>Ưu đãi / Vay NH</th><th>Phù hợp với</th></tr></thead>
            <tbody>
              `).concat(_0x33d6cf.csbhCompare.map((_0x428334) => "<tr><td>".concat(J(_0x428334[0]), "</td><td><b>").concat(J(_0x428334[1]), "</b></td><td>").concat(J(_0x428334[2]), "</td><td>").concat(J(_0x428334[3]), "</td></tr>")).join(""), `
            </tbody>
          </table>
        </div>

        <h3 class="qt3d-sk-stitle">🧮 Tính Nhanh Phiếu Tính Giá Chuẩn Excel</h3>
        <div class="qt3d-sk-subpills" id="qt3d-sk-presets">
          `).concat(_0xd99d7d.map((_0x50a255, _0x2f36f5) => '<button type="button" class="qt3d-sk-subpill '.concat(_0x2f36f5 === 0 ? "is-active" : "", '" data-pidx="').concat(_0x2f36f5, '">⚡ ').concat(J(_0x50a255.label), "</button>")).join(""), `
        </div>

        <div class="qt3d-ptg-modal-grid">
          <div class="qt3d-ptg-card">
            <div class="qt3d-ptg-grid2">
              <label class="qt3d-ptg-f">Mã căn / Tên gọi
                <input type="text" id="qt3d-sk-code" value="`).concat(J(_0xd99d7d[0].code), `" />
              </label>
              <label class="qt3d-ptg-f">Tim tường (m²)
                <input type="number" id="qt3d-sk-nfa" step="0.01" value="`).concat(_0xd99d7d[0].nfa, `" />
              </label>
            </div>
            <div class="qt3d-ptg-grid2">
              <label class="qt3d-ptg-f">Giá gốc chưa VAT &amp; KPBT
                <input type="text" id="qt3d-sk-base" inputmode="numeric" value="`).concat(Math.round(_0xd99d7d[0].price).toLocaleString("vi-VN"), `" />
              </label>
              <label class="qt3d-ptg-f">Ngày cọc dự kiến
                <input type="date" id="qt3d-sk-date" value="`).concat(_0x5a632a, `" />
              </label>
            </div>
            <label class="qt3d-ptg-f">Phương thức thanh toán (CSBH)
              <select id="qt3d-sk-plan">`).concat(_0x45345b.plans.map((_0x17d2a4) => '<option value="'.concat(J(_0x17d2a4.id), '">').concat(J(_0x17d2a4.label), "</option>")).join(""), `</select>
            </label>
            <div class="qt3d-ptg-grid2">`).concat(_0x393fe8, `</div>
            <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-sk-ptg-dl" style="width:100%;height:40px;font-size:13px;">📄 Tải Phiếu Tính Giá (Lưu Album Ảnh)</button>
          </div>
          <div class="qt3d-ptg-res" id="qt3d-sk-ptg-res"></div>
        </div>
      </div>
    `);
    let _0x9a693b = _0xd99d7d[0], _0x414e8d = null, _0x34db69 = _0xaf1d3a.querySelector("#qt3d-sk-code"), _0x30fc00 = _0xaf1d3a.querySelector("#qt3d-sk-nfa"), _0x1ea635 = _0xaf1d3a.querySelector("#qt3d-sk-base"), _0x4186dd = _0xaf1d3a.querySelector("#qt3d-sk-date"), _0x2a9404 = _0xaf1d3a.querySelector("#qt3d-sk-plan"), _0x3b09e2 = _0xaf1d3a.querySelector("#qt3d-sk-ptg-res"), _0x313497 = !1, _0x43a0f1 = (_0x2782d5 = !1) => {
      const _0x5701ce = _0x1013f9;
      let _0x1c5669 = _0x45345b.plans.find((_0x2c955d) => _0x2c955d.id === _0x2a9404.value) || _0x45345b.plans[0];
      if (_0x2782d5 && _0x9a693b?.prices && !_0x313497) {
        let _0x1702b9 = _0x9a693b.prices[_0x1c5669.priceSlot];
        _0x1702b9 > 1e7 && (_0x1ea635.value = Math.round(_0x1702b9).toLocaleString("vi-VN"));
      }
      let _0x358ba5 = { ..._0x4c782b };
      _0xaf1d3a.querySelectorAll("[data-sk-opt]").forEach((_0x326e26) => {
        const _0x40d6ae = _0x5701ce;
        _0x358ba5[_0x326e26.dataset.skOpt] = _0x326e26.type === "number" ? Number(_0x326e26.value || 0) : _0x326e26.value;
      });
      let _0x3ef1bc = parseFloat(_0x30fc00.value) || 50, _0x258da7 = Ve({ slug: _0x1d46a8, planId: _0x2a9404.value, basePriceEx: Te(_0x1ea635.value), sheetPrices: _0x313497 ? null : _0x9a693b?.prices || null, nfa: _0x3ef1bc, nsa: +(_0x3ef1bc * 0.905).toFixed(2), unitType: _0x9a693b?.type || "Căn hộ", depositDate: _0x4186dd.value, opts: _0x358ba5 });
      if (_0x414e8d = _0x258da7, !_0x258da7.rawBase) {
        _0x3b09e2.innerHTML = '<div style="text-align:center;padding:24px;color:#475569;font-weight:700;">Nhập Giá gốc chưa VAT để tính tự động.</div>';
        return;
      }
      let _0xc5fa42 = _0x258da7.lines.map((_0x3952ef) => '<div class="qt3d-ptg-r is-disc"><span>'.concat(J(_0x3952ef.label), "</span><b>").concat(_0x3952ef.amount >= 0 ? "+" : "").concat(Ct(_0x3952ef.amount), "</b></div>")).join(""), _0x44b808 = _0x258da7.rows.map((_0x47a401) => {
        const _0x8bc8fc = _0x5701ce;
        let _0x29337 = _0x47a401.kh > 0 && _0x47a401.bank > 0 ? "KH ".concat(_t(_0x47a401.kh), " / NH ").concat(_t(_0x47a401.bank)) : _0x47a401.bank > 0 ? "NH ".concat(Ct(_0x47a401.bank)) : Ct(_0x47a401.kh);
        return "<tr><td><b>".concat(J(_0x47a401.stt), "</b></td><td>").concat(J(_0x47a401.name), '<div style="color:#64748b;font-size:10.5px;">').concat(J(_0x47a401.date), " · ").concat(J(_0x47a401.pct), "</div></td><td>").concat(J(_0x29337), "</td></tr>");
      }).join("");
      _0x3b09e2.innerHTML = `
        <div class="qt3d-ptg-r"><span>Giá gốc chưa VAT &amp; KPBT</span><b>`.concat(Ct(_0x258da7.rawBase), `</b></div>
        `).concat(_0xc5fa42, `
        <div class="qt3d-ptg-r"><span>Giá sau CK (chưa VAT)</span><b>`).concat(Ct(_0x258da7.priceEx), `</b></div>
        <div class="qt3d-ptg-r"><span>Thuế GTGT 10% (đã trừ QSDĐ)</span><b>`).concat(Ct(_0x258da7.vat), `</b></div>
        <div class="qt3d-ptg-r"><span>KPBT (2%)</span><b>`).concat(Ct(_0x258da7.kpbt), `</b></div>
        <div class="qt3d-ptg-r"><span>Tổng gồm VAT</span><b style="color:#1d4ed8;">`).concat(Ct(_0x258da7.priceIncVat), `</b></div>
        <div class="qt3d-ptg-totbox"><span>TỔNG TRỌN GÓI (VAT+KPBT)</span><b>`).concat(Ct(_0x258da7.priceTotal), `</b></div>
        <div class="qt3d-ptg-r"><span>💰 Vốn ký HĐMB (`).concat(Math.round((_0x258da7.plan.khInitPct || 0.1) * 100), '%)</span><b style="color:#15803d;">').concat(Ct(_0x258da7.initEquity), `</b></div>
        <div class="qt3d-ptg-gift">`).concat(J(_0x258da7.giftNote), `</div>
        <table class="qt3d-ptg-sched">
          <thead><tr><th>Đợt</th><th>Tiến độ dự kiến</th><th style="text-align:right;">Số tiền</th></tr></thead>
          <tbody>`).concat(_0x44b808, `</tbody>
        </table>
      `);
    };
    _0xaf1d3a.querySelectorAll("#qt3d-sk-presets button").forEach((_0x2f3a39) => {
      _0x2f3a39.onclick = () => {
        const _0x2678d5 = a0_0x4940;
        _0x9a693b = _0xd99d7d[Number(_0x2f3a39.dataset.pidx)], _0xaf1d3a.querySelectorAll("#qt3d-sk-presets button").forEach((_0x3e1ecc) => _0x3e1ecc.classList.toggle("is-active", _0x3e1ecc === _0x2f3a39)), _0x34db69.value = _0x9a693b.code, _0x30fc00.value = _0x9a693b.nfa, _0x1ea635.value = Math.round(_0x9a693b.price).toLocaleString("vi-VN"), _0x313497 = !1, _0x43a0f1(!0);
      };
    }), _0x1ea635.addEventListener("input", () => {
      _0x313497 = !0, _0x43a0f1(!1);
    }), _0x30fc00.addEventListener("input", () => _0x43a0f1(!1)), _0x4186dd.addEventListener("change", () => _0x43a0f1(!1)), _0x2a9404.addEventListener("change", () => {
      _0x313497 = !1, _0x43a0f1(!0);
    }), _0xaf1d3a.querySelectorAll("[data-sk-opt]").forEach((_0x5755c) => {
      const _0x58cb2d = _0x1013f9;
      _0x5755c.addEventListener("change", () => _0x43a0f1(!1)), _0x5755c.type === "number" && _0x5755c.addEventListener("input", () => _0x43a0f1(!1));
    }), _0xaf1d3a.querySelector("#qt3d-sk-ptg-dl").onclick = () => {
      const _0x24f1e2 = _0x1013f9;
      if (!_0x414e8d || !_0x414e8d.rawBase) {
        _0x3b3b38("Vui lòng nhập giá gốc chưa VAT!");
        return;
      }
      let _0x2b7f3b = parseFloat(_0x30fc00.value) || 50, _0xedf71b = { dispCode: _0x34db69.value.trim() || _0x33d6cf.name, type: _0x9a693b?.type || "Căn hộ", nfa: "".concat(_0x2b7f3b, " m²"), nsa: "".concat((_0x2b7f3b * 0.905).toFixed(2), " m²"), balcDir: "Theo mặt bằng CĐT" }, _0x245736 = tn({ slug: _0x1d46a8, data: _0x594819.data, info: _0xedf71b, ptg: _0x414e8d, hotlineDisplay: _0x163071.hotlineDisplay || "Tham khảo 3D", brandFooter: _0x5e2b5f ? _0x5e2b5f() : null }), _0x5cfd85 = "PTG_".concat(_0x1d46a8, "_").concat(_0xedf71b.dispCode.replace(/[^\w.-]/g, ""), fe(_0x1d46a8) === "qtopia" ? ".jpg" : "_16x9.jpg");
      _0x4f4aa3(_0x245736, _0x5cfd85, { mime: "image/jpeg", quality: 0.94, title: "Phiếu tính giá ".concat(_0xedf71b.dispCode), toastMsg: "Đã xuất Phiếu Tính Giá (".concat(_0x5cfd85, ")!") });
    }, _0x43a0f1(!1);
  }
  function _0x53e33d(_0x2db087) {
    const _0x52ed87 = _0x283025;
    let _0x3563ff = _0x3b80eb.inventory;
    if (!_0x3563ff) {
      _0x2db087.innerHTML = '<div class="qt3d-sk-card" style="text-align:center;padding:28px;"><b>Đang đồng bộ Giỏ hàng trực tuyến…</b></div>', _0x26c5b5?.(!1).then(() => {
        const _0x592782 = _0x52ed87;
        _0x5cdf75 === "inventory" && _0x48fb9f?.classList.contains("is-open") && _0x53e33d(_0x2db087);
      });
      return;
    }
    let _0x3949e5 = !!_0x3b80eb.isCleanMode, _0x2d2a25 = _0x3563ff.items.filter((_0x257948) => !_0x257948.isSold), _0x96e926 = _0x3949e5 ? _0x2d2a25.filter((_0x3f3916) => _0x3f3916.source !== "excl") : _0x2d2a25, _0x58b33d = _0x96e926.filter((_0x307d8a) => _0x307d8a.source === "cdt" || _0x307d8a.source === "catalog"), _0x509e33 = _0x3949e5 ? [] : _0x96e926.filter((_0xc10018) => _0xc10018.isExcl || _0xc10018.exclPool), _0x20521e = _0x96e926.filter((_0x3ba9e4) => _0x3ba9e4.bestPrice > 1e8).sort((_0x1f4b05, _0x49b2e7) => _0x1f4b05.bestPrice - _0x49b2e7.bestPrice), _0x2b8d4c = _0x20521e[0]?.bestPrice ? _t(_0x20521e[0].bestPrice) : "Liên hệ";
    _0x2db087.innerHTML = `
      <div class="qt3d-sk-sec">
        <div class="qt3d-sk-kpis" style="`.concat(_0x3949e5 ? "grid-template-columns:repeat(3,minmax(0,1fr));" : "", `">
          <div class="qt3d-sk-kpi is-emerald"><span>Tổng căn còn trống</span><b>`).concat(_0x96e926.length, " căn</b><small>").concat(_0x3563ff.isFallback ? "Bảng tham khảo" : "Live Google Sheet", `</small></div>
          <div class="qt3d-sk-kpi is-blue"><span>🏢 Giỏ hàng CĐT</span><b>`).concat(_0x58b33d.length, ` căn</b><small>Cập nhật liên tục</small></div>
          `).concat(_0x3949e5 ? "" : '<div class="qt3d-sk-kpi is-amber"><span>⭐ Quỹ chọn lọc</span><b>'.concat(_0x509e33.length, " căn</b><small>Quỹ căn chọn lọc</small></div>"), `
          <div class="qt3d-sk-kpi is-rose"><span>Giá thấp nhất</span><b>`).concat(J(_0x2b8d4c), `</b><small>Chưa VAT &amp; KPBT</small></div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <h3 class="qt3d-sk-stitle" style="margin:0;">⚡ Căn Đẹp Còn Trống Giá Tốt Nhất</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="qt3d-ud-btn" id="qt3d-sk-inv-sync" style="flex:0 0 auto;height:33px;font-size:11.5px;">↻ Đồng bộ mới</button>
            <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-sk-inv-full" style="flex:0 0 auto;height:33px;font-size:11.5px;">📦 Mở full Giỏ hàng &amp; Lọc</button>
          </div>
        </div>

        <div class="qt3d-sk-imggrid">
          `).concat((_0x20521e.length ? _0x20521e : _0x96e926).slice(0, 12).map((_0x2a497b, _0x166518) => `
            <div class="qt3d-inv-card" data-sk-inv="`.concat(_0x166518, `">
              <div class="qt3d-inv-ctop">
                <span class="qt3d-inv-code">`).concat(J(_0x2a497b.code), `</span>
                <div class="qt3d-inv-badges">
                  `).concat(!_0x3949e5 && (_0x2a497b.isExcl || _0x2a497b.exclPool) ? '<span class="qt3d-inv-b is-excl">⭐ Quỹ chọn lọc</span>' : '<span class="qt3d-inv-b is-cdt">🏢 Giỏ CĐT</span>', `
                  <span class="qt3d-inv-b is-ok">Còn trống</span>
                </div>
              </div>
              <div class="qt3d-inv-meta">
                <span>`).concat(J(_0x2a497b.type), `</span>
                `).concat(_0x2a497b.nfa ? "<span>· <b>".concat(_0x2a497b.nfa, " m²</b></span>") : "", `
                <span>· Tầng `).concat(J(_0x2a497b.floorRaw || String(_0x2a497b.floorNum)), `</span>
              </div>
              <div class="qt3d-inv-prices">
                `).concat(_0x2a497b.prices.chuan ? "<span>Chuẩn: <b>".concat(_t(_0x2a497b.prices.chuan), "</b></span>") : "", `
                `).concat(_0x2a497b.prices.htls ? "<span>Vay: <b>".concat(_t(_0x2a497b.prices.htls), "</b></span>") : "", `
                `).concat(_0x2a497b.prices.tts ? "<span>TTS: <b>".concat(_t(_0x2a497b.prices.tts), "</b></span>") : "", `
              </div>
              <div class="qt3d-inv-acts">
                <button type="button" data-act="3d">🏠 Xem 3D</button>
                <button type="button" data-act="ptg">🧮 Tính PTG</button>
                <button type="button" class="is-gold" data-act="quote">📤 Báo giá 16:9</button>
              </div>
            </div>
          `)).join(""), `
        </div>
      </div>
    `);
    let _0x4a35df = _0x20521e.length ? _0x20521e : _0x96e926;
    _0x2db087.querySelectorAll("[data-sk-inv]").forEach((_0x26c4b5) => {
      const _0x414986 = _0x52ed87;
      let _0x57661f = _0x4a35df[Number(_0x26c4b5.dataset.skInv)];
      _0x57661f && _0x26c4b5.querySelectorAll("button[data-act]").forEach((_0x58b087) => {
        const _0x2c3648 = _0x414986;
        _0x58b087.onclick = () => {
          const _0x124650 = _0x2c3648;
          _0x4a55fd(), _0x2d40fe?.(_0x57661f, _0x58b087.dataset.act);
        };
      });
    }), _0x2db087.querySelector("#qt3d-sk-inv-full").onclick = () => {
      _0x4a55fd(), _0x14017e?.(!0);
    }, _0x2db087.querySelector("#qt3d-sk-inv-sync").onclick = async () => {
      await _0x26c5b5?.(!0), _0x53e33d(_0x2db087);
    };
  }
  function _0x31a596(_0x5b642b) {
    const _0x568c0a = _0x283025;
    _0x5b642b.innerHTML = `
      <div class="qt3d-sk-sec">
        <h3 class="qt3d-sk-stitle">⚖️ Hồ Sơ Pháp Lý Kiểm Chứng (`.concat(J(_0x33d6cf.name), `)</h3>
        <div style="display:flex;flex-direction:column;gap:9px;">
          `).concat(_0x33d6cf.legalDocs.map((_0x38878b) => `
            <div class="qt3d-sk-legal-item">
              <span class="qt3d-sk-legal-badge `.concat(_0x38878b.status === "info" ? "is-info" : "", '">').concat(_0x38878b.status === "info" ? "📌 Thông tin" : "✅ Đã hoàn tất", `</span>
              <div>
                <b style="font-size:13.5px;color:#0f172a;display:block;margin-bottom:2px;">`).concat(J(_0x38878b.title), `</b>
                <span style="font-size:12.5px;font-weight:600;color:#334155;line-height:1.45;">`).concat(J(_0x38878b.desc), `</span>
              </div>
            </div>
          `)).join(""), `
        </div>

        <h3 class="qt3d-sk-stitle">🔑 Tiêu Chuẩn Bàn Giao Dự Kiến</h3>
        <ul class="qt3d-sk-ul">
          `).concat(_0x33d6cf.handoverSpecs.map((_0x2b1d1c, _0x1197a0) => '<li><i style="background:linear-gradient(135deg,#059669,#10b981);">'.concat(_0x1197a0 + 1, "</i><span>").concat(J(_0x2b1d1c), "</span></li>")).join(""), `
        </ul>

        <h3 class="qt3d-sk-stitle">💬 Hỏi Đáp Nhanh Khi Tư Vấn Khách (Xử Lý Từ Chối)</h3>
        <div style="display:flex;flex-direction:column;gap:9px;">
          `).concat(_0x33d6cf.faqs.map((_0x424dd4) => `
            <div class="qt3d-sk-faq">
              <b>❓ `.concat(J(_0x424dd4.q), `</b>
              <p>👉 `).concat(J(_0x424dd4.a), `</p>
            </div>
          `)).join(""), `
        </div>
      </div>
    `);
  }
  function _0x15e1dc() {
    const _0x2c209d = _0x283025;
    if (!_0x48fb9f) return;
    _0x48fb9f.querySelectorAll(".qt3d-sk-tab").forEach((_0x293d20) => _0x293d20.classList.toggle("is-active", _0x293d20.dataset.sktab === _0x5cdf75));
    let _0x4c0772 = _0x48fb9f.querySelector("#qt3d-sk-body");
    _0x4c0772.scrollTop = 0, _0x5cdf75 === "overview" ? _0x48be62(_0x4c0772) : _0x5cdf75 === "location" ? _0x30299e(_0x4c0772) : _0x5cdf75 === "plans" ? _0x46fe94(_0x4c0772) : _0x5cdf75 === "amenities" ? _0x99c254(_0x4c0772) : _0x5cdf75 === "csbh" ? _0x436f1a(_0x4c0772) : _0x5cdf75 === "inventory" ? _0x53e33d(_0x4c0772) : _0x5cdf75 === "legal" && _0x31a596(_0x4c0772);
  }
  function _0x1189f8() {
    const _0x292ad6 = _0x283025;
    return _0x53cf7c(), _0x48fb9f || (_0x48fb9f = document.createElement("div"), _0x48fb9f.id = "qt3d-salekit-modal", _0x48fb9f.innerHTML = `
      <div class="qt3d-sk-shell">
        <div class="qt3d-sk-head">
          <div class="qt3d-sk-head-l">
            <span class="qt3d-sk-kicker">📚 SALEKIT DỰ ÁN · TƯ VẤN NHANH</span>
            <h2>`.concat(J(_0x33d6cf.name), `</h2>
            <p>`).concat(J(_0x33d6cf.tagline), `</p>
          </div>
          <div class="qt3d-sk-hacts">
            <button type="button" class="qt3d-sk-copyall" id="qt3d-sk-copy-top">💬 <span>Copy tóm tắt</span></button>
            <button type="button" class="qt3d-sk-close" id="qt3d-sk-close" title="Đóng Salekit">✕</button>
          </div>
        </div>
        <div class="qt3d-sk-nav" id="qt3d-sk-nav">
          <button type="button" class="qt3d-sk-tab is-active" data-sktab="overview">📋 Tổng quan</button>
          <button type="button" class="qt3d-sk-tab" data-sktab="location">📍 Vị trí</button>
          <button type="button" class="qt3d-sk-tab" data-sktab="plans">📐 Mặt bằng</button>
          <button type="button" class="qt3d-sk-tab" data-sktab="amenities">✨ Tiện ích</button>
          <button type="button" class="qt3d-sk-tab" data-sktab="csbh">💰 CSBH &amp; PTG</button>
          <button type="button" class="qt3d-sk-tab" data-sktab="inventory">📦 Giỏ hàng</button>
          <button type="button" class="qt3d-sk-tab" data-sktab="legal">⚖️ Pháp lý</button>
        </div>
        <div class="qt3d-sk-body" id="qt3d-sk-body"></div>
      </div>
    `), document.body.appendChild(_0x48fb9f), _0x48fb9f.querySelector("#qt3d-sk-close").onclick = _0x4a55fd, _0x48fb9f.addEventListener("click", (_0x57de79) => {
      const _0x5ad27d = _0x292ad6;
      _0x57de79.target === _0x48fb9f && _0x4a55fd();
    }), _0x48fb9f.querySelector("#qt3d-sk-copy-top").onclick = async () => {
      const _0x4d5f8e = _0x292ad6;
      try {
        await navigator.clipboard.writeText(_0x478d2f()), _0x3b3b38("Đã copy tóm tắt dự án gửi khách!");
      } catch {
        _0x3b3b38("Không thể copy tự động.");
      }
    }, _0x48fb9f.querySelectorAll(".qt3d-sk-tab").forEach((_0x5ab4e0) => {
      const _0x1bfcb4 = _0x292ad6;
      _0x5ab4e0.onclick = () => {
        const _0x1e8ff7 = _0x1bfcb4;
        _0x5cdf75 = _0x5ab4e0.dataset.sktab, _0x15e1dc();
      };
    }), window.addEventListener("keydown", (_0x1daec7) => {
      const _0x54ed86 = _0x292ad6;
      _0x1daec7.key === "Escape" && _0x48fb9f.classList.contains("is-open") && _0x4a55fd();
    }), _0x48fb9f);
  }
  function _0x168312(_0x340417 = "overview") {
    const _0x228e56 = _0x283025;
    _0x1189f8(), _0x340417 && (_0x5cdf75 = _0x340417), _0x15e1dc(), _0x48fb9f.classList.add("is-open");
  }
  return { open: _0x168312, close: _0x4a55fd, mount: _0x1189f8 };
}
var na = "2026", io = "qt3d_unit_ov_v1::";
function oa(_0x37fbe2) {
  const _0x4a06e3 = a0_0x5df3f;
  try {
    let _0x2cd341 = JSON.stringify(_0x37fbe2), _0x189f68 = new TextEncoder().encode(_0x2cd341), _0x529b83 = "";
    for (let _0x16990e = 0; _0x16990e < _0x189f68.length; _0x16990e++) _0x529b83 += String.fromCharCode(_0x189f68[_0x16990e]);
    return btoa(_0x529b83).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}
function aa(_0x44ee4c) {
  const _0x5cba3a = a0_0x5df3f;
  try {
    let _0x590b99 = String(_0x44ee4c || "").replace(/-/g, "+").replace(/_/g, "/");
    for (; _0x590b99.length % 4; ) _0x590b99 += "=";
    let _0x5746be = atob(_0x590b99), _0x47a8d3 = new Uint8Array(_0x5746be.length);
    for (let _0x4cc5ce = 0; _0x4cc5ce < _0x5746be.length; _0x4cc5ce++) _0x47a8d3[_0x4cc5ce] = _0x5746be.charCodeAt(_0x4cc5ce);
    return JSON.parse(new TextDecoder().decode(_0x47a8d3));
  } catch {
    return null;
  }
}
function vn(_0x9055ac) {
  const _0x19cf5c = a0_0x5df3f;
  let _0xd55acb = String(_0x9055ac ?? "").replace(/[^\d]/g, "");
  if (!_0xd55acb) return "";
  let _0x243c81 = Number(_0xd55acb);
  return !Number.isFinite(_0x243c81) || _0x243c81 <= 0 ? "" : _0x243c81.toLocaleString("vi-VN") + " VNĐ";
}
function ia(_0x133ac3) {
  const _0xd7d5be = a0_0x5df3f;
  let _0x217b51 = String(_0x133ac3 ?? "").replace(/[^\d]/g, "");
  if (!_0x217b51) return "";
  let _0x16151f = Number(_0x217b51);
  return !Number.isFinite(_0x16151f) || _0x16151f <= 0 ? "" : _0x16151f >= 1e9 ? (_0x16151f / 1e9).toFixed(_0x16151f % 1e9 === 0 ? 1 : 2).replace(".", ",") + " tỷ" : _0x16151f >= 1e6 ? Math.round(_0x16151f / 1e6) + " triệu" : _0x16151f.toLocaleString("vi-VN") + " đ";
}
function sa(_0x5b9689) {
  const _0x2e39e4 = a0_0x5df3f;
  let _0x3de4ee = (_0x5b9689 || "").toLowerCase();
  return _0x3de4ee.includes("đông nam") ? "Đón nắng sáng dịu nhẹ, gió mát quanh năm, tránh nắng gắt buổi chiều." : _0x3de4ee.includes("đông bắc") ? "Đón nắng sớm nhẹ nhàng, không khí thoáng mát cả ngày." : _0x3de4ee.includes("đông") ? "Đón trọn bình minh buổi sáng, chiều cực kỳ mát mẻ." : _0x3de4ee.includes("bắc") ? "Ánh sáng tán xạ dịu đều suốt ngày, không bị chiếu nắng gắt trực diện." : _0x3de4ee.includes("nam") ? "Đón gió Nam mát lành, ánh sáng tự nhiên ổn định quanh năm." : _0x3de4ee.includes("tây nam") ? "Tầm nhìn hoàng hôn rực rỡ, đón gió thoáng từ chiều đến tối." : _0x3de4ee.includes("tây bắc") ? "View chiều hoàng hôn đẹp, thoáng rộng về phía núi/thành phố." : _0x3de4ee.includes("tây") ? "Ngắm trọn hoàng hôn buổi chiều, rất sáng tự nhiên." : "Thông thoáng tự nhiên, tối ưu ánh sáng và gió trời.";
}
function so(_0x1f639d) {
  const _0x399767 = a0_0x5df3f;
  let _0x283b46 = String(_0x1f639d || "Còn trống").trim();
  return /đã bán/i.test(_0x283b46) ? { text: "Đã bán", cls: "is-sold", color: "#ef4444" } : /đã cọc/i.test(_0x283b46) ? { text: "Đã cọc", cls: "is-booked", color: "#f97316" } : /giữ chỗ/i.test(_0x283b46) ? { text: "Giữ chỗ", cls: "is-hold", color: "#fbbf24" } : { text: "Còn trống", cls: "is-avail", color: "#22c55e" };
}
function ft(_0x9a1259) {
  const _0x487fc0 = a0_0x5df3f;
  return String(_0x9a1259 ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function en() {
  const _0x248064 = a0_0x5df3f;
  let _0x29a81f = navigator.userAgent || "";
  return /iPhone|iPad|iPod|Android/i.test(_0x29a81f) || navigator.maxTouchPoints > 1 && window.innerWidth <= 1024;
}
function ro(_0x5f3bcb, _0xd6b6d3 = "image/jpeg") {
  const _0x23c26a = a0_0x5df3f;
  let _0x56b50c = _0x5f3bcb.indexOf(","), _0x555c1c = atob(_0x56b50c >= 0 ? _0x5f3bcb.slice(_0x56b50c + 1) : _0x5f3bcb), _0x21d2eb = _0x555c1c.length, _0x28256a = new Uint8Array(_0x21d2eb);
  for (let _0x115cf2 = 0; _0x115cf2 < _0x21d2eb; _0x115cf2++) _0x28256a[_0x115cf2] = _0x555c1c.charCodeAt(_0x115cf2);
  return new Blob([_0x28256a], { type: _0xd6b6d3 });
}
function wn(_0x310c0, _0xbe3464) {
  const _0x267306 = a0_0x5df3f;
  let _0x1ddfab = URL.createObjectURL(_0x310c0), _0x19c94f = document.createElement("a");
  _0x19c94f.href = _0x1ddfab, _0x19c94f.download = _0xbe3464, document.body.appendChild(_0x19c94f), _0x19c94f.click(), _0x19c94f.remove(), setTimeout(() => URL.revokeObjectURL(_0x1ddfab), 12e3);
}
function ra(_0x5ad34d, _0x3ef05f, _0x3903bb, _0x23102f) {
  const _0x23ca49 = a0_0x5df3f;
  let _0x2cba1f = (_0x5ad34d - 90) * Math.PI / 180, _0x766018 = (_0x3ef05f - 90) * Math.PI / 180, _0x35d522 = 130, _0x343e7b = 110, _0x20f79a = 74, _0x23f04c = _0x35d522 + Math.cos(_0x2cba1f) * 62, _0x37adba = _0x343e7b + Math.sin(_0x2cba1f) * 62, _0x6f8c12 = _0x35d522 + Math.cos(_0x766018) * 44, _0x2aed58 = _0x343e7b + Math.sin(_0x766018) * 44, _0x5c080d = (_0x5ad34d - 28 - 90) * Math.PI / 180, _0x4712cf = (_0x5ad34d + 28 - 90) * Math.PI / 180, _0x30d4d0 = _0x35d522 + Math.cos(_0x5c080d) * 72, _0x3a7b58 = _0x343e7b + Math.sin(_0x5c080d) * 72, _0x42953b = _0x35d522 + Math.cos(_0x4712cf) * 72, _0x64181b = _0x343e7b + Math.sin(_0x4712cf) * 72;
  return `
    <svg viewBox="0 0 260 220" class="qt3d-dir-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="qtFanGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.48"/>
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.06"/>
        </radialGradient>
      </defs>
      <circle cx="`.concat(_0x35d522, '" cy="').concat(_0x343e7b, '" r="').concat(_0x20f79a, `" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
      <circle cx="`).concat(_0x35d522, '" cy="').concat(_0x343e7b, '" r="').concat(_0x20f79a - 22, `" fill="none" stroke="#e2e8f0" stroke-dasharray="3 3"/>
      <line x1="`).concat(_0x35d522, '" y1="').concat(_0x343e7b - _0x20f79a, '" x2="').concat(_0x35d522, '" y2="').concat(_0x343e7b + _0x20f79a, `" stroke="#e2e8f0"/>
      <line x1="`).concat(_0x35d522 - _0x20f79a, '" y1="').concat(_0x343e7b, '" x2="').concat(_0x35d522 + _0x20f79a, '" y2="').concat(_0x343e7b, `" stroke="#e2e8f0"/>
      <!-- Sun Arc East -> West -->
      <path d="M `).concat(_0x35d522 + _0x20f79a - 8, " ").concat(_0x343e7b, " A ").concat(_0x20f79a - 8, " ").concat(_0x20f79a - 8, " 0 0 0 ").concat(_0x35d522 - _0x20f79a + 8, " ").concat(_0x343e7b, `" fill="none" stroke="rgba(245,158,11,0.45)" stroke-width="1.6" stroke-dasharray="4 4"/>
      <text x="`).concat(_0x35d522 + _0x20f79a + 10, '" y="').concat(_0x343e7b + 4, `" fill="#d97706" font-size="11.5" font-weight="800" text-anchor="start">Đ</text>
      <text x="`).concat(_0x35d522 - _0x20f79a - 10, '" y="').concat(_0x343e7b + 4, `" fill="#334155" font-size="11.5" font-weight="800" text-anchor="end">T</text>
      <text x="`).concat(_0x35d522, '" y="').concat(_0x343e7b - _0x20f79a - 8, `" fill="#dc2626" font-size="12.5" font-weight="900" text-anchor="middle">B</text>
      <text x="`).concat(_0x35d522, '" y="').concat(_0x343e7b + _0x20f79a + 16, `" fill="#334155" font-size="11.5" font-weight="800" text-anchor="middle">N</text>
      <!-- Balcony View Cone -->
      <path d="M `).concat(_0x35d522, " ").concat(_0x343e7b, " L ").concat(_0x30d4d0.toFixed(1), " ").concat(_0x3a7b58.toFixed(1), " A 72 72 0 0 1 ").concat(_0x42953b.toFixed(1), " ").concat(_0x64181b.toFixed(1), ` Z" fill="url(#qtFanGrad)"/>
      <!-- Door Vector -->
      <line x1="`).concat(_0x35d522, '" y1="').concat(_0x343e7b, '" x2="').concat(_0x6f8c12.toFixed(1), '" y2="').concat(_0x2aed58.toFixed(1), `" stroke="#64748b" stroke-width="2.2" stroke-dasharray="4 3"/>
      <circle cx="`).concat(_0x6f8c12.toFixed(1), '" cy="').concat(_0x2aed58.toFixed(1), `" r="4.5" fill="#64748b"/>
      <!-- Balcony Main Arrow -->
      <line x1="`).concat(_0x35d522, '" y1="').concat(_0x343e7b, '" x2="').concat(_0x23f04c.toFixed(1), '" y2="').concat(_0x37adba.toFixed(1), `" stroke="#ea580c" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="`).concat(_0x23f04c.toFixed(1), '" cy="').concat(_0x37adba.toFixed(1), `" r="6" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
      <circle cx="`).concat(_0x35d522, '" cy="').concat(_0x343e7b, `" r="5.5" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>
    </svg>
    <div class="qt3d-dir-legend">
      <div class="qt3d-dir-pill is-balc"><span class="dot"></span>Ban công: <b>`).concat(ft(_0x3903bb), " (").concat(Math.round(_0x5ad34d), `°)</b></div>
      <div class="qt3d-dir-pill is-door"><span class="dot"></span>Cửa chính: <b>`).concat(ft(_0x23102f), " (").concat(Math.round(_0x3ef05f), `°)</b></div>
    </div>
    <p class="qt3d-dir-advice">☀️ `).concat(ft(sa(_0x3903bb)), `</p>
  `);
}
function lo(_0x292ba1) {
  const _0x5789a0 = a0_0x5df3f;
  let { state: _0x2048ae, dom: _0x531536, CFG: _0x205ba6, ASSETS_BASE: _0x2e74d5, SLUG: _0x7599f6 } = _0x292ba1, _0x420e5a = new URLSearchParams(window.location.search), _0xd61350 = _0x420e5a.get("clean") === "1" || _0x420e5a.get("mode") === "clean" || _0x420e5a.get("share") === "1", _0x3fd2d6 = [{ slug: "qtopia-phuoc-hai", icon: "🌊", name: "Qtopia Phước Hải", short: "Qtopia", sub: "Biển Phước Hải · Từ 1,195 tỷ · Vốn 10%" }, { slug: "alora-nha-trang", icon: "🌅", name: "Alora Nha Trang", short: "Alora", sub: "Vịnh Bãi Tiên · lyf by Ascott · Từ 1,36 tỷ" }, { slug: "monrei-saigon", icon: "♨️", name: "Monrei Saigon", short: "Monrei", sub: "Thủy liệu Nhật · Mitsubishi · Từ 2,07 tỷ" }, { slug: "lusso-saigon", icon: "🚇", name: "Lusso Saigon", short: "Lusso", sub: "WorldHotels 5★ · Ga Metro C9 · Từ 43,4tr/m²" }];
  function _0x3c2168() {
    const _0x4aa57f = _0x5789a0;
    try {
      let _0x1bae24 = localStorage.getItem("qt3d_clean_profile_v1");
      return _0x1bae24 ? JSON.parse(_0x1bae24) : { name: "", phone: "" };
    } catch {
      return { name: "", phone: "" };
    }
  }
  function _0x141774(_0x5dc395, _0x10ec99) {
    const _0x46e933 = _0x5789a0;
    try {
      localStorage.setItem("qt3d_clean_profile_v1", JSON.stringify({ name: (_0x5dc395 || "").trim(), phone: (_0x10ec99 || "").trim() }));
    } catch {
    }
  }
  let _0x470d00 = { selectedUnitIdx: -1, balconyViewMode: !1, editModeOpen: !1, activeTab: "plan", isCleanMode: _0xd61350, isSaleAdmin: !_0xd61350 && (!!_0x205ba6.isAdmin || sessionStorage.getItem("qt3d_sale_unlocked") === "1"), sharedOverrides: {}, inventory: null, invLoading: !1, invOpen: !1, invFilter: { source: "all", tower: "all", type: "all", onlyAvail: !(fe(_0x7599f6) === "qtopia" || fe(_0x7599f6) === "monrei"), q: "", sort: "price", viewMode: fe(_0x7599f6) === "qtopia" || fe(_0x7599f6) === "monrei" ? "table" : "card" }, lastPtg: null, ptgDraft: null, portraitMode: !1, cinematicMode: !1, quality: "2k", studioBarOpen: !1, isRecording: !1, recStartMs: 0, recTimerId: null, recRafId: null, mediaRecorder: null, recChunks: [], recordedUrl: null, recordedMime: "video/webm", recCanvas: null, recCtx: null, el: {} };
  function _0x244a46() {
    const _0x179ade = _0x5789a0;
    if (!_0x470d00.isCleanMode) return "Sa bàn 3D & bảng tính tham khảo · ".concat(_0x205ba6.hotlineDisplay || "Tham khảo 3D");
    let _0x41f7ae = _0x3c2168();
    return _0x41f7ae.name && _0x41f7ae.phone ? "Tư vấn & xem căn: ".concat(_0x41f7ae.name, " · ").concat(_0x41f7ae.phone) : _0x41f7ae.name ? "Tư vấn & xem căn: ".concat(_0x41f7ae.name) : _0x41f7ae.phone ? "Liên hệ tư vấn & xem căn: ".concat(_0x41f7ae.phone) : "Sa bàn 3D & Bảng tính tham khảo · ".concat(_0x2048ae.data?.name || "Bất động sản");
  }
  function _0x4ac4a3(_0x3c497a, _0x845ccc, _0x25a489) {
    const _0x26708d = _0x5789a0;
    return "".concat(_0x7599f6, "::").concat(_0x3c497a, "::").concat(_0x845ccc, "::").concat(_0x25a489);
  }
  function _0x491f38(_0x401b86, _0x90466a, _0xc3076b) {
    const _0x46ed6b = _0x5789a0;
    let _0x3cd60 = _0x4ac4a3(_0x401b86.id, _0x90466a, _0xc3076b.unitCode || _0xc3076b.code), _0xdd36c7 = _0x470d00.sharedOverrides[_0x3cd60] || null;
    if (_0xdd36c7) return _0xdd36c7;
    try {
      let _0x14ba28 = localStorage.getItem(io + _0x3cd60);
      return _0x14ba28 ? JSON.parse(_0x14ba28) : {};
    } catch {
      return {};
    }
  }
  function _0x379ffd(_0x4855b9, _0xc9ef6a, _0x45e40a, _0x20fa95) {
    const _0x54a17a = _0x5789a0;
    let _0x5c130d = _0x4ac4a3(_0x4855b9.id, _0xc9ef6a, _0x45e40a.unitCode || _0x45e40a.code);
    try {
      localStorage.setItem(io + _0x5c130d, JSON.stringify(_0x20fa95));
    } catch {
    }
  }
  function _0x28c18d(_0xda872c) {
    const _0x1d3f56 = _0x5789a0;
    let _0x462857 = _0x2048ae.floorUnitItems.find((_0x412029) => _0x412029.idx === _0xda872c);
    if (!_0x462857) return null;
    let _0x227d6e = _0x2048ae.data.towers[_0x2048ae.activeTowerIdx], _0x3bc7d7 = _0x462857.unit, _0x3f7360 = _0x2048ae.interiorResult?.unitMeta?.get(_0xda872c) || null, _0x635b0c = _0x3f7360?.spec || mn(_0x3bc7d7), _0x316fc9 = _0x491f38(_0x227d6e, _0x2048ae.activeFloorNum, _0x3bc7d7), _0x16c223 = _0x470d00.activeInvItem && _0x470d00.activeInvItem._unitIdx === _0xda872c ? _0x470d00.activeInvItem : null, _0x5f2d5b = _0x16c223 || eo(_0x470d00.inventory, _0x227d6e, _0x2048ae.activeFloorNum, _0x3bc7d7), _0x577eb7 = !!(_0x16c223 && _0x16c223._non3d), _0x55f4b7 = _0x577eb7 ? _0x16c223.code : _0x292ba1.formatDisplayUnitCode(_0x227d6e, _0x2048ae.activeFloorNum, _0x3bc7d7), _0x2889b8 = _0x3f7360?.["balconyBearingDeg"] ?? 135, _0x48a654 = _0x3f7360?.["doorBearingDeg"] ?? 315, _0x5316c9 = _0x3bc7d7.direction || _0x3f7360?.["balconyDirText"] || "Đông Nam", _0xe85a39 = _0x3f7360?.["doorDirText"] || ge(_0x48a654), _0x3f0bb3 = _0x5f2d5b?.bestPrice ? String(Math.round(_0x5f2d5b.bestPrice)) : "", _0x1789b2 = _0x316fc9.priceRaw || _0x3f0bb3 || "", _0x5bf1d3 = _0x316fc9.status || (_0x5f2d5b && _0x5f2d5b.isSold ? "Đã bán" : "Còn trống");
    return { item: _0x462857, tower: _0x227d6e, floorNum: _0x2048ae.activeFloorNum, floorDisp: _0x577eb7 ? "Tầng ".concat(_0x16c223.floorRaw || _0x16c223.floorNum) : _0x292ba1.getFloorDisplayName(_0x227d6e, _0x2048ae.activeFloorNum), unit: _0x3bc7d7, meta: _0x3f7360, invItem: _0x5f2d5b, dispCode: _0x55f4b7, status: _0x5bf1d3, type: _0x316fc9.type || (_0x577eb7 && _0x16c223.type ? _0x16c223.type : _0x3bc7d7.type), nfa: _0x316fc9.nfa || (_0x5f2d5b?.nfa ? "".concat(_0x5f2d5b.nfa, " m²") : "") || _0x3bc7d7.nfa || "Đang cập nhật", nsa: _0x316fc9.nsa || (_0x5f2d5b?.nsa ? "".concat(_0x5f2d5b.nsa, " m²") : "") || _0x3bc7d7.nsa || "Đang cập nhật", beds: _0x316fc9.beds !== void 0 && _0x316fc9.beds !== "" ? _0x316fc9.beds : _0x635b0c.isStudio ? "Studio" : String(_0x635b0c.beds), baths: _0x316fc9.baths !== void 0 && _0x316fc9.baths !== "" ? _0x316fc9.baths : String(_0x635b0c.baths), balcDir: _0x5316c9, doorDir: _0xe85a39, balcDeg: _0x2889b8, doorDeg: _0x48a654, view: _0x316fc9.view || _0x3bc7d7.view || "Đang cập nhật", priceRaw: _0x1789b2, priceFormatted: vn(_0x1789b2), priceShort: ia(_0x1789b2), note: _0x316fc9.note || (!_0x470d00.isCleanMode && _0x5f2d5b?.isExcl ? "Hàng Quỹ căn chọn lọc" : _0x5f2d5b?.htlsPolicy || ""), layoutImg: _0x2e74d5 + _0x3bc7d7.layoutImg };
  }
  function _0x3d31c3() {
    const _0x2d0297 = _0x5789a0;
    let _0x122875 = document.getElementById("qt3d-app") || document.body, _0x11ca16 = document.createElement("div");
    _0x11ca16.id = "qt3d-portrait-matte", _0x11ca16.innerHTML = '<div class="qt3d-pm-left"></div><div class="qt3d-pm-frame"><span class="qt3d-pm-badge">9:16 DỌC · TIKTOK / ZALO</span></div><div class="qt3d-pm-right"></div>', _0x122875.appendChild(_0x11ca16), _0x470d00.el.matte = _0x11ca16;
    let _0x4785df = document.createElement("div");
    if (_0x4785df.id = "qt3d-studio-bar", _0x4785df.innerHTML = `
      <button type="button" class="qt3d-st-btn is-sk-btn" id="qt3d-st-salekit" title="Mở Salekit dự án: Tổng quan, Vị trí, Mặt bằng, Tiện ích từng tòa, CSBH & PTG, Giỏ hàng, Pháp lý">
        <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        <span>Salekit</span>
      </button>
      <button type="button" class="qt3d-st-btn is-inv-btn" id="qt3d-st-inv" title="`.concat(_0x470d00.isCleanMode ? "Mở Giỏ hàng CĐT — lọc căn trống & xuất báo giá" : "Mở Giỏ hàng CĐT & Quỹ căn chọn lọc — lọc căn trống & xuất báo giá", `">
        <svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
        <span id="qt3d-st-inv-lbl">Giỏ hàng</span>
      </button>
      <div class="qt3d-st-sep"></div>
      <div class="qt3d-st-menuwrap">
        <button type="button" class="qt3d-st-btn is-menu-btn" id="qt3d-st-menu-btn" title="Gộp chức năng quay, chụp ảnh & khung dọc 9:16">
          <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
          <span>Công cụ ▾</span>
        </button>
        <div class="qt3d-st-menu" id="qt3d-st-menu">
          <button type="button" class="qt3d-st-mitem" id="qt3d-st-portrait">
            <span class="qt3d-st-mico">📱</span><span>Khung dọc 9:16 (TikTok / Zalo)</span>
          </button>
          <button type="button" class="qt3d-st-mitem" id="qt3d-st-cinema">
            <span class="qt3d-st-mico">🎬</span><span>Chế độ Cinematic (ẩn nút thừa)</span>
          </button>
          <button type="button" class="qt3d-st-mitem" id="qt3d-st-snap">
            <span class="qt3d-st-mico">📸</span><span>Chụp ảnh báo giá chất lượng cao</span>
          </button>
          <button type="button" class="qt3d-st-mitem" id="qt3d-st-qual">
            <span class="qt3d-st-mico">⚙️</span><span>Chất lượng ảnh/video: <b>2K</b></span>
          </button>
          <button type="button" class="qt3d-st-mitem is-rec" id="qt3d-st-rec-open">
            <span class="qt3d-rec-dot"></span><span>Ghi hình video 3D trực tiếp</span>
          </button>
          `).concat(_0x470d00.isCleanMode ? "" : `
          <button type="button" class="qt3d-st-mitem is-clean-share" id="qt3d-st-cleanlink" style="background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46;">
            <span class="qt3d-st-mico">🤝</span><span>Copy Link Bản Sạch (4 dự án)</span>
          </button>`, `
        </div>
      </div>
    `), _0x122875.appendChild(_0x4785df), _0x470d00.el.topBar = _0x4785df, _0x470d00.isCleanMode) {
      document.body.classList.add("qt3d-clean-mode");
      let _0x1cf3b0 = _0x3fd2d6.find((_0x25842f) => _0x7599f6.includes(_0x25842f.slug) || _0x25842f.slug.includes(_0x7599f6)) || _0x3fd2d6[0];
      document.title = "Sa bàn 3D ".concat(_0x1cf3b0.name, " · Mặt bằng tầng & Báo giá"), document.querySelectorAll(".qt3d-brand, .qt3d-top-actions, #qt3d-quote-form, .qt3d-cta-links").forEach((_0x53ef95) => _0x53ef95.remove());
      let _0x4c9c63 = document.querySelector(".qt3d-topbar");
      if (_0x4c9c63) {
        let _0x351b5d = document.createElement("div");
        _0x351b5d.className = "qt3d-clean-projwrap", _0x351b5d.innerHTML = `
          <button type="button" class="qt3d-clean-projbtn" id="qt3d-clean-projbtn" title="Chuyển nhanh giữa 4 dự án Sa bàn 3D">
            <span class="qt3d-clean-3d">3D</span>
            <span class="qt3d-clean-pname">`.concat(ft(_0x1cf3b0.icon), " ").concat(ft(_0x1cf3b0.name), `</span>
            <span class="qt3d-clean-pshort">`).concat(ft(_0x1cf3b0.short), `</span>
            <span class="qt3d-clean-caret">▾</span>
          </button>
          <div class="qt3d-clean-projmenu" id="qt3d-clean-projmenu">
            <div class="qt3d-clean-pm-hdr">🏢 Chọn nhanh dự án 3D (Bản chia sẻ)</div>
            `).concat(_0x3fd2d6.map((_0x23b3cd) => {
          const _0x5affac = _0x2d0297;
          let _0x5ea7f2 = _0x23b3cd.slug === _0x1cf3b0.slug;
          return `
                <a class="qt3d-clean-pm-item `.concat(_0x5ea7f2 ? "is-active" : "", '" href="/360/').concat(_0x23b3cd.slug, `/?clean=1">
                  <span class="qt3d-clean-pm-ico">`).concat(_0x23b3cd.icon, `</span>
                  <span class="qt3d-clean-pm-txt">
                    <b>`).concat(ft(_0x23b3cd.name), `</b>
                    <small>`).concat(ft(_0x23b3cd.sub), `</small>
                  </span>
                  `).concat(_0x5ea7f2 ? '<span class="qt3d-clean-pm-now">Đang xem</span>' : '<span class="qt3d-clean-pm-go">→</span>', `
                </a>
              `);
        }).join(""), `
            <a class="qt3d-clean-pm-lock" href="/360/`).concat(_0x1cf3b0.slug, `/?clean=1&clean_logout=1">🔒 Khóa lại phiên đăng nhập</a>
          </div>
        `), _0x4c9c63.prepend(_0x351b5d);
        let _0x50b695 = document.createElement("button");
        _0x50b695.type = "button", _0x50b695.className = "qt3d-clean-profbtn", _0x50b695.id = "qt3d-clean-profbtn", _0x50b695.title = "Tùy chỉnh Tên & SĐT của riêng bạn để in trên Thẻ báo giá 16:9 & PTG", _0x4c9c63.appendChild(_0x50b695), _0x470d00.el.cleanProjBtn = _0x351b5d.querySelector("#qt3d-clean-projbtn"), _0x470d00.el.cleanProjMenu = _0x351b5d.querySelector("#qt3d-clean-projmenu"), _0x470d00.el.cleanProfBtn = _0x50b695;
      }
    }
    let _0x47c594 = document.getElementById("qt3d-sidebar");
    if (_0x47c594 && !document.getElementById("qt3d-sb-hide-btn")) {
      let _0x4c5c04 = _0x47c594.querySelector(".qt3d-card");
      if (_0x4c5c04) {
        let _0x59bf73 = _0x4c5c04.querySelector(".qt3d-badge"), _0xa221a1 = document.createElement("div");
        _0xa221a1.className = "qt3d-sb-headrow", _0x59bf73 ? (_0x59bf73.parentNode.insertBefore(_0xa221a1, _0x59bf73), _0xa221a1.appendChild(_0x59bf73)) : _0x4c5c04.prepend(_0xa221a1);
        let _0x5adb02 = document.createElement("button");
        _0x5adb02.type = "button", _0x5adb02.id = "qt3d-sb-hide-btn", _0x5adb02.className = "qt3d-sb-hide-btn", _0x5adb02.title = "Ẩn bảng chọn Tháp & Tầng để mở rộng không gian 3D", _0x5adb02.textContent = "◀ Ẩn bảng", _0xa221a1.appendChild(_0x5adb02), _0x470d00.el.sbHideBtn = _0x5adb02;
      }
      let _0x1c93e7 = document.createElement("button");
      _0x1c93e7.type = "button", _0x1c93e7.id = "qt3d-desk-show-sb", _0x1c93e7.className = "qt3d-desk-show-sb", _0x1c93e7.title = "Hiện lại bảng Chọn Tòa Tháp & Tầng", _0x1c93e7.textContent = "🏢 Tháp & Tầng ▸", _0x122875.appendChild(_0x1c93e7), _0x470d00.el.sbShowBtn = _0x1c93e7;
    }
    let _0x4365f7 = document.createElement("div");
    _0x4365f7.id = "qt3d-rec-bar", _0x4365f7.innerHTML = `
      <button type="button" class="qt3d-rec-btn is-start" id="qt3d-rec-toggle">
        <span class="qt3d-rec-dot"></span>
        <span id="qt3d-rec-lbl">Ghi hình</span>
      </button>
      <span class="qt3d-rec-time" id="qt3d-rec-time">0:00</span>
      <button type="button" class="qt3d-rec-btn" id="qt3d-rec-play" disabled>▶ Xem lại</button>
      <button type="button" class="qt3d-rec-btn is-export" id="qt3d-rec-export" disabled>⬇ Xuất video</button>
      <button type="button" class="qt3d-rec-close" id="qt3d-rec-close" title="Thu gọn thanh ghi hình">✕</button>
    `, _0x122875.appendChild(_0x4365f7), _0x470d00.el.recBar = _0x4365f7;
    let _0x476b6e = document.createElement("div");
    _0x476b6e.id = "qt3d-live-compass", _0x476b6e.innerHTML = `
      <div class="qt3d-lc-ring">
        <div class="qt3d-lc-dial" id="qt3d-lc-dial">
          <span class="qt3d-lc-card is-n">B</span>
          <span class="qt3d-lc-card is-e">Đ</span>
          <span class="qt3d-lc-card is-s">N</span>
          <span class="qt3d-lc-card is-w">T</span>
          <div class="qt3d-lc-needle"></div>
          <div class="qt3d-lc-balc-mark" id="qt3d-lc-balc-mark" title="Hướng ban công căn đang xem"></div>
        </div>
        <div class="qt3d-lc-center"></div>
      </div>
      <div class="qt3d-lc-label" id="qt3d-lc-label">Nhìn về Đông Bắc</div>
    `, _0x122875.appendChild(_0x476b6e), _0x470d00.el.compass = _0x476b6e, _0x470d00.el.lcDial = _0x476b6e.querySelector("#qt3d-lc-dial"), _0x470d00.el.lcLabel = _0x476b6e.querySelector("#qt3d-lc-label"), _0x470d00.el.lcBalcMark = _0x476b6e.querySelector("#qt3d-lc-balc-mark");
    let _0x17c480 = document.createElement("aside");
    if (_0x17c480.id = "qt3d-unit-drawer", _0x17c480.innerHTML = `
      <div class="qt3d-ud-grip-bar" id="qt3d-ud-grip" title="Chạm hoặc vuốt để ẩn xuống / hiện bảng thông số">
        <span class="qt3d-ud-grip-pill"></span>
        <span class="qt3d-ud-grip-lbl" id="qt3d-ud-grip-lbl">⌄ Ẩn xuống xem 3D &amp; View</span>
      </div>
      <div class="qt3d-ud-head" id="qt3d-ud-head">
        <div class="qt3d-ud-hinfo">
          <div class="qt3d-ud-kicker" id="qt3d-ud-kicker">Tòa Q5 · Tầng 10</div>
          <div class="qt3d-ud-title-row">
            <h2 id="qt3d-ud-code">Q5.10.08</h2>
            <span class="qt3d-ud-status is-avail" id="qt3d-ud-status">Còn trống</span>
          </div>
          <div class="qt3d-ud-type" id="qt3d-ud-type">Căn hộ 2 Phòng Ngủ</div>
        </div>
        <div class="qt3d-ud-nav">
          <button type="button" class="qt3d-ud-iconbtn is-collapse" id="qt3d-ud-collapse" title="Ẩn xuống / Hiện lên để xem view 3D">⌄</button>
          <button type="button" class="qt3d-ud-iconbtn" id="qt3d-ud-prev" title="Căn trước">‹</button>
          <button type="button" class="qt3d-ud-iconbtn" id="qt3d-ud-next" title="Căn tiếp">›</button>
          <button type="button" class="qt3d-ud-iconbtn is-close" id="qt3d-ud-close" title="Đóng">✕</button>
        </div>
      </div>

      <!-- Quick Action Strip visible ONLY when drawer is collapsed on Mobile! -->
      <div class="qt3d-ud-minibar" id="qt3d-ud-minibar">
        <button type="button" class="qt3d-ud-mact is-balc" id="qt3d-ud-mini-balc">🌅 View BC</button>
        <button type="button" class="qt3d-ud-mact is-gold" id="qt3d-ud-mini-share">📤 Báo giá &amp; PTG</button>
        <button type="button" class="qt3d-ud-mact is-exp" id="qt3d-ud-mini-expand">▲ Hiện bảng</button>
      </div>

      <div class="qt3d-ud-tabs">
        <button type="button" class="qt3d-ud-tab is-active" data-tab="plan">📐 Mặt bằng CĐT</button>
        <button type="button" class="qt3d-ud-tab" data-tab="dir">🧭 Sơ đồ hướng</button>
      </div>

      <div class="qt3d-ud-scroll">
        <div class="qt3d-ud-tabpane is-active" id="qt3d-ud-pane-plan">
          <div class="qt3d-ud-imgwrap" id="qt3d-ud-imgwrap" title="Bấm để phóng to bản vẽ CĐT">
            <img id="qt3d-ud-img" src="" alt="Mặt bằng căn hộ" />
            <span class="qt3d-ud-zoom-hint">🔍 Phóng to</span>
          </div>
        </div>
        <div class="qt3d-ud-tabpane" id="qt3d-ud-pane-dir">
          <div id="qt3d-ud-dirbox"></div>
        </div>

        <!-- Specs Table (Display Mode) -->
        <div class="qt3d-ud-specs" id="qt3d-ud-specs">
          <div class="qt3d-ud-row"><span>Diện tích</span><b id="qt3d-ud-area">—</b></div>
          <div class="qt3d-ud-row"><span>Phòng ngủ / WC</span><b id="qt3d-ud-rooms">—</b></div>
          <div class="qt3d-ud-row"><span>Hướng ban công</span><b id="qt3d-ud-bdir">—</b></div>
          <div class="qt3d-ud-row"><span>Hướng cửa</span><b id="qt3d-ud-ddir">—</b></div>
          <div class="qt3d-ud-row"><span>View</span><b id="qt3d-ud-view">—</b></div>
          <div class="qt3d-ud-row"><span>Tầng</span><b id="qt3d-ud-floor">—</b></div>
          <div class="qt3d-ud-row is-price" id="qt3d-ud-price-row">
            <span>Giá tham khảo</span>
            <b id="qt3d-ud-price">Liên hệ báo giá</b>
          </div>
          <div class="qt3d-ud-note-box" id="qt3d-ud-note-box" style="display:none"></div>
        </div>

        <!-- Inline Admin Edit Form (Hidden for regular visitors!) -->
        <form class="qt3d-ud-editform" id="qt3d-ud-editform" style="display:none">
          <div class="qt3d-ed-grid">
            <label>Trạng thái
              <select id="qt3d-ed-status">
                <option value="Còn trống">Còn trống</option>
                <option value="Giữ chỗ">Giữ chỗ</option>
                <option value="Đã cọc">Đã cọc</option>
                <option value="Đã bán">Đã bán</option>
              </select>
            </label>
            <label>Loại căn
              <input type="text" id="qt3d-ed-type" />
            </label>
            <label>Diện tích tim tường
              <input type="text" id="qt3d-ed-nfa" placeholder="VD: 68.5 m²" />
            </label>
            <label>Thông thủy
              <input type="text" id="qt3d-ed-nsa" placeholder="VD: 62.1 m²" />
            </label>
            <label>Phòng ngủ
              <input type="text" id="qt3d-ed-beds" placeholder="2" />
            </label>
            <label>WC
              <input type="text" id="qt3d-ed-baths" placeholder="2" />
            </label>
          </div>
          <label class="qt3d-ed-full">Giá bán (VNĐ, để trống nếu ẩn)
            <input type="text" id="qt3d-ed-price" inputmode="numeric" placeholder="VD: 5500000000" />
            <small id="qt3d-ed-price-preview"></small>
          </label>
          <label class="qt3d-ed-full">View thực tế
            <input type="text" id="qt3d-ed-view" placeholder="VD: Trực diện biển Phước Hải & hồ bơi" />
          </label>
          <label class="qt3d-ed-full">Ưu đãi / Vốn ban đầu (tùy chọn)
            <input type="text" id="qt3d-ed-note" placeholder="VD: Vốn 10% (~190 tr) · HTLS 0% 24 tháng" />
          </label>
          <div class="qt3d-ed-actions">
            <button type="button" class="qt3d-ud-btn" id="qt3d-ed-cancel">Hủy</button>
            <button type="submit" class="qt3d-ud-btn is-gold">Lưu thay đổi</button>
          </div>
        </form>

        <!-- Primary Compact Action Row (Only 2 hero buttons!) -->
        <div class="qt3d-ud-btnrow">
          <button type="button" class="qt3d-ud-btn is-balcony" id="qt3d-ud-balcony">🌅 View Ban Công</button>
          <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-ud-share">📤 Báo giá &amp; PTG</button>
        </div>

        <!-- Secondary Compact Mini-Row (Grouped More Menu for clean Mobile UX!) -->
        <div class="qt3d-ud-minirow">
          <button type="button" class="qt3d-ud-minibtn" id="qt3d-ud-focus">🔍 Phóng căn</button>
          <a class="qt3d-ud-minibtn is-zalo" id="qt3d-ud-zalo" href="#share-`.concat(ft(_0x205ba6.zaloNumber || ""), `" target="_blank" rel="noopener nofollow">💬 Zalo</a>
          <button type="button" class="qt3d-ud-minibtn" id="qt3d-ud-more-btn">⋯ Thêm ▾</button>
        </div>

        `).concat(_0x470d00.isCleanMode ? "" : `
        <button type="button" class="qt3d-ud-cta-toggle qt3d-ud-cta-direct" id="qt3d-ud-lead-btn">
          📩 Nhận giá gốc &amp; 3 lịch TT căn này qua Zalo
        </button>
        <form class="qt3d-ud-leadform" id="qt3d-ud-leadform" style="display:none">
          <input type="text" id="qt3d-ud-lname" placeholder="Họ và tên *" required autocomplete="name" />
          <input type="tel" id="qt3d-ud-lphone" placeholder="Số điện thoại / Zalo *" required autocomplete="tel" />
          <button type="submit" id="qt3d-ud-lsubmit">Gửi nhận bảng tính ngay</button>
          <div class="qt3d-ud-lmsg" id="qt3d-ud-lmsg"></div>
        </form>
        `, `

        <!-- Grouped Extra Actions (Hidden by default so drawer stays ultra-clean!) -->
        <div class="qt3d-ud-more-panel" id="qt3d-ud-more-panel" style="display:none">
          <div class="qt3d-ud-more-sub">
            <button type="button" class="qt3d-ud-btn is-edit" id="qt3d-ud-edit" style="display:none">✎ Sửa thông tin</button>
            <a class="qt3d-ud-callbtn" href="tel:`).concat(ft(_0x205ba6.hotlineRaw || ""), '">☎ ').concat(ft(_0x205ba6.hotlineDisplay || "Tham khảo 3D"), `</a>
          </div>
        </div>
        <p class="qt3d-ud-disclaimer">Mô hình 3D dựng trực quan từ mặt bằng CĐT · Thông số chính thức theo HĐMB.</p>
      </div>
    `), _0x122875.appendChild(_0x17c480), _0x470d00.el.drawer = _0x17c480, !_0x470d00.isCleanMode) {
      let _0x504b31 = document.createElement("div");
      _0x504b31.id = "qt3d-float-cta", _0x504b31.className = "qt3d-float-cta", _0x504b31.innerHTML = `
        <button type="button" class="qt3d-fcta-gift" id="qt3d-fcta-gift" title="Nhận Top 5 căn đẹp & giỏ hàng chiết khấu mới nhất">
          🎁 <span>Top 5 căn đẹp &amp; Giá gốc</span>
        </button>
        <a class="qt3d-fcta-zalo" id="qt3d-fcta-zalo" href="#share-`.concat(ft(_0x205ba6.zaloNumber || ""), `" target="_blank" rel="noopener nofollow" title="Sao chép nội dung căn hộ">
          💬 Zalo
        </a>
      `), _0x122875.appendChild(_0x504b31), _0x470d00.el.floatCta = _0x504b31;
    }
    let _0x2d2ddc = document.createElement("div");
    _0x2d2ddc.id = "qt3d-studio-modal", _0x2d2ddc.innerHTML = `
      <div class="qt3d-sm-card" id="qt3d-sm-card">
        <div class="qt3d-sm-head">
          <h3 id="qt3d-sm-title">Gửi căn hộ 3D cho khách hàng</h3>
          <button type="button" class="qt3d-sm-close" id="qt3d-sm-close">✕</button>
        </div>
        <div class="qt3d-sm-body" id="qt3d-sm-body"></div>
      </div>
    `, _0x122875.appendChild(_0x2d2ddc), _0x470d00.el.modal = _0x2d2ddc;
    let _0x34d5a7 = document.createElement("div");
    _0x34d5a7.id = "qt3d-toast", _0x122875.appendChild(_0x34d5a7), _0x470d00.el.toast = _0x34d5a7;
    let _0x550a50 = document.createElement("div");
    _0x550a50.id = "qt3d-room-labels", _0x531536.mapWrap?.appendChild(_0x550a50), _0x470d00.el.roomLayer = _0x550a50, _0x3b0bcf();
    let _0x46b444 = document.createElement("aside");
    _0x46b444.id = "qt3d-inv-drawer", _0x46b444.innerHTML = `
      <div class="qt3d-inv-head">
        <div>
          <h3>📦 Giỏ hàng dự án</h3>
          <div class="qt3d-inv-sub" id="qt3d-inv-sub">`.concat(_0x470d00.isCleanMode ? "Đồng bộ trực tiếp Giỏ hàng CĐT" : "Đồng bộ trực tiếp CĐT &amp; Quỹ căn chọn lọc", `</div>
        </div>
        <div class="qt3d-inv-hbtns">
          <button type="button" class="qt3d-ud-iconbtn" id="qt3d-inv-sync" title="Đồng bộ mới nhất từ Google Sheet">↻</button>
          <button type="button" class="qt3d-ud-iconbtn" id="qt3d-inv-cfgbtn" title="Cập nhật link Google Sheet Giỏ hàng">⚙</button>
          <button type="button" class="qt3d-ud-iconbtn is-close" id="qt3d-inv-close" title="Đóng">✕</button>
        </div>
      </div>
      <div class="qt3d-inv-cfg" id="qt3d-inv-cfg" style="display:none">
        <label>Link Giỏ hàng chung CĐT (Google Sheet):
          <input type="text" id="qt3d-inv-cdt-url" placeholder="https://docs.google.com/spreadsheets/d/..." />
        </label>
        <label>Link Giỏ hàng Quỹ căn chọn lọc (Google Sheet):
          <input type="text" id="qt3d-inv-excl-url" placeholder="https://docs.google.com/spreadsheets/d/..." />
        </label>
        <div class="qt3d-inv-cfg-act">
          <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-inv-save-urls">💾 Lưu &amp; Đồng bộ ngay</button>
        </div>
      </div>
      <div class="qt3d-inv-tabs" id="qt3d-inv-tabs">
        <button type="button" data-src="all" class="is-active">Tất cả (<span id="qt3d-inv-c-all">0</span>)</button>
        <button type="button" data-src="cdt">🏢 Giỏ CĐT (<span id="qt3d-inv-c-cdt">0</span>)</button>
        <button type="button" data-src="excl">⭐ Quỹ chọn lọc (<span id="qt3d-inv-c-excl">0</span>)</button>
      </div>
      <div class="qt3d-inv-filters">
        <input type="text" id="qt3d-inv-q" placeholder="🔍 Tìm mã căn (VD: A1.06, VA.08, Q5.17…)" />
        <div class="qt3d-inv-frow">
          <select id="qt3d-inv-tower"><option value="all">Tất cả tòa</option></select>
          <select id="qt3d-inv-type">
            <option value="all">Mọi loại căn</option>
            <option value="studio">Studio / Mio</option>
            <option value="1pn">1 PN / 1PN+</option>
            <option value="2pn">2 PN</option>
            <option value="3pn">3 PN / VIP</option>
          </select>
          <select id="qt3d-inv-sort">
            <option value="price">Giá thấp → cao</option>
            <option value="floor">Tầng thấp → cao</option>
            <option value="area">Diện tích</option>
          </select>
        </div>
        <label class="qt3d-inv-chk">
          <input type="checkbox" id="qt3d-inv-avail" checked />
          <span>Chỉ hiện căn còn trống (ẩn căn đã bán / đại lý khóa)</span>
        </label>
      </div>
      <div class="qt3d-inv-list" id="qt3d-inv-list">
        <div class="qt3d-inv-empty">Đang tải giỏ hàng trực tuyến…</div>
      </div>
    `), _0x122875.appendChild(_0x46b444), _0x470d00.el.invDrawer = _0x46b444;
    let _0xc66db7 = document.querySelector(".qt3d-compass-wrap");
    _0xc66db7 && (_0xc66db7.style.display = "none"), _0x2db95(), _0x1d1e4e(), _0x20265b(!1);
  }
  function _0x3b0bcf() {
    const _0x32d46c = _0x5789a0;
    if (document.getElementById("qt3d-inv-ptg-css")) return;
    let _0x143611 = document.createElement("style");
    _0x143611.id = "qt3d-inv-ptg-css", _0x143611.textContent = `
      /* Compact Grouped Top Studio Menu (Bright White + Vibrant Gradient!) */
      .qt3d-st-btn.is-inv-btn {
        background: linear-gradient(135deg, #f59e0b 0%, #f97316 100%) !important;
        border: none !important;
        color: #ffffff !important;
        font-weight: 800 !important;
        box-shadow: 0 4px 14px rgba(245, 158, 11, 0.35);
      }
      .qt3d-st-btn.is-inv-btn:hover, .qt3d-st-btn.is-inv-btn.is-active {
        filter: brightness(1.06);
        box-shadow: 0 6px 18px rgba(234, 88, 12, 0.44);
      }
      .qt3d-st-menuwrap { position: relative; display: inline-flex; }
      .qt3d-st-btn.is-menu-btn {
        background: linear-gradient(135deg, #f8fafc, #eff6ff) !important;
        border: 1px solid #cbd5e1 !important;
        color: #0f172a !important;
        font-weight: 800 !important;
      }
      .qt3d-st-btn.is-menu-btn.is-active {
        background: linear-gradient(135deg, #2563eb, #0ea5e9) !important;
        border-color: transparent !important;
        color: #ffffff !important;
      }
      .qt3d-st-menu {
        position: absolute;
        top: calc(100% + 10px);
        right: 0;
        min-width: 248px;
        padding: 7px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.98);
        border: 1px solid rgba(15, 23, 42, 0.12);
        box-shadow: 0 20px 48px rgba(15, 23, 42, 0.22);
        backdrop-filter: blur(18px);
        display: none;
        flex-direction: column;
        gap: 4px;
        z-index: 88;
      }
      .qt3d-st-menu.is-open { display: flex; }
      .qt3d-st-mitem {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        padding: 9px 11px;
        border-radius: 11px;
        border: 1px solid transparent;
        background: transparent;
        color: #0f172a;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 700;
        text-align: left;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .qt3d-st-mitem:hover { background: #f1f5f9; border-color: #e2e8f0; }
      .qt3d-st-mitem.is-active {
        background: linear-gradient(135deg, #eff6ff, #dbeafe);
        border-color: #93c5fd;
        color: #1d4ed8;
      }
      .qt3d-st-mitem.is-rec {
        background: linear-gradient(135deg, #fef2f2, #fff1f2);
        border-color: #fecaca;
        color: #b91c1c;
      }
      .qt3d-st-mitem.is-rec.is-active {
        background: linear-gradient(135deg, #ef4444, #dc2626);
        color: #ffffff;
        border-color: transparent;
      }
      .qt3d-st-mico { font-size: 14px; width: 18px; text-align: center; flex-shrink: 0; }

      /* Compact Secondary Mini-Row & Grouped More Panel in Unit Drawer */
      .qt3d-ud-minirow {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 6px;
        margin-bottom: 6px;
      }
      .qt3d-ud-minibtn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        height: 33px;
        padding: 0 8px;
        border-radius: 10px;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        color: #0f172a;
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.15s ease;
      }
      .qt3d-ud-minibtn:hover { background: #eff6ff; border-color: #93c5fd; color: #1d4ed8; }
      .qt3d-ud-minibtn.is-zalo { background: #eff6ff; border-color: #bfdbfe; color: #0369a1; }
      .qt3d-ud-minibtn.is-active { background: #e2e8f0; border-color: #94a3b8; }
      .qt3d-ud-more-panel {
        margin-top: 6px;
        padding: 10px;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .qt3d-ud-more-sub { display: flex; gap: 6px; }
      .qt3d-ud-callbtn {
        flex: 1 1 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        border-radius: 10px;
        background: linear-gradient(135deg, #ef4444, #dc2626);
        color: #ffffff !important;
        text-decoration: none;
        font-size: 12px;
        font-weight: 800;
      }

      /* Bright White Luxury Live Inventory Drawer ("📦 Giỏ hàng") */
      #qt3d-inv-drawer {
        position: fixed; top: 68px; left: 16px; bottom: 16px; width: min(450px, calc(100vw - 24px));
        z-index: 72; border-radius: 20px; background: rgba(255, 255, 255, 0.98); backdrop-filter: blur(20px);
        border: 1px solid rgba(15, 23, 42, 0.12); box-shadow: 0 24px 64px rgba(15, 23, 42, 0.24);
        display: flex; flex-direction: column; overflow: hidden; color: #0f172a;
        transform: translateX(-120%); opacity: 0; pointer-events: none; transition: transform 0.28s cubic-bezier(.22,1,.36,1), opacity 0.22s ease;
      }
      #qt3d-inv-drawer.is-open { transform: translateX(0); opacity: 1; pointer-events: auto; }
      .qt3d-inv-head {
        display: flex; align-items: center; justify-content: space-between; padding: 14px 16px;
        background: linear-gradient(135deg, #1d4ed8 0%, #0284c7 58%, #06b6d4 100%);
        color: #ffffff;
      }
      .qt3d-inv-head h3 { margin: 0; font-size: 16px; font-weight: 800; color: #ffffff; }
      .qt3d-inv-sub { font-size: 11px; color: #e0f2fe; font-weight: 600; margin-top: 2px; }
      .qt3d-inv-hbtns { display: flex; gap: 6px; }
      .qt3d-inv-head .qt3d-ud-iconbtn {
        background: rgba(255, 255, 255, 0.18);
        border-color: rgba(255, 255, 255, 0.34);
        color: #ffffff;
      }
      .qt3d-inv-head .qt3d-ud-iconbtn:hover { background: rgba(255, 255, 255, 0.32); }
      .qt3d-inv-cfg { padding: 10px 14px; background: #fffbeb; border-bottom: 1px solid #fde68a; display: flex; flex-direction: column; gap: 8px; }
      .qt3d-inv-cfg label { font-size: 11.5px; font-weight: 700; color: #92400e; display: flex; flex-direction: column; gap: 4px; }
      .qt3d-inv-cfg input { height: 34px; padding: 0 10px; border-radius: 9px; border: 1px solid #fcd34d; background: #ffffff; color: #0f172a; font-size: 12px; font-weight: 600; font-family: inherit; }
      .qt3d-inv-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; padding: 10px 14px 6px; background: #ffffff; }
      .qt3d-inv-tabs button {
        height: 34px; border-radius: 10px; border: 1px solid #e2e8f0; background: #f8fafc;
        color: #334155; font-size: 11.5px; font-weight: 800; cursor: pointer; font-family: inherit;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 6px;
      }
      .qt3d-inv-tabs button.is-active {
        background: linear-gradient(135deg, #f59e0b, #f97316);
        color: #ffffff; border-color: transparent;
        box-shadow: 0 4px 12px rgba(245, 158, 11, 0.32);
      }
      .qt3d-inv-filters { padding: 6px 14px 10px; border-bottom: 1px solid #e2e8f0; background: #ffffff; display: flex; flex-direction: column; gap: 7px; }
      .qt3d-inv-filters input[type="text"] {
        height: 36px; padding: 0 12px; border-radius: 10px; border: 1.5px solid #cbd5e1;
        background: #f8fafc; color: #0f172a; font-size: 12.5px; font-weight: 600; font-family: inherit;
      }
      .qt3d-inv-filters input[type="text"]:focus { outline: none; border-color: #2563eb; background: #ffffff; }
      .qt3d-inv-frow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
      .qt3d-inv-frow select {
        height: 33px; padding: 0 7px; border-radius: 9px; border: 1.5px solid #cbd5e1;
        background: #ffffff; color: #0f172a; font-size: 11.5px; font-weight: 700; font-family: inherit;
        width: 100%; min-width: 0;
      }
      .qt3d-inv-chk { display: flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 700; color: #334155; cursor: pointer; }
      .qt3d-inv-list { flex: 1 1 auto; overflow-y: auto; padding: 10px 14px 16px; background: #f1f5f9; display: flex; flex-direction: column; gap: 9px; }
      .qt3d-inv-empty { padding: 28px 12px; text-align: center; font-size: 13px; font-weight: 700; color: #475569; }
      .qt3d-inv-card {
        border-radius: 14px; padding: 12px 13px; background: #ffffff;
        border: 1.5px solid #e2e8f0; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
        display: flex; flex-direction: column; gap: 7px; transition: border-color 0.16s ease, box-shadow 0.16s ease;
      }
      .qt3d-inv-card:hover { border-color: #3b82f6; box-shadow: 0 8px 22px rgba(37, 99, 235, 0.12); }
      .qt3d-inv-card.is-sold { opacity: 0.62; }
      .qt3d-inv-ctop { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .qt3d-inv-code { font-size: 15.5px; font-weight: 900; color: #0f172a; }
      .qt3d-inv-badges { display: flex; gap: 5px; flex-wrap: wrap; }
      .qt3d-inv-b { font-size: 10.5px; font-weight: 800; padding: 3px 8px; border-radius: 99px; }
      .qt3d-inv-b.is-excl { background: linear-gradient(135deg, #f59e0b, #ea580c); color: #ffffff; }
      .qt3d-inv-b.is-cdt { background: linear-gradient(135deg, #2563eb, #0284c7); color: #ffffff; }
      .qt3d-inv-b.is-ok  { background: linear-gradient(135deg, #059669, #10b981); color: #ffffff; }
      .qt3d-inv-b.is-off { background: #fee2e2; color: #b91c1c; }
      .qt3d-inv-meta { font-size: 12px; font-weight: 600; color: #334155; display: flex; flex-wrap: wrap; gap: 7px; }
      .qt3d-inv-meta b { color: #0f172a; font-weight: 800; }
      .qt3d-inv-prices { display: flex; flex-wrap: wrap; gap: 6px; font-size: 11.5px; }
      .qt3d-inv-prices span { background: #f8fafc; border: 1px solid #cbd5e1; padding: 4px 8px; border-radius: 8px; color: #334155; font-weight: 700; }
      .qt3d-inv-prices b { color: #c2410c; font-weight: 900; }
      .qt3d-inv-acts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin-top: 2px; }
      .qt3d-inv-acts button {
        height: 32px; border-radius: 9px; border: 1.5px solid #cbd5e1; background: #ffffff;
        color: #0f172a; font-size: 11px; font-weight: 800; cursor: pointer; font-family: inherit; white-space: nowrap;
      }
      .qt3d-inv-acts button:hover { background: #eff6ff; border-color: #3b82f6; color: #1d4ed8; }
      .qt3d-inv-acts button.is-gold {
        background: linear-gradient(135deg, #f59e0b, #ea580c);
        color: #ffffff; border: none;
        box-shadow: 0 4px 12px rgba(234, 88, 12, 0.28);
      }

      /* On-Demand PTG Calculator Layout inside Bright White Modal (0% clipping on Desktop & Mobile!) */
      .qt3d-ptg-modal-grid {
        display: grid;
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
        gap: 14px;
        align-items: start;
      }
      .qt3d-ptg-card {
        background: #f8fafc;
        border: 1.5px solid #e2e8f0;
        border-radius: 14px;
        padding: 13px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }
      .qt3d-ptg-kicker {
        font-size: 12px; font-weight: 800; color: #1e3a8a;
        background: linear-gradient(135deg, #eff6ff, #e0f2fe);
        border: 1px solid #93c5fd; padding: 8px 11px; border-radius: 10px;
      }
      .qt3d-ptg-kicker-sub { font-weight: 600; color: #334155; font-size: 11.5px; margin-top: 2px; }
      .qt3d-ptg-f { display: flex; flex-direction: column; gap: 4px; font-size: 11.5px; font-weight: 800; color: #1e293b; min-width: 0; }
      .qt3d-ptg-f input, .qt3d-ptg-f select {
        height: 36px; padding: 0 10px; border-radius: 10px; border: 1.5px solid #cbd5e1;
        background: #ffffff; color: #0f172a; font-size: 12.5px; font-weight: 700; font-family: inherit;
        width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box;
      }
      .qt3d-ptg-f input:focus, .qt3d-ptg-f select:focus { outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14); }
      .qt3d-ptg-grid2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; }
      .qt3d-ptg-res {
        border-radius: 14px; padding: 13px; background: #ffffff;
        border: 1.5px solid #cbd5e1; display: flex; flex-direction: column; gap: 6px; min-width: 0;
      }
      .qt3d-ptg-r { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; font-size: 12.5px; font-weight: 600; color: #334155; }
      .qt3d-ptg-r b { color: #0f172a; font-weight: 800; text-align: right; white-space: nowrap; flex-shrink: 0; }
      .qt3d-ptg-r.is-disc b { color: #15803d; }
      .qt3d-ptg-totbox {
        margin: 4px 0; padding: 11px 13px; border-radius: 12px;
        background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
        color: #ffffff; display: flex; justify-content: space-between; align-items: center; gap: 8px;
        box-shadow: 0 8px 20px rgba(220, 38, 38, 0.25);
      }
      .qt3d-ptg-totbox span { font-size: 11.5px; font-weight: 800; color: #ffedd5; text-transform: uppercase; }
      .qt3d-ptg-totbox b { font-size: 17px; font-weight: 900; color: #ffffff; white-space: nowrap; }
      .qt3d-ptg-gift {
        font-size: 12px; font-weight: 700; color: #92400e;
        background: linear-gradient(135deg, #fef9c3, #ffedd5);
        border: 1px solid #fbbf24; border-radius: 10px; padding: 8px 10px; line-height: 1.45;
      }
      .qt3d-ptg-sched { width: 100%; border-collapse: collapse; font-size: 11.5px; margin-top: 4px; }
      .qt3d-ptg-sched th, .qt3d-ptg-sched td { padding: 6px 5px; border-bottom: 1px solid #e2e8f0; text-align: left; color: #0f172a; font-weight: 600; }
      .qt3d-ptg-sched th { color: #475569; font-weight: 800; background: #f8fafc; }
      .qt3d-ptg-sched td:last-child { text-align: right; font-weight: 800; color: #0f172a; white-space: nowrap; }

      /* Modal Top Mode Switcher (Thẻ báo giá 16:9 | Phiếu tính giá) */
      .qt3d-mtabs {
        display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px;
        padding: 4px; border-radius: 12px; background: #f1f5f9; border: 1px solid #cbd5e1;
        margin-bottom: 12px; overflow: hidden;
      }
      .qt3d-mtabs button {
        height: 36px; padding: 0 8px; border-radius: 9px; border: none; background: transparent;
        color: #334155; font-family: inherit; font-size: 12.5px; font-weight: 800;
        cursor: pointer; transition: all 0.16s ease; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0;
      }
      .qt3d-mtabs button.is-active {
        background: linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%);
        color: #ffffff; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
      }

      @media (max-width: 780px) {
        #qt3d-inv-drawer { top: auto; left: 8px; right: 8px; bottom: 8px; width: auto; height: 78dvh; transform: translateY(115%); border-radius: 20px; }
        #qt3d-inv-drawer.is-open { transform: translateY(0); }
        .qt3d-ptg-modal-grid { grid-template-columns: 1fr; }
        .qt3d-ptg-grid2 { grid-template-columns: 1fr; }
        .qt3d-st-menu { right: 0; left: auto; transform: none; min-width: 236px; max-width: calc(100vw - 24px); }
      }

      /* Mobile Save-to-Photos Album Sheet (iPhone Safari + Zalo Browser Fallback!) */
      #qt3d-ios-save {
        position: fixed; inset: 0; z-index: 98; background: rgba(15, 23, 42, 0.72);
        backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; padding: 14px;
      }
      .qt3d-ios-card {
        width: 100%; max-width: 480px; max-height: 92dvh; background: #ffffff;
        border-radius: 20px; overflow: hidden; box-shadow: 0 24px 64px rgba(15, 23, 42, 0.35);
        display: flex; flex-direction: column;
      }
      .qt3d-ios-head {
        background: linear-gradient(135deg, #1d4ed8 0%, #0284c7 60%, #06b6d4 100%);
        padding: 13px 16px; display: flex; align-items: center; justify-content: space-between; color: #ffffff;
      }
      .qt3d-ios-head h4 { margin: 0; font-size: 14.5px; font-weight: 900; }
      .qt3d-ios-body { padding: 13px 15px 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
      .qt3d-ios-tip {
        background: linear-gradient(135deg, #fffbeb, #fef3c7); border: 1.5px solid #fbbf24;
        color: #92400e; border-radius: 12px; padding: 9px 11px; font-size: 12.5px; font-weight: 700; line-height: 1.45;
      }
      .qt3d-ios-imgwrap {
        border-radius: 12px; overflow: hidden; border: 1.5px solid #cbd5e1; background: #f8fafc;
      }
      .qt3d-ios-imgwrap img {
        display: block; width: 100%; height: auto; max-height: 46dvh; object-fit: contain;
        -webkit-touch-callout: default !important; user-select: auto !important; pointer-events: auto !important;
      }
      .qt3d-ios-acts { display: flex; flex-direction: column; gap: 8px; }
      .qt3d-ios-acts button { height: 40px; font-size: 13px; border-radius: 11px; }
    `, _0x143611.textContent += `
      /* Qtopia Multi-Column Payment Method Price Table Mode */
      #qt3d-inv-drawer.is-table-mode {
        width: min(1120px, calc(100vw - 28px));
        transition: transform 0.28s cubic-bezier(.22,1,.36,1), opacity 0.22s ease, width 0.24s ease;
      }
      #qt3d-inv-drawer.is-table-mode .qt3d-inv-head {
        padding: 10px 14px;
      }
      #qt3d-inv-drawer.is-table-mode .qt3d-inv-filters {
        padding: 8px 14px 6px; gap: 6px;
      }
      #qt3d-inv-drawer.is-table-mode .qt3d-inv-tabs { margin-bottom: 0; }
      #qt3d-inv-drawer.is-table-mode .qt3d-inv-row2 {
        display: grid; grid-template-columns: 1.15fr 1fr 1fr; gap: 6px;
      }
      #qt3d-inv-drawer.is-table-mode .qt3d-inv-search { height: 32px; font-size: 12.5px; }
      #qt3d-inv-drawer.is-table-mode .qt3d-inv-row2 select { height: 32px; font-size: 12px; }
      #qt3d-inv-drawer.is-table-mode #qt3d-inv-list {
        display: flex; flex-direction: column; overflow: hidden; padding: 8px 14px 12px;
      }
      .qt3d-inv-vbar {
        display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
        margin-top: 0;
      }
      .qt3d-inv-vtabs {
        display: inline-flex; padding: 3px; border-radius: 10px;
        background: #e2e8f0; gap: 3px;
      }
      .qt3d-inv-vtabs button {
        height: 26px; padding: 0 10px; border-radius: 7px; border: none; background: transparent;
        color: #334155; font-size: 11.5px; font-weight: 800; cursor: pointer; font-family: inherit;
      }
      .qt3d-inv-vtabs button.is-active {
        background: #ffffff; color: #0e4a8a; box-shadow: 0 2px 6px rgba(15,23,42,0.12);
      }
      .qt3d-inv-tnote {
        flex: 0 0 auto;
        font-size: 11.5px; font-weight: 700; color: #0e4a8a;
        background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px;
        padding: 6px 11px; margin-bottom: 8px; line-height: 1.4;
      }
      .qt3d-inv-twrap {
        flex: 1 1 auto; min-height: 0;
        width: 100%; overflow: auto; -webkit-overflow-scrolling: touch;
        border-radius: 13px; border: 1.5px solid #cbd5e1; background: #ffffff;
        box-shadow: 0 6px 20px rgba(15,23,42,0.06);
      }
      .qt3d-inv-tbl {
        width: 100%; min-width: 890px; border-collapse: separate; border-spacing: 0;
        font-size: 12.5px; font-family: inherit;
      }
      .qt3d-inv-tbl thead th {
        position: sticky; top: 0; z-index: 3;
        padding: 10px 8px; font-size: 11px; font-weight: 800; text-transform: uppercase;
        letter-spacing: 0.02em; text-align: right; border-bottom: 2px solid #cbd5e1;
        white-space: nowrap; line-height: 1.3;
      }
      .qt3d-inv-tbl thead th small { display: block; font-size: 10px; font-weight: 600; opacity: 0.92; text-transform: none; }
      .qt3d-inv-tbl th.col-sold, .qt3d-inv-tbl td.col-sold {
        position: sticky; left: 0; z-index: 2; width: 46px; min-width: 46px; text-align: center;
        background: #ffffff; border-right: 1px solid #e2e8f0; padding: 6px 4px;
      }
      .qt3d-inv-tbl thead th.col-sold { z-index: 4; background: #991b1b; color: #ffffff; text-align: center; }
      .qt3d-inv-tbl th.col-code, .qt3d-inv-tbl td.col-code {
        position: sticky; left: 46px; z-index: 2; text-align: left; min-width: 132px;
        background: #ffffff; border-right: 1.5px solid #e2e8f0;
      }
      .qt3d-inv-tbl thead th.col-code { z-index: 4; background: #0f294a; color: #ffffff; }
      .qt3d-inv-tbl tbody tr:nth-child(even) td.col-sold,
      .qt3d-inv-tbl tbody tr:nth-child(even) td.col-code { background: #f8fafc; }

      /* RED SOLD ROW HIGHLIGHT */
      .qt3d-sold-cb {
        width: 18px; height: 18px; accent-color: #dc2626; cursor: pointer; vertical-align: middle;
      }
      .qt3d-inv-tbl tbody tr.is-sold-row td {
        background: #fee2e2 !important; color: #991b1b !important; border-bottom-color: #fecaca !important;
      }
      .qt3d-inv-tbl tbody tr.is-sold-row td.col-sold {
        background: #fecaca !important; box-shadow: inset 4px 0 0 #dc2626;
      }
      .qt3d-inv-tbl tbody tr.is-sold-row td.col-code b {
        color: #991b1b !important; text-decoration: line-through;
      }
      .qt3d-inv-tbl tbody tr.is-sold-row td.col-p b {
        color: #991b1b !important; text-decoration: line-through; opacity: 0.85;
      }
      .qt3d-inv-tbl tbody tr.is-sold-row td.col-p small { color: #b91c1c !important; }
      .qt3d-sold-tag {
        display: inline-block; padding: 1px 6px; border-radius: 99px; margin-left: 5px;
        background: #dc2626; color: #ffffff; font-size: 9.5px; font-weight: 900; letter-spacing: 0.03em;
        vertical-align: middle; text-decoration: none !important;
      }
      .qt3d-new-tag {
        display: inline-block; padding: 1px 6px; border-radius: 99px; margin-left: 4px;
        background: #059669; color: #ffffff; font-size: 9.5px; font-weight: 800; vertical-align: middle;
      }
      .qt3d-inv-tbl tbody tr.is-flash-new td {
        animation: qtFlashNew 2.2s ease;
      }
      @keyframes qtFlashNew {
        0%, 30% { background: #bbf7d0 !important; }
        100% { background: inherit; }
      }

      /* Card View Red Sold Highlight */
      .qt3d-inv-card.is-sold {
        background: #fef2f2 !important; border: 1.5px solid #ef4444 !important;
        box-shadow: inset 4px 0 0 #dc2626;
      }
      .qt3d-inv-card.is-sold .qt3d-inv-code { color: #991b1b !important; text-decoration: line-through; }
      .qt3d-inv-card.is-sold .qt3d-inv-prices b { color: #991b1b !important; text-decoration: line-through; }
      .qt3d-card-soldbtn {
        display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 99px;
        border: 1px solid #cbd5e1; background: #ffffff; color: #334155;
        font-size: 10.5px; font-weight: 800; cursor: pointer; font-family: inherit;
      }
      .qt3d-card-soldbtn.is-on {
        background: #dc2626; border-color: #b91c1c; color: #ffffff;
      }

      /* Toolbar Add-Unit Button & Live Counters */
      .qt3d-inv-vleft { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; }
      .qt3d-inv-vright { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; }
      .qt3d-add-btn {
        height: 30px; padding: 0 11px; border-radius: 9px; border: none;
        background: linear-gradient(135deg, #059669, #0d9488); color: #ffffff;
        font-size: 11.5px; font-weight: 800; cursor: pointer; font-family: inherit;
        box-shadow: 0 3px 10px rgba(5,150,105,0.28);
      }
      .qt3d-add-btn:hover { filter: brightness(1.06); }
      .qt3d-stat-pill {
        padding: 3px 8px; border-radius: 99px; font-size: 11px; font-weight: 800;
      }
      .qt3d-stat-pill.is-ok { background: #dcfce7; color: #166534; }
      .qt3d-stat-pill.is-sold { background: #fee2e2; color: #b91c1c; }
      .qt3d-just-added {
        flex: 0 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
        background: #ecfdf5; border: 1.5px solid #34d399; border-radius: 10px;
        padding: 7px 11px; margin-bottom: 8px; font-size: 12px; font-weight: 700; color: #065f46;
      }
      .qt3d-just-added .ja-btns { display: inline-flex; gap: 6px; flex-wrap: wrap; }
      .qt3d-just-added button {
        height: 27px; padding: 0 10px; border-radius: 8px; border: none;
        font-size: 11.5px; font-weight: 800; cursor: pointer; font-family: inherit;
      }
      .qt3d-just-added .ja-3d { background: #0f294a; color: #ffffff; }
      .qt3d-just-added .ja-ptg { background: #0284c7; color: #ffffff; }
      .qt3d-just-added .ja-x { background: #d1fae5; color: #065f46; }

      /* Copy-Paste Unit Importer Modal */
      #qt3d-imp-overlay {
        position: fixed; inset: 0; z-index: 10050; display: none;
        align-items: center; justify-content: center; padding: 14px;
        background: rgba(15,23,42,0.58); backdrop-filter: blur(6px);
      }
      #qt3d-imp-overlay.is-open { display: flex; }
      .qt3d-imp-card {
        width: min(920px, 96vw); max-height: 90dvh; display: flex; flex-direction: column;
        background: #ffffff; border-radius: 18px; overflow: hidden;
        box-shadow: 0 24px 64px rgba(15,23,42,0.36); border: 1px solid #cbd5e1;
      }
      .qt3d-imp-head {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 13px 18px; background: linear-gradient(135deg, #0f294a, #0e4a8a); color: #ffffff;
      }
      .qt3d-imp-head h3 { margin: 0; font-size: 15.5px; font-weight: 900; }
      .qt3d-imp-head p { margin: 2px 0 0; font-size: 11.5px; opacity: 0.88; }
      .qt3d-imp-close {
        width: 32px; height: 32px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.28);
        background: rgba(255,255,255,0.14); color: #ffffff; font-size: 16px; font-weight: 800; cursor: pointer;
      }
      .qt3d-imp-body {
        padding: 14px 18px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px;
      }
      .qt3d-imp-hint {
        font-size: 11.5px; line-height: 1.5; color: #1e3a5f; background: #eff6ff;
        border: 1px solid #bfdbfe; border-radius: 10px; padding: 8px 11px;
      }
      .qt3d-imp-hint code {
        display: block; margin-top: 4px; padding: 5px 8px; border-radius: 6px;
        background: #ffffff; border: 1px solid #dbeafe; font-size: 11px; color: #0f172a;
        overflow-x: auto; white-space: nowrap;
      }
      #qt3d-imp-ta {
        width: 100%; min-height: 108px; max-height: 220px; resize: vertical;
        padding: 10px 12px; border-radius: 11px; border: 1.5px solid #94a3b8;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px;
        line-height: 1.5; color: #0f172a; background: #f8fafc; box-sizing: border-box;
      }
      #qt3d-imp-ta:focus { outline: none; border-color: #0284c7; background: #ffffff; box-shadow: 0 0 0 3px rgba(2,132,199,0.14); }
      .qt3d-imp-prevwrap {
        max-height: 210px; overflow: auto; border: 1px solid #cbd5e1; border-radius: 10px;
      }
      .qt3d-imp-prev {
        width: 100%; border-collapse: collapse; font-size: 11.5px;
      }
      .qt3d-imp-prev th {
        position: sticky; top: 0; background: #0f294a; color: #ffffff; padding: 6px 7px;
        font-size: 10.5px; text-align: right; white-space: nowrap;
      }
      .qt3d-imp-prev th:first-child, .qt3d-imp-prev td:first-child,
      .qt3d-imp-prev th:nth-child(2), .qt3d-imp-prev td:nth-child(2) { text-align: left; }
      .qt3d-imp-prev td {
        padding: 6px 7px; border-bottom: 1px solid #e2e8f0; text-align: right;
        white-space: nowrap; font-variant-numeric: tabular-nums;
      }
      .qt3d-imp-acts {
        display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
      }
      .qt3d-imp-btns { display: inline-flex; gap: 8px; flex-wrap: wrap; }
      .qt3d-imp-btn {
        height: 36px; padding: 0 15px; border-radius: 10px; border: 1px solid #cbd5e1;
        background: #f8fafc; color: #0f172a; font-size: 12.5px; font-weight: 800; cursor: pointer; font-family: inherit;
      }
      .qt3d-imp-btn.is-primary {
        border: none; background: linear-gradient(135deg, #059669, #0284c7); color: #ffffff;
        box-shadow: 0 6px 16px rgba(2,132,199,0.28);
      }
      .qt3d-imp-btn.is-primary:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: none; }
      .qt3d-imp-btn.is-danger { background: #fef2f2; border-color: #fca5a5; color: #b91c1c; }
      .qt3d-imp-custlist {
        border-top: 1px dashed #cbd5e1; padding-top: 10px;
      }
      .qt3d-imp-custchips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
      .qt3d-imp-chip {
        display: inline-flex; align-items: center; gap: 6px; padding: 4px 9px; border-radius: 99px;
        background: #f1f5f9; border: 1px solid #cbd5e1; font-size: 11.5px; font-weight: 800; color: #0f172a;
      }
      .qt3d-imp-chip button {
        border: none; background: #fee2e2; color: #b91c1c; width: 18px; height: 18px;
        border-radius: 99px; font-size: 11px; font-weight: 900; cursor: pointer; line-height: 1; padding: 0;
      }

      /* Copy Image to Zalo + Quick Plan/Price Bar inside Quote & PTG Modal */
      .qt3d-ud-btn.is-copyimg {
        background: linear-gradient(135deg, #059669, #10b981) !important;
        border-color: transparent !important; color: #ffffff !important;
        box-shadow: 0 4px 12px rgba(5,150,105,0.28);
      }
      .qt3d-ud-btn.is-copyimg:hover { filter: brightness(1.06); }
      .qt3d-ud-btn.is-copyimg.is-copied {
        background: linear-gradient(135deg, #0284c7, #2563eb) !important;
      }
      .qt3d-qc-actions { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
      .qt3d-qc-actions .qt3d-ud-btn { padding: 0 11px; height: 34px; font-size: 12px; }
      .qt3d-qc-ptgquick {
        display: grid; grid-template-columns: 1.5fr 1fr 1.05fr auto; gap: 7px; align-items: end;
        background: #f0f9ff; border: 1.5px solid #bae6fd; border-radius: 12px;
        padding: 9px 11px; margin: 8px 0 8px;
      }
      .qt3d-qc-ptgquick label {
        display: flex; flex-direction: column; gap: 3px;
        font-size: 11px; font-weight: 800; color: #0c4a6e;
      }
      .qt3d-qc-ptgquick select, .qt3d-qc-ptgquick input {
        height: 34px; padding: 0 9px; border-radius: 9px; border: 1.5px solid #93c5fd;
        background: #ffffff; color: #0f172a; font-size: 12px; font-weight: 700;
        font-family: inherit; width: 100%; box-sizing: border-box;
      }
      .qt3d-qc-ptgquick select:focus, .qt3d-qc-ptgquick input:focus {
        outline: none; border-color: #0284c7; box-shadow: 0 0 0 3px rgba(2,132,199,0.14);
      }
      .qt3d-qc-ptgquick .qc-apply {
        height: 34px; padding: 0 13px; border-radius: 9px; border: none;
        background: #0e4a8a; color: #ffffff; font-size: 12px; font-weight: 800;
        cursor: pointer; font-family: inherit; white-space: nowrap;
      }
      .qt3d-qc-ptgquick .qc-apply:hover { background: #1d4ed8; }
      .qt3d-ptg-btnstack {
        display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-top: 6px;
      }
      .qt3d-ptg-btnstack .is-span2 { grid-column: 1 / -1; }
.qt3d-ud-btn.is-excel { background: linear-gradient(135deg,#f59e0b,#eab308) !important; border-color: #d97706 !important; color: #1e293b !important; font-weight: 900 !important; box-shadow: 0 4px 12px rgba(234,179,8,0.32); }
.qt3d-ud-btn.is-excel:hover { filter: brightness(1.05); }
.qt3d-ud-btn.is-excel.is-copied { background: linear-gradient(135deg,#0284c7,#2563eb) !important; color: #ffffff !important; }

      @media (max-width: 780px) {
        .qt3d-qc-ptgquick { grid-template-columns: 1fr 1fr; }
      }
      .qt3d-inv-tbl thead th.col-area { text-align: center; background: #1e3a5f; color: #ffffff; }
      .qt3d-inv-tbl thead th.col-htls { background: #ea580c; color: #ffffff; }
      .qt3d-inv-tbl thead th.col-chuan { background: #0284c7; color: #ffffff; }
      .qt3d-inv-tbl thead th.col-tts { background: #16a34a; color: #ffffff; }
      .qt3d-inv-tbl thead th.col-bomtan { background: #a21caf; color: #ffffff; }
      .qt3d-inv-tbl thead th.col-act { text-align: center; background: #0f172a; color: #ffffff; }
      .qt3d-inv-tbl tbody td {
        padding: 8px 8px; border-bottom: 1px solid #e2e8f0; vertical-align: middle;
        white-space: nowrap;
      }
      .qt3d-inv-tbl tbody tr:nth-child(even) td.col-code { background: #f8fafc; }
      .qt3d-inv-tbl tbody tr:hover td { filter: brightness(0.975); }
      .qt3d-inv-tbl td.col-code b { display: block; font-size: 13px; font-weight: 900; color: #0f172a; }
      .qt3d-inv-tbl td.col-code .tmeta { display: flex; gap: 4px; align-items: center; margin-top: 2px; font-size: 10.5px; font-weight: 700; color: #475569; }
      .qt3d-inv-tbl .tbadge { padding: 1px 6px; border-radius: 99px; font-size: 10px; font-weight: 800; background: #e0f2fe; color: #0369a1; }
      .qt3d-inv-tbl .tbadge.is-1pn { background: #dcfce7; color: #15803d; }
      .qt3d-inv-tbl td.col-area { text-align: center; font-size: 11.5px; color: #334155; font-weight: 600; background: #ffffff; }
      .qt3d-inv-tbl td.col-area b { color: #0f172a; font-weight: 800; }
      .qt3d-inv-tbl td.col-p { text-align: right; cursor: pointer; transition: background 0.14s ease; }
      .qt3d-inv-tbl td.col-p:hover { text-decoration: underline; }
      .qt3d-inv-tbl td.col-p b { display: block; font-size: 12.5px; font-weight: 800; font-variant-numeric: tabular-nums; }
      .qt3d-inv-tbl td.col-p small { display: block; font-size: 10px; font-weight: 700; opacity: 0.78; }
      .qt3d-inv-tbl td.col-htls { background: #fff7ed; color: #9a3412; }
      .qt3d-inv-tbl td.col-chuan { background: #f0f9ff; color: #075985; }
      .qt3d-inv-tbl td.col-tts { background: #f0fdf4; color: #166534; }
      .qt3d-inv-tbl td.col-bomtan { background: #fdf4ff; color: #86198f; }
      .qt3d-inv-tbl td.col-act { text-align: center; background: #ffffff; }
      .qt3d-inv-tacts { display: inline-flex; gap: 4px; }
      .qt3d-inv-tacts button {
        height: 27px; padding: 0 7px; border-radius: 7px; border: 1px solid #cbd5e1;
        background: #f8fafc; color: #0f172a; font-size: 11px; font-weight: 800;
        cursor: pointer; font-family: inherit;
      }
      .qt3d-inv-tacts button:hover { background: #e2e8f0; }
      .qt3d-inv-tacts button.is-ptg { background: #eff6ff; border-color: #93c5fd; color: #1d4ed8; }
      .qt3d-inv-tacts button.is-gold { background: linear-gradient(135deg,#f59e0b,#f97316); border-color: transparent; color: #ffffff; }

      /* PTG 5-Plan Comparison Table & Full Schedule Scroll */
      #qt3d-studio-modal.is-wide #qt3d-sm-card {
        width: min(1060px, 95vw) !important; max-width: 1060px !important;
      }
      .qt3d-ptg-modal-grid {
        grid-template-columns: minmax(340px, 0.88fr) minmax(490px, 1.32fr) !important;
      }
      .qt3d-ptg-cmp-wrap {
        margin: 8px 0 4px; border: 1.5px solid #cbd5e1; border-radius: 11px; overflow: hidden;
      }
      .qt3d-ptg-cmp-head {
        background: #0f294a; color: #fde68a; font-size: 11px; font-weight: 800;
        padding: 6px 9px; letter-spacing: 0.03em; text-transform: uppercase;
      }
      .qt3d-ptg-cmp {
        width: 100%; border-collapse: collapse; font-size: 11.5px; background: #ffffff;
      }
      .qt3d-ptg-cmp th, .qt3d-ptg-cmp td {
        padding: 5.5px 7px; border-bottom: 1px solid #e2e8f0; text-align: right;
        font-variant-numeric: tabular-nums; white-space: nowrap;
      }
      .qt3d-ptg-cmp th:first-child, .qt3d-ptg-cmp td:first-child { text-align: left; }
      .qt3d-ptg-sched td:last-child { white-space: nowrap; font-variant-numeric: tabular-nums; }
      @media (max-width: 880px) {
        .qt3d-ptg-modal-grid { grid-template-columns: 1fr !important; }
      }
      .qt3d-ptg-cmp th { background: #f8fafc; color: #475569; font-weight: 800; font-size: 10.5px; }
      .qt3d-ptg-cmp tbody tr { cursor: pointer; }
      .qt3d-ptg-cmp tbody tr:hover { background: #f1f5f9; }
      .qt3d-ptg-cmp tbody tr.is-cur { background: #eff6ff; font-weight: 800; }
      .qt3d-ptg-cmp tbody tr.is-cur td:first-child { color: #1d4ed8; font-weight: 900; }
      .qt3d-ptg-cmp tbody tr.is-cur td:last-child { color: #dc2626; font-weight: 900; }
      .qt3d-ptg-sched-wrap { max-height: 310px; overflow-y: auto; border: 1px solid #e2e8f0; border-radius: 10px; margin-top: 6px; }
      .qt3d-ptg-sched-wrap .qt3d-ptg-sched { margin-top: 0; }
      .qt3d-ptg-sched-wrap thead th { position: sticky; top: 0; z-index: 2; }
      .qt3d-ptg-sched tfoot td { background: #eff6ff; font-weight: 900; color: #0f172a; border-top: 2px solid #93c5fd; }

      /* 4-PTTT Mini Grid inside Unit Drawer */
      .qt3d-ud-pttt4 {
        display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 8px;
      }
      .qt3d-ud-pttt4 button {
        text-align: left; padding: 7px 9px; border-radius: 10px; border: 1.5px solid #e2e8f0;
        cursor: pointer; font-family: inherit; transition: transform 0.12s ease;
      }
      .qt3d-ud-pttt4 button:hover { transform: translateY(-1px); }
      .qt3d-ud-pttt4 button small { display: block; font-size: 10px; font-weight: 800; text-transform: uppercase; opacity: 0.85; }
      .qt3d-ud-pttt4 button b { display: block; font-size: 12.5px; font-weight: 900; margin-top: 2px; font-variant-numeric: tabular-nums; }
      .qt3d-ud-pttt4 button.is-htls { background: #fff7ed; border-color: #fdba74; color: #9a3412; }
      .qt3d-ud-pttt4 button.is-chuan { background: #f0f9ff; border-color: #7dd3fc; color: #075985; }
      .qt3d-ud-pttt4 button.is-tts { background: #f0fdf4; border-color: #86efac; color: #166534; }
      .qt3d-ud-pttt4 button.is-bomtan { background: #fdf4ff; border-color: #e879f9; color: #86198f; }
      @media (max-width: 780px) {
        #qt3d-inv-drawer.is-table-mode { width: auto; height: 84dvh; }
      }
    `, document.head.appendChild(_0x143611);
  }
  function _0x47fa34(_0x4ff6c7) {
    const _0x3e6ed1 = _0x5789a0;
    _0x470d00.el.toast && (_0x470d00.el.toast.textContent = _0x4ff6c7, _0x470d00.el.toast.classList.add("is-show"), clearTimeout(_0x470d00._toastTimer), _0x470d00._toastTimer = setTimeout(() => _0x470d00.el.toast.classList.remove("is-show"), 2600));
  }
  function _0x1d1e4e() {
    const _0x39d35b = _0x5789a0;
    let _0x177fe0 = _0x470d00.el.drawer?.querySelector("#qt3d-ud-edit");
    _0x177fe0 && (_0x177fe0.style.display = _0x470d00.isSaleAdmin ? "inline-flex" : "none"), _0x470d00.el.topBar?.classList.toggle("is-sale-admin", _0x470d00.isSaleAdmin);
  }
  function _0x235f7f() {
    const _0x34dcbd = _0x5789a0;
    if (_0x470d00.isSaleAdmin) {
      _0x47fa34("Chế độ Sửa giá Sale đang bật sẵn.");
      return;
    }
    let _0x4a0268 = window.prompt("Nhập mã PIN Chế độ Sale (Qtopia Phước Hải 3D):");
    _0x4a0268 && _0x4a0268.trim() === na ? (_0x470d00.isSaleAdmin = !0, sessionStorage.setItem("qt3d_sale_unlocked", "1"), _0x1d1e4e(), _0x47fa34("Đã mở Chế độ Sửa giá & Gửi báo giá Sale!")) : _0x4a0268 !== null && _0x47fa34("Sai mã PIN Sale.");
  }
  function _0x326bfb(_0x35087) {
    const _0x59151c = _0x5789a0;
    if (!_0x2048ae.mapActiveTowerGroup || !_0x2048ae.data?.geo) return null;
    let _0x50c893 = _0x35087.clone().applyMatrix4(_0x2048ae.mapActiveTowerGroup.matrixWorld), _0x17a322 = _0x2048ae.data.geo.center[0], _0x3e77e4 = _0x2048ae.data.geo.center[1], _0x673baa = _0x17a322 + -_0x50c893.z / 111320, _0x39086a = _0x3e77e4 + _0x50c893.x / (111320 * Math.cos(_0x3f8192.MathUtils.degToRad(_0x17a322)));
    return { lat: _0x673baa, lon: _0x39086a, elev: _0x50c893.y };
  }
  function _0x518a28(_0x27a339, _0x554b9e, _0x3e1516, _0x137400) {
    const _0x4f449f = _0x5789a0;
    let _0x5f49b2 = Math.max(0.16, Math.cos(_0x3f8192.MathUtils.degToRad(_0x3e1516))), _0x246b23 = Math.max(0, _0x554b9e) / _0x5f49b2 + _0x137400, _0x2abd07 = Math.max(480, window.innerHeight || 900), _0x1e6c56 = _0x246b23 / (1.5 * _0x2abd07), _0x21a8d3 = 40075016686e-3 * Math.cos(_0x3f8192.MathUtils.degToRad(_0x27a339)) / Math.max(1e-3, _0x1e6c56), _0x2a4d85 = Math.log2(_0x21a8d3 / 512);
    return Math.max(15.6, Math.min(22.4, _0x2a4d85));
  }
  function _0x24a994(_0x30d7aa, _0x3c7eb5 = !0) {
    const _0xe055f3 = _0x5789a0;
    let _0x4e9a33 = _0x28c18d(_0x30d7aa);
    if (!_0x4e9a33 || !_0x2048ae.map) return;
    _0x470d00.balconyViewMode = !1, _0x457ab7(), _0x2048ae.is2DView = !1, _0x292ba1.update2DButton?.();
    let _0x6f0df3 = _0x4e9a33.meta?.["centerLocal"] || _0x4e9a33.item.localCentroid, _0x4a5a31 = _0x326bfb(_0x6f0df3);
    if (!_0x4a5a31) return;
    let _0x233802 = _0x2048ae.activeFloorElev + 1.35;
    _0x2048ae.mapOrbitPivot = { lat: _0x4a5a31.lat, lon: _0x4a5a31.lon, elev: _0x233802 };
    let _0x324373 = (_0x4e9a33.balcDeg + 20) % 360, _0x1ec59b = 55, _0x4b58bb = window.innerWidth <= 900, _0x484102 = Math.max(8, Math.hypot(_0x4e9a33.meta?.widthM || 8, _0x4e9a33.meta?.depthM || 8)), _0x341004 = Math.max(20, _0x484102 * (_0x4b58bb ? 2.55 : 2.15)), _0x41f6bf = _0x518a28(_0x4a5a31.lat, _0x233802, _0x1ec59b, _0x341004), _0x521526 = { center: _0x292ba1.computeOrbitGroundCenter(_0x2048ae.mapOrbitPivot, _0x324373, _0x1ec59b), zoom: _0x41f6bf, pitch: _0x1ec59b, bearing: _0x324373, padding: _0x292ba1.getMapPadding(), duration: _0x3c7eb5 ? 880 : 0, essential: !0 };
    _0x3c7eb5 ? _0x2048ae.map.easeTo(_0x521526) : _0x2048ae.map.jumpTo(_0x521526);
  }
  function _0x47893c(_0x465826) {
    const _0x187b00 = _0x5789a0;
    let _0x26e647 = _0x28c18d(_0x465826);
    if (!_0x26e647 || !_0x2048ae.map) return;
    if (_0x470d00.balconyViewMode) {
      _0x2048ae.interiorResult?.["setFocusedUnit"]?.(_0x465826, { hideHighlight: !1 }), _0x24a994(_0x465826, !0);
      return;
    }
    _0x470d00.balconyViewMode = !0, _0x2048ae.interiorResult?.["setFocusedUnit"]?.(_0x465826, { hideHighlight: !0 }), _0x457ab7(), _0x2048ae.is2DView = !1, _0x292ba1.update2DButton?.();
    let _0x5d9f4e = _0x26e647.meta?.["balconyLocal"] || _0x26e647.item.localCentroid, _0x5dbc53 = _0x326bfb(_0x5d9f4e);
    if (!_0x5dbc53) return;
    let _0x1ae212 = _0x2048ae.activeFloorElev + 4.2;
    _0x2048ae.mapOrbitPivot = { lat: _0x5dbc53.lat, lon: _0x5dbc53.lon, elev: _0x1ae212 };
    let _0x4875df = 75, _0x138275 = _0x26e647.balcDeg, _0x4d9244 = _0x518a28(_0x5dbc53.lat, _0x1ae212, _0x4875df, window.innerWidth <= 900 ? 16 : 13.5), _0x2a5a0c = _0x292ba1.computeOrbitGroundCenter(_0x2048ae.mapOrbitPivot, _0x138275, _0x4875df);
    _0x2048ae.map.easeTo({ center: _0x2a5a0c, zoom: _0x4d9244, pitch: _0x4875df, bearing: _0x138275, padding: _0x292ba1.getMapPadding(), duration: 950, essential: !0 }), _0x47fa34("Góc đứng Ban Công ".concat(_0x26e647.dispCode, " (").concat(_0x26e647.floorDisp, ") · Nhìn về ").concat(_0x26e647.balcDir, " — kéo trái/phải xoay ngắm toàn cảnh!"));
  }
  function _0x457ab7() {
    const _0x3b211f = _0x5789a0;
    let _0x73806d = _0x470d00.el.drawer?.querySelector("#qt3d-ud-balcony");
    _0x73806d && (_0x73806d.classList.toggle("is-active", _0x470d00.balconyViewMode), _0x73806d.textContent = _0x470d00.balconyViewMode ? "🏠 Góc cắt mái 3D" : "🌅 View Ban Công");
    let _0x1316c0 = _0x470d00.el.drawer?.querySelector("#qt3d-ud-mini-balc");
    _0x1316c0 && (_0x1316c0.classList.toggle("is-active", _0x470d00.balconyViewMode), _0x1316c0.textContent = _0x470d00.balconyViewMode ? "🏠 Cắt mái 3D" : "🌅 View BC");
  }
  function _0x27f097(_0x3c6668) {
    const _0x4ccee2 = _0x5789a0;
    _0x470d00.drawerCollapsed = !!_0x3c6668;
    let _0x13e5a8 = _0x470d00.el.drawer;
    if (!_0x13e5a8) return;
    _0x13e5a8.classList.toggle("is-collapsed", _0x470d00.drawerCollapsed), document.body.classList.toggle("qt3d-drawer-collapsed", _0x470d00.drawerCollapsed);
    let _0x27341f = _0x13e5a8.querySelector("#qt3d-ud-collapse");
    _0x27341f && (_0x27341f.textContent = _0x470d00.drawerCollapsed ? "⌃" : "⌄", _0x27341f.title = _0x470d00.drawerCollapsed ? "Hiện bảng thông số căn hộ" : "Ẩn xuống để xem view 3D rộng rãi");
    let _0x4710a9 = _0x13e5a8.querySelector("#qt3d-ud-grip-lbl");
    _0x4710a9 && (_0x4710a9.textContent = _0x470d00.drawerCollapsed ? "⌃ Chạm hoặc vuốt lên để hiện thông số" : "⌄ Ẩn xuống xem 3D & View");
  }
  function _0x478b83(_0x5c2e45, _0x160145 = !0) {
    const _0x4c99d7 = _0x5789a0;
    let _0x132431 = _0x28c18d(_0x5c2e45);
    if (!_0x132431) return;
    _0x470d00.selectedUnitIdx = _0x5c2e45, _0x470d00.editModeOpen = !1, _0x2048ae.activeModalUnitIdx = _0x5c2e45, _0x292ba1.hideTooltip?.(), _0x2048ae.interiorResult?.["setFocusedUnit"]?.(_0x5c2e45), _0x120fc4(_0x5c2e45);
    let _0x45f17e = _0x470d00.el.drawer;
    _0x45f17e.querySelector("#qt3d-ud-kicker").textContent = "".concat(_0x132431.tower.shortName, " · ").concat(_0x132431.floorDisp, " (cao ~").concat(Math.round(_0x2048ae.activeFloorElev), "m)"), _0x45f17e.querySelector("#qt3d-ud-code").textContent = _0x132431.dispCode, _0x45f17e.querySelector("#qt3d-ud-type").textContent = _0x132431.type;
    let _0x5d8c4b = so(_0x132431.status), _0x85c06 = _0x45f17e.querySelector("#qt3d-ud-status");
    _0x85c06.textContent = _0x5d8c4b.text, _0x85c06.className = "qt3d-ud-status ".concat(_0x5d8c4b.cls);
    let _0x5d9e6f = _0x45f17e.querySelector("#qt3d-ud-img");
    _0x5d9e6f.src = _0x132431.layoutImg, _0x5d9e6f.alt = "Mặt bằng CĐT căn ".concat(_0x132431.dispCode), _0x45f17e.querySelector("#qt3d-ud-dirbox").innerHTML = ra(_0x132431.balcDeg, _0x132431.doorDeg, _0x132431.balcDir, _0x132431.doorDir);
    let _0x22bc4d = _0x132431.invItem?.prices?.htls || _0x132431.invItem?.prices?.chuan || Te(_0x132431.priceRaw) || 0;
    if (_0x22bc4d > 1e7) {
      let _0x4abeb4 = ke(_0x7599f6), _0x41de26 = {};
      for (let _0x102447 of _0x4abeb4.fields) _0x41de26[_0x102447.id] = _0x102447.default;
      _0x470d00.lastPtg = Ve({ slug: _0x7599f6, planId: _0x4abeb4.plans[0].id, basePriceEx: _0x22bc4d, sheetPrices: _0x132431.invItem?.prices || null, nfa: ie(_0x132431.nfa), nsa: ie(_0x132431.nsa), unitType: _0x132431.type, depositDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), opts: _0x41de26, unitCode: _0x132431.dispCode || "" });
    } else _0x470d00.lastPtg = null;
    _0x45f17e.querySelector("#qt3d-ud-area").textContent = "".concat(_0x132431.nfa, " · thông thủy ").concat(_0x132431.nsa), _0x45f17e.querySelector("#qt3d-ud-rooms").textContent = _0x132431.beds === "Studio" ? "Studio · ".concat(_0x132431.baths, " WC") : "".concat(_0x132431.beds, " PN · ").concat(_0x132431.baths, " WC"), _0x45f17e.querySelector("#qt3d-ud-bdir").textContent = _0x132431.balcDir, _0x45f17e.querySelector("#qt3d-ud-ddir").textContent = _0x132431.doorDir, _0x45f17e.querySelector("#qt3d-ud-view").textContent = _0x132431.view, _0x45f17e.querySelector("#qt3d-ud-floor").textContent = "".concat(_0x132431.floorDisp, " – ").concat(_0x132431.tower.shortName);
    let _0x54270c = _0x45f17e.querySelector("#qt3d-ud-price"), _0x46073d = _0x45f17e.querySelector("#qt3d-ud-price-row");
    _0x132431.priceFormatted ? (_0x54270c.textContent = _0x132431.priceFormatted, _0x46073d.classList.add("has-price")) : (_0x54270c.textContent = "Liên hệ nhận báo giá", _0x46073d.classList.remove("has-price")), (() => {
      let _0x7ce4bd = _0x45f17e.querySelector("#qt3d-ud-pttt4");
      _0x7ce4bd && _0x7ce4bd.remove();
      let _0x287fdf = _0x132431.invItem?.prices;
      if (_0x287fdf && _0x287fdf.bomtan > 0) {
        let _0x5a3abf = _0x46073d?.querySelector?.("span");
        _0x5a3abf && (_0x5a3abf.textContent = "Giá A (HTLS 27T)");
        let _0x8ccc21 = document.createElement("div");
        _0x8ccc21.id = "qt3d-ud-pttt4", _0x8ccc21.className = "qt3d-ud-pttt4";
        const _0x3f1c30 = (_0x2b0b40) => Math.round(_0x2b0b40).toLocaleString("vi-VN") + " đ";
        _0x8ccc21.innerHTML = '<button type="button" class="is-htls" data-p="vay500"><small>HTLS 27 tháng (0%)</small><b>' + _0x3f1c30(_0x287fdf.htls) + '</b></button><button type="button" class="is-chuan" data-p="chuan"><small>TT chuẩn (-2%)</small><b>' + _0x3f1c30(_0x287fdf.chuan) + '</b></button><button type="button" class="is-tts" data-p="tts70"><small>TTS 70% (-8%)</small><b>' + _0x3f1c30(_0x287fdf.tts) + '</b></button><button type="button" class="is-bomtan" data-p="bomtan63"><small>HTLS 36T sau BG</small><b>' + _0x3f1c30(_0x287fdf.bomtan) + "</b></button>", _0x46073d.insertAdjacentElement("afterend", _0x8ccc21), _0x8ccc21.querySelectorAll("button[data-p]").forEach((_0x471cea) => {
          _0x471cea.onclick = () => _0x29bd4c({ initialTab: "ptg", initialPlanId: _0x471cea.dataset.p });
        });
      }
    })();
    let _0x3e7f13 = _0x45f17e.querySelector("#qt3d-ud-note-box");
    _0x132431.note ? (_0x3e7f13.textContent = "🎁 ".concat(_0x132431.note), _0x3e7f13.style.display = "block") : _0x3e7f13.style.display = "none", _0x45f17e.querySelector("#qt3d-ud-specs").style.display = "";
    let _0x8b2774 = _0x45f17e.querySelector("#qt3d-ud-editform");
    _0x8b2774 && (_0x8b2774.style.display = "none");
    let _0x1560c3 = _0x45f17e.querySelector("#qt3d-ud-leadform");
    _0x1560c3 && (_0x1560c3.style.display = "none");
    let _0x3d6720 = _0x45f17e.querySelector("#qt3d-ud-more-panel");
    _0x3d6720 && (_0x3d6720.style.display = "none"), _0x45f17e.querySelector("#qt3d-ud-more-btn")?.classList.remove("is-active");
    let _0x512536 = _0x45f17e.querySelector("#qt3d-ud-lmsg");
    _0x512536 && (_0x512536.textContent = ""), _0x45f17e.classList.add("is-open"), document.body.classList.add("qt3d-drawer-open");
    try {
      window.qtTrack?.("vr360_view_unit", { unit_code: _0x132431.dispCode, tower: _0x132431.tower?.id || "", floor: _0x132431.floorNum, unit_type: _0x132431.type || "" });
    } catch {
    }
    _0x27f097(!1), _0x1d1e4e(), _0x160145 && _0x24a994(_0x5c2e45, !0), _0x292ba1.syncSelectedSightline?.(_0x5c2e45), _0x2048ae.map?.triggerRepaint();
  }
  function _0x5657a1(_0x2cdf35) {
    const _0x35204 = _0x5789a0;
    let _0x361cae = _0x470d00.el.drawer;
    _0x361cae && (_0x470d00.activeTab = _0x2cdf35, _0x361cae.querySelectorAll(".qt3d-ud-tab").forEach((_0xdec5ed) => _0xdec5ed.classList.toggle("is-active", _0xdec5ed.dataset.tab === _0x2cdf35)), _0x361cae.querySelector("#qt3d-ud-pane-plan")?.classList.toggle("is-active", _0x2cdf35 === "plan"), _0x361cae.querySelector("#qt3d-ud-pane-dir")?.classList.toggle("is-active", _0x2cdf35 === "dir"));
  }
  function _0x11d34b(_0x39720a, _0x5b621b, _0x195051, _0x5cddb7) {
    if (!_0x39720a) return _0x47fa34("Ảnh đang dựng, anh đợi 1 giây rồi bấm Copy lại nhé!"), Promise.resolve(!1);
    const _0x41ad78 = _0x5b621b ? _0x5b621b.innerHTML : "", _0x3e41c3 = () => {
      _0x5b621b && (_0x5b621b.classList.add("is-copied"), _0x5b621b.innerHTML = "✅ Đã copy! Dán vào Zalo", setTimeout(() => {
        _0x5b621b.classList.remove("is-copied"), _0x5b621b.innerHTML = _0x41ad78;
      }, 2400)), _0x47fa34("📋 Đã COPY ảnh " + _0x195051 + "! Mở Zalo nhấn Cmd+V / Ctrl+V để dán gửi ngay!");
    };
    try {
      if (navigator.clipboard && typeof window.ClipboardItem == "function") {
        const _0x51815e = new Promise((_0x5a9de0, _0x1b403f) => {
          _0x39720a.toBlob((_0x4793e7) => _0x4793e7 ? _0x5a9de0(_0x4793e7) : _0x1b403f(new Error("toBlob failed")), "image/png");
        });
        return navigator.clipboard.write([new window.ClipboardItem({ "image/png": _0x51815e })]).then(() => (_0x3e41c3(), !0)).catch((_0x207dfe) => (console.warn("[Qtopia Copy Image]", _0x207dfe), typeof _0x5cddb7 == "function" && _0x5cddb7(), _0x47fa34("⚠️ Trình duyệt hạn chế copy trực tiếp — đã tự tải ảnh về để anh gửi Zalo!"), !1));
      }
    } catch (_0x41aebb) {
      console.warn("[Qtopia Copy Image]", _0x41aebb);
    }
    return typeof _0x5cddb7 == "function" && _0x5cddb7(), _0x47fa34("⚠️ Trình duyệt chưa hỗ trợ Copy ảnh — đã tự tải ảnh về để anh gửi Zalo!"), Promise.resolve(!1);
  }
  function _0x3c0843(_0x476c54, _0x1a0642, { onApplyToQuote: _0x59bfe8, initialPlanId: _0x22c0cd = "", onPtgUpdate: _0x1e52ba = null } = {}) {
    if (!_0x476c54 || !_0x1a0642) return;
    let _0x3e93b9 = ke(_0x7599f6), _0x1eaf7d = _0x3e93b9.key === "qtopia", _qtIsMon = _0x3e93b9.key === "monrei", _qtIsEx = _0x1eaf7d || _qtIsMon, _0x1a4364 = _0x1a0642.invItem, _0x411f62 = _0x1a4364 && _0x1a4364.nfa ? Number(_0x1a4364.nfa) : ie(_0x1a0642.nfa), _0x3491fb = _0x1a4364 && _0x1a4364.nsa ? Number(_0x1a4364.nsa) : ie(_0x1a0642.nsa), _0x5cb3a5 = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), _0x24c553 = {};
    for (let _0x493309 of _0x3e93b9.fields) _0x24c553[_0x493309.id] = _0x493309.default;
    let _0x45e99a = _0x22c0cd && _0x3e93b9.plans.some((_0x5f1e7b) => _0x5f1e7b.id === _0x22c0cd) ? _0x22c0cd : _0x3e93b9.plans[0].id, _0x1bebea = _0x1a4364?.prices || null, _0x5dc681 = _0x1bebea?.htls || _0x1bebea?.chuan || Te(_0x1a0642.priceRaw) || 0, _0x1abfaa = _0x3e93b9.fields.map((_0x471c08) => {
      if (_0x471c08.type === "select") {
        let _0x1b6dcf = _0x471c08.options.map((_0x5247ab) => '<option value="' + ft(_0x5247ab.value) + '"' + (_0x5247ab.value === _0x471c08.default ? " selected" : "") + ">" + ft(_0x5247ab.label) + "</option>").join("");
        return '<label class="qt3d-ptg-f">' + ft(_0x471c08.label) + '<select data-ptg-opt="' + ft(_0x471c08.id) + '">' + _0x1b6dcf + "</select></label>";
      }
      return '<label class="qt3d-ptg-f">' + ft(_0x471c08.label) + '<input type="number" data-ptg-opt="' + ft(_0x471c08.id) + '" value="' + _0x471c08.default + '" step="' + (_0x471c08.step || 1) + '" min="' + (_0x471c08.min || 0) + '" max="' + (_0x471c08.max || 999999999) + '" /></label>';
    }).join(""), _0x58d412 = _0x3e93b9.plans.map((_0x2377ea) => '<option value="' + ft(_0x2377ea.id) + '"' + (_0x2377ea.id === _0x45e99a ? " selected" : "") + ">" + ft(_0x2377ea.label) + "</option>").join(""), _0x38ea7b = _0x1a4364 ? "✅ Đã nạp giá chính thức từ " + (!_0x470d00.isCleanMode && _0x1a4364.isExcl ? "Giỏ Quỹ căn chọn lọc" : "Rổ hàng CĐT") + " (" + _0x1a4364.code + " · TT " + (_0x411f62 || "—") + " m² / NS " + (_0x3491fb || "—") + " m²)" : "💡 Nhập Giá A – giá CĐT chưa VAT & KPBT (hoặc chọn căn từ Giỏ hàng)", _0x267942 = _0x1eaf7d ? "Giá A (HTLS 27T, chưa VAT)" : _qtIsMon ? "Giá gốc HTLS (chưa VAT &amp; KPBT)" : "Giá gốc chưa VAT &amp; KPBT";
    _0x476c54.innerHTML = '<div class="qt3d-ptg-modal-grid"><div class="qt3d-ptg-card"><div class="qt3d-ptg-kicker">📋 ' + ft(_0x3e93b9.policyLabel) + '<div class="qt3d-ptg-kicker-sub">' + ft(_0x38ea7b) + '</div></div><div class="qt3d-ptg-grid2"><label class="qt3d-ptg-f">' + _0x267942 + '<input type="text" id="qt3d-ptg-base" inputmode="numeric" placeholder="VD: 1500000000" value="' + (_0x5dc681 ? Math.round(_0x5dc681).toLocaleString("vi-VN") : "") + '" /></label><label class="qt3d-ptg-f">Ngày cọc dự kiến<input type="date" id="qt3d-ptg-date" value="' + _0x5cb3a5 + '" /></label></div><label class="qt3d-ptg-f">Phương thức thanh toán (CSBH)<select id="qt3d-ptg-plan">' + _0x58d412 + '</select></label><div class="qt3d-ptg-grid2">' + _0x1abfaa + '</div><div class="qt3d-ptg-grid2" style="margin-top:2px;"><label class="qt3d-ptg-f">Khách hàng (tùy chọn)<input type="text" id="qt3d-ptg-cust" placeholder="VD: Anh Minh" /></label><label class="qt3d-ptg-f">Đại lý / NVKD (tùy chọn)<input type="text" id="qt3d-ptg-agent" placeholder="Để trống hoặc nhập tên" /></label></div><div class="qt3d-ptg-btnstack">' + (_qtIsEx ? '<button type="button" class="qt3d-ud-btn is-excel is-span2" id="qt3d-ptg-copy-excel">📋 Copy Phiếu Tính Giá (dán Zalo)</button><button type="button" class="qt3d-ud-btn is-excel" id="qt3d-ptg-dl-excel">📥 Tải Phiếu Tính Giá</button><button type="button" class="qt3d-ud-btn is-balcony" id="qt3d-ptg-to-quote">🖼️ Đưa vào Thẻ Báo Giá</button>' : '<button type="button" class="qt3d-ud-btn is-copyimg is-span2" id="qt3d-ptg-copy">📋 Copy ảnh PTG (dán Zalo)</button><button type="button" class="qt3d-ud-btn is-gold" id="qt3d-ptg-dl">📄 Tải ảnh PTG</button><button type="button" class="qt3d-ud-btn is-balcony" id="qt3d-ptg-to-quote">🖼️ Đưa vào Thẻ Báo Giá</button>') + '</div></div><div class="qt3d-ptg-res" id="qt3d-ptg-res"></div></div>';
    let _0x3f738b = _0x476c54.querySelector("#qt3d-ptg-base"), _0x5ad3e5 = _0x476c54.querySelector("#qt3d-ptg-date"), _0x27d7d2 = _0x476c54.querySelector("#qt3d-ptg-plan"), _0x3a8404 = _0x476c54.querySelector("#qt3d-ptg-res"), _0x35e46b = !1, _0x5f4447 = (_0x9680a6 = !1) => {
      let _0x2523d1 = _0x27d7d2.value || _0x45e99a, _0xfb21c2 = _0x3e93b9.plans.find((_0x5eb65f) => _0x5eb65f.id === _0x2523d1) || _0x3e93b9.plans[0];
      if (!_qtIsEx && _0x9680a6 && _0x1bebea && !_0x35e46b) {
        let _0x1b094a = _0x1bebea[_0xfb21c2.priceSlot];
        _0x1b094a > 1e7 && (_0x3f738b.value = Math.round(_0x1b094a).toLocaleString("vi-VN"));
      }
      let _0x39e191 = { ..._0x24c553 };
      _0x476c54.querySelectorAll("[data-ptg-opt]").forEach((_0xcbf8b7) => {
        _0x39e191[_0xcbf8b7.dataset.ptgOpt] = _0xcbf8b7.type === "number" ? Number(_0xcbf8b7.value || 0) : _0xcbf8b7.value;
      });
      let _0x3b5b6a = Ve({ slug: _0x7599f6, planId: _0x2523d1, basePriceEx: Te(_0x3f738b.value), sheetPrices: _0x35e46b ? null : _0x1bebea, nfa: _0x411f62, nsa: _0x3491fb, unitType: _0x1a0642.type, depositDate: _0x5ad3e5.value, opts: _0x39e191, unitCode: _0x1a0642.dispCode || "" });
      if (_0x470d00.lastPtg = _0x3b5b6a, !_0x3b5b6a.rawBase) {
        _0x3a8404.innerHTML = '<div style="font-size:13px;font-weight:700;color:#475569;text-align:center;padding:28px 10px;">Nhập <b>Giá A chưa VAT</b> ở cột trái (VD: <code>1500000000</code> hoặc <code>1,5 tỷ</code>) để tính ngay VAT, KPBT &amp; từng đợt thanh toán chuẩn Excel CĐT.</div>';
        return;
      }
      let _0x5a2c02 = _0x3b5b6a.lines.map((_0x396244) => '<div class="qt3d-ptg-r' + (_0x396244.amount < 0 ? " is-disc" : "") + '"><span>' + ft(_0x396244.label) + "</span><b>" + (_0x396244.amount >= 0 ? "+" : "") + Ct(_0x396244.amount) + "</b></div>").join(""), _0x37918c = 0, _0x5a3490 = 0;
      const _0x2fad67 = (_0x5b12c5) => Math.round(_0x5b12c5).toLocaleString("vi-VN") + " đ", _0x47dd28 = (_0x215f91) => Math.round(_0x215f91).toLocaleString("vi-VN");
      let _0x55c3f8 = _0x3b5b6a.rows.map((_0x1996a4) => {
        _0x37918c += Number(_0x1996a4.kh || 0), _0x5a3490 += Number(_0x1996a4.bank || 0);
        let _0x55a4 = _0x1996a4.kh > 0 && _0x1996a4.bank > 0 ? '<span style="color:#0f172a;">KH ' + _0x2fad67(_0x1996a4.kh) + '</span><br><span style="color:#1d4ed8;">NH ' + _0x2fad67(_0x1996a4.bank) + "</span>" : _0x1996a4.bank > 0 ? '<span style="color:#1d4ed8;">NH ' + _0x2fad67(_0x1996a4.bank) + "</span>" : _0x2fad67(_0x1996a4.kh);
        return "<tr><td><b>" + ft(_0x1996a4.stt) + "</b></td><td>" + ft(_0x1996a4.name) + '<div style="color:#64748b;font-size:10.5px;">' + ft(_0x1996a4.date) + " · " + ft(_0x1996a4.pct) + '</div></td><td style="text-align:right;">' + _0x55a4 + "</td></tr>";
      }).join(""), _0x47c898 = _0x3b5b6a.plan.isLoan ? '<span style="color:#0f172a;">KH ' + _0x2fad67(_0x37918c) + '</span><br><span style="color:#1d4ed8;">NH ' + _0x2fad67(_0x5a3490) + "</span>" : _0x3b5b6a.isKyQuy ? _0x2fad67(_0x37918c) : _0x2fad67(_0x3b5b6a.priceTotal), _0x284094 = "";
      if (_qtIsEx) {
        let _0x439e44 = _0x1eaf7d ? ["tts70", "chuan", "vay500", "vaytc", "bomtan63"] : ["tts50", "chuan18", "htls", "htls75"], _qtCmpTitle = _0x1eaf7d ? "📊 So sánh 5 phương án (CSBH 16/12/2026) · Bấm dòng để đổi nhanh" : "📊 So sánh 4 phương án Monrei (" + (_0x3b5b6a.towerGroup === "A3" ? "Tháp A3 · BG 08/05/2028" : "Tháp A1 · BG 23/02/2028") + ") · Bấm dòng để đổi nhanh", _0x16d20a = _0x439e44.map((_0x4fe8f2) => {
          let _0x48283e = Ve({ slug: _0x7599f6, planId: _0x4fe8f2, basePriceEx: Te(_0x3f738b.value), sheetPrices: _0x35e46b ? null : _0x1bebea, nfa: _0x411f62, nsa: _0x3491fb, unitType: _0x1a0642.type, depositDate: _0x5ad3e5.value, opts: _0x39e191, unitCode: _0x1a0642.dispCode || "" }), _0x399bca = _0x4fe8f2 === _0x2523d1, _0x1aff74 = (_0x48283e.deltaLabel || "0%").replace(" (bảng CĐT)", "");
          return '<tr class="' + (_0x399bca ? "is-cur" : "") + '" data-cmp-plan="' + _0x4fe8f2 + '"><td>' + ft(_0x48283e.plan.short || _0x48283e.plan.label) + "</td><td>" + ft(_0x1aff74) + "</td><td>" + _0x47dd28(_0x48283e.priceEx) + "</td><td>" + _0x47dd28(_0x48283e.priceTotal) + "</td></tr>";
        }).join("");
        _0x284094 = '<div class="qt3d-ptg-cmp-wrap"><div class="qt3d-ptg-cmp-head">' + _qtCmpTitle + '</div><table class="qt3d-ptg-cmp"><thead><tr><th>Phương án</th><th>Biên độ</th><th>Chưa VAT (VNĐ)</th><th>Gồm VAT+KPBT (VNĐ)</th></tr></thead><tbody>' + _0x16d20a + "</tbody></table></div>";
      }
      let _0x2a61ee = _qtIsEx && _0x3b5b6a.giaA && _0x3b5b6a.giaA !== _0x3b5b6a.rawBase ? '<div class="qt3d-ptg-r"><span>' + (_qtIsMon ? "Giá gốc HTLS (chưa CK, VAT)" : "Giá A – giá gốc CĐT (chưa CK, VAT)") + "</span><b>" + Ct(_0x3b5b6a.giaA) + '</b></div><div class="qt3d-ptg-r"><span>Giá theo PA thanh toán (' + ft(_0x3b5b6a.deltaLabel || "") + ')</span><b style="color:#0e4a8a;">' + Ct(_0x3b5b6a.rawBase) + "</b></div>" : '<div class="qt3d-ptg-r"><span>' + (_qtIsEx ? "Giá theo PA thanh toán (" + ft(_0x3b5b6a.deltaLabel || (_qtIsMon ? "Giá HTLS" : "Giá A")) + ")" : "Giá gốc chưa VAT &amp; KPBT") + "</span><b>" + Ct(_0x3b5b6a.rawBase) + "</b></div>";
      _0x3a8404.innerHTML = _0x2a61ee + _0x5a2c02 + '<div class="qt3d-ptg-r"><span>Tổng giá bán chưa VAT &amp; KPBT (sau CK)</span><b>' + Ct(_0x3b5b6a.priceEx) + '</b></div><div class="qt3d-ptg-r"><span>' + (_0x3b5b6a.qsdDeduct > 0 ? "Thuế GTGT 10% (đã trừ QSDĐ " + Ct(_0x3b5b6a.qsdDeduct) + ")" : "Thuế GTGT (tạm tính · 10%)") + "</span><b>" + Ct(_0x3b5b6a.vat) + '</b></div><div class="qt3d-ptg-r"><span>KPBT (2%)</span><b>' + Ct(_0x3b5b6a.kpbt) + '</b></div><div class="qt3d-ptg-r"><span>Tổng giá bán gồm VAT</span><b style="color:#1d4ed8;">' + Ct(_0x3b5b6a.priceIncVat) + '</b></div><div class="qt3d-ptg-totbox"><span>TỔNG GỒM VAT &amp; KPBT</span><b>' + Ct(_0x3b5b6a.priceTotal) + '</b></div><div class="qt3d-ptg-r"><span>💰 Vốn ký HĐMB (' + Math.round((_0x3b5b6a.plan.khInitPct || 0.1) * 100) + '%)</span><b style="color:#15803d;">' + Ct(_0x3b5b6a.initEquity) + '</b></div><div class="qt3d-ptg-gift">' + ft(_0x3b5b6a.giftNote) + "</div>" + _0x284094 + '<div class="qt3d-ptg-sched-wrap"><table class="qt3d-ptg-sched"><thead><tr><th>Đợt</th><th>Tiến độ dự kiến</th><th style="text-align:right;">Số tiền</th></tr></thead><tbody>' + _0x55c3f8 + '</tbody><tfoot><tr><td colspan="2">TỔNG CỘNG (100%)</td><td style="text-align:right;">' + _0x47c898 + "</td></tr></tfoot></table></div>", _0x3a8404.querySelectorAll("tr[data-cmp-plan]").forEach((_0x18a07c) => {
        _0x18a07c.onclick = () => {
          _0x27d7d2.value = _0x18a07c.dataset.cmpPlan, _0x5f4447(!0);
        };
      }), typeof _0x1e52ba == "function" && _0x1e52ba(_0x3b5b6a, _0x3f738b.value, _0x2523d1);
      let _0x550170 = document.querySelector("#qt3d-qc-plan");
      _0x550170 && _0x550170.value !== _0x2523d1 && (_0x550170.value = _0x2523d1);
      let _0x20866c = document.querySelector("#qt3d-qc-base");
      _0x20866c && document.activeElement !== _0x20866c && _0x20866c.value !== _0x3f738b.value && (_0x20866c.value = _0x3f738b.value);
    };
    _0x3f738b.addEventListener("input", () => {
      _0x35e46b = !0, _0x5f4447(!1);
    }), _0x5ad3e5.addEventListener("change", () => _0x5f4447(!1)), _0x27d7d2.addEventListener("change", () => _0x5f4447(!0)), _0x476c54.querySelectorAll("[data-ptg-opt]").forEach((_0x29bfa5) => {
      _0x29bfa5.addEventListener("change", () => _0x5f4447(!1)), _0x29bfa5.type === "number" && _0x29bfa5.addEventListener("input", () => _0x5f4447(!1));
    });
    const _dlExcelFn = () => {
      if (!_0x470d00.lastPtg || !_0x470d00.lastPtg.rawBase) {
        _0x47fa34("Vui lòng nhập Giá A chưa VAT trước khi tải Phiếu Tính Giá!");
        return;
      }
      let _cn = _0x476c54.querySelector("#qt3d-ptg-cust")?.value?.trim() || "", _an = _0x476c54.querySelector("#qt3d-ptg-agent")?.value?.trim() || "", _c = qtRenderExcelQuoteCanvas({ slug: _0x7599f6, data: _0x2048ae.data, info: _0x1a0642, ptg: _0x470d00.lastPtg, customerName: _cn, agentName: _an }), _fn = "PTG_" + _0x7599f6 + "_" + _0x1a0642.dispCode.replace(/[^\w.-]/g, "") + ".jpg";
      _0x2e6d5a(_c, _fn, { mime: "image/jpeg", quality: 0.95, title: "Phiếu Tính Giá căn " + _0x1a0642.dispCode, toastMsg: "Đã tải Phiếu Tính Giá (" + _fn + ")!" });
    }, _bCpEx = _0x476c54.querySelector("#qt3d-ptg-copy-excel");
    _bCpEx && (_bCpEx.onclick = () => {
      if (!_0x470d00.lastPtg || !_0x470d00.lastPtg.rawBase) {
        _0x47fa34("Vui lòng nhập Giá A chưa VAT trước khi Copy Phiếu Tính Giá!");
        return;
      }
      let _cn = _0x476c54.querySelector("#qt3d-ptg-cust")?.value?.trim() || "", _an = _0x476c54.querySelector("#qt3d-ptg-agent")?.value?.trim() || "", _c = qtRenderExcelQuoteCanvas({ slug: _0x7599f6, data: _0x2048ae.data, info: _0x1a0642, ptg: _0x470d00.lastPtg, customerName: _cn, agentName: _an });
      _0x11d34b(_c, _bCpEx, "Phiếu Tính Giá " + _0x1a0642.dispCode, _dlExcelFn);
    });
    const _bDlEx = _0x476c54.querySelector("#qt3d-ptg-dl-excel");
    _bDlEx && (_bDlEx.onclick = _dlExcelFn);
    const _bCpOld = _0x476c54.querySelector("#qt3d-ptg-copy");
    _bCpOld && (_bCpOld.onclick = () => {
      if (!_0x470d00.lastPtg || !_0x470d00.lastPtg.rawBase) {
        _0x47fa34("Vui lòng nhập Giá A chưa VAT trước khi Copy ảnh PTG!");
        return;
      }
      let _0xd2ef9a = tn({ slug: _0x7599f6, data: _0x2048ae.data, info: _0x1a0642, ptg: _0x470d00.lastPtg, hotlineDisplay: _0x205ba6.hotlineDisplay || "Tham khảo 3D", brandFooter: _0x244a46() });
      _0x11d34b(_0xd2ef9a, _bCpOld, "Phiếu Tính Giá " + _0x1a0642.dispCode, () => _0x26b8b9(_0x1a0642, _0x470d00.lastPtg));
    });
    const _bDlOld = _0x476c54.querySelector("#qt3d-ptg-dl");
    _bDlOld && (_bDlOld.onclick = () => {
      if (!_0x470d00.lastPtg || !_0x470d00.lastPtg.rawBase) {
        _0x47fa34("Vui lòng nhập Giá A chưa VAT trước khi tải ảnh PTG!");
        return;
      }
      _0x26b8b9(_0x1a0642, _0x470d00.lastPtg);
    }), _0x476c54.querySelector("#qt3d-ptg-to-quote").onclick = () => {
      _0x59bfe8 && _0x59bfe8(_0x470d00.lastPtg && _0x470d00.lastPtg.rawBase ? _0x470d00.lastPtg : null);
    }, _0x5f4447(!1);
  }
  function _0x157739(_0x1bdb9e, _0x37f8ca, _0x46d515) {
    const _0x180d09 = _0x5789a0;
    document.getElementById("qt3d-ios-save")?.remove();
    let _0x3e5301 = URL.createObjectURL(_0x1bdb9e), _0x1ff8f5 = document.createElement("div");
    _0x1ff8f5.id = "qt3d-ios-save", _0x1ff8f5.innerHTML = `
      <div class="qt3d-ios-card">
        <div class="qt3d-ios-head">
          <h4>📱 Lưu ảnh vào Album điện thoại</h4>
          <button type="button" class="qt3d-sm-close" id="qt3d-ios-close">✕</button>
        </div>
        <div class="qt3d-ios-body">
          <div class="qt3d-ios-tip">
            💡 <b>Cách nhanh nhất trên iPhone:</b> Bấm nút <b>"Lưu vào Album Ảnh"</b> bên dưới → chọn <b>"Lưu hình ảnh"</b> (hoặc <b>chạm giữ trực tiếp vào ảnh 1 giây</b> → chọn <b>"Lưu vào Ảnh"</b>).
          </div>
          <div class="qt3d-ios-imgwrap">
            <img src="`.concat(_0x3e5301, '" alt="').concat(ft(_0x46d515 || _0x37f8ca), `" />
          </div>
          <div class="qt3d-ios-acts">
            <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-ios-share">📤 Lưu vào Album Ảnh / Gửi Zalo</button>
            <button type="button" class="qt3d-ud-btn" id="qt3d-ios-file">⬇ Tải lưu vào ứng dụng Tệp (Files)</button>
          </div>
        </div>
      </div>
    `), document.body.appendChild(_0x1ff8f5);
    let _0x57982e = () => {
      const _0x4d047d = _0x180d09;
      _0x1ff8f5.remove(), setTimeout(() => URL.revokeObjectURL(_0x3e5301), 5e3);
    };
    _0x1ff8f5.querySelector("#qt3d-ios-close").onclick = _0x57982e, _0x1ff8f5.addEventListener("click", (_0x19ec91) => {
      _0x19ec91.target === _0x1ff8f5 && _0x57982e();
    }), _0x1ff8f5.querySelector("#qt3d-ios-share").onclick = () => {
      const _0x7f3cb6 = _0x180d09;
      try {
        let _0x3a0c22 = new File([_0x1bdb9e], _0x37f8ca, { type: _0x1bdb9e.type || "image/jpeg" });
        if (typeof navigator.share == "function" && (!navigator.canShare || navigator.canShare({ files: [_0x3a0c22] }))) {
          navigator.share({ files: [_0x3a0c22], title: _0x46d515 || _0x37f8ca }).then(() => {
            const _0x5873d1 = _0x7f3cb6;
            _0x47fa34('Chọn "Lưu hình ảnh" để lưu thẳng vào Album Ảnh!');
          }).catch((_0x386b0e) => {
            const _0x55628d = _0x7f3cb6;
            _0x386b0e && _0x386b0e.name !== "AbortError" && _0x47fa34('Chạm giữ vào ảnh 1 giây rồi chọn "Lưu vào Ảnh" nhé!');
          });
          return;
        }
      } catch {
      }
      _0x47fa34('Chạm giữ trực tiếp vào ảnh 1 giây rồi chọn "Lưu vào Ảnh" nhé!');
    }, _0x1ff8f5.querySelector("#qt3d-ios-file").onclick = () => {
      const _0x1bc117 = _0x180d09;
      wn(_0x1bdb9e, _0x37f8ca), _0x47fa34("Đã tải vào Tệp (".concat(_0x37f8ca, ")!"));
    };
  }
  function _0x2e6d5a(_0x91b262, _0x4e4b26, { mime: _0x17c148 = "image/jpeg", quality: _0xb93da7 = 0.94, title: _0x2185b7 = "", toastMsg: _0x496e57 = "", prebuiltBlob: _0x5002cf = null } = {}) {
    const _0x4640b8 = _0x5789a0;
    let _0x127279 = _0x2185b7 || (_0x470d00.isCleanMode ? _0x2048ae.data?.name || "Báo giá căn hộ 3D" : "Qtopia Phước Hải 3D"), _0x49bc71 = _0x5002cf || ro(_0x91b262.toDataURL(_0x17c148, _0xb93da7), _0x17c148);
    if (!en()) {
      wn(_0x49bc71, _0x4e4b26), _0x47fa34(_0x496e57 || "Đã tải ảnh (".concat(_0x4e4b26, ")!"));
      return;
    }
    try {
      let _0x4a5569 = new File([_0x49bc71], _0x4e4b26, { type: _0x17c148 });
      if (typeof navigator.share == "function" && (!navigator.canShare || navigator.canShare({ files: [_0x4a5569] }))) {
        navigator.share({ files: [_0x4a5569], title: _0x127279 }).then(() => _0x47fa34('Chọn "Lưu hình ảnh" để lưu vào Album Ảnh điện thoại!')).catch((_0x1a79a6) => {
          const _0x36ad3d = _0x4640b8;
          _0x1a79a6 && _0x1a79a6.name === "AbortError" || _0x157739(_0x49bc71, _0x4e4b26, _0x127279);
        });
        return;
      }
    } catch {
    }
    _0x157739(_0x49bc71, _0x4e4b26, _0x127279);
  }
  function _0x26b8b9(_0x425810, _0x333cb3) {
    const _0x1b0b44 = _0x5789a0;
    let _0x282a62 = tn({ slug: _0x7599f6, data: _0x2048ae.data, info: _0x425810, ptg: _0x333cb3, hotlineDisplay: _0x205ba6.hotlineDisplay || "Tham khảo 3D", brandFooter: _0x244a46() }), _qtExDl = fe(_0x7599f6) === "qtopia" || fe(_0x7599f6) === "monrei", _0x31c7c0 = "PTG_".concat(_0x7599f6, "_").concat(_0x425810.dispCode.replace(/[^\w.-]/g, ""), _qtExDl ? ".jpg" : "_16x9.jpg");
    _0x2e6d5a(_0x282a62, _0x31c7c0, { mime: "image/jpeg", quality: 0.95, title: "Phiếu Tính Giá căn " + _0x425810.dispCode, toastMsg: (_qtExDl ? "Đã tải Phiếu Tính Giá (" : "Đã xuất ảnh Phiếu Tính Giá 16:9 (") + _0x31c7c0 + ")!" });
  }
  async function _0x20265b(_0x589c59 = !1) {
    const _0x57f058 = _0x5789a0;
    if (_0x470d00.invLoading) return;
    _0x470d00.invLoading = !0;
    let _0x3c2bd6 = _0x470d00.el.invDrawer?.querySelector("#qt3d-inv-sub");
    _0x3c2bd6 && (_0x3c2bd6.textContent = "Đang đồng bộ trực tiếp từ Google Sheets…");
    try {
      let _0x32eaa3 = await to(_0x7599f6, _0x2048ae.data);
      _0x470d00.inventory = _0x32eaa3;
      let _0x9c0d62 = _0x32eaa3.items.filter((_0x24d194) => !_0x24d194.isSold && (!_0x470d00.isCleanMode || _0x24d194.source !== "excl")).length, _0x4ec23f = _0x470d00.el.topBar?.querySelector("#qt3d-st-inv-lbl");
      _0x4ec23f && (_0x4ec23f.textContent = "Giỏ hàng (".concat(_0x9c0d62, ")"));
      let _0x39a449 = _0x470d00.el.invDrawer?.querySelector("#qt3d-inv-tower");
      if (_0x39a449) {
        let _0x21422d = Array.from(new Set(_0x32eaa3.items.map((_0x5475c2) => _0x5475c2.towerRaw))).sort();
        _0x39a449.innerHTML = '<option value="all">Tất cả tòa ('.concat(_0x21422d.length, ")</option>") + _0x21422d.map((_0x34cf06) => '<option value="'.concat(ft(_0x34cf06), '">Tòa ').concat(ft(_0x34cf06), "</option>")).join("");
      }
      let _0x1a6c9c = xn(_0x7599f6), _0x2ee931 = _0x470d00.el.invDrawer?.querySelector("#qt3d-inv-cdt-url"), _0x2cc784 = _0x470d00.el.invDrawer?.querySelector("#qt3d-inv-excl-url");
      if (_0x2ee931 && (_0x2ee931.value = _0x1a6c9c.cdtUrl || ""), _0x2cc784 && (_0x2cc784.value = _0x1a6c9c.exclUrl || ""), _0x3c2bd6) {
        let _0x13da9c = String(_0x32eaa3.syncedAt.getHours()).padStart(2, "0"), _0x14351b = String(_0x32eaa3.syncedAt.getMinutes()).padStart(2, "0");
        _0x3c2bd6.textContent = _0x32eaa3.projKey === "qtopia" && !_0x1a6c9c.cdtUrl ? (() => {
          let _0x1335c9 = {};
          _0x32eaa3.items.forEach((_0xe00fd2) => {
            _0x1335c9[_0xe00fd2.towerRaw] = (_0x1335c9[_0xe00fd2.towerRaw] || 0) + 1;
          });
          let _0x494375 = Object.keys(_0x1335c9).sort().map((_0x1dfa19) => _0x1dfa19 + ": " + _0x1335c9[_0x1dfa19]).join(" · "), _0x346d3f = _0x32eaa3.soldCount || 0;
          return "Rổ hàng CĐT · " + _0x32eaa3.items.length + " căn (" + _0x494375 + ") · Còn " + _0x9c0d62 + (_0x346d3f ? " · Đã bán " + _0x346d3f : "") + " · CSBH 16/12/2026";
        })() : _0x32eaa3.projKey === "monrei" ? (() => {
          let _tc = {};
          _0x32eaa3.items.forEach((_u) => {
            _tc[_u.towerRaw] = (_tc[_u.towerRaw] || 0) + 1;
          });
          let _ts = Object.keys(_tc).sort().map((_k) => _k + ": " + _tc[_k]).join(" · "), _sc = _0x32eaa3.soldCount || 0;
          return "Đồng bộ live " + _0x13da9c + ":" + _0x14351b + " · Giỏ hàng chung " + _0x9c0d62 + " căn (" + _ts + ")" + (_sc ? " · Tick bán: " + _sc : "") + " · Đã loại căn bôi đỏ";
        })() : _0x32eaa3.isFallback ? "Bảng tham khảo (".concat(_0x9c0d62, " căn)") : _0x470d00.isCleanMode ? "Đồng bộ live ".concat(_0x13da9c, ":").concat(_0x14351b, " · ").concat(_0x9c0d62, " căn còn trống (Giỏ hàng CĐT)") : "Đồng bộ live ".concat(_0x13da9c, ":").concat(_0x14351b, " · ").concat(_0x9c0d62, " căn còn trống (CĐT: ").concat(_0x32eaa3.cdtCount, " · Chọn lọc: ").concat(_0x32eaa3.exclCount, ")");
      }
      _0x1e48ac(), _0x470d00.selectedUnitIdx >= 0 && _0x478b83(_0x470d00.selectedUnitIdx, !1), _0x589c59 && _0x47fa34("Đã đồng bộ Giỏ hàng (".concat(_0x9c0d62, " căn còn trống)!"));
    } catch (_0x405d9f) {
      console.warn("[Qtopia Inventory]", _0x405d9f), _0x3c2bd6 && (_0x3c2bd6.textContent = "Không thể tải Google Sheet — bấm ↻ để thử lại.");
    } finally {
      _0x470d00.invLoading = !1;
    }
  }
  function _0x425750() {
    let _0x21edbe = _0x470d00.inventory, _0x39a0b1 = _0x470d00.el.invDrawer;
    if (!_0x21edbe) return;
    let _0x289f3d = _0x470d00.isCleanMode ? _0x21edbe.items.filter((_0x3a6045) => _0x3a6045.source !== "excl") : _0x21edbe.items, _0x3351e5 = _0x289f3d.filter((_0x37ddca) => !_0x37ddca.isSold).length, _0x249eca = _0x289f3d.length - _0x3351e5, _0x383306 = _0x470d00.el.topBar?.querySelector("#qt3d-st-inv-lbl");
    _0x383306 && (_0x383306.textContent = "Giỏ hàng (" + _0x3351e5 + ")");
    let _0x5a86db = _0x39a0b1?.querySelector("#qt3d-inv-sub");
    if (_0x5a86db && _0x21edbe.projKey === "qtopia" && !xn(_0x7599f6).cdtUrl) {
      let _0x5444b2 = {};
      _0x289f3d.forEach((_0x5570a4) => {
        _0x5444b2[_0x5570a4.towerRaw] = (_0x5444b2[_0x5570a4.towerRaw] || 0) + 1;
      });
      let _0x5ca7ef = Object.keys(_0x5444b2).sort().map((_0x16e1e4) => _0x16e1e4 + ": " + _0x5444b2[_0x16e1e4]).join(" · ");
      _0x5a86db.textContent = "Rổ hàng CĐT · " + _0x289f3d.length + " căn (" + _0x5ca7ef + ") · Còn " + _0x3351e5 + (_0x249eca ? " · Đã bán " + _0x249eca : "") + " · CSBH 16/12/2026";
    }
    let _0x405a6f = _0x39a0b1?.querySelector("#qt3d-inv-tower");
    if (_0x405a6f) {
      let _0x2dc6c8 = _0x470d00.invFilter.tower || "all", _0x532ed0 = Array.from(new Set(_0x289f3d.map((_0x54a451) => _0x54a451.towerRaw))).sort();
      _0x405a6f.innerHTML = '<option value="all">Tất cả tòa (' + _0x532ed0.length + ")</option>" + _0x532ed0.map((_0x410946) => '<option value="' + ft(_0x410946) + '">Tòa ' + ft(_0x410946) + "</option>").join(""), _0x405a6f.value = _0x532ed0.includes(_0x2dc6c8) ? _0x2dc6c8 : "all";
    }
  }
  async function _0x2e56b6(_0x5807fa) {
    let _0x9c97b8 = _0x470d00.inventory;
    if (!_0x9c97b8 || !_0x5807fa) return;
    let _0x2586e4 = _0x9c97b8._custom || qtInvReadLocal(_0x9c97b8.projKey), _0x1332b4 = !_0x5807fa.isSold;
    _0x1332b4 ? _0x2586e4.sold[_0x5807fa.key] = !0 : delete _0x2586e4.sold[_0x5807fa.key], qtApplyCustomOverlay(_0x9c97b8, _0x2048ae.data?.towers || [], _0x2586e4), _0x425750(), _0x1e48ac(), _0x470d00.selectedUnitIdx >= 0 && _0x478b83(_0x470d00.selectedUnitIdx, !1);
    let _0x417e9f = await qtInvSaveAll(_0x9c97b8.projKey, _0x2586e4);
    _0x47fa34((_0x1332b4 ? "🔴 Đã đánh dấu " : "🟢 Đã mở lại ") + _0x5807fa.code + (_0x1332b4 ? " ĐÃ BÁN" : " CÒN TRỐNG") + (_0x417e9f.synced ? " (đã lưu đồng bộ ✓)" : " (đã lưu trên máy)"));
  }
  function _0x3e5686() {
    let _0x3ecf4f = _0x470d00.inventory;
    if (!_0x3ecf4f) return;
    let _0x5aefb4 = document.querySelector("#qt3d-imp-overlay");
    !_0x5aefb4 && (_0x5aefb4 = document.createElement("div"), _0x5aefb4.id = "qt3d-imp-overlay", _0x5aefb4.innerHTML = '<div class="qt3d-imp-card"><div class="qt3d-imp-head"><div><h3>➕ Nhập nhanh căn vào Giỏ hàng (Copy &amp; Dán)</h3><p>Dán 1 hoặc nhiều dòng từ Excel / bảng giá CĐT — tự động vào Giỏ hàng, View 3D &amp; Phiếu Tính Giá</p></div><button type="button" class="qt3d-imp-close" id="qt3d-imp-x">✕</button></div><div class="qt3d-imp-body"><div class="qt3d-imp-hint"><b>Cấu trúc copy-paste hỗ trợ (dán trực tiếp từ Excel / Google Sheet, 1 dòng hoặc nhiều dòng cùng lúc):</b><code>Q7	06	34	Q7.06.34	Studio	28.88	25.62	Cơ bản	1,277,129,640	1,251,587,047	1,174,959,269	1,482,247,672</code></div><textarea id="qt3d-imp-ta" placeholder="Dán dòng căn hộ tại đây (Ctrl+V / Cmd+V)... Hỗ trợ dán cùng lúc nhiều căn Q5, Q6, Q7!"></textarea><div id="qt3d-imp-status" style="font-size:12px;font-weight:700;color:#475569;"></div><div class="qt3d-imp-prevwrap" id="qt3d-imp-prevwrap" style="display:none;"><table class="qt3d-imp-prev"><thead><tr><th>Mã căn · Loại</th><th>DT (TT/NS)</th><th>HTLS 27T</th><th>TT Chuẩn</th><th>TTS 70%</th><th>HTLS 36T BG</th><th>Trạng thái</th></tr></thead><tbody id="qt3d-imp-prevbody"></tbody></table></div><div class="qt3d-imp-acts"><div class="qt3d-imp-btns"><button type="button" class="qt3d-imp-btn is-primary" id="qt3d-imp-go" disabled>✅ Nhập vào Giỏ hàng &amp; Lưu</button><button type="button" class="qt3d-imp-btn" id="qt3d-imp-clr">🧹 Xóa ô dán</button></div><button type="button" class="qt3d-imp-btn is-danger" id="qt3d-imp-clearsold" style="display:none;">↺ Bỏ tick tất cả Đã bán</button></div><div class="qt3d-imp-custlist" id="qt3d-imp-custlist"></div></div></div>', document.body.appendChild(_0x5aefb4), _0x5aefb4.addEventListener("click", (_0x25e69b) => {
      _0x25e69b.target === _0x5aefb4 && _0x5aefb4.classList.remove("is-open");
    }), _0x5aefb4.querySelector("#qt3d-imp-x").onclick = () => _0x5aefb4.classList.remove("is-open"));
    let _0x3c3ce7 = _0x5aefb4.querySelector("#qt3d-imp-ta"), _0x6f79a5 = _0x5aefb4.querySelector("#qt3d-imp-status"), _0x209273 = _0x5aefb4.querySelector("#qt3d-imp-prevwrap"), _0x59cbda = _0x5aefb4.querySelector("#qt3d-imp-prevbody"), _0x53ba22 = _0x5aefb4.querySelector("#qt3d-imp-go"), _0x331c79 = _0x5aefb4.querySelector("#qt3d-imp-clr"), _0xe75a97 = _0x5aefb4.querySelector("#qt3d-imp-clearsold"), _0x260559 = _0x5aefb4.querySelector("#qt3d-imp-custlist"), _0x28ff9c = [];
    const _0x390bed = (_0x17b293) => _0x17b293 ? Math.round(_0x17b293).toLocaleString("vi-VN") : "—", _0x7637b7 = () => {
      let _0x19ba1e = _0x3ecf4f._custom || qtInvReadLocal(_0x3ecf4f.projKey), _0x4f37c9 = Object.keys(_0x19ba1e.sold || {}).length;
      _0xe75a97.style.display = _0x4f37c9 > 0 ? "inline-block" : "none", _0xe75a97.textContent = "↺ Bỏ tick tất cả Đã bán (" + _0x4f37c9 + ")";
      let _0x360fea = _0x19ba1e.customUnits || [];
      if (!_0x360fea.length) {
        _0x260559.innerHTML = '<div style="font-size:11.5px;color:#64748b;">Chưa có căn tự nhập thêm. Dán dòng căn ở trên để thêm mới hoặc cập nhật giá ngay.</div>';
        return;
      }
      _0x260559.innerHTML = '<div style="font-size:12px;font-weight:800;color:#0f294a;">🗂️ Các căn đã tự nhập / cập nhật (' + _0x360fea.length + ' căn):</div><div class="qt3d-imp-custchips">' + _0x360fea.map((_0x1672d4, _0x191664) => '<span class="qt3d-imp-chip">' + ft(_0x1672d4.code) + " (" + ft(_0x1672d4.type || "Studio") + ') <button type="button" data-del-cu="' + _0x191664 + '" title="Xóa căn này">✕</button></span>').join("") + "</div>", _0x260559.querySelectorAll("button[data-del-cu]").forEach((_0x501a50) => {
        _0x501a50.onclick = async () => {
          let _0x4b27e9 = Number(_0x501a50.dataset.delCu), _0x3ac984 = _0x19ba1e.customUnits.splice(_0x4b27e9, 1)[0];
          qtApplyCustomOverlay(_0x3ecf4f, _0x2048ae.data?.towers || [], _0x19ba1e), _0x425750(), _0x1e48ac(), _0x7637b7(), await qtInvSaveAll(_0x3ecf4f.projKey, _0x19ba1e), _0x47fa34("🗑️ Đã xóa căn tự thêm " + (_0x3ac984?.code || "") + " (đã đồng bộ)");
        };
      });
    }, _0x4f81a1 = () => {
      let _0x148393 = qtParsePastedRows(_0x3c3ce7.value, _0x2048ae.data?.towers || [], _0x3ecf4f.projKey);
      if (_0x28ff9c = _0x148393.units, !_0x3c3ce7.value.trim()) {
        _0x6f79a5.textContent = "", _0x209273.style.display = "none", _0x53ba22.disabled = !0, _0x53ba22.textContent = "✅ Nhập vào Giỏ hàng & Lưu";
        return;
      }
      if (!_0x28ff9c.length) {
        _0x6f79a5.innerHTML = '<span style="color:#dc2626;">⚠️ Chưa nhận diện được căn hợp lệ. ' + ft(_0x148393.errors[0] || "Kiểm tra lại định dạng dòng copy.") + "</span>", _0x209273.style.display = "none", _0x53ba22.disabled = !0;
        return;
      }
      _0x6f79a5.innerHTML = '<span style="color:#059669;">✅ Đã nhận diện hợp lệ <b>' + _0x28ff9c.length + " căn</b></span>" + (_0x148393.errors.length ? ' · <span style="color:#d97706;">Bỏ qua ' + _0x148393.errors.length + " dòng không hợp lệ</span>" : ""), _0x209273.style.display = "block", _0x59cbda.innerHTML = _0x28ff9c.map((_0x4034c6) => {
        let _0xf1f637 = _0x3ecf4f.byKey.has(_0x4034c6.key);
        return "<tr><td><b>" + ft(_0x4034c6.code) + "</b> · " + ft(_0x4034c6.type) + "</td><td>" + (_0x4034c6.nfa || "—") + " / " + (_0x4034c6.nsa || "—") + " m²</td><td>" + _0x390bed(_0x4034c6.prices.htls) + "</td><td>" + _0x390bed(_0x4034c6.prices.chuan) + "</td><td>" + _0x390bed(_0x4034c6.prices.tts) + "</td><td>" + _0x390bed(_0x4034c6.prices.bomtan) + "</td><td>" + (_0xf1f637 ? '<span style="color:#0284c7;font-weight:800;">🔄 Cập nhật</span>' : '<span style="color:#059669;font-weight:800;">🆕 Thêm mới</span>') + "</td></tr>";
      }).join(""), _0x53ba22.disabled = !1, _0x53ba22.textContent = "✅ Nhập " + _0x28ff9c.length + " căn vào Giỏ hàng & Lưu";
    };
    _0x3c3ce7.oninput = _0x4f81a1, _0x3c3ce7.onpaste = () => setTimeout(_0x4f81a1, 20), _0x331c79.onclick = () => {
      _0x3c3ce7.value = "", _0x4f81a1(), _0x3c3ce7.focus();
    }, _0xe75a97.onclick = async () => {
      let _0x5d2311 = _0x3ecf4f._custom || qtInvReadLocal(_0x3ecf4f.projKey);
      _0x5d2311.sold = {}, qtApplyCustomOverlay(_0x3ecf4f, _0x2048ae.data?.towers || [], _0x5d2311), _0x425750(), _0x1e48ac(), _0x7637b7(), await qtInvSaveAll(_0x3ecf4f.projKey, _0x5d2311), _0x47fa34("🟢 Đã mở lại toàn bộ căn đã đánh dấu bán (đã đồng bộ)");
    }, _0x53ba22.onclick = async () => {
      if (!_0x28ff9c.length) return;
      let _0x5a1e19 = _0x3ecf4f._custom || qtInvReadLocal(_0x3ecf4f.projKey), _0x135e51 = new Map((_0x5a1e19.customUnits || []).map((_0x1a1cf0) => [_0x1a1cf0.key, _0x1a1cf0])), _0x157fd4 = [];
      for (let _0x11c54c of _0x28ff9c)
        _0x135e51.set(_0x11c54c.key, { key: _0x11c54c.key, code: _0x11c54c.code, towerRaw: _0x11c54c.towerRaw, floorNum: _0x11c54c.floorNum, floorRaw: _0x11c54c.floorRaw, unitCode: _0x11c54c.unitCode, type: _0x11c54c.type, nfa: _0x11c54c.nfa, nsa: _0x11c54c.nsa, handover: _0x11c54c.handover, prices: _0x11c54c.prices }), _0x157fd4.push(_0x11c54c.key);
      _0x5a1e19.customUnits = Array.from(_0x135e51.values()), qtApplyCustomOverlay(_0x3ecf4f, _0x2048ae.data?.towers || [], _0x5a1e19), _0x470d00._lastAddedKeys = _0x157fd4, _0x470d00._lastAddedItem = _0x3ecf4f.byKey.get(_0x157fd4[0]) || null, _0x425750(), _0x1e48ac(), _0x5aefb4.classList.remove("is-open");
      let _0x296010 = await qtInvSaveAll(_0x3ecf4f.projKey, _0x5a1e19);
      _0x47fa34("✅ Đã nhập " + _0x28ff9c.length + " căn vào Giỏ hàng" + (_0x296010.synced ? " & đồng bộ server ✓" : " (đã lưu máy)"));
    }, _0x3c3ce7.value = "", _0x4f81a1(), _0x7637b7(), _0x5aefb4.classList.add("is-open"), setTimeout(() => _0x3c3ce7.focus(), 80);
  }
  function _0x1e48ac() {
    let _0x243d7a = _0x470d00.inventory, _0x3ce65c = _0x470d00.el.invDrawer?.querySelector("#qt3d-inv-list"), _0xbf8db4 = _0x470d00.el.invDrawer;
    if (!_0x3ce65c || !_0xbf8db4) return;
    if (!_0x243d7a || !_0x243d7a.items.length) {
      _0x3ce65c.innerHTML = '<div class="qt3d-inv-empty">Chưa có dữ liệu giỏ hàng.</div>';
      return;
    }
    let _0x5444dc = fe(_0x7599f6) === "qtopia", _0x18985f = _0xbf8db4.querySelector("#qt3d-inv-avail");
    _0x18985f && _0x18985f.checked !== !!_0x470d00.invFilter.onlyAvail && (_0x18985f.checked = !!_0x470d00.invFilter.onlyAvail);
    let _0x5e3e62 = _0xbf8db4.querySelector(".qt3d-inv-filters");
    if (_0x5e3e62 && !_0xbf8db4.querySelector("#qt3d-inv-vtabs")) {
      let _0xc2bd5d = document.createElement("div");
      _0xc2bd5d.className = "qt3d-inv-vbar", _0xc2bd5d.innerHTML = '<div class="qt3d-inv-vleft"><div class="qt3d-inv-vtabs" id="qt3d-inv-vtabs"><button type="button" data-vmode="table">📊 Bảng cột giá (' + (_0x5444dc ? "4" : "3") + ' PTTT)</button><button type="button" data-vmode="card">🃏 Dạng thẻ</button></div><button type="button" class="qt3d-add-btn" id="qt3d-inv-addbtn">➕ Nhập căn</button></div><div class="qt3d-inv-vright"><span class="qt3d-stat-pill is-ok" id="qt3d-stat-ok">Còn: 0</span><span class="qt3d-stat-pill is-sold" id="qt3d-stat-sold">Đã bán: 0</span><span style="font-size:11px;font-weight:700;color:#64748b;" id="qt3d-inv-vcount"></span></div>', _0x5e3e62.appendChild(_0xc2bd5d), _0xc2bd5d.querySelectorAll("button[data-vmode]").forEach((_0x423068) => {
        _0x423068.onclick = () => {
          _0x470d00.invFilter.viewMode = _0x423068.dataset.vmode, _0x1e48ac();
        };
      }), _0xc2bd5d.querySelector("#qt3d-inv-addbtn").onclick = () => _0x3e5686();
    }
    let _0x888e9b = _0x470d00.invFilter;
    _0x888e9b.viewMode || (_0x888e9b.viewMode = _0x5444dc ? "table" : "card");
    let _0x49f2fa = _0x888e9b.viewMode;
    _0xbf8db4.classList.toggle("is-table-mode", _0x49f2fa === "table"), _0xbf8db4.querySelectorAll("#qt3d-inv-vtabs button").forEach((_0xfc86a3) => _0xfc86a3.classList.toggle("is-active", _0xfc86a3.dataset.vmode === _0x49f2fa));
    let _0x40daa8 = _0x470d00.isCleanMode ? _0x243d7a.items.filter((_0x76629c) => _0x76629c.source !== "excl") : _0x243d7a.items, _0x5ba46c = _0x40daa8.filter((_0x19b6b0) => !_0x19b6b0.isSold).length, _0x1eafb9 = _0x40daa8.length - _0x5ba46c, _0x4963ce = _0xbf8db4.querySelector("#qt3d-stat-ok"), _0x3cd8d5 = _0xbf8db4.querySelector("#qt3d-stat-sold");
    _0x4963ce && (_0x4963ce.textContent = "🟢 Còn trống: " + _0x5ba46c), _0x3cd8d5 && (_0x3cd8d5.textContent = "🔴 Đã bán: " + _0x1eafb9, _0x3cd8d5.style.display = _0x1eafb9 > 0 ? "inline-block" : "none");
    let _0x2aba32 = _0x888e9b.onlyAvail ? _0x40daa8.filter((_0x5c8dcd) => !_0x5c8dcd.isSold) : _0x40daa8, _0x358e36 = (_0xb4e34a, _0x32649f) => {
      let _0xc6ff5b = _0xbf8db4.querySelector(_0xb4e34a);
      _0xc6ff5b && (_0xc6ff5b.textContent = String(_0x32649f));
    };
    _0x358e36("#qt3d-inv-c-all", _0x2aba32.length), _0x358e36("#qt3d-inv-c-cdt", _0x2aba32.filter((_0x52c680) => _0x52c680.source === "cdt" || _0x52c680.source === "catalog").length), _0x358e36("#qt3d-inv-c-excl", _0x470d00.isCleanMode ? 0 : _0x2aba32.filter((_0x278388) => _0x278388.isExcl || _0x278388.exclPool).length);
    let _0x2a3be6 = _0x2aba32.filter((_0x28a60d) => {
      if (_0x888e9b.source === "cdt" && _0x28a60d.source !== "cdt" && _0x28a60d.source !== "catalog" || _0x888e9b.source === "excl" && !_0x28a60d.isExcl && !_0x28a60d.exclPool || _0x888e9b.tower !== "all" && _0x28a60d.towerRaw !== _0x888e9b.tower || _0x888e9b.type !== "all" && _0x28a60d.typeBucket !== _0x888e9b.type) return !1;
      if (_0x888e9b.q) {
        let _0xb3c14f = _0x888e9b.q.toLowerCase();
        if (!(_0x28a60d.code + " " + _0x28a60d.type + " " + _0x28a60d.towerRaw + " " + _0x28a60d.floorNum).toLowerCase().includes(_0xb3c14f)) return !1;
      }
      return !0;
    });
    _0x2a3be6 = _0x2a3be6.slice().sort((_0x5f0fef, _0x17bdb7) => {
      if (_0x888e9b.sort === "floor") return _0x5f0fef.towerRaw.localeCompare(_0x17bdb7.towerRaw) || _0x5f0fef.floorNum - _0x17bdb7.floorNum || _0x5f0fef.code.localeCompare(_0x17bdb7.code);
      if (_0x888e9b.sort === "area") return (_0x5f0fef.nfa || 0) - (_0x17bdb7.nfa || 0) || _0x5f0fef.code.localeCompare(_0x17bdb7.code);
      let _0x3ad83d = _0x5f0fef.bestPrice || 9e12, _0x5e58e3 = _0x17bdb7.bestPrice || 9e12;
      return _0x3ad83d - _0x5e58e3 || _0x5f0fef.floorNum - _0x17bdb7.floorNum;
    });
    let _0xfd1f30 = _0xbf8db4.querySelector("#qt3d-inv-vcount");
    if (_0xfd1f30 && (_0xfd1f30.textContent = "Hiển thị " + _0x2a3be6.length + " / " + _0x2aba32.length + " căn"), !_0x2a3be6.length) {
      _0x3ce65c.innerHTML = '<div class="qt3d-inv-empty">Không tìm thấy căn phù hợp bộ lọc hiện tại.</div>';
      return;
    }
    const _0x576d83 = (_0x5174dd) => _0x5174dd ? Math.round(_0x5174dd).toLocaleString("vi-VN") : "—";
    let _0xa76e15 = new Set(_0x470d00._lastAddedKeys || []), _0x3ee557 = _0x470d00._lastAddedItem || null, _0x4519bd = _0x3ee557 ? '<div class="qt3d-just-added"><span>✅ Đã nhập <b>' + ft(_0x3ee557.code) + "</b> (" + ft(_0x3ee557.type) + " · " + (_0x3ee557.nfa || "—") + ' m²) vào Giỏ hàng &amp; tự tạo View 3D + PTG!</span><div class="ja-btns"><button type="button" class="ja-3d" id="qt3d-ja-3d">🏠 Mở 3D &amp; View ngay</button><button type="button" class="ja-ptg" id="qt3d-ja-ptg">🧮 Mở Phiếu Tính Giá</button><button type="button" class="ja-x" id="qt3d-ja-x">✕</button></div></div>' : "";
    if (_0x49f2fa === "table") {
      let _0x40b122 = _0x5444dc || _0x2a3be6.some((_0x36982b) => _0x36982b.prices?.bomtan > 0), _0x324afb = _0x40b122 ? '<tr><th class="col-sold" title="Tick để bôi đỏ căn đã bán">Bán</th><th class="col-code">Mã căn · Loại<small>Tầng · Bàn giao</small></th><th class="col-area">Diện tích<small>Tim tường / TT</small></th><th class="col-htls">HTLS 27 tháng<small>Giá A (0% · Chưa VAT)</small></th><th class="col-chuan">Thanh toán chuẩn<small>Giá A − 2% (Chưa VAT)</small></th><th class="col-tts">TTS 70%<small>Giá A − 8% (Chưa VAT)</small></th><th class="col-bomtan">HTLS 36T sau BG<small>Bom tấn 63T (Chưa VAT)</small></th><th class="col-act">Thao tác</th></tr>' : '<tr><th class="col-sold" title="Tick để bôi đỏ căn đã bán">Bán</th><th class="col-code">Mã căn · Loại<small>Tầng · Bàn giao</small></th><th class="col-area">Diện tích<small>Tim tường / TT</small></th><th class="col-htls">Vay HTLS<small>Giá gốc (Chưa VAT)</small></th><th class="col-chuan">TT Chuẩn 18T<small>Giá HTLS − 4% (Chưa VAT)</small></th><th class="col-tts">TT Sớm 50%<small>Giá HTLS − 6% (Chưa VAT)</small></th><th class="col-act">Thao tác</th></tr>', _0x3972db = _0x2a3be6.slice(0, 250).map((_0x310d0d, _0x360428) => {
        let _0x1b6af9 = _0x310d0d.prices || {}, _0x1badde = String(_0x310d0d.type || "").toLowerCase().includes("1"), _0x130c10 = _0x40b122 ? '<td class="col-p col-bomtan" data-inv-idx="' + _0x360428 + '" data-act="ptg" data-plan="bomtan63" title="Mở Phiếu Tính Giá phương án Bom tấn 63T"><b>' + _0x576d83(_0x1b6af9.bomtan) + "</b><small>" + (_0x1b6af9.bomtan ? _t(_0x1b6af9.bomtan) : "") + "</small></td>" : "", _0x32ef23 = _0x5444dc ? "vay500" : fe(_0x7599f6) === "monrei" ? "htls" : "", _0x539736 = fe(_0x7599f6) === "monrei" ? "chuan18" : "chuan", _0x20b7c6 = fe(_0x7599f6) === "monrei" ? "tts50" : "tts70", _0x49c45e = (_0x310d0d.isSold ? "is-sold-row " : "") + (_0xa76e15.has(_0x310d0d.key) ? "is-flash-new" : ""), _0x55ea8b = (_0x310d0d.isSold ? '<span class="qt3d-sold-tag">ĐÃ BÁN</span>' : "") + (_0x310d0d.isCustom ? '<span class="qt3d-new-tag">' + (_0x310d0d.isUpdated ? "CẬP NHẬT" : "MỚI") + "</span>" : "");
        return '<tr class="' + _0x49c45e + '"><td class="col-sold"><input type="checkbox" class="qt3d-sold-cb" data-sold-idx="' + _0x360428 + '"' + (_0x310d0d.isSold ? " checked" : "") + ' title="' + (_0x310d0d.isSold ? "Bỏ tick để mở lại Còn trống" : "Tick đánh dấu Đã bán (bôi đỏ)") + '" /></td><td class="col-code"><b>' + ft(_0x310d0d.code) + _0x55ea8b + '</b><div class="tmeta"><span class="tbadge' + (_0x1badde ? " is-1pn" : "") + '">' + ft(_0x310d0d.type) + "</span><span>T" + ft(_0x310d0d.floorRaw || String(_0x310d0d.floorNum)) + " · " + ft(_0x310d0d.handover || "Cơ bản") + '</span></div></td><td class="col-area"><b>' + (_0x310d0d.nfa ? _0x310d0d.nfa + " m²" : "—") + '</b><div style="font-size:10px;color:#64748b;">TT ' + (_0x310d0d.nsa ? _0x310d0d.nsa + " m²" : "—") + '</div></td><td class="col-p col-htls" data-inv-idx="' + _0x360428 + '" data-act="ptg" data-plan="' + _0x32ef23 + '" title="Mở Phiếu Tính Giá phương án HTLS 27 tháng"><b>' + _0x576d83(_0x1b6af9.htls) + "</b><small>" + (_0x1b6af9.htls ? _t(_0x1b6af9.htls) : "") + '</small></td><td class="col-p col-chuan" data-inv-idx="' + _0x360428 + '" data-act="ptg" data-plan="' + _0x539736 + '" title="Mở Phiếu Tính Giá phương án Thanh toán chuẩn"><b>' + _0x576d83(_0x1b6af9.chuan) + "</b><small>" + (_0x1b6af9.chuan ? _t(_0x1b6af9.chuan) : "") + '</small></td><td class="col-p col-tts" data-inv-idx="' + _0x360428 + '" data-act="ptg" data-plan="' + _0x20b7c6 + '" title="Mở Phiếu Tính Giá phương án TTS 70%"><b>' + _0x576d83(_0x1b6af9.tts) + "</b><small>" + (_0x1b6af9.tts ? _t(_0x1b6af9.tts) : "") + "</small></td>" + _0x130c10 + '<td class="col-act"><div class="qt3d-inv-tacts" data-inv-idx="' + _0x360428 + '"><button type="button" data-act="3d" title="Xem vị trí &amp; view 3D">🏠 3D</button><button type="button" class="is-ptg" data-act="ptg" title="Tính Phiếu Tính Giá">🧮 PTG</button><button type="button" class="is-gold" data-act="quote" title="Xuất Thẻ Báo Giá 16:9">📤</button></div></td></tr>';
      }).join(""), _0x5eff2b = _0x5444dc ? "📌 <b>Giá chưa VAT &amp; KPBT</b> (CSBH 16/12/2026). Tick cột <b>Bán</b> để bôi đỏ căn đã bán · Bấm ô giá bất kỳ để mở <b>PTG</b> · Bấm <b>➕ Nhập căn</b> để dán thêm căn mới!" : "📌 <b>Bảng cột giá theo phương thức thanh toán</b>. Tick cột <b>Bán</b> để bôi đỏ căn đã bán hoặc bấm ô giá để mở <b>Phiếu Tính Giá</b>!";
      _0x3ce65c.innerHTML = _0x4519bd + '<div class="qt3d-inv-tnote">' + _0x5eff2b + '</div><div class="qt3d-inv-twrap"><table class="qt3d-inv-tbl"><thead>' + _0x324afb + "</thead><tbody>" + _0x3972db + "</tbody></table></div>", _0x3ce65c.querySelectorAll("input[data-sold-idx]").forEach((_0x2e3283) => {
        let _0x3075cd = _0x2a3be6[Number(_0x2e3283.dataset.soldIdx)];
        _0x3075cd && (_0x2e3283.onchange = () => _0x2e56b6(_0x3075cd));
      }), _0x3ce65c.querySelectorAll("td[data-act]").forEach((_0x539dab) => {
        let _0x55a728 = _0x2a3be6[Number(_0x539dab.dataset.invIdx)];
        _0x55a728 && (_0x539dab.onclick = () => _0x1543cd(_0x55a728, _0x539dab.dataset.act, _0x539dab.dataset.plan || ""));
      }), _0x3ce65c.querySelectorAll(".qt3d-inv-tacts").forEach((_0x46d217) => {
        let _0x1f5dac = _0x2a3be6[Number(_0x46d217.dataset.invIdx)];
        _0x1f5dac && _0x46d217.querySelectorAll("button[data-act]").forEach((_0x4318f1) => {
          _0x4318f1.onclick = () => _0x1543cd(_0x1f5dac, _0x4318f1.dataset.act, "");
        });
      }), _0x3ee557 && (_0x3ce65c.querySelector("#qt3d-ja-3d").onclick = () => _0x1543cd(_0x3ee557, "3d", ""), _0x3ce65c.querySelector("#qt3d-ja-ptg").onclick = () => _0x1543cd(_0x3ee557, "ptg", _0x5444dc ? "vay500" : ""), _0x3ce65c.querySelector("#qt3d-ja-x").onclick = () => {
        _0x470d00._lastAddedItem = null, _0x470d00._lastAddedKeys = [], _0x1e48ac();
      });
      return;
    }
    _0x3ce65c.innerHTML = _0x4519bd + _0x2a3be6.slice(0, 180).map((_0x2c3cd5, _0x529141) => {
      let _0x19cd4c = [];
      const _qtMonCard = fe(_0x7599f6) === "monrei";
      return _0x2c3cd5.prices.htls && _0x19cd4c.push('<span style="color:#9a3412;">' + (_qtMonCard ? "Vay HTLS" : "HTLS 27T") + ": <b>" + _0x576d83(_0x2c3cd5.prices.htls) + "</b></span>"), _0x2c3cd5.prices.chuan && _0x19cd4c.push('<span style="color:#075985;">' + (_qtMonCard ? "Chuẩn 18T" : "Chuẩn") + ": <b>" + _0x576d83(_0x2c3cd5.prices.chuan) + "</b></span>"), _0x2c3cd5.prices.tts && _0x19cd4c.push('<span style="color:#166534;">' + (_qtMonCard ? "TTS 50%" : "TTS 70%") + ": <b>" + _0x576d83(_0x2c3cd5.prices.tts) + "</b></span>"), _0x2c3cd5.prices.bomtan && _0x19cd4c.push('<span style="color:#86198f;">HTLS 36T BG: <b>' + _0x576d83(_0x2c3cd5.prices.bomtan) + "</b></span>"), _0x19cd4c.length || _0x19cd4c.push("<span>Giá: <b>Check Admin / Liên hệ</b></span>"), '<div class="qt3d-inv-card ' + (_0x2c3cd5.isSold ? "is-sold" : "") + '" data-inv-idx="' + _0x529141 + '"><div class="qt3d-inv-ctop"><span class="qt3d-inv-code">' + ft(_0x2c3cd5.code) + (_0x2c3cd5.isCustom ? '<span class="qt3d-new-tag">' + (_0x2c3cd5.isUpdated ? "CẬP NHẬT" : "MỚI") + "</span>" : "") + '</span><div class="qt3d-inv-badges"><button type="button" class="qt3d-card-soldbtn' + (_0x2c3cd5.isSold ? " is-on" : "") + '" data-card-sold="' + _0x529141 + '">' + (_0x2c3cd5.isSold ? "☑ 🔴 ĐÃ BÁN" : "☐ Đã bán") + "</button>" + (!_0x470d00.isCleanMode && (_0x2c3cd5.isExcl || _0x2c3cd5.exclPool) ? '<span class="qt3d-inv-b is-excl">⭐ Quỹ chọn lọc</span>' : "") + '</div></div><div class="qt3d-inv-meta"><span>' + ft(_0x2c3cd5.type) + "</span>" + (_0x2c3cd5.nfa ? "<span>· Tim tường <b>" + _0x2c3cd5.nfa + " m²</b></span>" : "") + (_0x2c3cd5.nsa ? "<span>· TT <b>" + _0x2c3cd5.nsa + " m²</b></span>" : "") + "<span>· Tầng " + ft(_0x2c3cd5.floorRaw || String(_0x2c3cd5.floorNum)) + " · " + ft(_0x2c3cd5.handover || "Cơ bản") + '</span></div><div class="qt3d-inv-prices">' + _0x19cd4c.join("") + '</div><div class="qt3d-inv-acts"><button type="button" data-act="3d">🏠 Xem 3D &amp; View</button><button type="button" data-act="ptg">🧮 Tính PTG</button><button type="button" class="is-gold" data-act="quote">📤 Báo giá 16:9</button></div></div>';
    }).join(""), _0x3ce65c.querySelectorAll("button[data-card-sold]").forEach((_0x55ac17) => {
      let _0x5d5436 = _0x2a3be6[Number(_0x55ac17.dataset.cardSold)];
      _0x5d5436 && (_0x55ac17.onclick = () => _0x2e56b6(_0x5d5436));
    }), _0x3ce65c.querySelectorAll(".qt3d-inv-card").forEach((_0xa05517) => {
      let _0x122cd6 = _0x2a3be6[Number(_0xa05517.dataset.invIdx)];
      _0x122cd6 && _0xa05517.querySelectorAll("button[data-act]").forEach((_0x32ef61) => {
        _0x32ef61.onclick = () => _0x1543cd(_0x122cd6, _0x32ef61.dataset.act, "");
      });
    }), _0x3ee557 && (_0x3ce65c.querySelector("#qt3d-ja-3d").onclick = () => _0x1543cd(_0x3ee557, "3d", ""), _0x3ce65c.querySelector("#qt3d-ja-ptg").onclick = () => _0x1543cd(_0x3ee557, "ptg", _0x5444dc ? "vay500" : ""), _0x3ce65c.querySelector("#qt3d-ja-x").onclick = () => {
      _0x470d00._lastAddedItem = null, _0x470d00._lastAddedKeys = [], _0x1e48ac();
    });
  }
  function _0x7b436e(_0x95e1d) {
    const _0x40bdac = _0x5789a0;
    _0x470d00.invOpen = typeof _0x95e1d == "boolean" ? _0x95e1d : !_0x470d00.invOpen, _0x470d00.el.invDrawer?.classList.toggle("is-open", _0x470d00.invOpen), _0x470d00.el.topBar?.querySelector("#qt3d-st-inv")?.classList.toggle("is-active", _0x470d00.invOpen), _0x470d00.invOpen && !_0x470d00.inventory && !_0x470d00.invLoading && _0x20265b(!1);
  }
  function _0x1543cd(_0x39b02d, _0x317f57 = "3d", _0x29d5bb = "") {
    const _0x563b5a = _0x5789a0;
    let _0x1de2fe = _0x2048ae.data?.towers || [], _0xf6b351 = _0x39b02d.towerIdx >= 0 && _0x39b02d.towerIdx < _0x1de2fe.length ? _0x39b02d.towerIdx : 0, _0x309083 = _0x1de2fe[_0xf6b351];
    if (!_0x309083) return;
    let _0x507f34 = (_0x309083.floorGroups || []).flatMap((_0x370cc5) => _0x370cc5.floors || []), _0x2d637d = _0x507f34.includes(_0x39b02d.floorNum), _0x413edd = _0x2d637d ? _0x39b02d.floorNum : _0x507f34.slice().sort((_0x3d50f1, _0x5d8d42) => Math.abs(_0x3d50f1 - _0x39b02d.floorNum) - Math.abs(_0x5d8d42 - _0x39b02d.floorNum))[0] || _0x309083.defaultFloor || 10;
    _0x7b436e(!1), _0x292ba1.enterFloorMode(_0xf6b351, _0x413edd);
    let _0x20f719 = String(_0x39b02d.unitCode).replace(/^0+/, ""), _0x3e0976 = (_0x9ea64e = 0) => {
      const _0x411e2e = _0x563b5a;
      if (_0x2048ae.mapReady && _0x2048ae.floorUnitItems.length) {
        let _qtTwRaw = String(_0x39b02d.towerRaw || "").toUpperCase(), _0x435745 = (/^A1-[12]$/.test(_qtTwRaw) ? _0x2048ae.floorUnitItems.find((_0x75cb81) => String(_0x75cb81.unit.unitCode || "").toUpperCase().startsWith(_qtTwRaw + ".") && String(_0x75cb81.unit.code || "").replace(/^0+/, "") === _0x20f719) : null) || _0x2048ae.floorUnitItems.find((_0x75cb81) => String(_0x75cb81.unit.code || "").replace(/^0+/, "") === _0x20f719) || _0x2048ae.floorUnitItems[0];
        if (_0x435745) {
          setTimeout(() => {
            const _0x2ce01e = _0x411e2e;
            _0x470d00.activeInvItem = { ..._0x39b02d, _unitIdx: _0x435745.idx, _non3d: !_0x2d637d }, _0x478b83(_0x435745.idx, !0), _0x317f57 === "ptg" ? setTimeout(() => _0x29bd4c({ initialTab: "ptg", initialPlanId: _0x29d5bb || "" }), 260) : _0x317f57 === "quote" && setTimeout(() => _0x29bd4c({ initialTab: "quote", ptgOverride: _0x470d00.lastPtg && _0x470d00.lastPtg.rawBase ? _0x470d00.lastPtg : null }), 380);
          }, 380);
          return;
        }
      }
      _0x9ea64e < 45 && setTimeout(() => _0x3e0976(_0x9ea64e + 1), 220);
    };
    _0x3e0976(), _0x47fa34("Đang mở căn ".concat(_0x39b02d.code, " (").concat(_0x309083.shortName, " · Tầng ").concat(_0x39b02d.floorRaw || _0x413edd, ")…"));
  }
  function _0xc8451f(_0x2cfe33 = !1) {
    const _0x26098d = _0x5789a0;
    if (_0x470d00.selectedUnitIdx = -1, _0x470d00.activeInvItem = null, _0x470d00.drawerCollapsed = !1, _0x470d00.balconyViewMode = !1, _0x470d00.editModeOpen = !1, _0x2048ae.activeModalUnitIdx = -1, _0x457ab7(), _0x470d00.el.drawer?.classList.remove("is-open", "is-collapsed"), document.body.classList.remove("qt3d-drawer-open", "qt3d-drawer-collapsed"), _0x2048ae.interiorResult?.["setFocusedUnit"]?.(-1), _0x292ba1.syncSelectedSightline?.(-1), _0x470d00.el.roomLayer && (_0x470d00.el.roomLayer.innerHTML = ""), _0x2cfe33 && _0x2048ae.mode === "floor" && _0x2048ae.data) {
      let _0x2ace05 = _0x2048ae.data.towers[_0x2048ae.activeTowerIdx];
      _0x2ace05 && _0x292ba1.flyMapToFloor?.(_0x2ace05, _0x2048ae.activeFloorNum, _0x2048ae.is2DView, !0);
    }
    _0x2048ae.map?.triggerRepaint();
  }
  function _0x1a7d21(_0x5ea91e) {
    const _0x5af243 = _0x5789a0;
    _0x470d00.activeInvItem = null;
    let _0x57dbcf = _0x2048ae.floorUnitItems.filter((_0x390026) => !_0x390026.dimmed);
    if (!_0x57dbcf.length) return;
    let _0x4be7cd = _0x57dbcf.findIndex((_0x1bc59f) => _0x1bc59f.idx === _0x470d00.selectedUnitIdx), _0x52e7ed = _0x57dbcf[(_0x4be7cd + _0x5ea91e + _0x57dbcf.length) % _0x57dbcf.length].idx;
    _0x478b83(_0x52e7ed, !0);
  }
  let _0x8e81c0 = [];
  function _0x120fc4(_0x46ec8f) {
    const _0x2fc363 = _0x5789a0;
    if (_0x8e81c0 = [], !_0x470d00.el.roomLayer) return;
    _0x470d00.el.roomLayer.innerHTML = "";
    let _0x1ae7cb = _0x2048ae.interiorResult?.unitMeta?.get(_0x46ec8f);
    if (_0x1ae7cb?.roomLabels?.length) for (let _0x13091f of _0x1ae7cb.roomLabels) {
      let _0x1f98c3 = document.createElement("div");
      _0x1f98c3.className = "qt3d-room-tag", _0x1f98c3.textContent = _0x13091f.text, _0x1f98c3.style.display = "none", _0x470d00.el.roomLayer.appendChild(_0x1f98c3), _0x8e81c0.push({ el: _0x1f98c3, localPos: _0x13091f.localPos });
    }
  }
  function _0x1fb8ba() {
    const _0x486e78 = _0x5789a0;
    if (!_0x2048ae.map) return;
    let _0x1a3992 = _0x2048ae.map.getBearing(), _0x423ea3 = (_0x1a3992 % 360 + 360) % 360;
    if (_0x470d00.el.lcDial && (_0x470d00.el.lcDial.style.transform = "rotate(".concat((-_0x1a3992).toFixed(1), "deg)")), _0x470d00.el.lcLabel && (_0x470d00.el.lcLabel.textContent = "Nhìn về ".concat(ge(_0x423ea3))), _0x470d00.el.lcBalcMark)
      if (_0x470d00.selectedUnitIdx >= 0) {
        let _0xcc512d = _0x2048ae.interiorResult?.unitMeta?.get(_0x470d00.selectedUnitIdx);
        _0xcc512d && (_0x470d00.el.lcBalcMark.style.display = "block", _0x470d00.el.lcBalcMark.style.transform = "rotate(".concat(_0xcc512d.balconyBearingDeg.toFixed(1), "deg)"));
      } else _0x470d00.el.lcBalcMark.style.display = "none";
    if (_0x8e81c0.length && _0x2048ae.mode === "floor" && _0x2048ae.mapActiveTowerGroup) {
      let _0x2d8476 = _0x2048ae.data?.geo?.center?.[0] ?? 10.7, _0x225d01 = _0x518a28(_0x2d8476, (_0x2048ae.activeFloorElev || 0) + 1.35, Math.max(20, _0x2048ae.map.getPitch()), 58), _0x491c5d = _0x2048ae.showInterior3D && !_0x470d00.balconyViewMode && _0x2048ae.map.getZoom() >= _0x225d01;
      for (let _0xe5b4f of _0x8e81c0) {
        if (!_0x491c5d) {
          _0xe5b4f.el.style.display = "none";
          continue;
        }
        let _0xd428a9 = _0xe5b4f.localPos.clone().applyMatrix4(_0x2048ae.mapActiveTowerGroup.matrixWorld), _0x1f6e7a = _0x292ba1.projectWorldMetersToScreen(_0xd428a9);
        !_0x1f6e7a || _0x1f6e7a.x < 10 || _0x1f6e7a.x > window.innerWidth - 10 || _0x1f6e7a.y < 60 || _0x1f6e7a.y > window.innerHeight - 20 ? _0xe5b4f.el.style.display = "none" : (_0xe5b4f.el.style.display = "block", _0xe5b4f.el.style.transform = "translate3d(".concat(_0x1f6e7a.x.toFixed(1), "px, ").concat(_0x1f6e7a.y.toFixed(1), "px, 0) translate(-50%, -50%)"));
      }
    }
  }
  function _0x50ec19() {
    const _0x4b68b1 = _0x5789a0;
    if (document.getElementById("qt3d-qc-css")) return;
    let _0x37d53d = document.createElement("style");
    _0x37d53d.id = "qt3d-qc-css", _0x37d53d.textContent = `
      #qt3d-studio-modal.is-wide .qt3d-sm-card { max-width: min(940px, 96vw); max-height: 92dvh; display: flex; flex-direction: column; }
      #qt3d-studio-modal.is-wide .qt3d-sm-body { overflow-y: auto; padding: 14px 18px 18px; }
      .qt3d-qc-stage { position: relative; width: 100%; aspect-ratio: 16 / 9; border-radius: 14px; overflow: hidden; background: #f1f5f9; border: 1.5px solid #cbd5e1; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08); }
      .qt3d-qc-stage img { width: 100%; height: 100%; object-fit: contain; display: block; }
      .qt3d-qc-loading { font-size: 13px; font-weight: 700; color: #334155; }
      .qt3d-qc-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; margin-bottom: 10px; }
      .qt3d-qc-seg { display: inline-flex; gap: 4px; background: #f1f5f9; padding: 3px; border-radius: 10px; border: 1px solid #cbd5e1; flex-wrap: wrap; }
      .qt3d-qc-seg button { border: none; background: transparent; color: #334155; font-size: 11.5px; font-weight: 800; padding: 6px 10px; border-radius: 8px; cursor: pointer; font-family: inherit; white-space: nowrap; }
      .qt3d-qc-seg button.is-active { background: linear-gradient(135deg, #2563eb, #0ea5e9); color: #ffffff; box-shadow: 0 3px 10px rgba(37, 99, 235, 0.25); }
      .qt3d-qc-actions { display: flex; gap: 7px; flex-wrap: wrap; }
      .qt3d-qc-actions button { white-space: nowrap; flex: 0 0 auto; padding: 0 14px; }
      .qt3d-qc-inputs { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) auto; gap: 8px; margin-bottom: 10px; }
      .qt3d-qc-inputs input { height: 36px; padding: 0 11px; border-radius: 10px; border: 1.5px solid #cbd5e1; background: #ffffff; color: #0f172a; font-size: 12.5px; font-weight: 700; font-family: inherit; min-width: 0; }
      .qt3d-qc-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; margin-top: 8px; }
      @media (max-width: 760px) {
        #qt3d-studio-modal.is-wide .qt3d-sm-body { padding: 12px 12px 16px; }
        .qt3d-qc-inputs { grid-template-columns: 1fr 1fr; }
        .qt3d-qc-grid { grid-template-columns: 1fr; }
        .qt3d-qc-actions { width: 100%; }
        .qt3d-qc-actions button { flex: 1 1 0; }
      }
    `, document.head.appendChild(_0x37d53d);
  }
  function _0x557477() {
    const _0x4b412b = _0x5789a0;
    if (_0x470d00.isCleanMode || _0x470d00.isSaleAdmin) return !0;
    try {
      return localStorage.getItem("qt3d_lead_unlocked") === "1";
    } catch {
      return !1;
    }
  }
  function _0x161dfa() {
    const _0x60c964 = _0x5789a0;
    try {
      localStorage.setItem("qt3d_lead_unlocked", "1");
    } catch {
    }
  }
  async function _0x30a5e3(_0x3d852e, _0x3e3ae, _0x368b5f) {
    const _0xdbcba2 = _0x5789a0;
    let _0x33f9fa = _0x205ba6.cf7FormId || 42, _0x13f774 = new FormData();
    _0x13f774.append("_wpcf7", String(_0x33f9fa)), _0x13f774.append("_wpcf7_unit_tag", "wpcf7-f".concat(_0x33f9fa, "-p0-o1")), _0x13f774.append("_qt_guard", _0x292ba1.makeCf7GuardToken(_0x33f9fa)), _0x13f774.append("ho-ten", "".concat(_0x3d852e, " ").concat(_0x368b5f)), _0x13f774.append("dienthoai", _0x3e3ae);
    let _0x4c17eb = await (await fetch(_0x205ba6.cf7Endpoint || "/local-api/inquiry/".concat(_0x33f9fa, "/feedback"), { method: "POST", body: _0x13f774 })).json().catch(() => ({}));
    return { ok: _0x4c17eb.status === "mail_sent", json: _0x4c17eb };
  }
  function _0x20da00(_0x589450, _0x2b12b5) {
    const _0x2e2985 = _0x5789a0;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(_0x589450).catch(() => {
      });
      else {
        let _0x40198d = document.createElement("textarea");
        _0x40198d.value = _0x589450, _0x40198d.style.position = "fixed", _0x40198d.style.opacity = "0", document.body.appendChild(_0x40198d), _0x40198d.select(), document.execCommand("copy"), _0x40198d.remove();
      }
    } catch {
    }
    _0x2b12b5 && _0x47fa34(_0x2b12b5);
  }
  function _0x1384c8() {
    const _0x17d3fd = _0x5789a0;
    if (_0x470d00.isCleanMode) return;
    let _0x9c6e81 = _0x2048ae.data?.name || "Qtopia Phước Hải", _0x130e4d = _0x7599f6 === "the-orbis-thu-thiem" ? ["1PN 50–63m² · Từ ~8 tỷ", "2PN 74–110m² · Từ ~11,4 tỷ", "3PN–4PN 172–266m² · View Sông Q.1"] : _0x7599f6 === "qtopia-phuoc-hai" ? ["Vốn 10% (~200-350tr · Studio/1PN+)", "Vốn 10% (~450-600tr · 2PN Biển/Hồ bơi)", "Căn góc đẹp / Đầu tư cho thuê"] : ["Căn 1PN / Studio vốn nhẹ", "Căn 2PN view đẹp ở & đầu tư", "Căn góc / Giỏ hàng chiết khấu cao"], _0x103305 = _0x130e4d[1] || _0x130e4d[0];
    _0x470d00.el.modal.classList.remove("is-wide"), _0x470d00.el.modal.querySelector("#qt3d-sm-title").textContent = "🎁 Nhận Top 5 Căn Đẹp & Giá Gốc ".concat(_0x9c6e81);
    let _0x3faa88 = _0x470d00.el.modal.querySelector("#qt3d-sm-body");
    _0x3faa88.innerHTML = `
      <div class="qt3d-lg-box">
        <p class="qt3d-lg-sub">Gợi ý chọn lọc <b>Top 5 mã căn đẹp, tầng thoáng &amp; chiết khấu tốt nhất hôm nay</b> kèm Ảnh Báo Giá 16:9 và 3 Lịch Thanh Toán gửi thẳng qua Zalo.</p>
        <div class="qt3d-lg-lbl">Chọn nhu cầu anh/chị đang quan tâm:</div>
        <div class="qt3d-lg-chips" id="qt3d-lm-chips">
          `.concat(_0x130e4d.map((_0x120208, _0x24c795) => '<button type="button" class="qt3d-lg-chip '.concat(_0x24c795 === 1 ? "is-sel" : "", '" data-val="').concat(ft(_0x120208), '">').concat(ft(_0x120208), "</button>")).join(""), `
        </div>
        <form class="qt3d-lg-form" id="qt3d-lm-form">
          <input type="text" id="qt3d-lm-name" placeholder="Tên anh/chị (VD: Anh Minh) *" required autocomplete="name" />
          <input type="tel" id="qt3d-lm-phone" placeholder="Số điện thoại / Zalo nhận file *" required autocomplete="tel" />
          <button type="submit" class="qt3d-lg-submit" id="qt3d-lm-submit">🎁 NHẬN TOP 5 CĂN &amp; BẢNG GIÁ QUA ZALO</button>
          <div class="qt3d-lg-msg" id="qt3d-lm-msg"></div>
        </form>
        <div class="qt3d-lg-alt">
          <span>Hoặc cần trao đổi nhanh:</span>
          <a href="#share-`).concat(ft(_0x205ba6.zaloNumber || ""), '" target="_blank" rel="noopener nofollow" id="qt3d-lm-zalo">💬 Sao chép nội dung căn hộ (').concat(ft(_0x205ba6.hotlineDisplay || "Tham khảo 3D"), `)</a>
        </div>
      </div>
    `), _0x3faa88.querySelectorAll("#qt3d-lm-chips .qt3d-lg-chip").forEach((_0x1d1151) => {
      const _0x5759e2 = _0x17d3fd;
      _0x1d1151.onclick = () => {
        const _0x5b658d = _0x5759e2;
        _0x103305 = _0x1d1151.dataset.val, _0x3faa88.querySelectorAll("#qt3d-lm-chips .qt3d-lg-chip").forEach((_0x1e5786) => _0x1e5786.classList.toggle("is-sel", _0x1e5786 === _0x1d1151));
      };
    }), _0x3faa88.querySelector("#qt3d-lm-zalo")?.addEventListener("click", () => {
      const _0x4d7eff = _0x17d3fd;
      _0x20da00("Xin chào, gửi giúp anh/chị Top 5 căn đẹp & bảng giá ".concat(_0x9c6e81, " (").concat(_0x103305, ") nhé!"), "✓ Đã chép sẵn nhu cầu — chỉ cần Dán vào khung chat Zalo!");
      try {
        window.qtTrack?.("vr360_click_zalo", { source: "lead_magnet_modal", budget: _0x103305 });
      } catch {
      }
    });
    let _0x277463 = _0x3faa88.querySelector("#qt3d-lm-form");
    _0x277463.onsubmit = async (_0x2d15e1) => {
      const _0x594b03 = _0x17d3fd;
      _0x2d15e1.preventDefault();
      let _0x33d303 = _0x3faa88.querySelector("#qt3d-lm-name").value.trim(), _0x2c20eb = _0x3faa88.querySelector("#qt3d-lm-phone").value.trim(), _0x52448d = _0x3faa88.querySelector("#qt3d-lm-msg"), _0x45655b = _0x3faa88.querySelector("#qt3d-lm-submit");
      if (!_0x33d303 || !_0x292ba1.isValidVnPhone(_0x2c20eb)) {
        _0x52448d.style.color = "#dc2626", _0x52448d.textContent = "Vui lòng nhập tên và SĐT Việt Nam hợp lệ (10 số).";
        return;
      }
      _0x45655b.disabled = !0, _0x45655b.textContent = "Đang gửi yêu cầu…";
      try {
        let { ok: _0x5d4891, json: _0x59fef4 } = await _0x30a5e3(_0x33d303, _0x2c20eb, "[3D TOP 5 ".concat(_0x9c6e81, " - ").concat(_0x103305, "]"));
        if (_0x5d4891) {
          _0x161dfa();
          try {
            window.qtTrack?.("generate_lead", { source: "top5_modal", budget: _0x103305 });
          } catch {
          }
          _0x52448d.style.color = "#15803d", _0x52448d.textContent = "✓ Đã ghi nhận! Gửi kèm Top 5 căn đẹp & mở khóa toàn bộ bảng tính 360° cho ".concat(_0x33d303, " ngay ạ."), _0x45655b.textContent = "✓ Đã gửi thành công", setTimeout(() => _0x470d00.el.modal.classList.remove("is-open", "is-wide"), 2200);
        } else _0x52448d.style.color = "#b45309", _0x52448d.textContent = _0x59fef4.message || "Anh/chị nhắn trực tiếp Zalo ".concat(_0x205ba6.hotlineDisplay || "Tham khảo 3D", " nhé!"), _0x45655b.disabled = !1, _0x45655b.textContent = "🎁 NHẬN TOP 5 CĂN & BẢNG GIÁ QUA ZALO";
      } catch {
        _0x52448d.style.color = "#b45309", _0x52448d.textContent = "Vui lòng nhắn Zalo hoặc gọi ".concat(_0x205ba6.hotlineDisplay || "Tham khảo 3D", "."), _0x45655b.disabled = !1, _0x45655b.textContent = "🎁 NHẬN TOP 5 CĂN & BẢNG GIÁ QUA ZALO";
      }
    }, _0x470d00.el.modal.classList.add("is-open");
    try {
      window.qtTrack?.("vr360_open_lead_magnet", { source: "float_cta" });
    } catch {
    }
  }
  function _0x3091a3(_0x3cc26a, _0x495895) {
    const _0x4c3a78 = _0x5789a0;
    let _0x59cb1c = _0x2048ae.data?.name || "Qtopia Phước Hải";
    _0x470d00.el.modal.classList.remove("is-wide"), _0x470d00.el.modal.querySelector("#qt3d-sm-title").textContent = "🔓 Mở Khóa Bảng Giá & PTG — Căn ".concat(_0x3cc26a.dispCode);
    let _0xf74543 = _0x470d00.el.modal.querySelector("#qt3d-sm-body");
    _0xf74543.innerHTML = `
      <div class="qt3d-lg-box">
        <div class="qt3d-lg-unitbadge">
          <b>Căn `.concat(ft(_0x3cc26a.dispCode), `</b>
          <span>`).concat(ft(_0x3cc26a.type || ""), " · ").concat(ft(_0x3cc26a.nfa || ""), " · ").concat(ft(_0x3cc26a.floorDisp || ""), `</span>
        </div>
        <p class="qt3d-lg-sub">Nhập SĐT/Zalo <b>1 lần duy nhất</b> để mở ngay <b>Thẻ Báo Giá 16:9 Retina + Phiếu Tính Giá 3 Lịch Thanh Toán</b> của toàn bộ giỏ hàng `).concat(ft(_0x59cb1c), `.</p>
        <ul class="qt3d-lg-perks">
          <li>✓ Xem trọn bảng tính trả góp, vốn 10% &amp; chiết khấu mới nhất</li>
          <li>✓ Tự động mở khóa toàn bộ các căn khác không cần nhập lại</li>
          <li>✓ Gửi kèm kèm file gốc rõ nét qua Zalo khi anh/chị cần</li>
        </ul>
        <form class="qt3d-lg-form" id="qt3d-gate-form">
          <input type="text" id="qt3d-gate-name" placeholder="Tên anh/chị (VD: Chị Lan) *" required autocomplete="name" />
          <input type="tel" id="qt3d-gate-phone" placeholder="Số điện thoại / Zalo *" required autocomplete="tel" />
          <button type="submit" class="qt3d-lg-submit" id="qt3d-gate-submit">🔓 MỞ KHÓA &amp; XEM BẢNG TÍNH NGAY</button>
          <div class="qt3d-lg-msg" id="qt3d-gate-msg"></div>
        </form>
        <div class="qt3d-lg-alt">
          <a href="#share-`).concat(ft(_0x205ba6.zaloNumber || ""), '" target="_blank" rel="noopener nofollow" id="qt3d-gate-zalo">💬 Hoặc nhắn Zalo nhận báo giá căn ').concat(ft(_0x3cc26a.dispCode), `</a>
        </div>
      </div>
    `), _0xf74543.querySelector("#qt3d-gate-zalo")?.addEventListener("click", () => {
      const _0x53f63c = _0x4c3a78;
      _0x20da00("Xin chào, gửi giúp anh/chị Thẻ báo giá & 3 lịch thanh toán căn ".concat(_0x3cc26a.dispCode, " (").concat(_0x3cc26a.type, " · ").concat(_0x3cc26a.nfa, ") ").concat(_0x59cb1c, " nhé!"), "✓ Đã chép sẵn mã căn ".concat(_0x3cc26a.dispCode, " — chỉ cần Dán vào Zalo!"));
      try {
        window.qtTrack?.("vr360_click_zalo", { source: "ptg_gate", unit_code: _0x3cc26a.dispCode });
      } catch {
      }
    });
    let _0x2fc35c = _0xf74543.querySelector("#qt3d-gate-form");
    _0x2fc35c.onsubmit = async (_0x152bb9) => {
      const _0x3004ca = _0x4c3a78;
      _0x152bb9.preventDefault();
      let _0x40f38e = _0xf74543.querySelector("#qt3d-gate-name").value.trim(), _0x294065 = _0xf74543.querySelector("#qt3d-gate-phone").value.trim(), _0x2aabc3 = _0xf74543.querySelector("#qt3d-gate-msg"), _0x140839 = _0xf74543.querySelector("#qt3d-gate-submit");
      if (!_0x40f38e || !_0x292ba1.isValidVnPhone(_0x294065)) {
        _0x2aabc3.style.color = "#dc2626", _0x2aabc3.textContent = "Vui lòng nhập tên và SĐT Việt Nam hợp lệ (10 số).";
        return;
      }
      _0x140839.disabled = !0, _0x140839.textContent = "Đang mở khóa bảng tính…";
      try {
        let { ok: _0x5c3bc0, json: _0x3ac014 } = await _0x30a5e3(_0x40f38e, _0x294065, "[3D MỞ KHÓA PTG ".concat(_0x59cb1c, " - Căn ").concat(_0x3cc26a.dispCode, " (").concat(_0x3cc26a.type, ")]"));
        if (_0x5c3bc0) {
          _0x161dfa();
          try {
            window.qtTrack?.("generate_lead", { source: "ptg_soft_gate", unit_code: _0x3cc26a.dispCode });
          } catch {
          }
          _0x47fa34("🔓 Đã mở khóa trọn bộ Báo giá & PTG căn ".concat(_0x3cc26a.dispCode, "!")), _0x29bd4c(_0x495895);
        } else _0x2aabc3.style.color = "#b45309", _0x2aabc3.textContent = _0x3ac014.message || "Đang mở bảng tính cho anh/chị…", _0x161dfa(), setTimeout(() => _0x29bd4c(_0x495895), 700);
      } catch {
        _0x161dfa(), _0x29bd4c(_0x495895);
      }
    }, _0x470d00.el.modal.classList.add("is-open");
    try {
      window.qtTrack?.("vr360_view_ptg_gate", { unit_code: _0x3cc26a.dispCode });
    } catch {
    }
  }
  function _0x29bd4c(_0x371273 = {}) {
    const _0x308f85 = _0x5789a0;
    let _0x35d60e = _0x371273 && _0x371273.rawBase !== void 0, _0x221ef2 = _0x35d60e ? "quote" : _0x371273?.initialTab || "quote", _0x54c9fe = _0x35d60e ? _0x371273 : _0x371273?.["ptgOverride"] || null, _0x2b8fa4 = _0x28c18d(_0x470d00.selectedUnitIdx);
    if (!_0x2b8fa4) return;
    try {
      window.qtTrack?.("vr360_click_quote_ptg", { unit_code: _0x2b8fa4.dispCode, tab: _0x221ef2 });
    } catch {
    }
    if (!_0x557477()) {
      _0x3091a3(_0x2b8fa4, _0x371273);
      return;
    }
    _0x50ec19();
    let _0x4f235e = _0x54c9fe || (_0x470d00.lastPtg && _0x470d00.lastPtg.rawBase ? _0x470d00.lastPtg : null), _0x287446 = new URL(window.location.href);
    _0x287446.search = "", _0x470d00.isCleanMode && _0x287446.searchParams.set("clean", "1"), _0x287446.searchParams.set("t", _0x2b8fa4.tower.id), _0x287446.searchParams.set("f", String(_0x2b8fa4.floorNum)), _0x287446.searchParams.set("u", _0x2b8fa4.unit.unitCode || _0x2b8fa4.unit.code);
    let _0x248a37 = _0x491f38(_0x2b8fa4.tower, _0x2b8fa4.floorNum, _0x2b8fa4.unit);
    if (_0x248a37 && Object.keys(_0x248a37).length) {
      let _0x5dc062 = oa(_0x248a37);
      _0x5dc062 && _0x287446.searchParams.set("q", _0x5dc062);
    }
    let _0x3a4102 = _0x287446.toString(), _0x5178c6 = (_0x21346b) => _0x21346b ? "".concat(_t(_0x21346b.priceTotal), " (gồm VAT & KPBT)") : _0x2b8fa4.priceFormatted || "", _0x2b0404 = (_0xfdfacb) => _0xfdfacb ? "".concat(_0xfdfacb.plan.label.split("(")[0].trim(), " · Vốn ").concat(_t(_0xfdfacb.initEquity)) : _0x2b8fa4.note || "", _0x371eff = _0x5178c6(_0x4f235e), _0x4f6e07 = _0x2b0404(_0x4f235e), _0x3dbf51 = (_0x3c81c2, _0x7fe70a) => {
      const _0x24b209 = _0x308f85;
      let _0x5ed895 = _0x470d00.isCleanMode ? _0x3c2168() : null, _0x138558 = (_0x3c81c2 || "").trim() || _0x371eff || (_0x470d00.isCleanMode ? "nhắn lại để nhận PTG chuẩn CĐT" : "nhắn Gửi kèm PTG chuẩn CĐT"), _0x121a07 = (_0x7fe70a || "").trim() || _0x4f6e07 || "Vốn ban đầu nhẹ, hỗ trợ lãi suất 0%", _0x1ad538 = _0x470d00.isCleanMode ? _0x5ed895?.name ? "Chào Anh Chị, ".concat(_0x5ed895.name, " gửi Anh Chị thẻ báo giá và link xem 3D căn này ạ.") : "Chào Anh Chị, gửi Anh Chị thẻ báo giá và link xem 3D căn này ạ." : "Chào Anh Chị, Gửi kèm Anh Chị thẻ báo giá và link xoay 3D trực tiếp căn này ạ.", _0x37def7 = _0x470d00.isCleanMode ? _0x5ed895?.name ? "Anh Chị xem hình và xoay link 3D thử, ưng góc view này nhắn ".concat(_0x5ed895.name).concat(_0x5ed895.phone ? " (".concat(_0x5ed895.phone, ")") : "", " giữ căn đẹp nhé.") : "Anh Chị xem hình và xoay link 3D thử rồi nhắn lại để nhận bảng tính chi tiết nhé." : "Anh Chị xem hình và xoay link 3D thử, thích góc view này nhắn Gửi kèm thêm 3 lịch thanh toán chi tiết nhé.";
      return [_0x1ad538, "", "🏠 Căn ".concat(_0x2b8fa4.dispCode, " (").concat(_0x2b8fa4.type, ", ").concat(_0x2b8fa4.nfa, "), tầm nhìn: ").concat(_0x2b8fa4.view), "💰 Giá trọn gói: ".concat(_0x138558), "🎁 ".concat(_0x121a07), "🔗 Link xoay 3D từng phòng: ".concat(_0x3a4102), "", _0x37def7].join(`
`);
    }, _0x47dcf5 = _0x470d00.el.modal.querySelector("#qt3d-sm-body");
    _0x470d00.el.modal.classList.add("is-wide"), _0x470d00.el.modal.querySelector("#qt3d-sm-title").textContent = "Xuất Báo giá & Phiếu Tính Giá — Căn ".concat(_0x2b8fa4.dispCode), _0x47dcf5.innerHTML = `
      <div class="qt3d-mtabs" id="qt3d-mtabs">
        <button type="button" data-mtab="quote" class="`.concat(_0x221ef2 === "quote" ? "is-active" : "", `">🖼️ Thẻ báo giá 16:9</button>
        <button type="button" data-mtab="ptg" class="`).concat(_0x221ef2 === "ptg" ? "is-active" : "", `">🧮 Phiếu tính giá</button>
      </div>

      <div id="qt3d-mpane-quote" style="`).concat(_0x221ef2 === "quote" ? "" : "display:none;", `">
        <div class="qt3d-qc-bar">
          <div class="qt3d-qc-seg" id="qt3d-qc-mode">
            <button type="button" data-mode="map" class="is-active">🗺️ Bản đồ &amp; Nón View</button>
            <button type="button" data-mode="3d">🌄 Ảnh góc 3D (View rộng)</button>
          </div>
          <div class="qt3d-qc-actions">
            <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-qc-dl">🖼️ Tải thẻ báo giá 16:9</button>
            <button type="button" class="qt3d-ud-btn is-balcony" id="qt3d-qc-dl-ptg">📄 Tải Phiếu Tính Giá</button>
          </div>
        </div>
        <div class="qt3d-qc-stage" id="qt3d-qc-stage">
          <span class="qt3d-qc-loading">Đang dựng thẻ báo giá 16:9 Retina (2560×1440)…</span>
        </div>
        `).concat(en() ? '<div style="font-size:11.5px;font-weight:700;color:#0369a1;background:#f0f9ff;border:1px solid #bae6fd;border-radius:9px;padding:6px 10px;margin:-4px 0 9px;line-height:1.4;">📱 <b>Lưu vào Album Ảnh iPhone:</b> Bấm nút Tải → chọn <b>"Lưu hình ảnh"</b> trên menu (hoặc chạm giữ vào ảnh 1 giây → <b>"Lưu vào Ảnh"</b>).</div>' : "", `
        <div class="qt3d-qc-inputs">
          <input type="text" id="qt3d-qc-price" placeholder="Giá dự kiến (VD: 3,5 – 3,9 tỷ)" value="`).concat(ft(_0x371eff), `" />
          <input type="text" id="qt3d-qc-promo" placeholder="Ưu đãi nổi bật (tự động nếu trống)" value="`).concat(ft(_0x4f6e07), `" />
          <input type="text" id="qt3d-qc-view" placeholder="Nhãn hướng nhìn" value="`).concat(ft(_0x2b8fa4.view || ""), `" />
          <button type="button" class="qt3d-ud-btn" id="qt3d-qc-refresh">🔄 Cập nhật</button>
        </div>
        <div class="qt3d-qc-grid">
          <div>
            <label class="qt3d-sm-lbl">Link xem 3D trực tiếp căn `).concat(ft(_0x2b8fa4.dispCode), `:</label>
            <div class="qt3d-sm-copyrow">
              <input type="text" readonly id="qt3d-share-url" value="`).concat(ft(_0x3a4102), `" />
              <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-copy-url" style="flex:0 0 auto;">Copy Link</button>
            </div>
            <div class="qt3d-sm-foot" style="margin-top:10px;">
              <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-copy-zalo">💬 Copy tin Zalo + Link</button>
              <button type="button" class="qt3d-ud-btn" id="qt3d-share-snap">📸 Ảnh góc 3D</button>
            </div>
          </div>
          <div>
            <label class="qt3d-sm-lbl">`).concat(_0x470d00.isCleanMode ? "Nội dung Zalo gửi kèm ảnh (gọn 5 dòng):" : "Nội dung Zalo gửi kèm ảnh (gọn 5 dòng gọn 5 dòng):", `</label>
            <textarea id="qt3d-share-zalo" rows="5">`).concat(ft(_0x3dbf51(_0x371eff, _0x4f6e07)), `</textarea>
          </div>
        </div>
      </div>

      <div id="qt3d-mpane-ptg" style="`).concat(_0x221ef2 === "ptg" ? "" : "display:none;", `">
        <div id="qt3d-modal-ptg-host"></div>
      </div>
    `), _0x470d00.el.modal.classList.add("is-open");
    let _0x59c827 = _0x47dcf5.querySelector("#qt3d-mpane-quote"), _0x471637 = _0x47dcf5.querySelector("#qt3d-mpane-ptg"), _0x89ff04 = _0x47dcf5.querySelector("#qt3d-modal-ptg-host"), _0x38af16 = _0x47dcf5.querySelector("#qt3d-qc-stage"), _0x2370fc = _0x47dcf5.querySelector("#qt3d-qc-price"), _0x5f200f = _0x47dcf5.querySelector("#qt3d-qc-promo"), _0x74c558 = _0x47dcf5.querySelector("#qt3d-qc-view"), _0x130313 = _0x47dcf5.querySelector("#qt3d-share-zalo"), _0x6e663 = "map", _0x1d6939 = null, _0x180d24 = null, _0x4f1589 = null, _0x357d23 = null, _0x193011 = !1, _0x3f048e = async () => {
      const _0x4ebd37 = _0x308f85;
      _0x193011 = !0, _0x38af16.innerHTML = _0x6e663 === "3d" ? '<span class="qt3d-qc-loading">Đang lấy góc view 3D rộng &amp; cao thực tế của căn…</span>' : '<span class="qt3d-qc-loading">Đang dựng thẻ báo giá 16:9 Retina…</span>';
      try {
        let _0xfa0a3c = _0x2b8fa4.tower.floorGroups?.[_0x2048ae.activeFloorGroupIdx], _0x57bf9f = _0x2048ae.interiorResult?.unitMeta?.get(_0x470d00.selectedUnitIdx) || null, _0x256e74 = _0x4e2f4e();
        _0x6e663 === "3d" && (_0x357d23 || (_0x357d23 = await _0x3fbe9e(_0x2b8fa4)), _0x357d23 && (_0x256e74 = _0x357d23)), _0x1d6939 = await _n({ slug: _0x7599f6, data: _0x2048ae.data, assetsBase: _0x2e74d5, info: _0x2b8fa4, floorGroup: _0xfa0a3c, unitMeta: _0x57bf9f, liveCanvas: _0x256e74, hotlineDisplay: _0x205ba6.hotlineDisplay || "Tham khảo 3D", brandFooter: _0x244a46(), custom: { mapMode: _0x6e663, priceText: _0x2370fc.value.trim(), promoText: _0x5f200f.value.trim(), viewText: _0x74c558.value.trim() } });
        let _0x5d9a91 = _0x1d6939.toDataURL("image/jpeg", 0.94);
        _0x180d24 = ro(_0x5d9a91, "image/jpeg"), _0x4f1589 && URL.revokeObjectURL(_0x4f1589), _0x4f1589 = URL.createObjectURL(_0x180d24);
        let _0x5eb344 = document.createElement("img");
        _0x5eb344.src = _0x4f1589, _0x5eb344.alt = "Thẻ báo giá 16:9 căn ".concat(_0x2b8fa4.dispCode), _0x5eb344.style.webkitTouchCallout = "default", _0x38af16.innerHTML = "", _0x38af16.appendChild(_0x5eb344), _0x130313.value = _0x3dbf51(_0x2370fc.value.trim(), _0x5f200f.value.trim());
      } catch (_0x275f0b) {
        console.warn("[Qtopia Quote Card]", _0x275f0b), _0x38af16.innerHTML = '<span class="qt3d-qc-loading">Không thể tải ảnh nền — vui lòng thử chế độ Ảnh góc 3D.</span>';
      }
    }, _0x4f6d09 = (_0x2a2b95) => {
      const _0x48f440 = _0x308f85;
      _0x47dcf5.querySelectorAll("#qt3d-mtabs button").forEach((_0x1beacc) => _0x1beacc.classList.toggle("is-active", _0x1beacc.dataset.mtab === _0x2a2b95)), _0x59c827.style.display = _0x2a2b95 === "quote" ? "" : "none", _0x471637.style.display = _0x2a2b95 === "ptg" ? "" : "none", _0x2a2b95 === "quote" && !_0x193011 && _0x3f048e();
    };
    _0x47dcf5.querySelectorAll("#qt3d-mtabs button").forEach((_0x52b634) => {
      const _0xaa08a6 = _0x308f85;
      _0x52b634.onclick = () => _0x4f6d09(_0x52b634.dataset.mtab);
    }), _0x3c0843(_0x89ff04, _0x2b8fa4, { initialPlanId: _0x371273?.initialPlanId || "", onApplyToQuote: (_0x5350f2) => {
      const _0x4e2a9a = _0x308f85;
      _0x5350f2 && _0x5350f2.rawBase && (_0x4f235e = _0x5350f2, _0x2370fc.value = _0x5178c6(_0x5350f2), _0x5f200f.value = _0x2b0404(_0x5350f2)), _0x4f6d09("quote"), _0x3f048e();
    } }), _0x221ef2 === "quote" && _0x3f048e(), _0x47dcf5.querySelector("#qt3d-qc-dl-ptg").onclick = () => {
      const _0x42482 = _0x308f85;
      let _0x12eacd = _0x470d00.lastPtg && _0x470d00.lastPtg.rawBase ? _0x470d00.lastPtg : _0x4f235e;
      _0x12eacd && _0x12eacd.rawBase ? _0x26b8b9(_0x2b8fa4, _0x12eacd) : (_0x4f6d09("ptg"), _0x47fa34("Nhập Giá gốc chưa VAT và chọn CSBH để tải ngay Phiếu Tính Giá!"));
    }, _0x47dcf5.querySelectorAll("#qt3d-qc-mode button").forEach((_0x3c67d2) => {
      _0x3c67d2.onclick = () => {
        const _0x59aaf4 = a0_0x4940;
        _0x6e663 = _0x3c67d2.dataset.mode, _0x47dcf5.querySelectorAll("#qt3d-qc-mode button").forEach((_0x4f700c) => _0x4f700c.classList.toggle("is-active", _0x4f700c === _0x3c67d2)), _0x3f048e();
      };
    }), _0x47dcf5.querySelector("#qt3d-qc-refresh").onclick = _0x3f048e, _0x47dcf5.querySelector("#qt3d-qc-dl").onclick = () => {
      const _0x3ddd1a = _0x308f85;
      let _0x2aac1d = "BaoGia_".concat(_0x7599f6, "_").concat(_0x2b8fa4.dispCode.replace(/[^\w.-]/g, ""), "_16x9.jpg");
      if (_0x1d6939 && _0x180d24) {
        _0x2e6d5a(_0x1d6939, _0x2aac1d, { mime: "image/jpeg", quality: 0.94, title: "Thẻ báo giá căn ".concat(_0x2b8fa4.dispCode), toastMsg: "Đã tải thẻ báo giá 16:9 Retina (".concat(_0x2aac1d, ")!"), prebuiltBlob: _0x180d24 });
        return;
      }
      _0x3f048e().then(() => {
        const _0x10fa74 = _0x3ddd1a;
        !_0x1d6939 || !_0x180d24 || (en() ? _0x157739(_0x180d24, _0x2aac1d, "Thẻ báo giá căn ".concat(_0x2b8fa4.dispCode)) : wn(_0x180d24, _0x2aac1d));
      });
    }, _0x47dcf5.querySelector("#qt3d-copy-url").onclick = async () => {
      const _0x36a778 = _0x308f85;
      try {
        await navigator.clipboard.writeText(_0x3a4102), _0x47fa34("Đã copy Link 3D căn " + _0x2b8fa4.dispCode + "!");
      } catch {
        _0x47dcf5.querySelector("#qt3d-share-url").select(), document.execCommand("copy"), _0x47fa34("Đã copy Link 3D!");
      }
    }, _0x47dcf5.querySelector("#qt3d-copy-zalo").onclick = async () => {
      const _0x322a20 = _0x308f85;
      let _0x3fb71b = _0x130313.value;
      try {
        await navigator.clipboard.writeText(_0x3fb71b), _0x47fa34("Đã copy tin Zalo gửi khách!");
      } catch {
        _0x130313.select(), document.execCommand("copy"), _0x47fa34("Đã copy tin Zalo!");
      }
    }, _0x47dcf5.querySelector("#qt3d-share-snap").onclick = () => {
      const _0x44d547 = _0x308f85;
      _0x470d00.el.modal.classList.remove("is-open", "is-wide"), _0x35a8e1(_0x357d23);
    }, (() => {
      const _0x5a09fe = _0x47dcf5.querySelector(".qt3d-qc-actions"), _0x247e24 = _0x47dcf5.querySelector("#qt3d-qc-dl"), _0x26fc84 = _0x47dcf5.querySelector("#qt3d-qc-dl-ptg");
      if (_0x247e24 && (_0x247e24.innerHTML = "🖼️ Tải Báo giá"), _0x26fc84 && (_0x26fc84.innerHTML = "📄 Tải PTG"), _0x5a09fe) {
        let _0x1593ba = document.createElement("button");
        _0x1593ba.type = "button", _0x1593ba.id = "qt3d-qc-copy-img", _0x1593ba.className = "qt3d-ud-btn is-copyimg", _0x1593ba.innerHTML = "📋 Copy ảnh Báo giá", _0x5a09fe.insertBefore(_0x1593ba, _0x5a09fe.firstChild), _0x1593ba.onclick = async () => {
          _0x1d6939 || await _0x3f048e(), _0x11d34b(_0x1d6939, _0x1593ba, "Thẻ Báo Giá " + _0x2b8fa4.dispCode, () => _0x247e24 && _0x247e24.click());
        };
        let _0x14af46 = document.createElement("button");
        _0x14af46.type = "button", _0x14af46.id = "qt3d-qc-copy-ptg", _0x14af46.className = fe(_0x7599f6) === "qtopia" || fe(_0x7599f6) === "monrei" ? "qt3d-ud-btn is-excel" : "qt3d-ud-btn is-copyimg", _0x14af46.innerHTML = "📋 Copy Phiếu Tính Giá", _0x5a09fe.appendChild(_0x14af46), _0x14af46.onclick = () => {
          let _0x4b083e = _0x470d00.lastPtg && _0x470d00.lastPtg.rawBase ? _0x470d00.lastPtg : _0x4f235e;
          if (!_0x4b083e || !_0x4b083e.rawBase) {
            _0x4f6d09("ptg"), _0x47fa34("Nhập Giá gốc chưa VAT và chọn lịch thanh toán để Copy Phiếu Tính Giá!");
            return;
          }
          if (fe(_0x7599f6) === "qtopia" || fe(_0x7599f6) === "monrei") {
            let _cn = _0x89ff04.querySelector("#qt3d-ptg-cust")?.value?.trim() || "", _an = _0x89ff04.querySelector("#qt3d-ptg-agent")?.value?.trim() || "", _c = qtRenderExcelQuoteCanvas({ slug: _0x7599f6, data: _0x2048ae.data, info: _0x2b8fa4, ptg: _0x4b083e, customerName: _cn, agentName: _an }), _fn = "PTG_" + _0x7599f6 + "_" + _0x2b8fa4.dispCode.replace(/[^\w.-]/g, "") + ".jpg";
            _0x11d34b(_c, _0x14af46, "Phiếu Tính Giá " + _0x2b8fa4.dispCode, () => _0x2e6d5a(_c, _fn, { mime: "image/jpeg", quality: 0.95, title: "Phiếu Tính Giá " + _0x2b8fa4.dispCode, toastMsg: "Đã tải Phiếu Tính Giá!" }));
          } else {
            let _0x5be3c1 = tn({ slug: _0x7599f6, data: _0x2048ae.data, info: _0x2b8fa4, ptg: _0x4b083e, hotlineDisplay: _0x205ba6.hotlineDisplay || "Tham khảo 3D", brandFooter: _0x244a46() });
            _0x11d34b(_0x5be3c1, _0x14af46, "Phiếu Tính Giá " + _0x2b8fa4.dispCode, () => _0x26b8b9(_0x2b8fa4, _0x4b083e));
          }
        };
      }
      const _0xdb058c = _0x47dcf5.querySelector(".qt3d-qc-inputs"), _0x3bf4c2 = ke(_0x7599f6), _0x51c5ad = _0x89ff04.querySelector("#qt3d-ptg-plan"), _0x420074 = _0x89ff04.querySelector("#qt3d-ptg-base");
      if (_0xdb058c && _0x3bf4c2 && _0x3bf4c2.plans?.length) {
        let _0x4dfaa5 = document.createElement("div");
        _0x4dfaa5.className = "qt3d-qc-ptgquick";
        let _0x58e853 = _0x51c5ad?.value || _0x3bf4c2.plans[0].id, _0xd17be4 = _0x420074?.value || "", _0x404028 = _0x3bf4c2.plans.map((_0x2bede6) => '<option value="' + ft(_0x2bede6.id) + '"' + (_0x2bede6.id === _0x58e853 ? " selected" : "") + ">" + ft(_0x2bede6.label) + "</option>").join("");
        _0x4dfaa5.innerHTML = '<label>📋 Chọn lịch thanh toán (PTTT)<select id="qt3d-qc-plan">' + _0x404028 + '</select></label><label>💰 Nhập Giá A / Giá gốc (chưa VAT)<input type="text" id="qt3d-qc-base" inputmode="numeric" placeholder="VD: 1500000000" value="' + ft(_0xd17be4) + '" /></label><label>🏷️ Kiểu giá trên thẻ<select id="qt3d-qc-pfmt"><option value="total_short">Gồm VAT+KPBT (tỷ)</option><option value="total_vnd">Gồm VAT+KPBT (VNĐ)</option><option value="ex_vnd">Chưa VAT (VNĐ)</option></select></label><button type="button" class="qc-apply" id="qt3d-qc-apply-ptg">⚡ Áp lịch &amp; giá</button>', _0xdb058c.insertAdjacentElement("beforebegin", _0x4dfaa5);
        const _0x3d3285 = _0x4dfaa5.querySelector("#qt3d-qc-plan"), _0xf75b7f = _0x4dfaa5.querySelector("#qt3d-qc-base"), _0x23e92a = _0x4dfaa5.querySelector("#qt3d-qc-pfmt"), _0x566be2 = _0x4dfaa5.querySelector("#qt3d-qc-apply-ptg"), _0x484cf3 = (_0x164ea6) => {
          if (!_0x164ea6 || !_0x164ea6.rawBase) return "";
          let _0x25e91b = _0x23e92a.value;
          return _0x25e91b === "total_vnd" ? Math.round(_0x164ea6.priceTotal).toLocaleString("vi-VN") + " đ (VAT+KPBT)" : _0x25e91b === "ex_vnd" ? Math.round(_0x164ea6.priceEx).toLocaleString("vi-VN") + " đ (chưa VAT)" : _t(_0x164ea6.priceTotal) + " (gồm VAT & KPBT)";
        }, _0x4d3964 = (_0x11dac1 = !0) => {
          _0x51c5ad && _0x51c5ad.value !== _0x3d3285.value && (_0x51c5ad.value = _0x3d3285.value, _0x51c5ad.dispatchEvent(new Event("change", { bubbles: !0 }))), _0x420074 && _0xf75b7f.value.trim() !== _0x420074.value.trim() && (_0x420074.value = _0xf75b7f.value, _0x420074.dispatchEvent(new Event("input", { bubbles: !0 })));
          let _0x787ae3 = _0x470d00.lastPtg;
          _0x787ae3 && _0x787ae3.rawBase ? (_0x4f235e = _0x787ae3, _0x2370fc.value = _0x484cf3(_0x787ae3), _0x5f200f.value = _0x2b0404(_0x787ae3), _0x11dac1 && _0x3f048e()) : _0xf75b7f.value.trim() && (_0x2370fc.value = _0xf75b7f.value.trim(), _0x11dac1 && _0x3f048e());
        };
        _0x3d3285.addEventListener("change", () => _0x4d3964(!0)), _0x23e92a.addEventListener("change", () => _0x4d3964(!0)), _0x566be2.onclick = () => _0x4d3964(!0), _0xf75b7f.addEventListener("keydown", (_0x22f9c6) => {
          _0x22f9c6.key === "Enter" && (_0x22f9c6.preventDefault(), _0x4d3964(!0));
        }), _0xf75b7f.addEventListener("blur", () => {
          _0x420074 && _0xf75b7f.value.trim() !== _0x420074.value.trim() && _0x4d3964(!0);
        }), [_0x2370fc, _0x5f200f, _0x74c558].forEach((_0x281c13) => {
          _0x281c13 && _0x281c13.addEventListener("keydown", (_0x4114fe) => {
            _0x4114fe.key === "Enter" && (_0x4114fe.preventDefault(), _0x3f048e());
          });
        }), _0x51c5ad && _0x51c5ad.addEventListener("change", () => {
          _0x3d3285.value = _0x51c5ad.value;
        }), _0x420074 && _0x420074.addEventListener("input", () => {
          _0xf75b7f.value = _0x420074.value;
        }), _0x221ef2 === "quote" && _0x470d00.lastPtg && _0x470d00.lastPtg.rawBase && !_0x54c9fe && (_0x4f235e = _0x470d00.lastPtg, _0x2370fc.value = _0x484cf3(_0x4f235e), _0x5f200f.value = _0x2b0404(_0x4f235e), _0x3f048e());
      }
    })();
  }
  async function _0x3fbe9e(_0x4c8a6d) {
    const _0x4b46cf = _0x5789a0;
    if (!_0x4c8a6d || !_0x2048ae.map) return _0x4e2f4e();
    let _0x20fbc5 = _0x4c8a6d.meta?.["balconyLocal"] || _0x4c8a6d.meta?.["centerLocal"] || _0x4c8a6d.item?.["localCentroid"], _0x1e9fb3 = _0x20fbc5 ? _0x326bfb(_0x20fbc5) : null;
    if (!_0x1e9fb3) return _0x4e2f4e();
    let _0x167e22 = _0x2048ae.map.getCenter(), _0x3d0e69 = _0x2048ae.map.getZoom(), _0x3cc013 = _0x2048ae.map.getPitch(), _0x19c375 = _0x2048ae.map.getBearing(), _0xb03be = _0x2048ae.map.getPadding(), _0x45580b = _0x2048ae.mapOrbitPivot ? { ..._0x2048ae.mapOrbitPivot } : null, _0x2647b9 = _0x470d00.balconyViewMode;
    try {
      let _0x413515 = (_0x2048ae.activeFloorElev || 0) + 18, _0x2af8cb = 71, _0x53493c = _0x4c8a6d.balcDeg, _0x8ca764 = _0x518a28(_0x1e9fb3.lat, _0x413515, _0x2af8cb, 72), _0x5a8256 = { lat: _0x1e9fb3.lat, lon: _0x1e9fb3.lon, elev: _0x413515 }, _0x264a11 = _0x292ba1.computeOrbitGroundCenter(_0x5a8256, _0x53493c, _0x2af8cb);
      _0x2048ae.interiorResult?.["setFocusedUnit"]?.(_0x470d00.selectedUnitIdx, { hideHighlight: !1 }), _0x2048ae.mapOrbitPivot = _0x5a8256, _0x2048ae.map.jumpTo({ center: _0x264a11, zoom: _0x8ca764, pitch: _0x2af8cb, bearing: _0x53493c, padding: { top: 0, right: 0, bottom: 0, left: 0 } }), _0x2048ae.map.triggerRepaint(), await new Promise((_0x1e1e3d) => {
        const _0x19a463 = _0x4b46cf;
        let _0x55d3a6 = !1, _0x1e3893 = () => {
          _0x55d3a6 || (_0x55d3a6 = !0, _0x1e1e3d());
        };
        _0x2048ae.map.once("idle", _0x1e3893), setTimeout(_0x1e3893, 480);
      }), _0x2048ae.map.triggerRepaint(), await new Promise((_0x42513d) => requestAnimationFrame(() => requestAnimationFrame(_0x42513d)));
      let _0x45fc45 = _0x2048ae.map.getCanvas();
      if (_0x45fc45 && _0x45fc45.width > 0 && _0x45fc45.height > 0) {
        let _0x43fb07 = document.createElement("canvas");
        return _0x43fb07.width = _0x45fc45.width, _0x43fb07.height = _0x45fc45.height, _0x43fb07.getContext("2d").drawImage(_0x45fc45, 0, 0), _0x43fb07;
      }
    } catch (_0x139204) {
      console.warn("[Qtopia Wide3D Snap]", _0x139204);
    } finally {
      _0x2048ae.mapOrbitPivot = _0x45580b, _0x2048ae.interiorResult?.["setFocusedUnit"]?.(_0x470d00.selectedUnitIdx, { hideHighlight: _0x2647b9 }), _0x2048ae.map.jumpTo({ center: _0x167e22, zoom: _0x3d0e69, pitch: _0x3cc013, bearing: _0x19c375, padding: _0xb03be }), _0x2048ae.map.triggerRepaint();
    }
    return _0x4e2f4e();
  }
  function _0x54d527() {
    const _0x5dbbcb = _0x5789a0;
    let _0xea9bbb = _0x470d00.quality;
    return _0x470d00.portraitMode ? _0xea9bbb === "4k" ? { w: 2160, h: 3840, br: 18e6 } : _0xea9bbb === "2k" ? { w: 1440, h: 2560, br: 12e6 } : { w: 1080, h: 1920, br: 8e6 } : _0xea9bbb === "4k" ? { w: 3840, h: 2160, br: 2e7 } : _0xea9bbb === "2k" ? { w: 2560, h: 1440, br: 12e6 } : { w: 1920, h: 1080, br: 8e6 };
  }
  function _0x4e2f4e() {
    const _0xf508cb = _0x5789a0;
    return _0x2048ae.mode === "overview" && _0x2048ae.activeView?.type === "pano360" && _0x2048ae.panoRenderer ? _0x2048ae.panoRenderer.domElement : _0x2048ae.map?.getCanvas?.() || null;
  }
  function _0x41491f(_0x2d0907, _0x4be038, _0x2fdaf6, _0x57b754, _0x96381, _0x3e97c2) {
    const _0x5cd648 = _0x5789a0;
    _0x2d0907.beginPath(), _0x2d0907.moveTo(_0x4be038 + _0x3e97c2, _0x2fdaf6), _0x2d0907.arcTo(_0x4be038 + _0x57b754, _0x2fdaf6, _0x4be038 + _0x57b754, _0x2fdaf6 + _0x96381, _0x3e97c2), _0x2d0907.arcTo(_0x4be038 + _0x57b754, _0x2fdaf6 + _0x96381, _0x4be038, _0x2fdaf6 + _0x96381, _0x3e97c2), _0x2d0907.arcTo(_0x4be038, _0x2fdaf6 + _0x96381, _0x4be038, _0x2fdaf6, _0x3e97c2), _0x2d0907.arcTo(_0x4be038, _0x2fdaf6, _0x4be038 + _0x57b754, _0x2fdaf6, _0x3e97c2), _0x2d0907.closePath();
  }
  function _0xe7735a(_0x10ab33, _0x2b1b61, _0xf24b4d, _0x52a992 = !1, _0x3663ec = null, _0x2070bb = null) {
    const _0x262ad4 = _0x5789a0;
    _0x10ab33.fillStyle = "#070b14", _0x10ab33.fillRect(0, 0, _0x2b1b61, _0xf24b4d);
    let _0x42ae53 = _0x3663ec || _0x4e2f4e();
    if (_0x42ae53 && _0x42ae53.width > 0 && _0x42ae53.height > 0) {
      let _0x2645e9 = _0x42ae53.width, _0x1d89a7 = _0x42ae53.height, _0xf8e46e = _0x2b1b61 / _0xf24b4d, _0x10bcc5 = _0x2645e9 / _0x1d89a7, _0x1e7561 = 0, _0x1e7848 = 0, _0x2bb23e = _0x2645e9, _0x41d6f2 = _0x1d89a7;
      _0x10bcc5 > _0xf8e46e ? (_0x2bb23e = _0x1d89a7 * _0xf8e46e, _0x1e7561 = (_0x2645e9 - _0x2bb23e) * 0.5) : (_0x41d6f2 = _0x2645e9 / _0xf8e46e, _0x1e7848 = (_0x1d89a7 - _0x41d6f2) * 0.5), _0x10ab33.drawImage(_0x42ae53, _0x1e7561, _0x1e7848, _0x2bb23e, _0x41d6f2, 0, 0, _0x2b1b61, _0xf24b4d);
    }
    let _0x15d54e = _0x2b1b61 / (_0x470d00.portraitMode ? 1080 : 1920), _0x3d4647 = Math.round(32 * _0x15d54e);
    _0x10ab33.save();
    let _0x52e880 = Math.round(62 * _0x15d54e), _0x487fff = _0x10ab33.createLinearGradient(0, 0, 0, _0x52e880 * 1.9);
    _0x487fff.addColorStop(0, "rgba(7,11,20,0.78)"), _0x487fff.addColorStop(1, "rgba(7,11,20,0)"), _0x10ab33.fillStyle = _0x487fff, _0x10ab33.fillRect(0, 0, _0x2b1b61, _0x52e880 * 1.9), _0x10ab33.font = "800 ".concat(Math.round(22 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "#f8fafc", _0x10ab33.fillText(String(_0x2048ae.data?.name || "QTOPIA PHƯỚC HẢI 3D").toUpperCase(), _0x3d4647, _0x3d4647 + Math.round(22 * _0x15d54e)), _0x10ab33.font = "600 ".concat(Math.round(14 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "#e5c17b";
    let _0x1d90a3 = _0x470d00.selectedUnitIdx >= 0 ? "Sa bàn 3D & Layout căn hộ · ".concat(_0x2048ae.data?.towers?.[_0x2048ae.activeTowerIdx]?.shortName || "", " · ").concat(_0x292ba1.getFloorDisplayName(_0x2048ae.data?.towers?.[_0x2048ae.activeTowerIdx], _0x2048ae.activeFloorNum)) : "Sa bàn 3D & Trải nghiệm vị trí thực tế 360°";
    if (_0x10ab33.fillText(_0x1d90a3, _0x3d4647, _0x3d4647 + Math.round(45 * _0x15d54e)), _0x10ab33.restore(), !_0x470d00.isCleanMode) _0x10ab33.save(), _0x10ab33.font = "700 ".concat(Math.round(22 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "rgba(255,255,255,0.22)", _0x10ab33.shadowColor = "rgba(0,0,0,0.45)", _0x10ab33.shadowBlur = Math.round(8 * _0x15d54e), _0x10ab33.textAlign = "center", _0x10ab33.fillText("© Qtopia Phước Hải 3D", _0x2b1b61 * 0.25, _0xf24b4d * 0.5), _0x10ab33.restore();
    else {
      let _0x428c84 = _0x3c2168();
      _0x428c84.name && (_0x10ab33.save(), _0x10ab33.font = "700 ".concat(Math.round(20 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "rgba(255,255,255,0.20)", _0x10ab33.shadowColor = "rgba(0,0,0,0.40)", _0x10ab33.shadowBlur = Math.round(6 * _0x15d54e), _0x10ab33.textAlign = "center", _0x10ab33.fillText(_0x428c84.name, _0x2b1b61 * 0.25, _0xf24b4d * 0.5), _0x10ab33.restore());
    }
    if (_0x470d00.selectedUnitIdx >= 0) {
      let _0x334a9a = _0x28c18d(_0x470d00.selectedUnitIdx);
      if (_0x334a9a) {
        _0x10ab33.save();
        let _0x31181a = _0x470d00.portraitMode ? _0x2b1b61 - _0x3d4647 * 2 : Math.round(470 * _0x15d54e), _0x20efec = Math.round((_0x334a9a.note ? 236 : 206) * _0x15d54e), _0x2e351b = _0x3d4647, _0xaea2cd = _0xf24b4d - _0x20efec - _0x3d4647;
        _0x41491f(_0x10ab33, _0x2e351b, _0xaea2cd, _0x31181a, _0x20efec, Math.round(18 * _0x15d54e)), _0x10ab33.fillStyle = "rgba(11, 16, 28, 0.86)", _0x10ab33.fill(), _0x10ab33.lineWidth = Math.max(1.5, 2 * _0x15d54e), _0x10ab33.strokeStyle = "rgba(229, 193, 123, 0.52)", _0x10ab33.stroke();
        let _0x3fc2d6 = _0x2e351b + Math.round(22 * _0x15d54e), _0x31a4fa = _0xaea2cd + Math.round(36 * _0x15d54e);
        _0x10ab33.font = "800 ".concat(Math.round(28 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "#ffffff", _0x10ab33.fillText("CĂN ".concat(_0x334a9a.dispCode), _0x3fc2d6, _0x31a4fa);
        let _0x36010b = so(_0x334a9a.status);
        _0x10ab33.font = "700 ".concat(Math.round(14 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif');
        let _0x1f4112 = _0x10ab33.measureText(_0x36010b.text).width + Math.round(22 * _0x15d54e);
        _0x41491f(_0x10ab33, _0x2e351b + _0x31181a - _0x1f4112 - Math.round(20 * _0x15d54e), _0xaea2cd + Math.round(14 * _0x15d54e), _0x1f4112, Math.round(28 * _0x15d54e), Math.round(14 * _0x15d54e)), _0x10ab33.fillStyle = _0x36010b.color + "33", _0x10ab33.fill(), _0x10ab33.strokeStyle = _0x36010b.color, _0x10ab33.lineWidth = Math.max(1, 1.2 * _0x15d54e), _0x10ab33.stroke(), _0x10ab33.fillStyle = "#ffffff", _0x10ab33.fillText(_0x36010b.text, _0x2e351b + _0x31181a - _0x1f4112 - Math.round(9 * _0x15d54e), _0xaea2cd + Math.round(33 * _0x15d54e)), _0x31a4fa += Math.round(28 * _0x15d54e), _0x10ab33.font = "600 ".concat(Math.round(16 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "#cbd5e1", _0x10ab33.fillText("".concat(_0x334a9a.type, " · ").concat(_0x334a9a.nfa, " · ").concat(_0x334a9a.beds === "Studio" ? "Studio" : _0x334a9a.beds + "PN", " ").concat(_0x334a9a.baths, "WC"), _0x3fc2d6, _0x31a4fa), _0x31a4fa += Math.round(26 * _0x15d54e), _0x10ab33.fillStyle = "#94a3b8", _0x10ab33.font = "500 ".concat(Math.round(15 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillText("Ban công: ".concat(_0x334a9a.balcDir, " · Cửa: ").concat(_0x334a9a.doorDir, " · ").concat(_0x334a9a.floorDisp), _0x3fc2d6, _0x31a4fa), _0x31a4fa += Math.round(25 * _0x15d54e), _0x10ab33.fillStyle = "#e2e8f0";
        let _0x2f5da1 = _0x334a9a.view.length > 52 ? _0x334a9a.view.slice(0, 51) + "…" : _0x334a9a.view;
        if (_0x10ab33.fillText("View: ".concat(_0x2f5da1), _0x3fc2d6, _0x31a4fa), _0x31a4fa += Math.round(36 * _0x15d54e), _0x334a9a.priceFormatted) _0x10ab33.font = "800 ".concat(Math.round(26 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "#fbbf24", _0x10ab33.fillText("Giá: ".concat(_0x334a9a.priceFormatted), _0x3fc2d6, _0x31a4fa);
        else {
          _0x10ab33.font = "700 ".concat(Math.round(17 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "#e5c17b";
          let _0x474c27 = _0x470d00.isCleanMode ? _0x244a46() : _0x52a992 ? "Sa bàn 3D & bảng tính tham khảo · ".concat(_0x205ba6.hotlineDisplay || "Tham khảo 3D") : "Qtopia Phước Hải 3D · Tư vấn chuyên sâu";
          _0x10ab33.fillText(_0x474c27, _0x3fc2d6, _0x31a4fa);
        }
        _0x334a9a.note && (_0x31a4fa += Math.round(28 * _0x15d54e), _0x10ab33.font = "600 ".concat(Math.round(15 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "#6ee7b7", _0x10ab33.fillText("★ ".concat(_0x334a9a.note), _0x3fc2d6, _0x31a4fa)), _0x10ab33.restore();
      }
    }
    if (_0x2048ae.map) {
      _0x10ab33.save();
      let _0x1db869 = Math.round(38 * _0x15d54e), _0x399f89 = _0x2b1b61 - _0x3d4647 - _0x1db869, _0x3c616e = _0x470d00.portraitMode && _0x470d00.selectedUnitIdx >= 0 ? _0xf24b4d - Math.round(300 * _0x15d54e) - _0x1db869 : _0xf24b4d - _0x3d4647 - Math.round(26 * _0x15d54e) - _0x1db869, _0x4a2edb = typeof _0x2070bb == "number" ? _0x2070bb : _0x2048ae.map.getBearing(), _0x466524 = (_0x4a2edb % 360 + 360) % 360;
      _0x10ab33.beginPath(), _0x10ab33.arc(_0x399f89, _0x3c616e, _0x1db869, 0, Math.PI * 2), _0x10ab33.fillStyle = "rgba(11,16,28,0.82)", _0x10ab33.fill(), _0x10ab33.lineWidth = Math.max(1.5, 2 * _0x15d54e), _0x10ab33.strokeStyle = "rgba(229,193,123,0.55)", _0x10ab33.stroke(), _0x10ab33.translate(_0x399f89, _0x3c616e), _0x10ab33.rotate(-_0x4a2edb * Math.PI / 180), _0x10ab33.beginPath(), _0x10ab33.moveTo(0, -_0x1db869 * 0.68), _0x10ab33.lineTo(-_0x1db869 * 0.16, 0), _0x10ab33.lineTo(_0x1db869 * 0.16, 0), _0x10ab33.closePath(), _0x10ab33.fillStyle = "#ef4444", _0x10ab33.fill(), _0x10ab33.beginPath(), _0x10ab33.moveTo(0, _0x1db869 * 0.68), _0x10ab33.lineTo(-_0x1db869 * 0.16, 0), _0x10ab33.lineTo(_0x1db869 * 0.16, 0), _0x10ab33.closePath(), _0x10ab33.fillStyle = "#cbd5e1", _0x10ab33.fill(), _0x10ab33.restore(), _0x10ab33.save(), _0x10ab33.font = "700 ".concat(Math.round(14 * _0x15d54e), 'px "Be Vietnam Pro", system-ui, sans-serif'), _0x10ab33.fillStyle = "#f8fafc", _0x10ab33.textAlign = "center", _0x10ab33.fillText("Nhìn về ".concat(ge(_0x466524)), _0x399f89, _0x3c616e + _0x1db869 + Math.round(22 * _0x15d54e)), _0x10ab33.restore();
    }
  }
  async function _0x35a8e1(_0x31518e = null) {
    const _0x587115 = _0x5789a0;
    let _0x253634 = _0x470d00.selectedUnitIdx >= 0 ? _0x28c18d(_0x470d00.selectedUnitIdx) : null, { w: _0x3fd75a, h: _0x303dac } = _0x54d527(), _0x20bca2 = _0x31518e || null, _0x15659e = null;
    !_0x20bca2 && _0x253634 && _0x2048ae.mode === "floor" ? (_0x47fa34("Đang chụp góc 3D rộng & cao toàn cảnh của căn…"), _0x20bca2 = await _0x3fbe9e(_0x253634), _0x15659e = _0x253634.balcDeg) : _0x31518e && _0x253634 ? _0x15659e = _0x253634.balcDeg : _0x2048ae.map?.triggerRepaint();
    let _0x155ac2 = document.createElement("canvas");
    _0x155ac2.width = _0x3fd75a, _0x155ac2.height = _0x303dac;
    let _0xa8955e = _0x155ac2.getContext("2d");
    _0xe7735a(_0xa8955e, _0x3fd75a, _0x303dac, !0, _0x20bca2, _0x15659e);
    let _0x18fe58 = en(), _0x497be6 = "".concat(_0x7599f6, "_").concat(_0x253634 ? _0x253634.dispCode.replace(/[^\w.-]/g, "") : "3D", "_").concat(_0x470d00.quality.toUpperCase(), ".").concat(_0x18fe58 ? "jpg" : "png");
    _0x2e6d5a(_0x155ac2, _0x497be6, { mime: _0x18fe58 ? "image/jpeg" : "image/png", quality: 0.94, title: "Ảnh 3D ".concat(_0x253634 ? "căn " + _0x253634.dispCode : _0x2048ae.data?.name || "Dự án"), toastMsg: "Đã chụp & tải ảnh 3D góc rộng ".concat(_0x470d00.quality.toUpperCase(), " (").concat(_0x3fd75a, "×").concat(_0x303dac, ")!") });
  }
  function _0x2b91ac() {
    const _0x4f270c = _0x5789a0;
    if (_0x470d00.isRecording) return;
    if (typeof MediaRecorder > "u") {
      _0x47fa34("Trình duyệt hiện tại chưa hỗ trợ MediaRecorder.");
      return;
    }
    let _0x261c38 = _0x54d527(), _0x29bdc8 = window.innerWidth <= 900, _0x28c4f7 = _0x29bdc8 ? Math.min(_0x261c38.w, _0x470d00.portraitMode ? 1080 : 1920) : _0x261c38.w, _0x457a95 = _0x29bdc8 ? Math.min(_0x261c38.h, _0x470d00.portraitMode ? 1920 : 1080) : _0x261c38.h;
    _0x470d00.recCanvas || (_0x470d00.recCanvas = document.createElement("canvas"), _0x470d00.recCtx = _0x470d00.recCanvas.getContext("2d")), _0x470d00.recCanvas.width = _0x28c4f7, _0x470d00.recCanvas.height = _0x457a95;
    let _0x953634 = ["video/mp4;codecs=avc1.42E01E", "video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"], _0x5d0b6d = "";
    for (let _0x216981 of _0x953634) if (MediaRecorder.isTypeSupported(_0x216981)) {
      _0x5d0b6d = _0x216981;
      break;
    }
    _0x470d00.recordedMime = _0x5d0b6d || "video/webm";
    let _0x4a1d87 = _0x470d00.recCanvas.captureStream(30);
    _0x470d00.recChunks = [];
    let _0x9f6a20 = { videoBitsPerSecond: _0x261c38.br };
    _0x5d0b6d && (_0x9f6a20.mimeType = _0x5d0b6d);
    let _0x16646f;
    try {
      _0x16646f = new MediaRecorder(_0x4a1d87, _0x9f6a20);
    } catch {
      _0x16646f = new MediaRecorder(_0x4a1d87);
    }
    _0x470d00.mediaRecorder = _0x16646f, _0x16646f.ondataavailable = (_0x5e528a) => {
      const _0xd45f07 = _0x4f270c;
      _0x5e528a.data && _0x5e528a.data.size > 0 && _0x470d00.recChunks.push(_0x5e528a.data);
    }, _0x16646f.onstop = () => {
      const _0x5d9dc9 = _0x4f270c;
      _0x470d00.recordedUrl && URL.revokeObjectURL(_0x470d00.recordedUrl);
      let _0x3129a0 = new Blob(_0x470d00.recChunks, { type: _0x470d00.recordedMime });
      _0x470d00.recordedUrl = URL.createObjectURL(_0x3129a0), _0x470d00.el.recBar.querySelector("#qt3d-rec-play").disabled = !1, _0x470d00.el.recBar.querySelector("#qt3d-rec-export").disabled = !1;
      let _0x57e610 = (_0x3129a0.size / (1024 * 1024)).toFixed(1);
      _0x47fa34("Đã ghi xong video (".concat(_0x57e610, " MB) — bấm Xem lại hoặc Xuất video!"));
    }, _0x470d00.isRecording = !0, _0x470d00.recStartMs = performance.now(), _0x16646f.start(250), _0x470d00.el.recBar.classList.add("is-recording"), _0x470d00.el.recBar.querySelector("#qt3d-rec-lbl").textContent = "Dừng ghi", _0x470d00.el.recBar.querySelector("#qt3d-rec-play").disabled = !0, _0x470d00.el.recBar.querySelector("#qt3d-rec-export").disabled = !0;
    let _0x2dd04c = () => {
      const _0x5999fb = _0x4f270c;
      if (!_0x470d00.isRecording) return;
      _0xe7735a(_0x470d00.recCtx, _0x28c4f7, _0x457a95, !1);
      let _0x286305 = Math.floor((performance.now() - _0x470d00.recStartMs) / 1e3), _0x16d6b4 = Math.floor(_0x286305 / 60), _0xc9ca4c = String(_0x286305 % 60).padStart(2, "0");
      _0x470d00.el.recBar.querySelector("#qt3d-rec-time").textContent = "".concat(_0x16d6b4, ":").concat(_0xc9ca4c), _0x470d00.recRafId = requestAnimationFrame(_0x2dd04c);
    };
    _0x470d00.recRafId = requestAnimationFrame(_0x2dd04c), _0x47fa34("Đang ghi hình ".concat(_0x470d00.quality.toUpperCase(), " (").concat(_0x28c4f7, "×").concat(_0x457a95, ")…"));
  }
  function _0x31c831() {
    const _0x1a8869 = _0x5789a0;
    if (_0x470d00.isRecording) {
      _0x470d00.isRecording = !1, cancelAnimationFrame(_0x470d00.recRafId), _0x470d00.el.recBar.classList.remove("is-recording"), _0x470d00.el.recBar.querySelector("#qt3d-rec-lbl").textContent = "Ghi hình";
      try {
        _0x470d00.mediaRecorder?.stop();
      } catch {
      }
    }
  }
  function _0x493749() {
    const _0x3428bd = _0x5789a0;
    if (!_0x470d00.recordedUrl) return;
    _0x470d00.el.modal.classList.remove("is-wide"), _0x470d00.el.modal.querySelector("#qt3d-sm-title").textContent = "Xem lại video 3D vừa ghi";
    let _0x255784 = _0x470d00.el.modal.querySelector("#qt3d-sm-body");
    _0x255784.innerHTML = `
      <video class="qt3d-sm-video" src="`.concat(_0x470d00.recordedUrl, `" controls autoplay playsinline></video>
      <div class="qt3d-sm-foot">
        <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-pv-dl">⬇ Tải video về máy</button>
        <button type="button" class="qt3d-ud-btn" id="qt3d-pv-close">Đóng</button>
      </div>
    `), _0x470d00.el.modal.classList.add("is-open"), _0x255784.querySelector("#qt3d-pv-dl").onclick = _0x1a42e0, _0x255784.querySelector("#qt3d-pv-close").onclick = () => _0x470d00.el.modal.classList.remove("is-open");
  }
  function _0x1a42e0() {
    const _0x5c8743 = _0x5789a0;
    if (!_0x470d00.recordedUrl) return;
    let _0x3661e3 = _0x470d00.recordedMime.includes("mp4") ? "mp4" : "webm", _0x4b2dbb = _0x470d00.selectedUnitIdx >= 0 ? _0x28c18d(_0x470d00.selectedUnitIdx) : null, _0x482cb1 = "".concat(_0x7599f6, "_").concat(_0x4b2dbb ? _0x4b2dbb.dispCode.replace(/[^\w.-]/g, "") : "3D", "_").concat(_0x470d00.portraitMode ? "9x16" : "16x9", "_").concat(_0x470d00.quality.toUpperCase(), ".").concat(_0x3661e3), _0x2c5375 = document.createElement("a");
    _0x2c5375.href = _0x470d00.recordedUrl, _0x2c5375.download = _0x482cb1, document.body.appendChild(_0x2c5375), _0x2c5375.click(), _0x2c5375.remove(), _0x47fa34("Đang tải file ".concat(_0x482cb1, "!"));
  }
  function _0x2db95() {
    const _0xc3a33 = _0x5789a0;
    let _0x1af917 = _0x470d00.el.topBar, _0x13a6e6 = _0x470d00.el.recBar, _0x30bfdf = _0x470d00.el.drawer, _0x561fd8 = _0x1af917.querySelector("#qt3d-st-menu-btn"), _0x243026 = _0x1af917.querySelector("#qt3d-st-menu"), _0x12d17e = () => {
      const _0x318f68 = _0xc3a33;
      _0x243026?.classList.remove("is-open"), _0x561fd8?.classList.remove("is-active");
    };
    _0x561fd8.onclick = (_0x229a93) => {
      const _0x1bb4f4 = _0xc3a33;
      _0x229a93.stopPropagation();
      let _0x113997 = _0x243026.classList.toggle("is-open");
      _0x561fd8.classList.toggle("is-active", _0x113997);
    }, document.addEventListener("click", (_0x3d41dd) => {
      const _0x238552 = _0xc3a33;
      _0x243026?.classList.contains("is-open") && !_0x1af917.contains(_0x3d41dd.target) && _0x12d17e();
    });
    let _0xa277b = ao({ SLUG: _0x7599f6, CFG: _0x205ba6, ASSETS_BASE: _0x2e74d5, state: _0x2048ae, dom: _0x531536, bridge: _0x292ba1, studio: _0x470d00, showToast: _0x47fa34, saveCanvasToDevice: _0x2e6d5a, openInventoryDrawer: _0x7b436e, jumpToInventoryUnit: _0x1543cd, syncInventory: _0x20265b, getBrandFooter: _0x244a46, getSaleProfile: _0x3c2168 });
    _0xa277b.mount(), _0x470d00.salekit = _0xa277b;
    let _0x26ea75 = (_0x4f0e94) => {
      const _0x2f24bc = _0xc3a33;
      let _0x1f5de5 = document.getElementById("qt3d-sidebar");
      window.innerWidth <= 900 ? _0x1f5de5 && _0x1f5de5.classList.toggle("is-open", !_0x4f0e94) : (document.body.classList.toggle("qt3d-sb-hidden", !!_0x4f0e94), _0x2048ae.map && _0x2048ae.map.easeTo({ padding: _0x292ba1.getMapPadding(), duration: 320 }));
    };
    _0x470d00.el.sbHideBtn?.addEventListener("click", () => _0x26ea75(!0)), _0x470d00.el.sbShowBtn?.addEventListener("click", () => _0x26ea75(!1));
    let _0x2bfb92 = () => {
      const _0x335833 = _0xc3a33;
      if (!_0x470d00.isCleanMode) return;
      let _0x25c2e1 = _0x3c2168();
      _0x470d00.el.cleanProfBtn && (_0x470d00.el.cleanProfBtn.innerHTML = _0x25c2e1.name ? "<span>👤 ".concat(ft(_0x25c2e1.name.slice(0, 14)), "</span>") : "<span>👤 Tên &amp; SĐT</span>");
      let _0x253d68 = _0x30bfdf.querySelector("#qt3d-ud-zalo"), _0x45bdc1 = _0x30bfdf.querySelector(".qt3d-ud-callbtn"), _0x31a810 = (_0x25c2e1.phone || "").replace(/[^\d]/g, "");
      _0x253d68 && (_0x31a810.length >= 9 ? (_0x253d68.href = "#share-".concat(_0x31a810), _0x253d68.style.display = "") : _0x253d68.style.display = "none"), _0x45bdc1 && (_0x31a810.length >= 9 ? (_0x45bdc1.href = "tel:".concat(_0x31a810), _0x45bdc1.textContent = "☎ ".concat(_0x25c2e1.phone), _0x45bdc1.style.display = "") : _0x45bdc1.style.display = "none");
    }, _0x15f0ae = () => {
      const _0x5a4652 = _0xc3a33;
      let _0x1f63c9 = _0x3c2168();
      _0x470d00.el.modal.classList.remove("is-wide"), _0x470d00.el.modal.querySelector("#qt3d-sm-title").textContent = "Thông tin Tư vấn viên (In lên Thẻ báo giá & PTG)";
      let _0x2d7b25 = _0x470d00.el.modal.querySelector("#qt3d-sm-body");
      _0x2d7b25.innerHTML = `
        <p class="qt3d-sm-desc" style="color:#334155;font-weight:600;">Nhập <b>Tên &amp; SĐT/Zalo của riêng bạn</b> (chỉ lưu trên thiết bị của bạn) để tự động in ở chân Thẻ báo giá 16:9, Phiếu Tính Giá &amp; tin nhắn Zalo gửi khách. Để trống nếu muốn ảnh sạch hoàn toàn không SĐT.</p>
        <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px;">
          <label class="qt3d-ptg-f">Tên tư vấn viên
            <input type="text" id="qt3d-cp-name" placeholder="VD: Minh Anh / Em Nam BĐS" value="`.concat(ft(_0x1f63c9.name), `" />
          </label>
          <label class="qt3d-ptg-f">Số điện thoại / Zalo
            <input type="tel" id="qt3d-cp-phone" placeholder="VD: 0909 123 456" value="`).concat(ft(_0x1f63c9.phone), `" />
          </label>
          <div class="qt3d-sm-foot">
            <button type="button" class="qt3d-ud-btn is-gold" id="qt3d-cp-save">💾 Lưu thông tin của tôi</button>
            <button type="button" class="qt3d-ud-btn" id="qt3d-cp-clear">🗑 Để trống (0% SĐT)</button>
          </div>
        </div>
      `), _0x470d00.el.modal.classList.add("is-open"), _0x2d7b25.querySelector("#qt3d-cp-save").onclick = () => {
        const _0x22bd48 = _0x5a4652;
        _0x141774(_0x2d7b25.querySelector("#qt3d-cp-name").value, _0x2d7b25.querySelector("#qt3d-cp-phone").value), _0x2bfb92(), _0x470d00.el.modal.classList.remove("is-open"), _0x47fa34("Đã lưu Tên & SĐT của bạn để in lên Thẻ báo giá & PTG!");
      }, _0x2d7b25.querySelector("#qt3d-cp-clear").onclick = () => {
        const _0x521bf1 = _0x5a4652;
        _0x141774("", ""), _0x2bfb92(), _0x470d00.el.modal.classList.remove("is-open"), _0x47fa34("Đã xóa — thẻ báo giá sẽ sạch 100% không gắn SĐT!");
      };
    };
    if (_0x470d00.isCleanMode) {
      _0x30bfdf.querySelectorAll("#qt3d-ud-more-panel, #qt3d-ud-lead-btn, #qt3d-ud-leadform, #qt3d-ud-edit").forEach((_0x118a8a) => _0x118a8a.remove()), _0x470d00.el.invDrawer?.querySelectorAll('#qt3d-inv-cfgbtn, #qt3d-inv-cfg, #qt3d-inv-tabs button[data-src="excl"]').forEach((_0x51abf5) => _0x51abf5.remove());
      let _0x40f9d = _0x30bfdf.querySelector("#qt3d-ud-more-btn");
      _0x40f9d && (_0x40f9d.textContent = "👤 Tên & SĐT", _0x40f9d.title = "Tùy chỉnh Tên & SĐT của bạn in lên Thẻ báo giá & PTG"), _0x2bfb92(), _0x470d00.el.cleanProjBtn?.addEventListener("click", (_0x401d41) => {
        const _0x3fe756 = _0xc3a33;
        _0x401d41.stopPropagation(), _0x470d00.el.cleanProjMenu?.classList.toggle("is-open");
      }), document.addEventListener("click", (_0x3ceca6) => {
        const _0x5e90a3 = _0xc3a33;
        _0x470d00.el.cleanProjMenu?.classList.contains("is-open") && !_0x3ceca6.target.closest(".qt3d-clean-projwrap") && _0x470d00.el.cleanProjMenu.classList.remove("is-open");
      }), _0x470d00.el.cleanProfBtn?.addEventListener("click", _0x15f0ae);
    } else {
      let _0x2d3c84 = _0x1af917.querySelector("#qt3d-st-cleanlink");
      _0x2d3c84 && (_0x2d3c84.onclick = async () => {
        const _0x1780eb = _0xc3a33;
        let _0x2c820e = "".concat(window.location.origin, "/360/").concat(_0x7599f6, "/?clean=1");
        _0x12d17e();
        try {
          await navigator.clipboard.writeText(_0x2c820e), _0x47fa34("Đã copy Link Bản Sạch 4 dự án (không SĐT) để share cho Sale!");
        } catch {
          window.prompt("Copy Link Bản Sạch 4 dự án gửi nhóm Sale:", _0x2c820e);
        }
      });
    }
    _0x1af917.querySelector("#qt3d-st-salekit").onclick = () => {
      const _0x37e2ad = _0xc3a33;
      _0x12d17e(), _0x7b436e(!1), _0xa277b.open();
    }, _0x1af917.querySelector("#qt3d-st-inv").onclick = () => {
      const _0x6cf8b = _0xc3a33;
      _0x12d17e(), _0xa277b.close(), _0x7b436e();
    }, _0x1af917.querySelector("#qt3d-st-portrait").onclick = () => {
      const _0x108d56 = _0xc3a33;
      _0x470d00.portraitMode = !_0x470d00.portraitMode, _0x1af917.querySelector("#qt3d-st-portrait").classList.toggle("is-active", _0x470d00.portraitMode), _0x470d00.el.matte.classList.toggle("is-active", _0x470d00.portraitMode), document.body.classList.toggle("qt3d-portrait-on", _0x470d00.portraitMode), _0x12d17e(), _0x47fa34(_0x470d00.portraitMode ? "Đã bật khung dọc 9:16 (TikTok / Zalo)" : "Đã về khung ngang 16:9");
    }, _0x1af917.querySelector("#qt3d-st-cinema").onclick = () => {
      const _0x500069 = _0xc3a33;
      _0x470d00.cinematicMode = !_0x470d00.cinematicMode, _0x1af917.querySelector("#qt3d-st-cinema").classList.toggle("is-active", _0x470d00.cinematicMode), document.body.classList.toggle("qt3d-cinematic-on", _0x470d00.cinematicMode), _0x2048ae.cinematicDamp = _0x470d00.cinematicMode, _0x12d17e(), _0x47fa34(_0x470d00.cinematicMode ? "Chế độ Cinematic: Đã ẩn nút thừa & làm mượt chuyển động" : "Đã tắt Cinematic");
    }, _0x1af917.querySelector("#qt3d-st-snap").onclick = () => {
      _0x12d17e(), _0x35a8e1();
    };
    let _0x34c106 = ["hd", "2k", "4k"], _0x215ceb = { hd: "Full HD", "2k": "2K", "4k": "4K" };
    _0x1af917.querySelector("#qt3d-st-qual").onclick = () => {
      const _0x4b366a = _0xc3a33;
      let _0x4ae683 = _0x34c106[(_0x34c106.indexOf(_0x470d00.quality) + 1) % _0x34c106.length];
      _0x470d00.quality = _0x4ae683, _0x1af917.querySelector("#qt3d-st-qual").innerHTML = '<span class="qt3d-st-mico">⚙️</span><span>Chất lượng ảnh/video: <b>'.concat(_0x215ceb[_0x4ae683], "</b></span>"), _0x47fa34("Chất lượng xuất ảnh & video: ".concat(_0x215ceb[_0x4ae683]));
    }, _0x1af917.querySelector("#qt3d-st-rec-open").onclick = () => {
      const _0x5102c4 = _0xc3a33;
      let _0x767c8c = _0x13a6e6.classList.toggle("is-open");
      _0x1af917.querySelector("#qt3d-st-rec-open").classList.toggle("is-active", _0x767c8c), _0x12d17e();
    }, _0x13a6e6.querySelector("#qt3d-rec-toggle").onclick = () => {
      const _0x102f10 = _0xc3a33;
      _0x470d00.isRecording ? _0x31c831() : _0x2b91ac();
    }, _0x13a6e6.querySelector("#qt3d-rec-play").onclick = _0x493749, _0x13a6e6.querySelector("#qt3d-rec-export").onclick = _0x1a42e0, _0x13a6e6.querySelector("#qt3d-rec-close").onclick = () => {
      const _0x41fbc7 = _0xc3a33;
      _0x470d00.isRecording && _0x31c831(), _0x13a6e6.classList.remove("is-open"), _0x1af917.querySelector("#qt3d-st-rec-open").classList.remove("is-active");
    }, _0x30bfdf.querySelector("#qt3d-ud-close").onclick = () => _0xc8451f(!0), _0x30bfdf.querySelector("#qt3d-ud-collapse").onclick = () => _0x27f097(!_0x470d00.drawerCollapsed), _0x30bfdf.querySelector("#qt3d-ud-grip").onclick = () => _0x27f097(!_0x470d00.drawerCollapsed), _0x30bfdf.querySelector("#qt3d-ud-mini-expand").onclick = () => _0x27f097(!1), _0x30bfdf.querySelector("#qt3d-ud-mini-share").onclick = () => _0x29bd4c({ initialTab: "quote" }), _0x30bfdf.querySelector("#qt3d-ud-mini-balc").onclick = () => {
      const _0x3eed3f = _0xc3a33;
      _0x47893c(_0x470d00.selectedUnitIdx), _0x292ba1.syncSelectedSightline?.(_0x470d00.balconyViewMode ? -1 : _0x470d00.selectedUnitIdx), window.innerWidth <= 900 && _0x27f097(!0);
    }, _0x30bfdf.querySelector("#qt3d-ud-prev").onclick = () => _0x1a7d21(-1), _0x30bfdf.querySelector("#qt3d-ud-next").onclick = () => _0x1a7d21(1);
    let _0x27e18e = 0, _0x3b7e10 = (_0x3459ea) => {
      const _0x2de1fe = _0xc3a33;
      _0x27e18e = _0x3459ea.touches?.[0]?.clientY || 0;
    }, _0xc8a50e = (_0x3dc735) => {
      const _0x5e0911 = _0xc3a33;
      let _0xe8107f = (_0x3dc735.changedTouches?.[0]?.clientY || 0) - _0x27e18e;
      _0xe8107f > 28 && !_0x470d00.drawerCollapsed ? _0x27f097(!0) : _0xe8107f < -28 && _0x470d00.drawerCollapsed && _0x27f097(!1);
    };
    [_0x30bfdf.querySelector("#qt3d-ud-grip"), _0x30bfdf.querySelector("#qt3d-ud-head")].forEach((_0x1d34ac) => {
      const _0x2c3fc9 = _0xc3a33;
      _0x1d34ac?.addEventListener("touchstart", _0x3b7e10, { passive: !0 }), _0x1d34ac?.addEventListener("touchend", _0xc8a50e, { passive: !0 });
    }), _0x30bfdf.querySelectorAll(".qt3d-ud-tab").forEach((_0x164a23) => {
      const _0x437a00 = _0xc3a33;
      _0x164a23.onclick = () => _0x5657a1(_0x164a23.dataset.tab);
    });
    let _0x441315 = _0x470d00.el.invDrawer;
    _0x441315 && (_0x441315.querySelector("#qt3d-inv-close").onclick = () => _0x7b436e(!1), _0x441315.querySelector("#qt3d-inv-sync").onclick = () => _0x20265b(!0), _0x441315.querySelector("#qt3d-inv-cfgbtn")?.addEventListener("click", () => {
      const _0x41b067 = _0xc3a33;
      let _0x21ac8d = _0x441315.querySelector("#qt3d-inv-cfg");
      _0x21ac8d && (_0x21ac8d.style.display = _0x21ac8d.style.display === "none" ? "flex" : "none");
    }), _0x441315.querySelector("#qt3d-inv-save-urls")?.addEventListener("click", () => {
      const _0x5136cf = _0xc3a33;
      Qn(_0x7599f6, { cdtUrl: _0x441315.querySelector("#qt3d-inv-cdt-url")?.value || "", exclUrl: _0x441315.querySelector("#qt3d-inv-excl-url")?.value || "" });
      let _0x4c5a1a = _0x441315.querySelector("#qt3d-inv-cfg");
      _0x4c5a1a && (_0x4c5a1a.style.display = "none"), _0x20265b(!0);
    }), _0x441315.querySelectorAll("#qt3d-inv-tabs button").forEach((_0x113ddf) => {
      const _0x46ad51 = _0xc3a33;
      _0x113ddf.onclick = () => {
        const _0x38450e = _0x46ad51;
        _0x470d00.invFilter.source = _0x113ddf.dataset.src, _0x441315.querySelectorAll("#qt3d-inv-tabs button").forEach((_0x181bf1) => _0x181bf1.classList.toggle("is-active", _0x181bf1 === _0x113ddf)), _0x1e48ac();
      };
    }), _0x441315.querySelector("#qt3d-inv-q").addEventListener("input", (_0x1db044) => {
      const _0x545fd5 = _0xc3a33;
      _0x470d00.invFilter.q = _0x1db044.target.value.trim(), _0x1e48ac();
    }), _0x441315.querySelector("#qt3d-inv-tower").addEventListener("change", (_0xa47906) => {
      const _0x1cfc55 = _0xc3a33;
      _0x470d00.invFilter.tower = _0xa47906.target.value, _0x1e48ac();
    }), _0x441315.querySelector("#qt3d-inv-type").addEventListener("change", (_0x1ce4d1) => {
      const _0x246f64 = _0xc3a33;
      _0x470d00.invFilter.type = _0x1ce4d1.target.value, _0x1e48ac();
    }), _0x441315.querySelector("#qt3d-inv-sort").addEventListener("change", (_0x27b828) => {
      const _0x2a81f6 = _0xc3a33;
      _0x470d00.invFilter.sort = _0x27b828.target.value, _0x1e48ac();
    }), _0x441315.querySelector("#qt3d-inv-avail").addEventListener("change", (_0xecc076) => {
      const _0x42da49 = _0xc3a33;
      _0x470d00.invFilter.onlyAvail = !!_0xecc076.target.checked, _0x1e48ac();
    })), _0x30bfdf.querySelector("#qt3d-ud-imgwrap").onclick = () => {
      const _0x130b00 = _0xc3a33;
      let _0x36ae04 = _0x30bfdf.querySelector("#qt3d-ud-img").src;
      _0x36ae04 && _0x531536.lightbox && _0x531536.lightboxImg && (_0x531536.lightboxImg.src = _0x36ae04, _0x531536.lightbox.classList.add("is-open"));
    }, _0x30bfdf.querySelector("#qt3d-ud-focus").onclick = () => {
      const _0x2657ec = _0xc3a33;
      _0x2048ae.interiorResult?.["setFocusedUnit"]?.(_0x470d00.selectedUnitIdx, { hideHighlight: !1 }), _0x24a994(_0x470d00.selectedUnitIdx, !0), _0x292ba1.syncSelectedSightline?.(_0x470d00.selectedUnitIdx), window.innerWidth <= 900 && _0x27f097(!0);
    }, _0x30bfdf.querySelector("#qt3d-ud-balcony").onclick = () => {
      const _0x4c0d77 = _0xc3a33;
      _0x47893c(_0x470d00.selectedUnitIdx), _0x292ba1.syncSelectedSightline?.(_0x470d00.balconyViewMode ? -1 : _0x470d00.selectedUnitIdx), window.innerWidth <= 900 && _0x27f097(!0);
      let _0x33a85c = _0x28c18d(_0x470d00.selectedUnitIdx);
      if (_0x33a85c) try {
        window.qtTrack?.("vr360_view_balcony", { unit_code: _0x33a85c.dispCode });
      } catch {
      }
    }, _0x30bfdf.querySelector("#qt3d-ud-zalo")?.addEventListener("click", () => {
      const _0x5b053d = _0xc3a33;
      if (_0x470d00.isCleanMode) return;
      let _0x3864c9 = _0x28c18d(_0x470d00.selectedUnitIdx);
      if (_0x3864c9) {
        let _0x18f588 = _0x2048ae.data?.name || "Qtopia Phước Hải";
        _0x20da00("Xin chào, gửi giúp anh/chị bảng giá & 3 lịch thanh toán căn ".concat(_0x3864c9.dispCode, " (").concat(_0x3864c9.type, " · ").concat(_0x3864c9.nfa, ") ").concat(_0x18f588, " nhé!"), "✓ Đã chép sẵn mã căn ".concat(_0x3864c9.dispCode, " — chỉ cần Dán (Paste) vào tin nhắn!"));
        try {
          window.qtTrack?.("vr360_click_zalo", { source: "unit_drawer", unit_code: _0x3864c9.dispCode });
        } catch {
        }
      }
    }), _0x470d00.el.floatCta && (_0x470d00.el.floatCta.querySelector("#qt3d-fcta-gift").onclick = () => _0x1384c8(), _0x470d00.el.floatCta.querySelector("#qt3d-fcta-zalo").addEventListener("click", () => {
      const _0x2c7731 = _0xc3a33;
      let _0x1b0749 = _0x2048ae.data?.name || "Qtopia Phước Hải";
      _0x20da00("Xin chào, anh/chị đang xem bản đồ 360° ".concat(_0x1b0749, ", gửi giúp anh/chị giỏ hàng và Top căn đẹp nhất hôm nay nhé!"), "✓ Đã chép sẵn tin nhắn ".concat(_0x1b0749, " — chỉ cần Dán vào Zalo!"));
      try {
        window.qtTrack?.("vr360_click_zalo", { source: "float_cta" });
      } catch {
      }
    })), _0x30bfdf.querySelector("#qt3d-ud-share").onclick = () => _0x29bd4c({ initialTab: "quote" });
    let _0xfd1a4c = _0x30bfdf.querySelector("#qt3d-ud-more-btn"), _0x32dc8b = _0x30bfdf.querySelector("#qt3d-ud-more-panel");
    _0xfd1a4c && (_0xfd1a4c.onclick = () => {
      const _0x12220e = _0xc3a33;
      if (_0x470d00.isCleanMode) {
        _0x15f0ae();
        return;
      }
      if (!_0x32dc8b) return;
      let _0x3ab414 = _0x32dc8b.style.display === "none";
      _0x32dc8b.style.display = _0x3ab414 ? "flex" : "none", _0xfd1a4c.classList.toggle("is-active", _0x3ab414);
    });
    let _0x32a16b = _0x30bfdf.querySelector("#qt3d-ud-editform"), _0x4979bd = _0x30bfdf.querySelector("#qt3d-ed-price"), _0x29322a = _0x30bfdf.querySelector("#qt3d-ed-price-preview");
    _0x4979bd.addEventListener("input", () => {
      const _0x3d161a = _0xc3a33;
      _0x29322a.textContent = vn(_0x4979bd.value) || "Để trống để ẩn giá";
    });
    let _0x432fd5 = _0x30bfdf.querySelector("#qt3d-ud-edit");
    _0x432fd5 && (_0x432fd5.onclick = () => {
      const _0x457164 = _0xc3a33;
      if (!_0x470d00.isSaleAdmin) return;
      let _0x1b4cd3 = _0x28c18d(_0x470d00.selectedUnitIdx);
      _0x1b4cd3 && (_0x470d00.editModeOpen = !_0x470d00.editModeOpen, _0x30bfdf.querySelector("#qt3d-ud-specs").style.display = _0x470d00.editModeOpen ? "none" : "", _0x32a16b.style.display = _0x470d00.editModeOpen ? "flex" : "none", _0x470d00.editModeOpen && (_0x30bfdf.querySelector("#qt3d-ed-status").value = _0x1b4cd3.status, _0x30bfdf.querySelector("#qt3d-ed-type").value = _0x1b4cd3.type, _0x30bfdf.querySelector("#qt3d-ed-nfa").value = _0x1b4cd3.nfa, _0x30bfdf.querySelector("#qt3d-ed-nsa").value = _0x1b4cd3.nsa, _0x30bfdf.querySelector("#qt3d-ed-beds").value = _0x1b4cd3.beds, _0x30bfdf.querySelector("#qt3d-ed-baths").value = _0x1b4cd3.baths, _0x4979bd.value = _0x1b4cd3.priceRaw, _0x29322a.textContent = vn(_0x1b4cd3.priceRaw) || "Để trống để ẩn giá", _0x30bfdf.querySelector("#qt3d-ed-view").value = _0x1b4cd3.view, _0x30bfdf.querySelector("#qt3d-ed-note").value = _0x1b4cd3.note));
    }), _0x30bfdf.querySelector("#qt3d-ed-cancel").onclick = () => {
      const _0x3f3a65 = _0xc3a33;
      _0x470d00.editModeOpen = !1, _0x30bfdf.querySelector("#qt3d-ud-specs").style.display = "", _0x32a16b.style.display = "none";
    }, _0x32a16b.onsubmit = (_0x36c345) => {
      const _0x2923f3 = _0xc3a33;
      if (_0x36c345.preventDefault(), !_0x470d00.isSaleAdmin) return;
      let _0x1060db = _0x28c18d(_0x470d00.selectedUnitIdx);
      if (!_0x1060db) return;
      let _0x1fd5af = { status: _0x30bfdf.querySelector("#qt3d-ed-status").value, type: _0x30bfdf.querySelector("#qt3d-ed-type").value.trim(), nfa: _0x30bfdf.querySelector("#qt3d-ed-nfa").value.trim(), nsa: _0x30bfdf.querySelector("#qt3d-ed-nsa").value.trim(), beds: _0x30bfdf.querySelector("#qt3d-ed-beds").value.trim(), baths: _0x30bfdf.querySelector("#qt3d-ed-baths").value.trim(), priceRaw: _0x4979bd.value.replace(/[^\d]/g, ""), view: _0x30bfdf.querySelector("#qt3d-ed-view").value.trim(), note: _0x30bfdf.querySelector("#qt3d-ed-note").value.trim() };
      _0x379ffd(_0x1060db.tower, _0x1060db.floorNum, _0x1060db.unit, _0x1fd5af), _0x478b83(_0x470d00.selectedUnitIdx, !1), _0x47fa34("Đã lưu thông tin & giá căn ".concat(_0x1060db.dispCode, "!"));
    };
    let _0x206f91 = _0x30bfdf.querySelector("#qt3d-ud-lead-btn"), _0x24184d = _0x30bfdf.querySelector("#qt3d-ud-leadform");
    _0x206f91 && _0x24184d && (_0x206f91.onclick = () => {
      const _0x834470 = _0xc3a33;
      _0x24184d.style.display = _0x24184d.style.display === "none" ? "flex" : "none";
    }, _0x24184d.onsubmit = async (_0x50aef4) => {
      const _0x2c69d2 = _0xc3a33;
      _0x50aef4.preventDefault();
      let _0x1d7d70 = _0x28c18d(_0x470d00.selectedUnitIdx);
      if (!_0x1d7d70) return;
      let _0x447ec5 = _0x30bfdf.querySelector("#qt3d-ud-lname").value.trim(), _0x494286 = _0x30bfdf.querySelector("#qt3d-ud-lphone").value.trim(), _0x75257e = _0x30bfdf.querySelector("#qt3d-ud-lmsg"), _0x4f0492 = _0x30bfdf.querySelector("#qt3d-ud-lsubmit");
      if (!_0x447ec5 || !_0x292ba1.isValidVnPhone(_0x494286)) {
        _0x75257e.style.color = "#f87171", _0x75257e.textContent = "Vui lòng nhập họ tên và SĐT Việt Nam hợp lệ (10 số).";
        return;
      }
      _0x4f0492.disabled = !0, _0x4f0492.textContent = "Đang gửi…";
      try {
        let { ok: _0x36bae1, json: _0x6535dc } = await _0x30a5e3(_0x447ec5, _0x494286, "[3D ".concat(_0x2048ae.data?.name, " - Căn ").concat(_0x1d7d70.dispCode, " (").concat(_0x1d7d70.type, ")]"));
        if (_0x36bae1) {
          _0x161dfa();
          try {
            window.qtTrack?.("generate_lead", { source: "unit_drawer_inline", unit_code: _0x1d7d70.dispCode });
          } catch {
          }
          _0x75257e.style.color = "#15803d", _0x75257e.textContent = "✓ Đã nhận yêu cầu căn ".concat(_0x1d7d70.dispCode, "! Hệ thống sẽ gửi bảng giá & 3 lịch TT qua Zalo ngay."), _0x24184d.reset();
        } else _0x75257e.style.color = "#fbbf24", _0x75257e.textContent = _0x6535dc.message || "Vui lòng gọi/Zalo trực tiếp ".concat(_0x205ba6.hotlineDisplay || "Tham khảo 3D", ".");
      } catch {
        _0x75257e.style.color = "#fbbf24", _0x75257e.textContent = "Vui lòng nhắn Zalo hoặc gọi ".concat(_0x205ba6.hotlineDisplay || "Tham khảo 3D", ".");
      } finally {
        _0x4f0492.disabled = !1, _0x4f0492.textContent = "Gửi yêu cầu báo giá";
      }
    }), _0x470d00.el.modal.querySelector("#qt3d-sm-close").onclick = () => _0x470d00.el.modal.classList.remove("is-open", "is-wide"), _0x470d00.el.modal.addEventListener("click", (_0x2c9f0b) => {
      const _0x189be1 = _0xc3a33;
      _0x2c9f0b.target === _0x470d00.el.modal && _0x470d00.el.modal.classList.remove("is-open", "is-wide");
    }), window.addEventListener("keydown", (_0x19d5b7) => {
      const _0x40729a = _0xc3a33;
      (_0x19d5b7.ctrlKey || _0x19d5b7.metaKey) && _0x19d5b7.shiftKey && _0x19d5b7.key.toLowerCase() === "e" && (_0x19d5b7.preventDefault(), _0x235f7f()), _0x19d5b7.key === "Escape" && (_0x470d00.el.modal.classList.contains("is-open") ? _0x470d00.el.modal.classList.remove("is-open") : _0x470d00.selectedUnitIdx >= 0 && _0xc8451f(!0));
    });
  }
  function _0x43bfac() {
    const _0x193cbd = _0x5789a0;
    let _0x4a31ae = new URLSearchParams(window.location.search);
    _0x4a31ae.get("sale") === "1" && !_0x470d00.isSaleAdmin && setTimeout(_0x235f7f, 900);
    let _0x55398c = _0x4a31ae.get("t"), _0x343dc9 = _0x4a31ae.get("f"), _0xb8cb5f = _0x4a31ae.get("u"), _0x2ec006 = _0x4a31ae.get("q");
    if (!_0x55398c || !_0x2048ae.data?.towers?.length) return !1;
    let _qtUrlT = _0x55398c.toLowerCase(), _0x4c3c3a = _0x2048ae.data.towers.findIndex((_0x4d2ce7) => String(_0x4d2ce7.id).toLowerCase() === _qtUrlT || /^a1-[12]$/.test(_qtUrlT) && String(_0x4d2ce7.id).toLowerCase() === "a1");
    if (_0x4c3c3a < 0 && /^\d+$/.test(_0x55398c)) {
      let _0x380e44 = Number(_0x55398c);
      _0x380e44 >= 0 && _0x380e44 < _0x2048ae.data.towers.length && (_0x4c3c3a = _0x380e44);
    }
    if (_0x4c3c3a < 0) return !1;
    let _0x4f03cf = _0x2048ae.data.towers[_0x4c3c3a], _0x265ee0 = _0x343dc9 ? Number(_0x343dc9) : _0x4f03cf.defaultFloor || 10;
    if (_0x2ec006 && _0xb8cb5f) {
      let _0x407327 = aa(_0x2ec006);
      if (_0x407327 && typeof _0x407327 == "object") {
        let _0x1f8662 = _0x4ac4a3(_0x4f03cf.id, _0x265ee0, _0xb8cb5f);
        _0x470d00.sharedOverrides[_0x1f8662] = _0x407327;
      }
    }
    if (_0x292ba1.enterFloorMode(_0x4c3c3a, _0x265ee0), _0xb8cb5f) {
      let _0x2a3bd7 = _0xb8cb5f.toLowerCase(), _0x5b5ce3 = (_0x5c4696 = 0) => {
        const _0x178545 = _0x193cbd;
        if (_0x2048ae.mapReady && _0x2048ae.floorUnitItems.length) {
          let _0x498d03 = _0x2048ae.floorUnitItems.find((_0x25f90a) => {
            const _0x3785af = _0x178545;
            let _0x5a7e12 = String(_0x25f90a.unit.unitCode || "").toLowerCase(), _0x21638f = String(_0x25f90a.unit.code || "").toLowerCase(), _0x13bd08 = String(_0x292ba1.formatDisplayUnitCode(_0x4f03cf, _0x265ee0, _0x25f90a.unit) || "").toLowerCase();
            return /^a1-[12]$/.test(_qtUrlT) && !/^a1-[12]/i.test(_0x2a3bd7) ? _0x5a7e12 === _qtUrlT + "." + _0x2a3bd7.padStart(2, "0") : _0x5a7e12 === _0x2a3bd7 || _0x21638f === _0x2a3bd7 || _0x13bd08 === _0x2a3bd7;
          });
          if (_0x498d03) {
            setTimeout(() => _0x478b83(_0x498d03.idx, !0), 650);
            return;
          }
        }
        _0x5c4696 < 60 && setTimeout(() => _0x5b5ce3(_0x5c4696 + 1), 250);
      };
      _0x5b5ce3();
    }
    return !0;
  }
  return _0x3d31c3(), { studio: _0x470d00, openUnitDrawer: _0x478b83, closeUnitDrawer: _0xc8451f, focusUnit3DCutaway: _0x24a994, enterBalconyView: _0x47893c, updateOverlayPerFrame: _0x1fb8ba, handleInitialUrlParams: _0x43bfac, captureCompositePhoto: _0x35a8e1, startRecording: _0x2b91ac, stopRecording: _0x31c831, isDrawerOpen: () => _0x470d00.selectedUnitIdx >= 0, isBalconyMode: () => _0x470d00.balconyViewMode };
}
var pe = window.QT_VR360_CONFIG || {}, jt = (pe.assetsBase || "./vr360-assets/").replace(/\/+$/, "") + "/", he = pe.slug || "qtopia-phuoc-hai", ca = Date.now(), vo = 0;
["pointerdown", "keydown", "input", "touchstart", "wheel"].forEach((_0xab181d) => {
  const _0x462c18 = a0_0x5df3f;
  window.addEventListener(_0xab181d, () => {
    vo += 1;
  }, { passive: !0, capture: !0 });
});
function da(_0x49aefe) {
  const _0x34ae42 = a0_0x5df3f;
  let _0x5b301b = 2166136261;
  for (let _0x15ab08 = 0; _0x15ab08 < _0x49aefe.length; _0x15ab08++) _0x5b301b ^= _0x49aefe.charCodeAt(_0x15ab08), _0x5b301b = Math.imul(_0x5b301b, 16777619) >>> 0;
  return ("00000000" + (_0x5b301b >>> 0).toString(16)).slice(-8);
}
function wo(_0x42c8b6) {
  const _0x3d6029 = a0_0x5df3f;
  let _0x29e308 = String(_0x42c8b6 || 42), _0x3ada3e = Math.max(2500, Date.now() - ca), _0x5cfaaf = Math.max(2, vo), _0x80e744 = da("qt26|".concat(_0x29e308, "|").concat(_0x3ada3e, "|").concat(_0x5cfaaf));
  return "v1.".concat(_0x29e308, ".").concat(_0x3ada3e, ".").concat(_0x5cfaaf, ".").concat(_0x80e744);
}
function To(_0x469805) {
  const _0x50dab2 = a0_0x5df3f;
  let _0x31c9d3 = String(_0x469805 || "").replace(/[^\d]/g, "");
  return _0x31c9d3.startsWith("84") && _0x31c9d3.length === 11 && (_0x31c9d3 = "0" + _0x31c9d3.slice(2)), /^0(3|5|7|8|9)\d{8}$/.test(_0x31c9d3);
}
var x = { canvasWrap: document.getElementById("qt3d-canvas-wrap"), mapWrap: document.getElementById("qt3d-map-wrap"), realStage: document.getElementById("qt3d-real-stage"), mediaBox: document.getElementById("qt3d-media-box"), photoImg: document.getElementById("qt3d-photo-img"), photoSvg: document.getElementById("qt3d-photo-svg"), orbitPill: document.getElementById("qt3d-orbit-pill"), labelsLayer: document.getElementById("qt3d-labels-layer"), loader: document.getElementById("qt3d-loader"), loaderText: document.getElementById("qt3d-loader-text"), tooltip: document.getElementById("qt3d-tooltip"), compassDial: document.getElementById("qt3d-compass-dial"), sidebar: document.getElementById("qt3d-sidebar"), mobToggle: document.getElementById("qt3d-mob-toggle"), projBadge: document.getElementById("qt3d-proj-badge"), projTitle: document.getElementById("qt3d-proj-title"), projSub: document.getElementById("qt3d-proj-sub"), projPrice: document.getElementById("qt3d-proj-price"), towerTabs: document.getElementById("qt3d-tower-tabs"), floorGrid: document.getElementById("qt3d-floor-grid"), floorCountLbl: document.getElementById("qt3d-floor-count"), floorBar: document.getElementById("qt3d-floor-bar"), backOverviewBtn: document.getElementById("qt3d-back-overview"), floorDownBtn: document.getElementById("qt3d-floor-down"), floorUpBtn: document.getElementById("qt3d-floor-up"), floorCurrentLbl: document.getElementById("qt3d-floor-current"), toggleSpinBtn: document.getElementById("qt3d-toggle-spin"), toggle3dIntBtn: document.getElementById("qt3d-toggle-3dint"), toggle2dBtn: document.getElementById("qt3d-toggle-2d"), toggleGhostBtn: document.getElementById("qt3d-toggle-ghost"), toggleSatBtn: document.getElementById("qt3d-toggle-sat"), filterWrap: document.getElementById("qt3d-filter-wrap"), bottomDock: document.getElementById("qt3d-bottom-dock"), unitModal: document.getElementById("qt3d-unit-modal"), modalClose: document.getElementById("qt3d-modal-close"), modalImg: document.getElementById("qt3d-modal-img"), modalKicker: document.getElementById("qt3d-modal-kicker"), modalHeading: document.getElementById("qt3d-modal-heading"), modalTypeTag: document.getElementById("qt3d-modal-type-tag"), modalNfa: document.getElementById("qt3d-modal-nfa"), modalNsa: document.getElementById("qt3d-modal-nsa"), modalDir: document.getElementById("qt3d-modal-dir"), modalView: document.getElementById("qt3d-modal-view"), prevUnitBtn: document.getElementById("qt3d-prev-unit"), nextUnitBtn: document.getElementById("qt3d-next-unit"), modalZalo: document.getElementById("qt3d-modal-zalo"), quoteForm: document.getElementById("qt3d-quote-form"), quoteName: document.getElementById("qt3d-quote-name"), quotePhone: document.getElementById("qt3d-quote-phone"), quoteSubmit: document.getElementById("qt3d-quote-submit"), quoteMsg: document.getElementById("qt3d-quote-msg"), lightbox: document.getElementById("qt3d-lightbox"), lightboxImg: document.getElementById("qt3d-lightbox-img") }, o = { data: null, mode: "overview3d", activeView: null, activeTowerIdx: 0, activeFloorNum: null, activeFloorGroupIdx: null, activeFilter: "all", is2DView: !1, showInterior3D: !0, interiorResult: null, cinematicDamp: !1, studioCtrl: null, showGhostUpper: !1, showMasterplan: !0, isInfraView: !1, satProvider: "esri", autoRotate: !1, mapAutoSpin: !1, hoveredUnitIdx: -1, activeModalUnitIdx: -1, photoZoom: 1, photoPanX: 0, photoPanY: 0, photoVb: [1600, 900], realDrag: null, orbitFrame: 43, orbitFloat: 43, orbitTargetFrame: null, orbitImages: [], orbitPreloaded: !1, panoYaw: 0, panoPitch: -8, panoFov: 76, panoDrag: null, panoScene: null, panoCamera: null, panoRenderer: null, panoSkybox: null, map: null, mapReady: !1, mapPendingBuild: null, mapOriginMerc: null, mapMeterScale: 1, mapScene: null, mapCamera: null, mapRenderer: null, mapRootGroup: null, glbContainer: null, glbScene: null, glbLoaded: !1, glbLoadingPromise: null, glbTowerMeshes: {}, glbTowerMats: {}, glbSharedSkyMeshes: [], glbSitePlinthMeshes: [], towerRingGeos: {}, mapActiveTowerGroup: null, mapGhostGroup: null, mapSightlineGroup: null, mapRaycaster: new _0x21fbf.Raycaster(), mapLastMVP: new _0x21fbf.Matrix4(), mapPointerDown: null, mapOrbitDrag: null, mapOrbitPivot: null, mapOrbitVel: { bearing: 0, pitch: 0 }, mapActivePointers: /* @__PURE__ */ new Set(), overviewTowerMeshes: [], overviewHoverRing: null, overviewHoverHit: null, mapMarkers: [], siblingTags: [], floorUnitItems: [], floorBadgesVisible: !1, activeFloorElev: 0, facadeTexCache: {}, pbrPackCache: {}, planTexCache: {}, texLoader: new _0x21fbf.TextureLoader(), svgLoader: new _0x148d76(), gltfLoader: new _0x49b0f8(), clock: new _0x21fbf.Clock(), animClock: new _0x21fbf.Clock() };
function co(_0x27c596) {
  const _0x302d17 = a0_0x5df3f;
  let _0x129ac8 = (o.data?.towers || []).findIndex((_0x5cd2aa) => _0x5cd2aa.id === _0x27c596);
  return _0x129ac8 >= 0 ? _0x129ac8 : 0;
}
function ce(_0x16c1f5, _0x45fa36) {
  const _0x15e99a = a0_0x5df3f;
  for (let _0x1da287 = 0; _0x1da287 < _0x16c1f5.floorGroups.length; _0x1da287++) if (_0x16c1f5.floorGroups[_0x1da287].floors.includes(_0x45fa36)) return { group: _0x16c1f5.floorGroups[_0x1da287], groupIdx: _0x1da287 };
  return null;
}
function te(_0x3f141b) {
  const _0x3e3a3c = a0_0x5df3f;
  let _0x4ee17d = /* @__PURE__ */ new Set();
  for (let _0x2caeba of _0x3f141b.floorGroups) for (let _0x49357 of _0x2caeba.floors) _0x4ee17d.add(_0x49357);
  return Array.from(_0x4ee17d).sort((_0x48a82c, _0x1a23ec) => _0x48a82c - _0x1a23ec);
}
function ze(_0x1bb313, _0x260570, _0x300dbc = null) {
  const _0x4e020b = a0_0x5df3f;
  if ((_0x300dbc || ce(_0x1bb313, _0x260570)?.group)?.shortLabel === "Mái") return "Tầng Mái";
  let _0x1ef38b = _0x1bb313?.["floorLabels"]?.[String(_0x260570)];
  return _0x1ef38b ? "Tầng ".concat(_0x1ef38b) : "Tầng ".concat(_0x260570);
}
function pa(_0x2949b9, _0x879fb1, _0x3be47f = null) {
  const _0x331343 = a0_0x5df3f;
  let _0x1149f5 = _0x3be47f || ce(_0x2949b9, _0x879fb1)?.group;
  if (_0x1149f5?.shortLabel) return _0x1149f5.shortLabel;
  let _0x328a66 = _0x2949b9?.["floorLabels"]?.[String(_0x879fb1)];
  return _0x328a66 ? "T".concat(_0x328a66) : "T".concat(_0x879fb1);
}
function sn(_0x461f5d, _0x21ec22, _0x421632) {
  const _0x3a7bd6 = a0_0x5df3f;
  let _0x1627c6 = _0x461f5d?.["floorLabels"]?.[String(_0x21ec22)] || String(_0x21ec22).padStart(2, "0"), _0x146fca = String(_0x421632.code || "").padStart(2, "0");
  if (_0x461f5d.id === "LUSSO_SG" || _0x461f5d.id === "LUSSO_ARTE") {
    let _0x39875d = String(_0x421632.unitCode || "").match(/^([AB]\d)/i);
    return "".concat(_0x39875d ? _0x39875d[1].toUpperCase() : _0x461f5d.id === "LUSSO_SG" ? "A1" : "B1", ".").concat(_0x1627c6, ".").concat(_0x146fca);
  }
  if (_0x461f5d.id === "A1") {
    let _qtA1W = String(_0x421632.unitCode || "").match(/^(A1-[12])\b/i);
    if (_qtA1W) return _qtA1W[1].toUpperCase() + "." + _0x1627c6 + "." + _0x146fca;
  }
  return _0x461f5d.id === "CT01" ? "CT01.".concat(_0x1627c6, ".").concat(_0x146fca) : "".concat(_0x461f5d.id, ".").concat(_0x1627c6, ".").concat(_0x146fca);
}
function Ln(_0xf7a596, _0x15c68c, _0xe9ccb2, _0x41e889, _0xa26663, _0x2048d6) {
  const _0x2edf3b = a0_0x5df3f;
  x.tooltip.innerHTML = `
    <div class="tt-kicker">`.concat(_0xf7a596, `</div>
    <div class="tt-title">`).concat(_0x15c68c, `</div>
    <div class="tt-sub">`).concat(_0xe9ccb2, `</div>
    <div class="tt-cta">`).concat(_0x41e889, `</div>
  `), x.tooltip.style.display = "block", Hn(_0xa26663, _0x2048d6);
}
function Hn(_0x24d5df, _0x5beee0) {
  const _0x3ee875 = a0_0x5df3f;
  if (x.tooltip.style.display !== "block") return;
  let _0x360a7c = 16, _0x2f0acf = x.tooltip.offsetWidth || 225, _0x2bb1e3 = x.tooltip.offsetHeight || 95, _0x6ce957 = _0x24d5df + 18, _0x187f33 = _0x5beee0 - _0x2bb1e3 / 2;
  _0x6ce957 + _0x2f0acf + _0x360a7c > window.innerWidth && (_0x6ce957 = _0x24d5df - _0x2f0acf - 18), _0x187f33 < 68 && (_0x187f33 = 68), _0x187f33 + _0x2bb1e3 + _0x360a7c > window.innerHeight && (_0x187f33 = window.innerHeight - _0x2bb1e3 - _0x360a7c), x.tooltip.style.left = "".concat(_0x6ce957, "px"), x.tooltip.style.top = "".concat(_0x187f33, "px");
}
function ee() {
  const _0x2617ce = a0_0x5df3f;
  x.tooltip.style.display = "none";
}
function po(_0x157ffe) {
  const _0x2bbee6 = a0_0x5df3f;
  let _0x3ea64c = _0x157ffe?.attributes?.position;
  if (!_0x3ea64c || _0x3ea64c.count < 3) return !1;
  let _0x21b5e6 = _0x3ea64c.array;
  for (let _0x1b1c6a = 0; _0x1b1c6a < _0x21b5e6.length; _0x1b1c6a++) if (!Number.isFinite(_0x21b5e6[_0x1b1c6a])) return !1;
  return !0;
}
function ha() {
  const _0x10ebd5 = a0_0x5df3f;
  let _0x44eb10 = x.canvasWrap.clientWidth || window.innerWidth, _0x5b3794 = x.canvasWrap.clientHeight || window.innerHeight, _0x4f24b9 = new _0x21fbf.Scene();
  _0x4f24b9.background = new _0x21fbf.Color("#080d18"), o.panoScene = _0x4f24b9;
  let _0x3ab29e = new _0x21fbf.PerspectiveCamera(76, _0x44eb10 / _0x5b3794, 0.5, 1200);
  o.panoCamera = _0x3ab29e;
  let _0x4ba552 = new _0x21fbf.WebGLRenderer({ antialias: !0, powerPreference: "high-performance" });
  _0x4ba552.setSize(_0x44eb10, _0x5b3794), _0x4ba552.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)), _0x4ba552.toneMapping = _0x21fbf.ACESFilmicToneMapping, _0x4ba552.toneMappingExposure = 1.06, x.canvasWrap.appendChild(_0x4ba552.domElement), o.panoRenderer = _0x4ba552, _0x4ba552.domElement.addEventListener("pointerdown", (_0x5181f8) => {
    const _0x29fc10 = _0x10ebd5;
    if (o.mode === "overview" && o.activeView?.type === "pano360") {
      o.autoRotate = !1, o.panoDrag = { x: _0x5181f8.clientX, y: _0x5181f8.clientY };
      let _0x43a866 = x.bottomDock?.querySelector('[data-key="auto"]');
      _0x43a866 && _0x43a866.classList.remove("is-active");
    }
  }), window.addEventListener("pointermove", (_0x254841) => {
    const _0x5aa843 = _0x10ebd5;
    if (!o.panoDrag || o.mode !== "overview" || o.activeView?.type !== "pano360") return;
    let _0x30a563 = _0x254841.clientX - o.panoDrag.x, _0x151bd2 = _0x254841.clientY - o.panoDrag.y;
    o.panoDrag = { x: _0x254841.clientX, y: _0x254841.clientY }, o.panoYaw -= _0x30a563 * 0.19, o.panoPitch = Math.max(-72, Math.min(72, o.panoPitch + _0x151bd2 * 0.17));
  }), window.addEventListener("pointerup", () => {
    o.panoDrag = null;
  }), _0x4ba552.domElement.addEventListener("wheel", (_0x40d0fe) => {
    const _0x26d262 = _0x10ebd5;
    o.mode === "overview" && o.activeView?.type === "pano360" && (_0x40d0fe.preventDefault(), o.panoFov = Math.max(36, Math.min(92, o.panoFov + _0x40d0fe.deltaY * 0.04)), o.panoCamera.fov = o.panoFov, o.panoCamera.updateProjectionMatrix());
  }, { passive: !1 });
}
function ua(_0x316444) {
  const _0x163950 = a0_0x5df3f;
  ln(null), x.realStage.classList.remove("is-active"), x.mapWrap?.classList.remove("is-active"), x.canvasWrap.style.display = "block", x.labelsLayer.innerHTML = "", o.panoSkybox && (o.panoScene.remove(o.panoSkybox), o.panoSkybox.geometry.dispose(), o.panoSkybox.material.forEach((_0x3ef8a0) => {
    const _0x5e9309 = _0x163950;
    _0x3ef8a0.map && _0x3ef8a0.map.dispose(), _0x3ef8a0.dispose();
  }), o.panoSkybox = null);
  let _0x42addd = ["l.webp", "r.webp", "u.webp", "d.webp", "b.webp", "f.webp"].map((_0x19eb69) => {
    const _0x108a7c = _0x163950;
    let _0x16ffdb = o.texLoader.load(jt + _0x316444.faces + _0x19eb69);
    return _0x16ffdb.colorSpace = _0x21fbf.SRGBColorSpace, _0x16ffdb.minFilter = _0x21fbf.LinearFilter, _0x16ffdb.magFilter = _0x21fbf.LinearFilter, _0x16ffdb.wrapS = _0x21fbf.ClampToEdgeWrapping, _0x16ffdb.wrapT = _0x21fbf.ClampToEdgeWrapping, (_0x19eb69 === "u.webp" || _0x19eb69 === "d.webp") && (_0x16ffdb.flipY = !1), new _0x21fbf.MeshBasicMaterial({ map: _0x16ffdb, side: _0x21fbf.FrontSide, depthWrite: !1 });
  }), _0xfe39a6 = new _0x21fbf.BoxGeometry(500, 500, 500);
  _0xfe39a6.scale(-1, 1, 1);
  let _0x5b686f = new _0x21fbf.Mesh(_0xfe39a6, _0x42addd);
  o.panoScene.add(_0x5b686f), o.panoSkybox = _0x5b686f, o.panoYaw = _0x316444.initYaw || 0, o.panoPitch = _0x316444.initPitch ?? -8, o.panoFov = _0x316444.initFov || 76, o.panoCamera.position.set(0, 0, 0), o.panoCamera.fov = o.panoFov, o.panoCamera.updateProjectionMatrix();
  let _0x5847eb = (o.data.real360?.views || []).find((_0x312d14) => _0x312d14.type === "picker");
  _0x5847eb ? (x.orbitPill.textContent = "🏢 Chuyển sang chọn tầng trực tiếp trên tòa nhà →", x.orbitPill.classList.add("is-show"), x.orbitPill.onclick = () => Ce(_0x5847eb.id)) : x.orbitPill.classList.remove("is-show");
}
function Rn() {
  const _0x31994e = a0_0x5df3f;
  if (!x.realStage.classList.contains("is-active")) return;
  let _0x352b2b = x.realStage.clientWidth || window.innerWidth, _0x40cde0 = x.realStage.clientHeight || window.innerHeight, [_0x440983, _0xb28246] = o.photoVb, _0x24c792 = _0x440983 / _0xb28246, _0x4d6943 = _0x352b2b / _0x40cde0, _0xd0310d, _0x5252a8;
  _0x4d6943 > _0x24c792 ? (_0xd0310d = _0x352b2b, _0x5252a8 = _0x352b2b / _0x24c792) : (_0x5252a8 = _0x40cde0, _0xd0310d = _0x40cde0 * _0x24c792), x.mediaBox.style.width = "".concat(_0xd0310d, "px"), x.mediaBox.style.height = "".concat(_0x5252a8, "px"), Tn();
}
function ga() {
  const _0x30e3f2 = a0_0x5df3f;
  let _0x2db91a = x.realStage.clientWidth || window.innerWidth, _0xab2713 = x.realStage.clientHeight || window.innerHeight, _0x11a50f = (parseFloat(x.mediaBox.style.width) || _0x2db91a) * o.photoZoom, _0x3cea9c = (parseFloat(x.mediaBox.style.height) || _0xab2713) * o.photoZoom, _0x306691 = Math.max(0, (_0x11a50f - _0x2db91a) / 2), _0x4450d1 = Math.max(0, (_0x3cea9c - _0xab2713) / 2);
  o.photoPanX = Math.max(-_0x306691, Math.min(_0x306691, o.photoPanX)), o.photoPanY = Math.max(-_0x4450d1, Math.min(_0x4450d1, o.photoPanY));
}
function Tn() {
  const _0xb68758 = a0_0x5df3f;
  ga(), x.mediaBox.style.transform = "translate3d(".concat(o.photoPanX.toFixed(1), "px, ").concat(o.photoPanY.toFixed(1), "px, 0) scale(").concat(o.photoZoom.toFixed(3), ")");
}
function ko(_0x56072b) {
  const _0xd7d6bb = a0_0x5df3f;
  let [_0xc4ca65, _0x327c6b] = _0x56072b.viewBox || [1600, 900];
  o.photoVb = [_0xc4ca65, _0x327c6b], x.photoSvg.setAttribute("viewBox", "0 0 ".concat(_0xc4ca65, " ").concat(_0x327c6b)), x.photoSvg.innerHTML = "";
  let _0x545db2 = "http://www.w3.org/2000/svg";
  for (let _0x1e599d of _0x56072b.floors || []) {
    let _0x57d2bf = co(_0x1e599d.towerId), _0x4a1d42 = o.data.towers[_0x57d2bf], _0x6cbd5 = _0x4a1d42 ? ce(_0x4a1d42, _0x1e599d.floor) : null, _0x55b4f9 = document.createElementNS(_0x545db2, "path");
    _0x55b4f9.setAttribute("d", _0x1e599d.d), _0x55b4f9.setAttribute("class", "qt3d-floor-poly"), _0x55b4f9.dataset.towerId = _0x1e599d.towerId, _0x55b4f9.dataset.floor = String(_0x1e599d.floor), _0x55b4f9.addEventListener("pointerenter", (_0x14b3e6) => {
      const _0x477b25 = _0xd7d6bb;
      if (o.realDrag?.moved) return;
      let _0x3a52ba = _0x6cbd5 ? "".concat(_0x6cbd5.group.label, " · ").concat(_0x6cbd5.group.units.length, " căn hộ/sàn") : "Khối đế thương mại & tiện ích", _0x1539fc = _0x6cbd5 ? "👆 Bấm chọn tầng mở Mặt bằng 3D trên bản đồ vệ tinh thật" : "👆 Bấm để xem tầng căn hộ gần nhất";
      Ln(_0x4a1d42 ? _0x4a1d42.name : _0x1e599d.towerId, "Tầng ".concat(_0x1e599d.floor).concat(_0x4a1d42 ? " / " + _0x4a1d42.floorsTotal : ""), _0x3a52ba, _0x1539fc, _0x14b3e6.clientX, _0x14b3e6.clientY);
    }), _0x55b4f9.addEventListener("pointermove", (_0x1a7815) => {
      const _0x729307 = _0xd7d6bb;
      o.realDrag?.moved || Hn(_0x1a7815.clientX, _0x1a7815.clientY);
    }), _0x55b4f9.addEventListener("pointerleave", ee), _0x55b4f9.addEventListener("click", (_0x5856de) => {
      const _0x29f685 = _0xd7d6bb;
      if (o.realDrag?.moved) return;
      _0x5856de.stopPropagation();
      let _0x1ad308 = _0x6cbd5 ? _0x1e599d.floor : _0x4a1d42.defaultFloor || te(_0x4a1d42)[0];
      Yt(_0x57d2bf, _0x1ad308);
    }), x.photoSvg.appendChild(_0x55b4f9);
  }
  let _0x244777 = _0xc4ca65 / 1600;
  for (let _0x148fb7 of _0x56072b.towerPins || []) {
    let _0x5247c3 = document.createElementNS(_0x545db2, "g");
    _0x5247c3.setAttribute("class", "qt3d-svg-pin");
    let _0x1fa8a6 = 30 * _0x244777, _0x481511 = (_0x148fb7.label.length * 8.2 + 28) * _0x244777, _0x19413d = document.createElementNS(_0x545db2, "rect");
    _0x19413d.setAttribute("x", (_0x148fb7.x - _0x481511 / 2).toFixed(1)), _0x19413d.setAttribute("y", (_0x148fb7.y - _0x1fa8a6 / 2).toFixed(1)), _0x19413d.setAttribute("width", _0x481511.toFixed(1)), _0x19413d.setAttribute("height", _0x1fa8a6.toFixed(1)), _0x19413d.setAttribute("rx", (8 * _0x244777).toFixed(1)), _0x19413d.setAttribute("fill", "rgba(153, 0, 0, 0.9)"), _0x19413d.setAttribute("stroke", "#fbbf24"), _0x19413d.setAttribute("stroke-width", (1.6 * _0x244777).toFixed(2));
    let _0x57a34c = document.createElementNS(_0x545db2, "text");
    _0x57a34c.setAttribute("x", _0x148fb7.x.toFixed(1)), _0x57a34c.setAttribute("y", (_0x148fb7.y + 4.5 * _0x244777).toFixed(1)), _0x57a34c.setAttribute("text-anchor", "middle"), _0x57a34c.setAttribute("fill", "#ffffff"), _0x57a34c.setAttribute("font-family", "Montserrat, sans-serif"), _0x57a34c.setAttribute("font-size", (13.5 * _0x244777).toFixed(1)), _0x57a34c.setAttribute("font-weight", "800"), _0x57a34c.textContent = _0x148fb7.label, _0x5247c3.appendChild(_0x19413d), _0x5247c3.appendChild(_0x57a34c), _0x5247c3.addEventListener("click", (_0x57e551) => {
      const _0x1867ab = _0xd7d6bb;
      _0x57e551.stopPropagation();
      let _0x15b7bc = co(_0x148fb7.towerId), _0x153bba = o.data.towers[_0x15b7bc];
      Yt(_0x15b7bc, _0x153bba.defaultFloor || te(_0x153bba)[0]);
    }), x.photoSvg.appendChild(_0x5247c3);
  }
}
function fa(_0x52ee25) {
  const _0x45bb7d = a0_0x5df3f;
  x.mapWrap?.classList.remove("is-active"), x.canvasWrap.style.display = "none", x.labelsLayer.innerHTML = "", x.realStage.classList.add("is-active"), x.photoImg.src = jt + _0x52ee25.img, ko(_0x52ee25), x.photoSvg.classList.remove("is-hidden"), o.photoZoom = 1, o.photoPanX = window.innerWidth > 900 ? 75 : 0, o.photoPanY = 0, Rn();
  let _0x2265b6 = (o.data.real360?.views || []).find((_0xa5c8cb) => _0xa5c8cb.type === "pano360");
  _0x2265b6 ? (x.orbitPill.innerHTML = '<span class="qt3d-pill-dot"></span><span>Chạm tầng xem mặt bằng · Xem Flycam 360° →</span>', x.orbitPill.classList.add("is-show"), x.orbitPill.onclick = () => Ce(_0x2265b6.id)) : x.orbitPill.classList.remove("is-show");
}
function Ie(_0x1b0468) {
  const _0x3958c3 = a0_0x5df3f;
  let _0x256962 = o.activeView;
  if (!_0x256962 || _0x256962.type !== "orbit360") return;
  let _0x2aa5ae = _0x256962.frameCount || 48, _0x4700ba = (Math.round(_0x1b0468) % _0x2aa5ae + _0x2aa5ae) % _0x2aa5ae;
  o.orbitFrame = _0x4700ba;
  let _0x17d4eb = "".concat(jt).concat(_0x256962.framePrefix).concat(String(_0x4700ba).padStart(2, "0")).concat(_0x256962.frameExt || ".webp");
  x.photoImg.src !== _0x17d4eb && (x.photoImg.src = _0x17d4eb);
  let _0xa0bf4c = _0x4700ba === (_0x256962.pickerFrame ?? 43);
  x.photoSvg.classList.toggle("is-hidden", !_0xa0bf4c), _0xa0bf4c || ee(), _0xa0bf4c ? (x.orbitPill.innerHTML = '<span class="qt3d-pill-dot"></span><span>Rê lên tòa nhà chọn tầng · Kéo ngang bay 360°</span>', x.orbitPill.classList.add("is-show"), x.orbitPill.onclick = () => {
    const _0x17f1a4 = _0x3958c3;
    o.autoRotate = !o.autoRotate, se();
  }) : (x.orbitPill.innerHTML = '<span class="qt3d-pill-dot"></span><span>Quay về góc Chọn Tầng trực tiếp (T8–T33)</span>', x.orbitPill.classList.add("is-show"), x.orbitPill.onclick = () => $n(_0x256962.pickerFrame ?? 43));
  let _0xcc9ca3 = _0x256962.compassFrames?.north ?? 32, _0x5d5b5a = (_0x4700ba - _0xcc9ca3) / _0x2aa5ae * 360;
  x.compassDial && (x.compassDial.style.transform = "rotate(".concat(_0x5d5b5a.toFixed(1), "deg)"));
}
function $n(_0x2f2e88) {
  const _0x7838ef = a0_0x5df3f;
  o.autoRotate = !1, o.orbitTargetFrame = _0x2f2e88, se();
}
function ma(_0x2100d1) {
  const _0x1411bb = a0_0x5df3f;
  if (x.mapWrap?.classList.remove("is-active"), x.canvasWrap.style.display = "none", x.labelsLayer.innerHTML = "", x.realStage.classList.add("is-active"), ko(_0x2100d1), o.photoZoom = 1, o.photoPanX = window.innerWidth > 900 ? 60 : 0, o.photoPanY = 0, Rn(), o.orbitFloat = _0x2100d1.startFrame ?? 43, o.orbitTargetFrame = null, Ie(o.orbitFloat), !o.orbitPreloaded) {
    o.orbitPreloaded = !0;
    let _0x43a577 = _0x2100d1.frameCount || 48;
    for (let _0x33ec79 = 0; _0x33ec79 < _0x43a577; _0x33ec79++) {
      let _0x5cddba = new Image();
      _0x5cddba.src = "".concat(jt).concat(_0x2100d1.framePrefix).concat(String(_0x33ec79).padStart(2, "0")).concat(_0x2100d1.frameExt || ".webp"), o.orbitImages.push(_0x5cddba);
    }
  }
}
function Ce(_0x1738d2) {
  const _0x1fc522 = a0_0x5df3f;
  if (_0x1738d2 === "overview3d") {
    Ue(!0);
    return;
  }
  let _0x1f0bb3 = o.data?.real360?.views || [], _0x5b202b = _0x1f0bb3.find((_0x82e1f0) => _0x82e1f0.id === _0x1738d2) || _0x1f0bb3[0];
  _0x5b202b && (o.mode = "overview", o.activeView = _0x5b202b, o.autoRotate = !1, o.mapAutoSpin = !1, ee(), ln(null), _0x5b202b.type === "pano360" ? ua(_0x5b202b) : _0x5b202b.type === "orbit360" ? ma(_0x5b202b) : fa(_0x5b202b), Mo());
}
var kn = { cube: '<svg class="qt3d-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 3.6 7.5v9L12 21.2l8.4-4.7v-9L12 2.8Z"/><path d="M3.6 7.5 12 12.2l8.4-4.7"/><path d="M12 12.2v9"/></svg>', orbit: '<svg class="qt3d-ico qt3d-ico-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 4v5h-5"/></svg>', layers: '<svg class="qt3d-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>', sat: '<svg class="qt3d-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 1 0 18 13.5 13.5 0 0 1 0-18Z"/></svg>', infra: '<svg class="qt3d-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>', tower: '<svg class="qt3d-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/><path d="M3 21h18"/><path d="M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2"/></svg>', pano: '<svg class="qt3d-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><path d="M12 3v18"/></svg>', compass: '<svg class="qt3d-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" fill="currentColor" stroke="none"/></svg>' };
function de(_0x3dde44, _0x495bd5, _0x565635 = "") {
  const _0x2169e8 = a0_0x5df3f;
  let _0x611124 = document.createElement("button");
  return _0x611124.type = "button", _0x611124.className = "qt3d-cam-btn" + (_0x565635 ? " " + _0x565635 : ""), _0x611124.innerHTML = "".concat(kn[_0x3dde44] || "", "<span>").concat(_0x495bd5, "</span>"), _0x611124;
}
function Ne() {
  const _0x15781d = a0_0x5df3f;
  let _0x35e344 = document.createElement("span");
  return _0x35e344.className = "qt3d-dock-sep", _0x35e344.setAttribute("aria-hidden", "true"), _0x35e344;
}
function ho(_0x3baabd, _0x33d9e1) {
  const _0xbeb776 = a0_0x5df3f;
  let _0x41fd7e = String(_0x3baabd.label || "").replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/gu, "").trim();
  return _0x41fd7e = _0x41fd7e.replace(/^Góc\s*\d+\s*[·\-–]\s*/i, ""), _0x33d9e1 >= 4 ? _0x41fd7e = _0x41fd7e.replace(/^Chọn tầng trên Tòa nhà$/i, "Chọn tầng").replace(/^Flycam\s+360°\s+/i, "360° ") : _0x41fd7e = _0x41fd7e.replace(/^Sa bàn 360°\s+/i, "360° "), _0x41fd7e;
}
function Mo() {
  const _0x5c02da = a0_0x5df3f;
  if (!x.bottomDock || !o.data) return;
  x.bottomDock.innerHTML = "";
  let _0x2f44b2 = o.data.real360?.views || [], _0x81591c = de("cube", "Sa bàn 3D", o.mode === "overview3d" && !o.isInfraView ? "is-active" : "");
  if (_0x81591c.dataset.key = "overview3d", _0x81591c.addEventListener("click", () => {
    o.isInfraView = !1, Ue(!0);
  }), x.bottomDock.appendChild(_0x81591c), o.mode === "overview3d") {
    let _0x253538 = o.data.geo || {};
    if (_0x253538.masterplanImage && _0x253538.masterplanCoords) {
      let _0x5771c8 = de(o.showMasterplan ? "layers" : "sat", o.showMasterplan ? "Tổng MB" : "Vệ tinh", "is-toggle" + (o.showMasterplan ? " is-active" : ""));
      _0x5771c8.dataset.key = "masterplan", _0x5771c8.title = "Chuyển nền Tổng mặt bằng / Ảnh vệ tinh", _0x5771c8.addEventListener("click", () => {
        const _0x33b58 = _0x5c02da;
        Mn(!o.showMasterplan);
      }), x.bottomDock.appendChild(_0x5771c8);
    }
    let _0x2a20d4 = de("infra", "Hạ tầng", o.isInfraView ? "is-active" : "");
    _0x2a20d4.dataset.key = "infra", _0x2a20d4.title = "Xem bản đồ Hạ tầng & Tiện ích xung quanh", _0x2a20d4.addEventListener("click", () => {
      const _0xe7d57e = _0x5c02da;
      o.mapAutoSpin = !1, o.isInfraView ? (o.isInfraView = !1, Pe(void 0, void 0, 0, !0)) : (o.isInfraView = !0, Pe(10, 42, -2.65, !0)), se();
    }), x.bottomDock.appendChild(_0x2a20d4);
    let _0x149bcc = de("orbit", "Tự xoay", "is-toggle" + (o.mapAutoSpin ? " is-active" : ""));
    _0x149bcc.dataset.key = "mapspin", _0x149bcc.title = "Tự động xoay 360° quanh dự án", _0x149bcc.addEventListener("click", () => {
      const _0x1b99e0 = _0x5c02da;
      o.mapAutoSpin = !o.mapAutoSpin, o.mapOrbitVel.bearing = 0, _0x149bcc.classList.toggle("is-active", o.mapAutoSpin), o.map?.triggerRepaint();
    }), x.bottomDock.appendChild(_0x149bcc), _0x2f44b2.length && (x.bottomDock.appendChild(Ne()), _0x2f44b2.forEach((_0x3b5602) => {
      const _0x2aa481 = _0x5c02da;
      let _0x1b9405 = _0x3b5602.type === "picker" ? "tower" : "pano", _0x28aad9 = de(_0x1b9405, ho(_0x3b5602, _0x2f44b2.length));
      _0x28aad9.dataset.viewId = _0x3b5602.id, _0x28aad9.addEventListener("click", () => Ce(_0x3b5602.id)), x.bottomDock.appendChild(_0x28aad9);
    }));
    return;
  }
  if (o.activeView?.type === "orbit360") {
    x.bottomDock.appendChild(Ne());
    let _0x4ea689 = o.activeView.compassFrames || { north: 32, east: 20, south: 9, west: 43 };
    [{ key: "west", icon: "tower", label: "Tây · Chọn tầng", frame: _0x4ea689.west }, { key: "north", icon: "compass", label: "Bắc · Bãi Tiên", frame: _0x4ea689.north }, { key: "east", icon: "compass", label: "Đông · Biển", frame: _0x4ea689.east }, { key: "south", icon: "compass", label: "Nam · Phố", frame: _0x4ea689.south }, { key: "auto", icon: "orbit", label: "Tự xoay", frame: null, toggle: !0 }].forEach((_0x484354) => {
      const _0x5bda4c = _0x5c02da;
      _0x484354.key === "auto" && x.bottomDock.appendChild(Ne());
      let _0x569ec7 = de(_0x484354.icon, _0x484354.label, _0x484354.toggle ? "is-toggle" : "");
      _0x569ec7.dataset.key = _0x484354.key, _0x569ec7.addEventListener("click", () => {
        const _0x4fe5a9 = _0x5bda4c;
        _0x484354.key === "auto" ? (o.autoRotate = !o.autoRotate, o.orbitTargetFrame = null, se()) : $n(_0x484354.frame);
      }), x.bottomDock.appendChild(_0x569ec7);
    }), se();
    return;
  }
  if (_0x2f44b2.length && (x.bottomDock.appendChild(Ne()), _0x2f44b2.forEach((_0x23adf9) => {
    const _0x311601 = _0x5c02da;
    let _0x1e9bf9 = _0x23adf9.type === "picker" ? "tower" : "pano", _0x24524 = o.mode === "overview" && o.activeView?.id === _0x23adf9.id, _0x166dfb = de(_0x1e9bf9, ho(_0x23adf9, _0x2f44b2.length), _0x24524 ? "is-active" : "");
    _0x166dfb.dataset.viewId = _0x23adf9.id, _0x166dfb.addEventListener("click", () => Ce(_0x23adf9.id)), x.bottomDock.appendChild(_0x166dfb);
  })), o.activeView?.type === "pano360") {
    x.bottomDock.appendChild(Ne());
    let _0x176622 = de("orbit", "Tự xoay", "is-toggle" + (o.autoRotate ? " is-active" : ""));
    _0x176622.dataset.key = "auto", _0x176622.addEventListener("click", () => {
      const _0x49aeca = _0x5c02da;
      o.autoRotate = !o.autoRotate, _0x176622.classList.toggle("is-active", o.autoRotate);
    }), x.bottomDock.appendChild(_0x176622);
  }
}
function se() {
  const _0x562f44 = a0_0x5df3f;
  if (!x.bottomDock) return;
  let _0x444367 = o.activeView?.["compassFrames"] || {};
  x.bottomDock.querySelectorAll(".qt3d-cam-btn").forEach((_0x455a15) => {
    const _0xaba690 = _0x562f44;
    let _0x74c82 = _0x455a15.dataset.key;
    _0x74c82 === "overview3d" ? _0x455a15.classList.toggle("is-active", o.mode === "overview3d" && !o.isInfraView) : _0x74c82 === "infra" ? _0x455a15.classList.toggle("is-active", o.mode === "overview3d" && !!o.isInfraView) : _0x74c82 === "mapspin" ? _0x455a15.classList.toggle("is-active", o.mode === "overview3d" && !!o.mapAutoSpin) : _0x74c82 === "masterplan" ? (_0x455a15.classList.toggle("is-active", !!o.showMasterplan), _0x455a15.innerHTML = "".concat(o.showMasterplan ? kn.layers : kn.sat, "<span>").concat(o.showMasterplan ? "Tổng MB" : "Vệ tinh", "</span>")) : _0x74c82 === "auto" ? _0x455a15.classList.toggle("is-active", !!o.autoRotate) : _0x74c82 && _0x444367[_0x74c82] !== void 0 && _0x455a15.classList.toggle("is-active", !o.autoRotate && o.orbitFrame === _0x444367[_0x74c82]);
  });
}
var uo = { "qtopia-phuoc-hai": { folder: "qtopia", tileW: 20, bandStep: 2, bandColor: "#eef2f6", bandMetal: 0.12, bandRough: 0.42, podiumColor: "#e4ecf2", wallMetal: 0.14, roofColor: "#d2dde6", crownStyle: "qtopia", skyFloor: 0, poolOffset: { dx: 18, dz: -24, w: 34, d: 15 } }, "alora-nha-trang": { folder: "alora", tileW: 24, bandStep: 3, bandColor: "#c98944", bandMetal: 0.62, bandRough: 0.28, podiumColor: "#e3dacd", wallMetal: 0.2, roofColor: "#d5cfc4", crownStyle: "alora", skyFloor: 0, poolOffset: { dx: 8, dz: 28, w: 34, d: 14 } }, "monrei-saigon": { folder: "monrei", overviewBearing: -44, tileW: 24, bandStep: 4, bandColor: "#6d4535", bandMetal: 0.16, bandRough: 0.65, podiumColor: "#5b3a2d", wallMetal: 0.14, roofColor: "#634336", crownStyle: "monrei", skyFloor: 19, poolOffset: { dx: -8, dz: 14, w: 38, d: 14 } }, "lusso-saigon": { folder: "lusso", tileW: 22, bandStep: 3, bandColor: "#e4c078", bandMetal: 0.52, bandRough: 0.28, podiumColor: "#b89252", wallMetal: 0.18, roofColor: "#dcd2bd", crownStyle: "lusso", skyFloor: 19, poolOffset: { dx: 0, dz: 4, w: 16, d: 42 } }, "the-orbis-thu-thiem": { folder: "orbis", overviewBearing: -26.8, tileW: 18, bandStep: 4, bandColor: "#c49a62", bandMetal: 0.58, bandRough: 0.28, podiumColor: "#7a5d42", wallMetal: 0.22, roofColor: "#d8d2c7", crownStyle: "lusso", skyFloor: 7, poolOffset: { dx: 20, dz: 18, w: 44, d: 10 } } };
function Be() {
  const _0x486c46 = a0_0x5df3f;
  return uo[he] || uo["qtopia-phuoc-hai"];
}
function So() {
  const _0x37f2dc = a0_0x5df3f;
  let _0x3dc910 = Be();
  if (o.pbrPackCache[_0x3dc910.folder]) return o.pbrPackCache[_0x3dc910.folder];
  let _0x2cf8a6 = () => {
    const _0xadb533 = _0x37f2dc;
    o.map?.triggerRepaint();
  }, _0x32dd1b = (_0x949005, _0x4d8717) => {
    const _0xcdc691 = _0x37f2dc;
    let _0x5e21e2 = o.texLoader.load("".concat(jt).concat(_0x3dc910.folder, "/").concat(_0x949005), _0x2cf8a6);
    return _0x4d8717 && (_0x5e21e2.colorSpace = _0x21fbf.SRGBColorSpace), _0x5e21e2.wrapS = _0x21fbf.RepeatWrapping, _0x5e21e2.wrapT = _0x21fbf.ClampToEdgeWrapping, _0x5e21e2.anisotropy = 16, _0x5e21e2;
  }, _0x17361a = { albedo: _0x32dd1b("facade_full.jpg", !0), bump: _0x32dd1b("facade_bump.jpg", !1), rough: _0x32dd1b("facade_rough.jpg", !1) };
  return o.pbrPackCache[_0x3dc910.folder] = _0x17361a, _0x17361a;
}
function go(_0x5f56fc, _0x505fcf) {
  const _0x5cb07b = a0_0x5df3f;
  let _0x2775c6 = 1 / Math.max(4, _0x5f56fc), _0x4e4407 = 1 / Math.max(10, _0x505fcf);
  return { generateTopUV(_0x22a172, _0x4b0eed, _0x5e9ac0, _0x4d3d10, _0x3c0e5a) {
    const _0x805080 = _0x5cb07b;
    let _0xca9d2e = _0x4b0eed[_0x5e9ac0 * 3], _0xa621eb = _0x4b0eed[_0x5e9ac0 * 3 + 1], _0x4b50d7 = _0x4b0eed[_0x4d3d10 * 3], _0x3f6d66 = _0x4b0eed[_0x4d3d10 * 3 + 1], _0x57542c = _0x4b0eed[_0x3c0e5a * 3], _0x327485 = _0x4b0eed[_0x3c0e5a * 3 + 1];
    return [new _0x21fbf.Vector2(_0xca9d2e * 0.04, _0xa621eb * 0.04), new _0x21fbf.Vector2(_0x4b50d7 * 0.04, _0x3f6d66 * 0.04), new _0x21fbf.Vector2(_0x57542c * 0.04, _0x327485 * 0.04)];
  }, generateSideWallUV(_0x4a4ed5, _0x2fd032, _0x23f3af, _0x40c7d3, _0x2c8deb, _0x433dc2) {
    const _0x509f00 = _0x5cb07b;
    let _0x784ad4 = _0x2fd032[_0x23f3af * 3], _0x2e9ed0 = _0x2fd032[_0x23f3af * 3 + 1], _0x1540f2 = _0x2fd032[_0x23f3af * 3 + 2], _0x1acacb = _0x2fd032[_0x40c7d3 * 3], _0x5047c7 = _0x2fd032[_0x40c7d3 * 3 + 1], _0x445844 = _0x2fd032[_0x40c7d3 * 3 + 2], _0x1bbc9d = _0x2fd032[_0x2c8deb * 3], _0x2155d4 = _0x2fd032[_0x2c8deb * 3 + 1], _0xcd8a15 = _0x2fd032[_0x2c8deb * 3 + 2], _0x577ac4 = _0x2fd032[_0x433dc2 * 3], _0x4522e8 = _0x2fd032[_0x433dc2 * 3 + 1], _0xd3ab03 = _0x2fd032[_0x433dc2 * 3 + 2], _0x5d290b = _0x1acacb - _0x784ad4, _0x34a892 = _0x5047c7 - _0x2e9ed0, _0x591c02 = Math.hypot(_0x5d290b, _0x34a892) || 1;
    _0x5d290b /= _0x591c02, _0x34a892 /= _0x591c02;
    let _0x289791 = (_0x784ad4 * _0x5d290b + _0x2e9ed0 * _0x34a892) * _0x2775c6, _0x162738 = (_0x1acacb * _0x5d290b + _0x5047c7 * _0x34a892) * _0x2775c6, _0x5e9eb5 = (_0x1bbc9d * _0x5d290b + _0x2155d4 * _0x34a892) * _0x2775c6, _0x10771a = (_0x577ac4 * _0x5d290b + _0x4522e8 * _0x34a892) * _0x2775c6, _0x429731 = Math.max(0, Math.min(1, _0x1540f2 * _0x4e4407)), _0xd12abc = Math.max(0, Math.min(1, _0x445844 * _0x4e4407)), _0x18ba83 = Math.max(0, Math.min(1, _0xcd8a15 * _0x4e4407)), _0x10f3b6 = Math.max(0, Math.min(1, _0xd3ab03 * _0x4e4407));
    return [new _0x21fbf.Vector2(_0x289791, _0x429731), new _0x21fbf.Vector2(_0x162738, _0xd12abc), new _0x21fbf.Vector2(_0x5e9eb5, _0x18ba83), new _0x21fbf.Vector2(_0x10771a, _0x10f3b6)];
  } };
}
function ba(_0x253fd0) {
  const _0x58fc75 = _0x253fd0.autoClear, _0x4db73a = _0x253fd0.getScissorTest ? _0x253fd0.getScissorTest() : !1;
  try {
    _0x253fd0.autoClear = !0, _0x253fd0.setScissorTest && _0x253fd0.setScissorTest(!1), _0x253fd0.resetState && _0x253fd0.resetState();
    let _0x3702ad = new _0x21fbf.PMREMGenerator(_0x253fd0), _0x3fee30 = new _0x21fbf.Scene(), _0x1482d8 = new _0x21fbf.SphereGeometry(50, 96, 48), _0x3f3ca9 = new _0x21fbf.ShaderMaterial({ side: _0x21fbf.BackSide, depthWrite: !1, uniforms: {}, vertexShader: `
  varying vec3 vPos;
  void main() {
    vPos = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`, fragmentShader: `
  varying vec3 vPos;
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float vnoise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash31(i + vec3(0.0,0.0,0.0));
    float n100 = hash31(i + vec3(1.0,0.0,0.0));
    float n010 = hash31(i + vec3(0.0,1.0,0.0));
    float n110 = hash31(i + vec3(1.0,1.0,0.0));
    float n001 = hash31(i + vec3(0.0,0.0,1.0));
    float n101 = hash31(i + vec3(1.0,0.0,1.0));
    float n011 = hash31(i + vec3(0.0,1.0,1.0));
    float n111 = hash31(i + vec3(1.0,1.0,1.0));
    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);
    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);
    return mix(nxy0, nxy1, f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.50;
    for (int k = 0; k < 5; k++) {
      v += a * vnoise(p);
      p = p * 2.06 + vec3(13.7, 7.3, 19.1);
      a *= 0.50;
    }
    return v;
  }
  void main() {
    vec3 d = normalize(vPos);
    float h = d.y;
    vec3 sunDir = normalize(vec3(0.54, 0.44, 0.58));
    vec3 rimDir = normalize(vec3(-0.62, 0.34, -0.52));
    float sunAmt = max(dot(d, sunDir), 0.0);
    float rimAmt = max(dot(d, rimDir), 0.0);

    // Sculpted photorealistic cumulus clouds (domain-warped 3D FBM, seam-free)
    vec3 q = d * vec3(2.8, 4.2, 2.8);
    float warp = fbm(q * 0.85 + vec3(2.1, 0.0, -1.4));
    float cBase = fbm(q + vec3(warp * 1.15, 0.4, -warp * 0.95));
    float cDet  = fbm(q * 2.35 + vec3(5.3, 1.7, -3.9));
    float cMask = smoothstep(0.41, 0.67, cBase * 0.72 + cDet * 0.34);
    float cLit  = smoothstep(0.28, 0.76, cDet * 0.80 + sunAmt * 0.35 + 0.12);

    // Jagged dark urban skyline profile right at horizon (matches architectural mirror glass)
    float az = atan(d.z, d.x);
    float skylineH = -0.025 + 0.032 * smoothstep(0.35, 0.75, fbm(vec3(cos(az)*4.5, sin(az)*4.5, 1.2)))
                            + 0.022 * step(0.62, hash31(vec3(floor(az * 9.0), 2.0, 5.0)));

    vec3 col;
    if (h >= skylineH) {
      float uh = clamp((h - skylineH) / (1.0 - skylineH), 0.0, 1.0);
      // Cool overcast architectural steel-blue sky matching Blender reference
      vec3 zenith  = vec3(0.11, 0.21, 0.34);
      vec3 midSky  = vec3(0.25, 0.40, 0.57);
      vec3 horizon = vec3(0.66, 0.76, 0.86);
      col = mix(horizon, midSky, smoothstep(0.0, 0.28, uh));
      col = mix(col, zenith, pow(uh, 0.62));
      float cloudBand = smoothstep(0.0, 0.06, uh) * (1.0 - smoothstep(0.60, 0.96, uh));
      vec3 cShadow = vec3(0.24, 0.34, 0.46);
      vec3 cBright = vec3(1.36, 1.42, 1.50);
      col = mix(col, mix(cShadow, cBright, cLit), cMask * cloudBand * 0.94);
    } else {
      float ah = clamp(skylineH - h, 0.0, 1.0);
      // Dark architectural skyline band near horizon, transitioning into high-contrast sky/cloud mirror bounce for flycam pitch 45-65 deg
      vec3 skylineDark = vec3(0.035, 0.060, 0.095);
      vec3 glassDeep   = vec3(0.11, 0.23, 0.36);
      vec3 cloudRefl   = vec3(1.18, 1.28, 1.40);
      vec3 darkGround  = vec3(0.055, 0.090, 0.135);
      float cityEdge = 1.0 - smoothstep(0.0, 0.11, ah);
      col = mix(glassDeep, skylineDark, cityEdge * 0.92);
      // Reflected billowing clouds visible on vertical tower/podium glass when viewed from elevated flycam angles
      float flyBand = smoothstep(0.06, 0.18, ah) * (1.0 - smoothstep(0.58, 0.86, ah));
      col = mix(col, mix(vec3(0.16, 0.29, 0.44), cloudRefl, cLit), cMask * flyBand * 0.86);
      // Architectural urban depth modulation + dark nadir
      float urbanBreak = fbm(vec3(d.xz * 6.5, 3.7));
      col *= (0.76 + 0.44 * urbanBreak);
      col = mix(col, darkGround, smoothstep(0.65, 0.96, ah));
    }
    // Crisp specular sun & warm sky rim highlights for glass edges & champagne copper V-columns
    col += vec3(1.0, 0.96, 0.90) * pow(sunAmt, 84.0) * 2.8;
    col += vec3(0.92, 0.96, 1.0) * pow(sunAmt, 12.0) * 0.22;
    col += vec3(1.0, 0.88, 0.72) * pow(rimAmt, 24.0) * 0.42;
    gl_FragColor = vec4(col, 1.0);
  }
` });
    _0x3fee30.add(new _0x21fbf.Mesh(_0x1482d8, _0x3f3ca9));
    let _0x350d5b = _0x3702ad.fromScene(_0x3fee30, 0);
    return _0x1482d8.dispose(), _0x3f3ca9.dispose(), _0x3702ad.dispose(), _0x350d5b.texture;
  } catch (_0x274cc5) {
    return console.warn("[Qtopia 360] PMREM env fallback:", _0x274cc5), null;
  } finally {
    _0x253fd0.autoClear = _0x58fc75, _0x253fd0.setScissorTest && _0x253fd0.setScissorTest(_0x4db73a), _0x253fd0.resetState && _0x253fd0.resetState();
  }
}
function Mn(_0x29d56c) {
  const _0x182ef1 = a0_0x5df3f;
  let _0x4d2618 = !!(o.data?.geo?.["masterplanImage"] && o.data?.geo?.["masterplanCoords"]);
  o.showMasterplan = _0x4d2618 ? !!_0x29d56c : !1, o.map && o.mapReady && o.map.getLayer("layer-masterplan") && (o.map.setLayoutProperty("layer-masterplan", "visibility", o.showMasterplan ? "visible" : "none"), o.map.getLayer("qt-parcel-outline") && o.map.setPaintProperty("qt-parcel-outline", "line-opacity", o.showMasterplan ? 0.36 : 0.85));
  for (let _0x350f54 of o.glbSitePlinthMeshes || []) _0x350f54.visible = !o.showMasterplan;
  an(), se(), o.map?.triggerRepaint();
}
function ya(_0x3a00fc) {
  const _0x5f4263 = a0_0x5df3f;
  if (o.planTexCache[_0x3a00fc]) return o.planTexCache[_0x3a00fc];
  let _0x4b624b = o.texLoader.load(jt + _0x3a00fc, () => {
    const _0x117498 = _0x5f4263;
    o.map?.triggerRepaint();
  });
  return _0x4b624b.colorSpace = _0x21fbf.SRGBColorSpace, _0x4b624b.anisotropy = 16, o.planTexCache[_0x3a00fc] = _0x4b624b, _0x4b624b;
}
function Xt(_0x33603d, _0x4314c8) {
  const _0x47f55e = a0_0x5df3f;
  let _0x5c8956 = window.maplibregl.MercatorCoordinate.fromLngLat([_0x4314c8, _0x33603d], 0);
  return { x: (_0x5c8956.x - o.mapOriginMerc.x) / o.mapMeterScale, z: (_0x5c8956.y - o.mapOriginMerc.y) / o.mapMeterScale };
}
function rn(_0x59f54d, _0x1270b6) {
  const _0x4e67ce = a0_0x5df3f;
  let [_0x57dd2a, _0x3f892e] = _0x59f54d.viewBox || [1920, 1080], _0x49db4f = _0x59f54d.footprintBBox || [0, 0, _0x57dd2a, _0x3f892e], [_0x4ad1ed, _0x50ba5f, _0x3cf386, _0x1df1a7] = _0x49db4f, _0x32fe32 = Math.max(1, _0x3cf386 - _0x4ad1ed), _0x5c3191 = Math.max(1, _0x1df1a7 - _0x50ba5f), _0xb6890e = (_0x4ad1ed + _0x3cf386) * 0.5, _0x7ef46d = (_0x50ba5f + _0x1df1a7) * 0.5, _0x5519eb = _0x1270b6 / _0x32fe32, _0x5bede8 = _0x5c3191 * _0x5519eb, _0x1608b6 = _0x59f54d.footprintPolys && _0x59f54d.footprintPolys.length ? _0x59f54d.footprintPolys : [[[_0x4ad1ed, _0x50ba5f], [_0x3cf386, _0x50ba5f], [_0x3cf386, _0x1df1a7], [_0x4ad1ed, _0x1df1a7]]], _0x1393a7 = [];
  for (let _0x51e24d of _0x1608b6) {
    if (!_0x51e24d || _0x51e24d.length < 3) continue;
    let _0x19dff0 = new _0x21fbf.Shape();
    _0x51e24d.forEach(([_0x2a787f, _0x43dd91], _0x5e3863) => {
      const _0x35d2d4 = _0x4e67ce;
      let _0x5a4821 = (_0x2a787f - _0xb6890e) * _0x5519eb, _0x3aab9d = -(_0x43dd91 - _0x7ef46d) * _0x5519eb;
      _0x5e3863 === 0 ? _0x19dff0.moveTo(_0x5a4821, _0x3aab9d) : _0x19dff0.lineTo(_0x5a4821, _0x3aab9d);
    }), _0x19dff0.closePath(), _0x1393a7.push(_0x19dff0);
  }
  return { shapes: _0x1393a7, vbW: _0x57dd2a, vbH: _0x3f892e, bcx: _0xb6890e, bcy: _0x7ef46d, mPerPx: _0x5519eb, widthM: _0x1270b6, depthM: _0x5bede8 };
}
function xa(_0x340dba, _0x48ac63, _0x273088, _0x2defc3, _0x55d1f7, _0x55e9b5) {
  const _0x152c29 = a0_0x5df3f;
  let _0xcac2ca = _0x340dba.attributes.position, _0x347008 = new Float32Array(_0xcac2ca.count * 2);
  for (let _0x336e3b = 0; _0x336e3b < _0xcac2ca.count; _0x336e3b++) {
    let _0x3db6a8 = _0xcac2ca.getX(_0x336e3b), _0x492d64 = _0xcac2ca.getY(_0x336e3b), _0x29bd11 = _0x3db6a8 / _0x55e9b5 + _0x2defc3, _0x1036c2 = -_0x492d64 / _0x55e9b5 + _0x55d1f7;
    _0x347008[_0x336e3b * 2] = _0x29bd11 / _0x48ac63, _0x347008[_0x336e3b * 2 + 1] = 1 - _0x1036c2 / _0x273088;
  }
  _0x340dba.setAttribute("uv", new _0x21fbf.BufferAttribute(_0x347008, 2));
}
function Oe(_0x53cdac, _0x1d5e7f) {
  const _0x33cbde = a0_0x5df3f;
  let _0x427a9b = _0x53cdac?.geo || {};
  if (_0x427a9b.floorElevs && _0x427a9b.floorElevs[String(_0x1d5e7f)] !== void 0) return Number(_0x427a9b.floorElevs[String(_0x1d5e7f)]);
  let _0x29c63a = _0x427a9b.floorH || 3.3;
  return Math.max(3.6, (_0x1d5e7f - 1) * _0x29c63a);
}
function Sn(_0x44d707) {
  const _0x17f519 = a0_0x5df3f;
  let _0x23d0c8 = _0x44d707?.geo || {};
  return _0x23d0c8.roofElev ? Number(_0x23d0c8.roofElev) : (_0x44d707?.["floorsTotal"] || 20) * (_0x23d0c8.floorH || 3.3);
}
const _qtQCoast = [[107.05078, 10.32877], [107.05421, 10.32877], [107.05765, 10.32911], [107.06108, 10.32944], [107.06451, 10.32911], [107.06795, 10.32877], [107.07138, 10.32911], [107.07481, 10.32944], [107.07825, 10.32944], [107.08168, 10.32978], [107.08511, 10.33012], [107.08855, 10.3313], [107.09198, 10.33569], [107.09541, 10.3416], [107.09885, 10.3465], [107.10228, 10.35123], [107.10571, 10.35562], [107.10915, 10.35916], [107.11258, 10.36237], [107.11601, 10.36524], [107.11945, 10.36795], [107.12288, 10.37048], [107.12631, 10.37284], [107.12975, 10.37521], [107.13318, 10.3774], [107.13661, 10.37943], [107.14005, 10.38145], [107.14348, 10.38331], [107.14691, 10.38483], [107.15034, 10.38618], [107.15378, 10.38787], [107.15721, 10.39006], [107.16064, 10.39175], [107.16408, 10.39428], [107.16751, 10.39833], [107.17094, 10.40053], [107.17438, 10.40121], [107.17781, 10.40172], [107.18124, 10.40138], [107.18468, 10.40138], [107.18811, 10.40155], [107.19154, 10.40087], [107.19498, 10.40053], [107.19841, 10.37841], [107.20184, 10.33366], [107.20528, 10.3112], [107.20871, 10.3112], [107.21214, 10.3112], [107.21558, 10.3112], [107.21901, 10.32826], [107.22244, 10.36237], [107.22588, 10.37943], [107.22931, 10.37977], [107.23274, 10.38044], [107.23618, 10.38044], [107.23961, 10.38011], [107.24304, 10.38044], [107.24648, 10.38078], [107.24991, 10.38044], [107.25334, 10.38011], [107.25626, 10.38019], [107.25832, 10.3815], [107.26038, 10.38078], [107.26244, 10.38234], [107.2645, 10.38694], [107.26656, 10.38694], [107.26862, 10.39551], [107.27068, 10.39659], [107.27274, 10.39743], [107.2748, 10.40203], [107.27686, 10.40404], [107.27892, 10.40646], [107.28098, 10.409], [107.28304, 10.41165], [107.2851, 10.4141], [107.28716, 10.41664], [107.28922, 10.41885], [107.29128, 10.42092], [107.29334, 10.42309], [107.2954, 10.42499], [107.29746, 10.42689], [107.29952, 10.42869], [107.30158, 10.43061], [107.30484, 10.43346], [107.30827, 10.43633], [107.31171, 10.43936], [107.31514, 10.44223], [107.31857, 10.44494], [107.32201, 10.44747], [107.32544, 10.44949], [107.32887, 10.45067], [107.33231, 10.45101], [107.33574, 10.45135], [107.33917, 10.45253], [107.34261, 10.45422], [107.34604, 10.45591], [107.34947, 10.45777], [107.35291, 10.45979], [107.35634, 10.46182], [107.35977, 10.46384], [107.3632, 10.4657], [107.36664, 10.46705], [107.37007, 10.46772], [107.3735, 10.46806], [107.37694, 10.46823], [107.38037, 10.46823], [107.3838, 10.46857], [107.38724, 10.4689], [107.39067, 10.46874], [107.3941, 10.46857], [107.39754, 10.46857], [107.40097, 10.46857], [107.4044, 10.4684], [107.40784, 10.46772], [107.41127, 10.46688], [107.4147, 10.46671], [107.41814, 10.46722], [107.42157, 10.46789], [107.425, 10.4684], [107.42844, 10.46891], [107.43187, 10.46975], [107.4353, 10.47025], [107.43874, 10.47009], [107.44217, 10.46992], [107.4456, 10.4711], [107.44904, 10.47465], [107.45247, 10.47954], [107.4559, 10.48426], [107.45934, 10.48832], [107.46277, 10.49203], [107.4662, 10.49524], [107.46964, 10.49743], [107.47307, 10.49861], [107.4765, 10.49895], [107.47993, 10.49861], [107.48337, 10.49811], [107.4868, 10.49828]], _qtQSatCache = /* @__PURE__ */ new Map();
let _qtQProtoReg = !1;
function _qtQCoastInfo(_0x3ab4bf) {
  const _0xd98c9a = _qtQCoast, _0x14f547 = _0xd98c9a.length;
  let _0x45e283 = 0;
  if (_0x3ab4bf <= _0xd98c9a[0][0]) _0x45e283 = 0;
  else if (_0x3ab4bf >= _0xd98c9a[_0x14f547 - 1][0]) _0x45e283 = _0x14f547 - 2;
  else {
    let _0x25503d = 0, _0x3d82ef = _0x14f547 - 1;
    for (; _0x3d82ef - _0x25503d > 1; ) {
      let _0x71fda6 = _0x25503d + _0x3d82ef >> 1;
      _0xd98c9a[_0x71fda6][0] <= _0x3ab4bf ? _0x25503d = _0x71fda6 : _0x3d82ef = _0x71fda6;
    }
    _0x45e283 = _0x25503d;
  }
  const _0x5664a2 = _0xd98c9a[_0x45e283], _0x1d3b5a = _0xd98c9a[_0x45e283 + 1], _0x5b6518 = Math.max(1e-6, _0x1d3b5a[0] - _0x5664a2[0]), _0x53716f = _0x1d3b5a[1] - _0x5664a2[1], _0x5e5f21 = (_0x3ab4bf - _0x5664a2[0]) / _0x5b6518, _0x43dcae = _0x5664a2[1] + _0x5e5f21 * _0x53716f, _0x39a1da = _0x53716f / _0x5b6518, _0x5f48c3 = 1 / Math.sqrt(1 + _0x39a1da * _0x39a1da);
  return [_0x43dcae, _0x5f48c3];
}
function _qtRegisterQtopiaTropicalSat() {
  if (_qtQProtoReg || !window.maplibregl || typeof window.maplibregl.addProtocol != "function") return;
  _qtQProtoReg = !0;
  const _0xedb0e8 = (_0x84185, _0x6b6848, _0x53671c) => {
    let _0x8988a1 = (_0x53671c - _0x84185) / (_0x6b6848 - _0x84185);
    return _0x8988a1 <= 0 ? 0 : _0x8988a1 >= 1 ? 1 : _0x8988a1 * _0x8988a1 * (3 - 2 * _0x8988a1);
  }, _0x56fa95 = (_0x38270d) => _0x38270d < 0 ? 0 : _0x38270d > 255 ? 255 : _0x38270d | 0;
  window.maplibregl.addProtocol("qtopia-sat", async (_0xdba674, _0xba693) => {
    const _0x49133d = String(_0xdba674.url || "").match(/^qtopia-sat:\/\/(google|esri)\/(\d+)\/(\d+)\/(\d+)/);
    if (!_0x49133d) throw new Error("Bad qtopia-sat url");
    const _0x2bd1bf = _0x49133d[1], _0x4a5f55 = parseInt(_0x49133d[2], 10), _0x43956d = parseInt(_0x49133d[3], 10), _0x1e5d74 = parseInt(_0x49133d[4], 10), _0x3d2f68 = _0x2bd1bf + "/" + _0x4a5f55 + "/" + _0x43956d + "/" + _0x1e5d74, _0x2ab417 = _qtQSatCache.get(_0x3d2f68);
    if (_0x2ab417) return { data: _0x2ab417.slice(0) };
    const _0x301a9a = _0x2bd1bf === "esri" ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/" + _0x4a5f55 + "/" + _0x1e5d74 + "/" + _0x43956d : "https://mt" + (_0x43956d + _0x1e5d74 & 3) + ".google.com/vt/lyrs=s&x=" + _0x43956d + "&y=" + _0x1e5d74 + "&z=" + _0x4a5f55, _0x3bbcf3 = await fetch(_0x301a9a, { mode: "cors", signal: _0xba693?.signal });
    if (!_0x3bbcf3.ok) throw new Error("Tile HTTP " + _0x3bbcf3.status);
    const _0x213539 = await _0x3bbcf3.blob(), _0x448e84 = await createImageBitmap(_0x213539), _0x31b406 = _0x448e84.width || 256, _0x275075 = _0x448e84.height || 256, _0x28f77d = document.createElement("canvas");
    _0x28f77d.width = _0x31b406, _0x28f77d.height = _0x275075;
    const _0x270add = _0x28f77d.getContext("2d", { willReadFrequently: !0 });
    _0x270add.drawImage(_0x448e84, 0, 0, _0x31b406, _0x275075);
    try {
      _0x448e84.close && _0x448e84.close();
    } catch {
    }
    const _0x5e5982 = _0x270add.getImageData(0, 0, _0x31b406, _0x275075), _0x4ce7d3 = _0x5e5982.data, _0x3122e2 = Math.pow(2, _0x4a5f55), _0x12be97 = 1 / _0x3122e2, _0xa01f73 = new Float64Array(_0x31b406), _0x50eeaa = new Float64Array(_0x31b406);
    for (let _0x4c4ffe = 0; _0x4c4ffe < _0x31b406; _0x4c4ffe++) {
      const _0x47e6da = (_0x43956d + (_0x4c4ffe + 0.5) / _0x31b406) * _0x12be97 * 360 - 180, _0x55ac54 = _qtQCoastInfo(_0x47e6da);
      _0xa01f73[_0x4c4ffe] = _0x55ac54[0], _0x50eeaa[_0x4c4ffe] = _0x55ac54[1];
    }
    const _0x1d0b96 = new Float64Array(_0x275075);
    for (let _0x226376 = 0; _0x226376 < _0x275075; _0x226376++) {
      const _0x5d1cf7 = Math.PI * (1 - 2 * (_0x1e5d74 + (_0x226376 + 0.5) / _0x275075) * _0x12be97);
      _0x1d0b96[_0x226376] = Math.atan(Math.sinh(_0x5d1cf7)) * 57.29577951308232;
    }
    for (let _0x240756 = 0; _0x240756 < _0x275075; _0x240756++) {
      const _0x4e95f3 = _0x1d0b96[_0x240756], _0x5e1ced = _0x240756 * _0x31b406 * 4;
      for (let _0xde16a = 0; _0xde16a < _0x31b406; _0xde16a++) {
        const _0x7dbd6c = _0x5e1ced + _0xde16a * 4, _0x3230a1 = _0x4ce7d3[_0x7dbd6c], _0xc87a88 = _0x4ce7d3[_0x7dbd6c + 1], _0x15f1eb = _0x4ce7d3[_0x7dbd6c + 2], _0x34088c = (_0xa01f73[_0xde16a] - _0x4e95f3) * 110600 * _0x50eeaa[_0xde16a];
        let _0x4529c0 = _0x3230a1, _0x189656 = _0xc87a88, _0x5bd941 = _0x15f1eb;
        const _0x324585 = 0.299 * _0x4529c0 + 0.587 * _0x189656 + 0.114 * _0x5bd941, _0x5304b9 = _0x4529c0 > _0x189656 ? _0x4529c0 > _0x5bd941 ? _0x4529c0 : _0x5bd941 : _0x189656 > _0x5bd941 ? _0x189656 : _0x5bd941, _0x315536 = (_0x189656 - _0x5bd941) / (_0x5304b9 > 1 ? _0x5304b9 : 1), _0x518604 = _0xedb0e8(0.08, 0.22, _0x315536) * _0xedb0e8(-6, 10, _0x189656 - _0x4529c0 * 0.93) * (1 - _0xedb0e8(138, 190, _0x324585));
        if (_0x34088c < -8 && _0x518604 > 0.01) {
          const _0x1d3c16 = Math.pow(_0x324585 / 255, 0.88) * 255, _0x10d894 = _0x1d3c16 / (_0x324585 > 16 ? _0x324585 : 16), _0x5f078c = _0x4529c0 * _0x10d894 * 0.9, _0x52c69e = _0x189656 * _0x10d894 * 1.12 + 4, _0x1c7ea5 = _0x5bd941 * _0x10d894 * 0.84, _0x5473b3 = _0x518604 * 0.6;
          _0x4529c0 += (_0x5f078c - _0x4529c0) * _0x5473b3, _0x189656 += (_0x52c69e - _0x189656) * _0x5473b3, _0x5bd941 += (_0x1c7ea5 - _0x5bd941) * _0x5473b3;
        }
        _0x4ce7d3[_0x7dbd6c] = _0x56fa95(_0x4529c0), _0x4ce7d3[_0x7dbd6c + 1] = _0x56fa95(_0x189656), _0x4ce7d3[_0x7dbd6c + 2] = _0x56fa95(_0x5bd941);
      }
    }
    _0x270add.putImageData(_0x5e5982, 0, 0);
    const _0x3aebf1 = await new Promise((_0x416b47) => _0x28f77d.toBlob(_0x416b47, "image/jpeg", 0.9)), _0x23e9bc = await _0x3aebf1.arrayBuffer();
    if (_qtQSatCache.size > 320) {
      const _0x2542b5 = _qtQSatCache.keys().next().value;
      _qtQSatCache.delete(_0x2542b5);
    }
    return _qtQSatCache.set(_0x3d2f68, _0x23e9bc), { data: _0x23e9bc.slice(0) };
  });
}
function va(_0x3a107e, _0x4be24d) {
  const _0x4f7a05 = a0_0x5df3f;
  let _0x13adaf = { type: "FeatureCollection", features: (_0x3a107e.parcelPolys && _0x3a107e.parcelPolys.length ? _0x3a107e.parcelPolys : _0x3a107e.parcelPoly && _0x3a107e.parcelPoly.length >= 3 ? [_0x3a107e.parcelPoly] : []).filter((_0x330874) => _0x330874 && _0x330874.length >= 3).map((_0x414fce) => ({ type: "Feature", geometry: { type: "Polygon", coordinates: [_0x414fce.map(([_0x3b0184, _0x38fdb0]) => [_0x38fdb0, _0x3b0184])] } })) }, _0x374811 = { "sat-esri": { type: "raster", tiles: fe(he) === "qtopia" ? (_qtRegisterQtopiaTropicalSat(), ["qtopia-sat://esri/{z}/{x}/{y}"]) : ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"], tileSize: 256, maxzoom: 17, attribution: "Esri World Imagery" }, "sat-google": { type: "raster", tiles: fe(he) === "qtopia" ? (_qtRegisterQtopiaTropicalSat(), ["qtopia-sat://google/{z}/{x}/{y}"]) : ["https://mt0.google.com/vt/lyrs=s&x={x}&y={y}&z={z}", "https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}", "https://mt2.google.com/vt/lyrs=s&x={x}&y={y}&z={z}", "https://mt3.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"], tileSize: 256, maxzoom: 18, attribution: "Satellite" }, "qt-parcel": { type: "geojson", data: _0x13adaf } }, _0x2dd9f8 = [{ id: "bg", type: "background", paint: { "background-color": "#0b1526" } }];
  _0x3a107e.satCoords && o.data?.satImage && (_0x374811["qt-sat-local"] = { type: "image", url: jt + o.data.satImage, coordinates: _0x3a107e.satCoords }, _0x2dd9f8.push({ id: "layer-sat-local", type: "raster", source: "qt-sat-local", paint: { "raster-fade-duration": 0 } })), _0x2dd9f8.push({ id: "layer-sat-esri", type: "raster", source: "sat-esri", layout: { visibility: _0x4be24d === "esri" ? "visible" : "none" }, paint: { "raster-fade-duration": 0, "raster-saturation": 0.08, "raster-contrast": 0.05 } }, { id: "layer-sat-google", type: "raster", source: "sat-google", layout: { visibility: _0x4be24d === "google" ? "visible" : "none" }, paint: { "raster-fade-duration": 0, "raster-saturation": 0.06, "raster-contrast": 0.05 } });
  let _0x3b9b4d = [];
  for (let _0x81f1d4 of _0x3a107e.corridors || []) for (let _0x3e1730 of _0x81f1d4.lines || []) _0x3e1730.length >= 2 && _0x3b9b4d.push({ type: "Feature", properties: { color: _0x81f1d4.color || "#fbbf24", width: _0x81f1d4.width || 4, name: _0x81f1d4.name || "" }, geometry: { type: "LineString", coordinates: _0x3e1730 } });
  _0x3b9b4d.length && (_0x374811["qt-corridors"] = { type: "geojson", data: { type: "FeatureCollection", features: _0x3b9b4d } }, _0x2dd9f8.push({ id: "layer-corridors-glow", type: "line", source: "qt-corridors", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["get", "color"], "line-width": ["interpolate", ["linear"], ["zoom"], 12.5, 5, 15, 7.5, 17.5, 10], "line-opacity": 0.14, "line-blur": 3 } }, { id: "layer-corridors-core", type: "line", source: "qt-corridors", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["get", "color"], "line-width": ["interpolate", ["linear"], ["zoom"], 12.5, 1.6, 15, 2.2, 17.5, 2.8], "line-opacity": 0.46 } }));
  let _0x4505a6 = !!(_0x3a107e.masterplanImage && _0x3a107e.masterplanCoords);
  return _0x4505a6 && (_0x374811["qt-masterplan"] = { type: "image", url: jt + _0x3a107e.masterplanImage, coordinates: _0x3a107e.masterplanCoords }, _0x2dd9f8.push({ id: "layer-masterplan", type: "raster", source: "qt-masterplan", layout: { visibility: o.showMasterplan ? "visible" : "none" }, paint: { "raster-fade-duration": 0, "raster-resampling": "linear" } })), _0x2dd9f8.push({ id: "qt-parcel-fill", type: "fill", source: "qt-parcel", paint: { "fill-color": "#f59e0b", "fill-opacity": _0x3a107e.glb || _0x4505a6 ? 0 : 0.11 } }, { id: "qt-parcel-outline", type: "line", source: "qt-parcel", paint: { "line-color": "#fbbf24", "line-width": _0x3a107e.glb ? 2 : 2.8, "line-opacity": _0x4505a6 && o.showMasterplan ? 0.36 : _0x3a107e.glb ? 0.82 : 0.92 } }), { version: 8, sources: _0x374811, layers: _0x2dd9f8 };
}
function Ke(_0x680ead, _0x36d5f6, _0xbd879c) {
  const _0x3ac4f5 = a0_0x5df3f;
  let _0x1c2ba1 = _0x680ead.lat, _0x12f330 = _0x680ead.lon;
  if (_0xbd879c > 4 && _0x680ead.elev > 0.5) {
    let _0x2900f3 = _0x680ead.elev * Math.tan(_0x21fbf.MathUtils.degToRad(_0xbd879c)), _0x3bd79d = _0x21fbf.MathUtils.degToRad(_0x36d5f6), _0x4da25f = _0x2900f3 * Math.cos(_0x3bd79d), _0x34546b = _0x2900f3 * Math.sin(_0x3bd79d);
    _0x1c2ba1 += _0x4da25f / 111320, _0x12f330 += _0x34546b / (111320 * Math.cos(_0x21fbf.MathUtils.degToRad(_0x680ead.lat)));
  }
  return [_0x12f330, _0x1c2ba1];
}
function wa() {
  const _0x53a003 = a0_0x5df3f;
  return o.mode !== "floor" || o.activeFloorGroupIdx === null ? !1 : !!o.data?.towers?.[o.activeTowerIdx]?.["floorGroups"]?.[o.activeFloorGroupIdx]?.isAmenity;
}
function _e() {
  const _0x91d138 = a0_0x5df3f;
  let _0x5535d1 = document.body.classList.contains("qt3d-cinematic-on"), _0x17c7a5 = document.body.classList.contains("qt3d-sb-hidden"), _0x34fca3 = !!o.studioCtrl?.["isDrawerOpen"]?.();
  if (o.mode === "overview3d") return _0x5535d1 || _0x17c7a5 ? { left: 20, right: 20, top: 56, bottom: 72 } : window.innerWidth > 900 ? { left: 270, right: 20, top: 68, bottom: 72 } : { left: 10, right: 10, top: 68, bottom: 76 };
  let _0x2acd3c = wa() && !x.amenityPanel?.classList.contains("is-collapsed");
  if (window.innerWidth > 900) {
    let _0x3f9c27 = _0x34fca3 ? 368 : _0x2acd3c ? window.innerWidth > 1180 ? 355 : 310 : 30;
    return { left: _0x5535d1 || _0x17c7a5 ? 24 : 290, right: _0x3f9c27, top: _0x5535d1 ? 56 : 88, bottom: 32 };
  }
  return { left: 16, right: 16, top: 105, bottom: _0x34fca3 ? 240 : _0x2acd3c ? 160 : 36 };
}
function Se(_0x4555ea, _0xad0d2f, _0x4d95f5 = null) {
  const _0x3875f6 = a0_0x5df3f;
  if (!o.map || !o.mapOrbitPivot) return;
  let _0x142f74 = o.studioCtrl?.["isBalconyMode"]?.() ? 82 : 78, _0x22791a = Math.max(4, Math.min(_0x142f74, _0xad0d2f)), _0x1a8291 = { center: Ke(o.mapOrbitPivot, _0x4555ea, _0x22791a), bearing: _0x4555ea, pitch: _0x22791a, padding: _e() };
  _0x4d95f5 !== null && (_0x1a8291.zoom = _0x4d95f5), o.map.jumpTo(_0x1a8291);
}
function Co() {
  const _0x4f44ac = a0_0x5df3f;
  if (o.map || !window.maplibregl || !x.mapWrap || !o.data?.geo) return;
  let _0x1aab4f = o.data.geo;
  o.satProvider = _0x1aab4f.satProvider || "esri", an();
  let _0x3733fa = [_0x1aab4f.center[1], _0x1aab4f.center[0]];
  o.mapOriginMerc = window.maplibregl.MercatorCoordinate.fromLngLat(_0x3733fa, 0), o.mapMeterScale = o.mapOriginMerc.meterInMercatorCoordinateUnits();
  let _0x5f4262 = new window.maplibregl.Map({ container: x.mapWrap, style: va(_0x1aab4f, o.satProvider), center: _0x3733fa, zoom: _0x1aab4f.overviewZoom ?? (_0x1aab4f.initZoom || 17.85) - 0.55, pitch: 56, bearing: _0x1aab4f.overviewBearing ?? Be().overviewBearing ?? _0x1aab4f.initBearing ?? 30, maxPitch: 83, minZoom: 12.4, maxZoom: 22.8, fadeDuration: 0, antialias: !0, preserveDrawingBuffer: !0, attributionControl: !0 });
  o.map = _0x5f4262, _0x5f4262.dragPan.disable(), _0x5f4262.dragRotate.disable(), o.mapMarkers = [], o.infraLabels = [];
  let _0x3b12a5 = document.getElementById("qt3d-infra-layer");
  if (!_0x3b12a5 && x.mapWrap && (_0x3b12a5 = document.createElement("div"), _0x3b12a5.id = "qt3d-infra-layer", x.mapWrap.appendChild(_0x3b12a5)), x.infraLayer = _0x3b12a5, _0x3b12a5) {
    _0x3b12a5.innerHTML = "";
    let _0x4097ac = { near: 0, infra: 1, region: 2 }, _0x22c293 = [..._0x1aab4f.landmarks || []].sort((_0x1dea6f, _0x2293b2) => (_0x4097ac[_0x1dea6f.tier] ?? 2) - (_0x4097ac[_0x2293b2.tier] ?? 2));
    for (let _0x51eb77 of _0x22c293) {
      let _0x139e7a = document.createElement("div");
      _0x139e7a.className = "qt3d-lm-callout is-".concat(_0x51eb77.tier || "region", " is-").concat(_0x51eb77.kind || "landmark"), _0x139e7a.style.display = "none", _0x139e7a.innerHTML = '<div class="qt3d-lm-box">'.concat(_0x51eb77.label, '</div><div class="qt3d-lm-stem"></div><div class="qt3d-lm-dot"></div>');
      let _0x337d69 = Xt(_0x51eb77.lat, _0x51eb77.lon);
      _0x3b12a5.appendChild(_0x139e7a), o.infraLabels.push({ lm: _0x51eb77, el: _0x139e7a, worldPos: new _0x21fbf.Vector3(_0x337d69.x, 0.25, _0x337d69.z), cachedW: 0, cachedH: 0 });
    }
    document.fonts?.ready?.then(() => {
      const _0x57e4f6 = _0x4f44ac;
      for (let _0x44a9db of o.infraLabels || []) _0x44a9db.cachedW = 0, _0x44a9db.fontMeasured = !1;
      o.map?.triggerRepaint();
    });
  }
  let _0x1dc587 = { id: "qt3d-grounded-layer", type: "custom", renderingMode: "3d", onAdd(_0x5d6cf9, _0x3d429f) {
    const _0x38eaa1 = _0x4f44ac;
    o.mapCamera = new _0x21fbf.Camera(), o.mapCamera.matrixAutoUpdate = !1, o.mapCamera.matrixWorldAutoUpdate = !1, o.mapScene = new _0x21fbf.Scene(), o.mapRenderer = new _0x21fbf.WebGLRenderer({ canvas: _0x5d6cf9.getCanvas(), context: _0x3d429f, antialias: !0 }), o.mapRenderer.autoClear = !1, o.mapRenderer.localClippingEnabled = !0, o.mapRenderer.outputColorSpace = _0x21fbf.SRGBColorSpace, o.mapRenderer.toneMapping = _0x21fbf.ACESFilmicToneMapping, o.mapRenderer.toneMappingExposure = he === "the-orbis-thu-thiem" ? 1.02 : fe(he) === "qtopia" ? 1.14 : 1.05, o.mapScene.environment = ba(o.mapRenderer), o.mapScene.add(new _0x21fbf.HemisphereLight(he === "the-orbis-thu-thiem" ? "#d8e6f5" : fe(he) === "qtopia" ? "#e2f5ff" : "#dff0ff", he === "the-orbis-thu-thiem" ? "#4c5662" : fe(he) === "qtopia" ? "#4e8878" : "#6c7680", he === "the-orbis-thu-thiem" ? 0.52 : fe(he) === "qtopia" ? 0.86 : 0.72));
    let _0x10da62 = new _0x21fbf.DirectionalLight(he === "the-orbis-thu-thiem" ? "#fff8f0" : "#fff6e8", he === "the-orbis-thu-thiem" ? 1.32 : 2.08);
    _0x10da62.position.set(220, 290, 175), o.mapScene.add(_0x10da62);
    let _0x4d27b1 = new _0x21fbf.DirectionalLight(he === "the-orbis-thu-thiem" ? "#b8d4f2" : "#bfd9f8", he === "the-orbis-thu-thiem" ? 0.45 : 0.56);
    _0x4d27b1.position.set(-190, 165, -165), o.mapScene.add(_0x4d27b1);
    let _0x15293f = new _0x21fbf.DirectionalLight(he === "the-orbis-thu-thiem" ? "#f5d79b" : "#fde68a", he === "the-orbis-thu-thiem" ? 0.28 : 0.3);
    _0x15293f.position.set(85, 115, -225), o.mapScene.add(_0x15293f), o.glbContainer = new _0x21fbf.Group(), o.mapScene.add(o.glbContainer), o.glbScene && (o.glbContainer.add(o.glbScene), o.glbContainer.updateMatrixWorld(!0)), o.mapRootGroup = new _0x21fbf.Group(), o.mapScene.add(o.mapRootGroup);
  }, render(_0x1b4298, _0x3dcc74) {
    const _0x5c3886 = _0x4f44ac;
    if (!o.mapRenderer || !o.mapScene || !o.mapCamera) return;
    let _0x57f7ab = Array.isArray(_0x3dcc74) || ArrayBuffer.isView(_0x3dcc74) ? _0x3dcc74 : _0x3dcc74?.["defaultProjectionData"]?.mainMatrix;
    if (!_0x57f7ab) return;
    let _0xd5e913 = o.mapOriginMerc.x, _0x3c34c4 = o.mapOriginMerc.y, _0x4e4222 = o.mapOriginMerc.z || 0, _0x1aa94a = o.mapMeterScale, _0x475505 = o._mvp64 || (o._mvp64 = new Float64Array(16));
    for (let _0x9bb1d2 = 0; _0x9bb1d2 < 4; _0x9bb1d2++) {
      let _0x39f3dd = _0x57f7ab[_0x9bb1d2 + 0], _0xda1a57 = _0x57f7ab[_0x9bb1d2 + 4], _0x2672c8 = _0x57f7ab[_0x9bb1d2 + 8], _0x2242d1 = _0x57f7ab[_0x9bb1d2 + 12];
      _0x475505[_0x9bb1d2 + 0] = _0x39f3dd * _0x1aa94a, _0x475505[_0x9bb1d2 + 4] = _0x2672c8 * _0x1aa94a, _0x475505[_0x9bb1d2 + 8] = _0xda1a57 * _0x1aa94a, _0x475505[_0x9bb1d2 + 12] = _0x39f3dd * _0xd5e913 + _0xda1a57 * _0x3c34c4 + _0x2672c8 * _0x4e4222 + _0x2242d1;
    }
    o.mapLastMVP.fromArray(_0x475505), o.mapCamera.projectionMatrix.fromArray(_0x475505), o.mapCamera.matrixWorld.identity(), o.mapCamera.matrixWorldInverse.identity();
    try {
      let _0x479cfc = NaN, _0x9bbc6c = NaN, _0x4e9c57 = NaN, _0x4537ef = o.map?.transform?.getCameraPosition?.();
      if (_0x4537ef && _0x4537ef.lngLat && typeof maplibregl < "u" && maplibregl.MercatorCoordinate) {
        let _0x78ae61 = maplibregl.MercatorCoordinate.fromLngLat(_0x4537ef.lngLat, _0x4537ef.altitude || 0);
        _0x479cfc = (_0x78ae61.x - _0xd5e913) / _0x1aa94a, _0x9bbc6c = (_0x78ae61.z - _0x4e4222) / _0x1aa94a, _0x4e9c57 = (_0x78ae61.y - _0x3c34c4) / _0x1aa94a;
      } else {
        let _0x427a3b = _0x475505[0], _0x1783b1 = _0x475505[4], _0x475117 = _0x475505[8], _0x1716f4 = -_0x475505[12], _0xb8d9b6 = _0x475505[1], _0x272d97 = _0x475505[5], _0x76e53f = _0x475505[9], _0x316057 = -_0x475505[13], _0x1eace7 = _0x475505[3], _0x29ef8e = _0x475505[7], _0x1a3683 = _0x475505[11], _0x1c820a = -_0x475505[15], _0x49b94f = _0x427a3b * (_0x272d97 * _0x1a3683 - _0x76e53f * _0x29ef8e) - _0x1783b1 * (_0xb8d9b6 * _0x1a3683 - _0x76e53f * _0x1eace7) + _0x475117 * (_0xb8d9b6 * _0x29ef8e - _0x272d97 * _0x1eace7);
        Math.abs(_0x49b94f) > 1e-18 && (_0x479cfc = (_0x1716f4 * (_0x272d97 * _0x1a3683 - _0x76e53f * _0x29ef8e) - _0x1783b1 * (_0x316057 * _0x1a3683 - _0x76e53f * _0x1c820a) + _0x475117 * (_0x316057 * _0x29ef8e - _0x272d97 * _0x1c820a)) / _0x49b94f, _0x9bbc6c = (_0x427a3b * (_0x316057 * _0x1a3683 - _0x76e53f * _0x1c820a) - _0x1716f4 * (_0xb8d9b6 * _0x1a3683 - _0x76e53f * _0x1eace7) + _0x475117 * (_0xb8d9b6 * _0x1c820a - _0x316057 * _0x1eace7)) / _0x49b94f, _0x4e9c57 = (_0x427a3b * (_0x272d97 * _0x1c820a - _0x316057 * _0x29ef8e) - _0x1783b1 * (_0xb8d9b6 * _0x1c820a - _0x316057 * _0x1eace7) + _0x1716f4 * (_0xb8d9b6 * _0x29ef8e - _0x272d97 * _0x1eace7)) / _0x49b94f);
      }
      if (Number.isFinite(_0x479cfc) && Number.isFinite(_0x9bbc6c) && Number.isFinite(_0x4e9c57)) {
        let _0x128eee = o._pcam64 || (o._pcam64 = new Float64Array(16));
        for (let _0x557190 = 0; _0x557190 < 4; _0x557190++)
          _0x128eee[_0x557190] = _0x475505[_0x557190], _0x128eee[_0x557190 + 4] = _0x475505[_0x557190 + 4], _0x128eee[_0x557190 + 8] = _0x475505[_0x557190 + 8], _0x128eee[_0x557190 + 12] = _0x475505[_0x557190] * _0x479cfc + _0x475505[_0x557190 + 4] * _0x9bbc6c + _0x475505[_0x557190 + 8] * _0x4e9c57 + _0x475505[_0x557190 + 12];
        o.mapCamera.projectionMatrix.fromArray(_0x128eee), o.mapCamera.matrixWorld.makeTranslation(_0x479cfc, _0x9bbc6c, _0x4e9c57), o.mapCamera.matrixWorldInverse.makeTranslation(-_0x479cfc, -_0x9bbc6c, -_0x4e9c57), o.mapCamera.position.set(_0x479cfc, _0x9bbc6c, _0x4e9c57);
      }
    } catch {
    }
    let _0x503a67 = Math.min(o.clock.getDelta(), 0.05), _0x103e1c = !1;
    for (let _0x2db8a5 of o.floorUnitItems) {
      let _0xb06629 = _0x2db8a5.targetY - _0x2db8a5.mesh.position.y;
      Math.abs(_0xb06629) > 0.015 && (_0x2db8a5.mesh.position.y += _0xb06629 * Math.min(1, _0x503a67 * 15), _0x103e1c = !0);
    }
    o.mapRenderer.resetState(), o.mapRenderer.render(o.mapScene, o.mapCamera), Ma(), o.studioCtrl?.["updateOverlayPerFrame"]?.(), x.compassDial && (x.compassDial.style.transform = "rotate(".concat((-_0x5f4262.getBearing()).toFixed(1), "deg)")), _0x103e1c && _0x5f4262.triggerRepaint();
  } };
  _0x5f4262.on("style.load", () => {
    const _0x19a7cf = _0x4f44ac;
    try {
      typeof _0x5f4262.setSky == "function" && _0x5f4262.setSky(fe(he) === "qtopia" ? { "sky-color": "#3d88d6", "sky-horizon-blend": 0.46, "horizon-color": "#d8ecfa", "horizon-fog-blend": 0.3, "fog-color": "#cfe4f4", "fog-ground-blend": 0.1 } : { "sky-color": "#529ce0", "sky-horizon-blend": 0.52, "horizon-color": "#f5dfc0", "horizon-fog-blend": 0.48, "fog-color": "#d7e6f5", "fog-ground-blend": 0.16 });
    } catch {
    }
    if (_0x5f4262.getLayer("qt3d-grounded-layer") || _0x5f4262.addLayer(_0x1dc587), o.mapReady = !0, o.mapPendingBuild) {
      let _0x2b7a77 = o.mapPendingBuild;
      o.mapPendingBuild = null, _0x2b7a77.kind === "overview3d" ? (An(), Pe(void 0, void 0, 0, !1)) : (Nn(_0x2b7a77.towerIdx, _0x2b7a77.floorNum, _0x2b7a77.group), Ee(o.data.towers[_0x2b7a77.towerIdx], _0x2b7a77.floorNum, o.is2DView, !1));
    }
  });
  let _0xa920c1 = _0x5f4262.getCanvas();
  _0xa920c1.addEventListener("contextmenu", (_0x583f35) => _0x583f35.preventDefault()), _0xa920c1.addEventListener("pointerdown", (_0x473acd) => {
    const _0x40c31b = _0x4f44ac;
    if (x.unitModal.classList.contains("is-open") || o.mode !== "overview3d" && o.mode !== "floor") return;
    if (o.mapActivePointers.add(_0x473acd.pointerId), o.mapPointerDown = { x: _0x473acd.clientX, y: _0x473acd.clientY, time: performance.now() }, o.mapOrbitVel.bearing = 0, o.mapOrbitVel.pitch = 0, o.pendingOrbit = null, _0x5f4262.stop(), o.mapActivePointers.size > 1) {
      o.mapOrbitDrag = null;
      return;
    }
    let _0xcb11ec = _0x473acd.button === 2 || _0x473acd.shiftKey;
    if (o.mapAutoSpin && (o.mapAutoSpin = !1, Fe(), se()), o.mode === "overview3d" && !_0xcb11ec) {
      let _0x22b542 = _0x5f4262.getCenter();
      o.mapOrbitPivot = { lat: _0x22b542.lat, lon: _0x22b542.lng, elev: 0 };
    }
    o.mapOrbitDrag = { pointerId: _0x473acd.pointerId, mode: _0xcb11ec ? "pan" : "orbit", lastX: _0x473acd.clientX, lastY: _0x473acd.clientY, startX: _0x473acd.clientX, startY: _0x473acd.clientY, bearing: _0x5f4262.getBearing(), pitch: _0x5f4262.getPitch(), moved: !1 };
    try {
      _0xa920c1.setPointerCapture(_0x473acd.pointerId);
    } catch {
    }
  }), _0xa920c1.addEventListener("pointermove", (_0x56d359) => {
    const _0x5edddf = _0x4f44ac;
    if (!x.unitModal.classList.contains("is-open") && !(o.mode !== "overview3d" && o.mode !== "floor")) {
      if (o.mapOrbitDrag && o.mapOrbitDrag.pointerId === _0x56d359.pointerId) {
        let _0x1582ec = _0x56d359.clientX - o.mapOrbitDrag.lastX, _0x314c23 = _0x56d359.clientY - o.mapOrbitDrag.lastY;
        if (o.mapOrbitDrag.lastX = _0x56d359.clientX, o.mapOrbitDrag.lastY = _0x56d359.clientY, Math.hypot(_0x56d359.clientX - o.mapOrbitDrag.startX, _0x56d359.clientY - o.mapOrbitDrag.startY) > 4 && (o.mapOrbitDrag.moved = !0, ee(), o.overviewHoverRing && (o.overviewHoverRing.visible = !1)), !o.mapOrbitDrag.moved) return;
        if (o.mapOrbitDrag.mode === "orbit") {
          let _0x107198 = o.cinematicDamp ? 0.55 : 1, _0x57da44 = -_0x1582ec * 0.34 * _0x107198, _0x246212 = -_0x314c23 * 0.22 * _0x107198, _0x5c03d2 = o.studioCtrl?.["isBalconyMode"]?.() ? 82 : 78;
          o.mapOrbitDrag.bearing += _0x57da44, o.mapOrbitDrag.pitch = Math.max(4, Math.min(_0x5c03d2, o.mapOrbitDrag.pitch + _0x246212)), o.mapOrbitVel.bearing = o.mapOrbitVel.bearing * 0.45 + _0x57da44 * 0.55, o.mapOrbitVel.pitch = o.mapOrbitVel.pitch * 0.45 + _0x246212 * 0.45, o.is2DView && o.mapOrbitDrag.pitch > 10 && (o.is2DView = !1, We()), o.pendingOrbit = { bearing: o.mapOrbitDrag.bearing, pitch: o.mapOrbitDrag.pitch };
        } else {
          _0x5f4262.panBy([-_0x1582ec, -_0x314c23], { duration: 0 });
          let _0x1c2063 = _0x5f4262.getCenter();
          o.mapOrbitPivot && (o.mapOrbitPivot.lat = _0x1c2063.lat, o.mapOrbitPivot.lon = _0x1c2063.lng);
        }
        return;
      }
      if (_0x56d359.buttons !== 0) {
        ee();
        return;
      }
      if (o.mode === "floor") {
        let _0x2b6111 = fo(_0x56d359.clientX, _0x56d359.clientY);
        _0x2b6111 >= 0 ? qe(_0x2b6111, _0x56d359.clientX, _0x56d359.clientY) : qe(-1);
      } else o.mode === "overview3d" && ka(_0x56d359.clientX, _0x56d359.clientY);
    }
  });
  let _0x9f2ec6 = (_0x438aa3) => {
    const _0x336bc5 = _0x4f44ac;
    o.mapActivePointers.delete(_0x438aa3.pointerId);
    let _0x49f378 = o.mapOrbitDrag, _0x366649 = _0x49f378 ? _0x49f378.moved : !1;
    if (_0x49f378 && _0x49f378.pointerId === _0x438aa3.pointerId) {
      o.mapOrbitDrag = null;
      try {
        _0xa920c1.releasePointerCapture(_0x438aa3.pointerId);
      } catch {
      }
    }
    if (!o.mapPointerDown) return;
    let _0x5b6e34 = Math.hypot(_0x438aa3.clientX - o.mapPointerDown.x, _0x438aa3.clientY - o.mapPointerDown.y);
    if (o.mapPointerDown = null, !(_0x366649 || _0x5b6e34 > 6 || x.unitModal.classList.contains("is-open"))) {
      if (o.mode === "floor") {
        let _0x501c60 = fo(_0x438aa3.clientX, _0x438aa3.clientY);
        _0x501c60 >= 0 && cn(_0x501c60);
      } else if (o.mode === "overview3d") {
        let _0x57e39d = Bo(_0x438aa3.clientX, _0x438aa3.clientY);
        _0x57e39d && Yt(_0x57e39d.towerIdx, _0x57e39d.floorNum);
      }
    }
  };
  _0xa920c1.addEventListener("pointerup", _0x9f2ec6), _0xa920c1.addEventListener("pointercancel", _0x9f2ec6), _0xa920c1.addEventListener("pointerleave", () => {
    const _0x4a0a96 = _0x4f44ac;
    o.mode === "floor" && qe(-1), o.mode === "overview3d" && Lo();
  });
}
function Po(_0x195638, _0x59aaca) {
  const _0x894d3c = a0_0x5df3f;
  if (!o.map) return null;
  let _0x347007 = o.map.getCanvas().getBoundingClientRect(), _0x9680a3 = (_0x195638 - _0x347007.left) / _0x347007.width * 2 - 1, _0x591fe7 = -((_0x59aaca - _0x347007.top) / _0x347007.height) * 2 + 1, _0x3785d5 = o.mapLastMVP.clone().invert(), _0x40b726 = new _0x21fbf.Vector3(_0x9680a3, _0x591fe7, -1).applyMatrix4(_0x3785d5), _0x388b0d = new _0x21fbf.Vector3(_0x9680a3, _0x591fe7, 1).applyMatrix4(_0x3785d5).sub(_0x40b726).normalize();
  return !Number.isFinite(_0x388b0d.x) || !Number.isFinite(_0x388b0d.y) || !Number.isFinite(_0x388b0d.z) ? null : (o.mapRaycaster.set(_0x40b726, _0x388b0d), o.mapRaycaster);
}
function fo(_0x2cbf09, _0x5e389f) {
  const _0x1f5f92 = a0_0x5df3f;
  if (!o.floorUnitItems.length) return -1;
  let _0x467b10 = Po(_0x2cbf09, _0x5e389f);
  if (!_0x467b10) return -1;
  let _0x407934 = o.floorUnitItems.filter((_0x8706f8) => !_0x8706f8.dimmed).map((_0x4fac45) => _0x4fac45.mesh), _0x3e0718 = _0x467b10.intersectObjects(_0x407934, !1);
  return _0x3e0718.length > 0 ? _0x3e0718[0].object.userData.unitIdx : -1;
}
var on = { "qtopia-phuoc-hai": { glassTint: "#b4d6ee", glassEnv: 0.56, metalEnv: 0.72, cladEnv: 0.22, railOpacity: 0.66, hideGroundLandscape: !0 }, "alora-nha-trang": { glassTint: "#9ec2db", glassEnv: 0.54, metalEnv: 0.85, cladEnv: 0.22, railOpacity: 0.68, hideGroundLandscape: !1 }, "monrei-saigon": { glassTint: "#8da8bf", glassEnv: 0.44, metalEnv: 0.68, cladEnv: 0.16, terracottaTint: "#f2d9cb", railOpacity: 0.64, hideGroundLandscape: !0 }, "lusso-saigon": { glassTint: "#add2ea", glassEnv: 0.54, metalEnv: 0.82, cladEnv: 0.2, railOpacity: 0.66, hideGroundLandscape: !0 }, "the-orbis-thu-thiem": { glassTint: "#9ec4df", glassEnv: 0.74, metalEnv: 0.88, cladEnv: 0.32, railOpacity: 0.66, hideGroundLandscape: !1, preserveGlbMaterials: !0 } };
function mo(_0xbea5b1) {
  const _0x3e5ba2 = a0_0x5df3f;
  if (!_0xbea5b1) return _0xbea5b1;
  let _0x7dc347 = on[he] || on["qtopia-phuoc-hai"], _0x102389 = String(_0xbea5b1.name || "").toLowerCase();
  return _0x7dc347.preserveGlbMaterials ? (_0x102389.includes("khung") ? _0xbea5b1.envMapIntensity = _0x102389.includes("than") ? 0.9 : 1.25 : _0x102389.includes("nước") || _0x102389.includes("water") ? _0xbea5b1.transparent ? (_0xbea5b1.roughness = 0.055, _0xbea5b1.metalness = 0.22, _0xbea5b1.envMapIntensity = 1.6, _0xbea5b1.depthWrite = !1) : (_0xbea5b1.roughness = 0.14, _0xbea5b1.envMapIntensity = 1.35) : _0x102389.includes("low-e") || _0x102389.includes("kính sảnh") ? (_0xbea5b1.metalness = 0.96, _0xbea5b1.roughness = 0.045, _0xbea5b1.envMapIntensity = 1.65, _0xbea5b1.depthWrite = !1, _0xbea5b1.opacity = Math.min(0.82, (_0xbea5b1.opacity ?? 0.66) * 1.12), _0xbea5b1.emissive && (_0xbea5b1.emissiveIntensity = 0.32)) : _0x102389.includes("lan can") ? (_0xbea5b1.metalness = 0.94, _0xbea5b1.roughness = 0.06, _0xbea5b1.envMapIntensity = 1.55, _0xbea5b1.depthWrite = !1, _0xbea5b1.emissive && (_0xbea5b1.emissiveIntensity = 0.32)) : _0x102389.includes("kính") || _0x102389.includes("kinh") || _0x102389.includes("glass") ? (_0xbea5b1.metalness = Math.max(_0xbea5b1.metalness ?? 0.92, 0.92), _0xbea5b1.roughness = _0xbea5b1.roughnessMap ? 0.68 : 0.055, _0xbea5b1.envMapIntensity = 1.72, _0xbea5b1.transparent && (_0xbea5b1.depthWrite = !1), _0xbea5b1.emissive && (_0xbea5b1.emissiveIntensity = 0.42)) : _0x102389.includes("đồng") || _0x102389.includes("champagne") || _0x102389.includes("nhôm") || _0x102389.includes("thép") || _0x102389.includes("lam") || _0x102389.includes("nẹp") || _0x102389.includes("điêu khắc") || _0x102389.includes("metal") ? (_0xbea5b1.envMapIntensity = 1.55, _0xbea5b1.emissiveMap && (_0xbea5b1.emissiveIntensity = 0.48)) : (_0xbea5b1.envMapIntensity = 0.42, _0xbea5b1.emissiveMap && (_0xbea5b1.emissiveIntensity = 0.55)), _0xbea5b1.needsUpdate = !0, _0xbea5b1) : (_0xbea5b1.side = _0x21fbf.DoubleSide, _0x102389.includes("glass_rail") ? (_0xbea5b1.transparent = !0, _0xbea5b1.opacity = _0x7dc347.railOpacity, _0xbea5b1.roughness = 0.12, _0xbea5b1.metalness = 0.18, _0xbea5b1.envMapIntensity = 0.65, _0xbea5b1.depthWrite = !1) : _0x102389.startsWith("glass_") ? (_0xbea5b1.transparent = !1, _0xbea5b1.opacity = 1, _0xbea5b1.depthWrite = !0, _0xbea5b1.color && _0xbea5b1.color.set(_0x7dc347.glassTint), _0xbea5b1.metalness = Math.min(_0xbea5b1.metalness ?? 0.85, 0.72), _0xbea5b1.roughness = Math.max(_0xbea5b1.roughness ?? 0.25, 0.28), _0xbea5b1.envMapIntensity = _0x7dc347.glassEnv) : _0x102389.includes("amber_soffit") || _0x102389.includes("skybar_glow") || _0x102389.includes("crown_led") ? (_0xbea5b1.transparent = !1, _0xbea5b1.opacity = 1, _0xbea5b1.emissive = new _0x21fbf.Color("#f59e0b"), _0xbea5b1.emissiveIntensity = 0.42, _0xbea5b1.roughness = 0.35, _0xbea5b1.envMapIntensity = 0.3) : _0x102389.includes("champagne_lantern") || _0x102389.includes("warm_soffit") ? (_0xbea5b1.transparent = !1, _0xbea5b1.opacity = 1, _0xbea5b1.emissive = new _0x21fbf.Color("#f3be6b"), _0xbea5b1.emissiveIntensity = 0.28, _0xbea5b1.roughness = 0.42, _0xbea5b1.envMapIntensity = 0.32) : _0x102389.startsWith("water_") ? (_0xbea5b1.transparent = !1, _0xbea5b1.opacity = 1, _0xbea5b1.roughness = 0.16, _0xbea5b1.metalness = 0.12, _0xbea5b1.envMapIntensity = 0.68) : _0x102389.includes("foliage") || _0x102389.includes("biophilic") || _0x102389.includes("palm_") || _0x102389.includes("bio_") || _0x102389.includes("lawn") || _0x102389.includes("pod_green") || _0x102389.includes("trunk") ? (_0xbea5b1.transparent = !1, _0xbea5b1.opacity = 1, _0xbea5b1.roughness = Math.max(_0xbea5b1.roughness ?? 0.85, 0.82), _0xbea5b1.metalness = 0, _0xbea5b1.envMapIntensity = 0.15) : _0x102389.startsWith("metal_") ? (_0xbea5b1.transparent = !1, _0xbea5b1.opacity = 1, _0xbea5b1.metalness = Math.min(_0xbea5b1.metalness ?? 0.78, 0.76), _0xbea5b1.roughness = Math.max(_0xbea5b1.roughness ?? 0.34, 0.32), _0xbea5b1.envMapIntensity = _0x7dc347.metalEnv) : (_0xbea5b1.transparent = !1, _0xbea5b1.opacity = 1, _0xbea5b1.depthWrite = !0, _0xbea5b1.envMapIntensity = _0x7dc347.cladEnv, he === "monrei-saigon" && _0x102389.includes("834b3a") && _0x7dc347.terracottaTint && _0xbea5b1.color && _0xbea5b1.color.set(_0x7dc347.terracottaTint)), _0xbea5b1.needsUpdate = !0, _0xbea5b1);
}
function Ta(_0x3362ba) {
  const _0x546802 = a0_0x5df3f;
  let _0x27bf23 = String(_0x3362ba || ""), _0x204cf6 = on[he] || on["qtopia-phuoc-hai"];
  return !!(_0x27bf23.startsWith("Site_") || _0x204cf6.hideGroundLandscape && (_0x27bf23.startsWith("Landscape_Green") || _0x27bf23.startsWith("Landscape_GroundPools") || _0x27bf23.startsWith("Landscape_HydrotherapyPools") || _0x27bf23.startsWith("Landscape_Pools") || _0x27bf23.startsWith("Landscape_PoolDecks")));
}
function Vn() {
  const _0x40ce97 = a0_0x5df3f;
  let _0x41095d = o.data?.geo?.glb;
  if (!_0x41095d || !_0x41095d.file) return Promise.resolve(!1);
  if (o.glbLoaded && o.glbScene) return Promise.resolve(!0);
  if (o.glbLoadingPromise) return o.glbLoadingPromise;
  let _0x1d42b9 = jt + _0x41095d.file;
  return o.glbLoadingPromise = new Promise((_0x7e851) => {
    const _0x32a432 = _0x40ce97;
    o.gltfLoader.load(_0x1d42b9, (_0x10b81a) => {
      const _0x39fef3 = _0x32a432;
      let _0x1e97cc = _0x10b81a.scene, _0x4f3d38 = Xt(_0x41095d.anchorLat, _0x41095d.anchorLon);
      _0x1e97cc.position.set(_0x4f3d38.x + (_0x41095d.shiftX || 0), 0, _0x4f3d38.z + (_0x41095d.shiftZ || 0)), _0x1e97cc.rotation.y = -_0x21fbf.MathUtils.degToRad(_0x41095d.rotCW || 0);
      let _0x48ac6c = o.data.towers || [];
      o.glbTowerMeshes = {}, o.glbTowerMats = {}, o.glbSharedSkyMeshes = [], o.glbSitePlinthMeshes = [], _0x48ac6c.forEach((_0x186e72, _0x58708c) => {
        const _0x4b0e6d = _0x39fef3;
        o.glbTowerMeshes[_0x58708c] = [], o.glbTowerMats[_0x58708c] = [];
      }), o.towerRingGeos = {}, _0x48ac6c.forEach((_0x126020, _0x156446) => {
        const _0x138a99 = _0x39fef3;
        let _0x4bca04 = _0x126020.floorGroups?.[0];
        if (!_0x4bca04 || !_0x126020.geo) return;
        let _0x531655 = rn(_0x4bca04, _0x126020.geo.widthM || 70), _0x2f6d65 = _0x126020.geo.floorH || 3.3, _0x491109 = new _0x21fbf.ExtrudeGeometry(_0x531655.shapes, { depth: _0x2f6d65 * 0.96, bevelEnabled: !1, curveSegments: 10 });
        _0x491109.rotateX(-Math.PI / 2), _0x491109.scale(1.028, 1, 1.028), o.towerRingGeos[_0x156446] = _0x491109;
      });
      let _0x2f00bd = {}, _0x379f55 = /* @__PURE__ */ new Set(), _0x33ef14 = !!(o.data?.geo?.["masterplanImage"] && o.data?.geo?.["masterplanCoords"]);
      if (_0x1e97cc.traverse((_0x1fce77) => {
        const _0x1aec72 = _0x39fef3;
        if (!_0x1fce77.isMesh) return;
        let _0x18d8a1 = _0x1fce77.name || "";
        _0x18d8a1.startsWith("Floor20_SkyPools") && o.glbSharedSkyMeshes.push(_0x1fce77), Ta(_0x18d8a1) && (o.glbSitePlinthMeshes.push(_0x1fce77), _0x33ef14 && o.showMasterplan && (_0x1fce77.visible = !1));
        let _0x3017bf = -1;
        for (let _0x239a5b = 0; _0x239a5b < _0x48ac6c.length; _0x239a5b++) if ((_0x48ac6c[_0x239a5b].geo?.["glbPrefixes"] || []).some((_0x354378) => _0x18d8a1.startsWith(_0x354378))) {
          _0x3017bf = _0x239a5b;
          break;
        }
        if (_0x3017bf >= 0) {
          _0x2f00bd[_0x3017bf] || (_0x2f00bd[_0x3017bf] = /* @__PURE__ */ new Map());
          let _0x3f3655 = _0x2f00bd[_0x3017bf], _0x56a21e = (_0x4b38da) => {
            const _0x534935 = _0x1aec72;
            if (!_0x4b38da) return _0x4b38da;
            if (_0x3f3655.has(_0x4b38da)) return _0x3f3655.get(_0x4b38da);
            let _0x5c7d19 = mo(_0x4b38da.clone());
            return _0x5c7d19.clippingPlanes = [], _0x5c7d19.clipShadows = !0, _0x3f3655.set(_0x4b38da, _0x5c7d19), o.glbTowerMats[_0x3017bf].push(_0x5c7d19), _0x5c7d19;
          };
          _0x1fce77.material = Array.isArray(_0x1fce77.material) ? _0x1fce77.material.map(_0x56a21e) : _0x56a21e(_0x1fce77.material), _0x1fce77.userData = { kind: "overviewTower", towerIdx: _0x3017bf, floorH: _0x48ac6c[_0x3017bf].geo?.floorH || 3.3, floorsTotal: _0x48ac6c[_0x3017bf].floorsTotal || 20, ringGeo: o.towerRingGeos[_0x3017bf] }, o.glbTowerMeshes[_0x3017bf].push(_0x1fce77);
        } else (Array.isArray(_0x1fce77.material) ? _0x1fce77.material : [_0x1fce77.material]).forEach((_0x240f0a) => {
          const _0x5c3634 = _0x1aec72;
          _0x240f0a && !_0x379f55.has(_0x240f0a) && (_0x379f55.add(_0x240f0a), mo(_0x240f0a));
        });
      }), o.glbContainer && (o.glbContainer.clear(), o.glbContainer.add(_0x1e97cc), o.glbContainer.updateMatrixWorld(!0)), o.glbScene = _0x1e97cc, o.glbLoaded = !0, o.mode === "overview3d") An();
      else if (o.mode === "floor") {
        let _0x103987 = o.data.towers[o.activeTowerIdx], _0x21a117 = _0x103987?.["floorGroups"]?.[o.activeFloorGroupIdx];
        _0x103987 && _0x21a117 && Nn(o.activeTowerIdx, o.activeFloorNum, _0x21a117);
      }
      o.map?.triggerRepaint(), _0x7e851(!0);
    }, (_0x5b96ed) => {
      const _0x5d0795 = _0x32a432;
      if (x.loaderText && _0x5b96ed.total > 0) {
        let _0x5f4cf7 = Math.min(99, Math.round(_0x5b96ed.loaded / _0x5b96ed.total * 100));
        x.loaderText.textContent = "Đang tải mô hình 3D ".concat(o.data?.name || "", "... ").concat(_0x5f4cf7, "%");
      }
    }, (_0x599f72) => {
      const _0x2a1a1b = _0x32a432;
      console.warn("[Qtopia 360] GLB load failed, falling back to procedural 3D:", _0x599f72), o.glbLoaded = !1, _0x7e851(!1);
    });
  }), o.glbLoadingPromise;
}
function Eo(_0x5a348d, _0xce3e47) {
  if (!o.glbLoaded || !o.glbScene) return;
  o._qtDimOthers === void 0 && (o._qtDimOthers = !0), o._qtLastEoTower = _0x5a348d, o._qtLastEoElev = _0xce3e47;
  let _0x9fce6d = document.getElementById("qt3d-floor-bar");
  if (_0x9fce6d && !document.getElementById("qt3d-toggle-dim-others")) {
    let _0x1bdf32 = document.createElement("button");
    _0x1bdf32.type = "button", _0x1bdf32.id = "qt3d-toggle-dim-others", _0x1bdf32.className = "qt3d-filter-chip" + (o._qtDimOthers ? " is-active" : ""), _0x1bdf32.title = "Bật/tắt làm mờ các tòa xung quanh để ngắm view trọn vẹn", _0x1bdf32.textContent = "👻 Mờ tòa khác", _0x1bdf32.onclick = () => {
      o._qtDimOthers = !o._qtDimOthers, _0x1bdf32.classList.toggle("is-active", o._qtDimOthers), Eo(o._qtLastEoTower, o._qtLastEoElev);
    }, _0x9fce6d.appendChild(_0x1bdf32);
  } else {
    let _0x1bfe66 = document.getElementById("qt3d-toggle-dim-others");
    _0x1bfe66 && _0x1bfe66.classList.toggle("is-active", !!o._qtDimOthers);
  }
  if (!o._qtExtraBldgMats) {
    let _0xfb9bc4 = [], _0x2b3b19 = /* @__PURE__ */ new Set();
    Object.values(o.glbTowerMeshes || {}).forEach((_0x3f2362) => {
      (_0x3f2362 || []).forEach((_0x577548) => _0x2b3b19.add(_0x577548));
    }), o.glbScene.traverse((_0x5df983) => {
      if (!_0x5df983.isMesh || _0x2b3b19.has(_0x5df983)) return;
      let _0x3ef719 = String(_0x5df983.name || "");
      if (/^(Tower_|Hotel_|Block_|Building_)/i.test(_0x3ef719)) {
        let _0x446900 = Array.isArray(_0x5df983.material) ? _0x5df983.material : [_0x5df983.material], _0x4d62cd = _0x446900.map((_0x4c920e) => {
          if (!_0x4c920e) return _0x4c920e;
          let _0x4ad356 = _0x4c920e.clone();
          return _0x4ad356.userData = { ..._0x4ad356.userData || {}, _qtOrig: { opacity: _0x4ad356.opacity, transparent: !!_0x4ad356.transparent, depthWrite: _0x4ad356.depthWrite !== !1 } }, _0xfb9bc4.push(_0x4ad356), _0x4ad356;
        });
        _0x5df983.material = Array.isArray(_0x5df983.material) ? _0x4d62cd : _0x4d62cd[0];
      }
    }), o._qtExtraBldgMats = _0xfb9bc4;
  }
  const _0xb59648 = (_0x2c68e2, _0x137239) => {
    if (!_0x2c68e2) return;
    _0x2c68e2.userData || (_0x2c68e2.userData = {}), !_0x2c68e2.userData._qtOrig && (_0x2c68e2.userData._qtOrig = { opacity: _0x2c68e2.opacity, transparent: !!_0x2c68e2.transparent, depthWrite: _0x2c68e2.depthWrite !== !1 });
    const _0x132284 = _0x2c68e2.userData._qtOrig;
    _0x137239 ? (_0x2c68e2.transparent = !0, _0x2c68e2.opacity = 0.15, _0x2c68e2.depthWrite = !1) : (_0x2c68e2.transparent = _0x132284.transparent, _0x2c68e2.opacity = _0x132284.opacity, _0x2c68e2.depthWrite = _0x132284.depthWrite), _0x2c68e2.needsUpdate = !0;
  };
  let _0x4602f1 = o.data?.towers || [], _0x326d73 = _0x5a348d >= 0 && _0xce3e47 > 0 ? new _0x21fbf.Plane(new _0x21fbf.Vector3(0, -1, 0), _0xce3e47) : null, _0x47dc62 = _0x5a348d >= 0 && !!o._qtDimOthers;
  _0x4602f1.forEach((_0x54f77b, _0x3538b9) => {
    let _0x59aa7f = o.glbTowerMats[_0x3538b9] || [], _0x53bcd0 = _0x3538b9 === _0x5a348d, _0x5e5562 = _0x53bcd0 && _0x326d73 ? [_0x326d73] : [];
    for (let _0x32ca24 of _0x59aa7f)
      _0x32ca24.clippingPlanes = _0x5e5562, _0xb59648(_0x32ca24, _0x47dc62 && !_0x53bcd0);
  });
  for (let _0x378ffd of o._qtExtraBldgMats || [])
    _0xb59648(_0x378ffd, _0x47dc62);
  for (let _0x10a113 of o.glbSharedSkyMeshes || [])
    _0x10a113.visible = !(_0x5a348d >= 0 && _0xce3e47 > 0 && _0xce3e47 < 76);
  (o.siblingTags || []).forEach((_0xa60fd5) => {
    _0xa60fd5?.el && (_0xa60fd5.el.style.opacity = _0x47dc62 ? "0.52" : "1");
  }), o.map?.triggerRepaint?.();
}
function Bo(_0x576022, _0x5e8813) {
  const _0x141ec4 = a0_0x5df3f;
  if (!o.overviewTowerMeshes.length) return null;
  let _0x1ed51b = Po(_0x576022, _0x5e8813);
  if (!_0x1ed51b) return null;
  let _0x54145b = _0x1ed51b.intersectObjects(o.overviewTowerMeshes, !1);
  if (!_0x54145b.length) return null;
  let _0x22826c = _0x54145b[0], _0x4e9947 = _0x22826c.object.userData;
  if (!_0x4e9947 || _0x4e9947.kind !== "overviewTower") return null;
  let _0x383202 = o.data.towers[_0x4e9947.towerIdx], _0x2f853b = te(_0x383202);
  if (!_0x2f853b.length) return null;
  let _0x5d454b = _0x2f853b[0], _0x8b25a = 1 / 0;
  for (let _0x8dd333 of _0x2f853b) {
    let _0x10469a = Oe(_0x383202, _0x8dd333), _0x44b80e = Math.abs(_0x10469a - _0x22826c.point.y);
    _0x44b80e < _0x8b25a && (_0x8b25a = _0x44b80e, _0x5d454b = _0x8dd333);
  }
  return { towerIdx: _0x4e9947.towerIdx, floorNum: _0x5d454b, tower: _0x383202, meta: _0x4e9947 };
}
function Lo() {
  const _0x3b29cb = a0_0x5df3f;
  o.overviewHoverHit = null, x.mapWrap?.classList.remove("is-hovering"), o.overviewHoverRing && (o.overviewHoverRing.visible = !1, o.map?.triggerRepaint()), ee();
}
function ka(_0x3605c9, _0x15dc28) {
  const _0x47fb07 = a0_0x5df3f;
  let _0x57d3fd = Bo(_0x3605c9, _0x15dc28);
  if (!_0x57d3fd) {
    o.overviewHoverHit && Lo();
    return;
  }
  o.overviewHoverHit = _0x57d3fd, x.mapWrap?.classList.add("is-hovering");
  let _0x2411c2 = o.overviewHoverRing, _0xa6e737 = Oe(_0x57d3fd.tower, _0x57d3fd.floorNum);
  if (_0x2411c2 && _0x57d3fd.meta.ringGeo) {
    _0x2411c2.geometry !== _0x57d3fd.meta.ringGeo && (_0x2411c2.geometry = _0x57d3fd.meta.ringGeo);
    let _0x3a50a2 = Xt(_0x57d3fd.tower.geo.lat, _0x57d3fd.tower.geo.lon);
    _0x2411c2.position.set(_0x3a50a2.x, _0xa6e737, _0x3a50a2.z), _0x2411c2.rotation.y = -_0x21fbf.MathUtils.degToRad(_0x57d3fd.tower.geo.rotCW || 0), _0x2411c2.visible = !0, o.map?.triggerRepaint();
  }
  let _0x3182bc = ce(_0x57d3fd.tower, _0x57d3fd.floorNum), _0x4ac62a = !!_0x3182bc?.group?.isAmenity, _0xf78820 = _0x3182bc?.group?.units?.length || 0, _0x5c891a = Math.round(_0xa6e737), _0x47aee1 = ze(_0x57d3fd.tower, _0x57d3fd.floorNum, _0x3182bc?.group);
  Ln("".concat(o.data.name, " · ").concat(_0x57d3fd.tower.shortName), _0x4ac62a ? "✨ ".concat(_0x47aee1, " · Tầng Tiện Ích (cao ~").concat(_0x5c891a, "m)") : "".concat(_0x47aee1, " (Cao độ ~").concat(_0x5c891a, "m)"), _0x4ac62a ? _0x3182bc.group.amenitySubtitle || "".concat((_0x3182bc.group.amenities || []).length, " tiện ích trên không") : _0xf78820 ? "".concat(_0xf78820, " căn hộ · Kéo xoay 360° hoặc bấm xem mặt bằng") : "Bấm để mở mặt bằng 3D tầng này", _0x4ac62a ? "👆 Bấm để mở Mặt bằng Tiện ích 3D" : "👆 Bấm để cắt tầng xem Mặt bằng 3D", _0x3605c9, _0x15dc28);
}
function De(_0x17ecce) {
  const _0x558c78 = a0_0x5df3f;
  let _0x1d26a9 = o._mvp64, _0x22db76, _0x3a2ed1, _0x1e43e4, _0x1472a4;
  if (_0x1d26a9) {
    let _0x1e3a37 = _0x17ecce.x, _0x1fa28b = _0x17ecce.y, _0x351630 = _0x17ecce.z;
    _0x22db76 = _0x1d26a9[0] * _0x1e3a37 + _0x1d26a9[4] * _0x1fa28b + _0x1d26a9[8] * _0x351630 + _0x1d26a9[12], _0x3a2ed1 = _0x1d26a9[1] * _0x1e3a37 + _0x1d26a9[5] * _0x1fa28b + _0x1d26a9[9] * _0x351630 + _0x1d26a9[13], _0x1e43e4 = _0x1d26a9[2] * _0x1e3a37 + _0x1d26a9[6] * _0x1fa28b + _0x1d26a9[10] * _0x351630 + _0x1d26a9[14], _0x1472a4 = _0x1d26a9[3] * _0x1e3a37 + _0x1d26a9[7] * _0x1fa28b + _0x1d26a9[11] * _0x351630 + _0x1d26a9[15];
  } else {
    let _0x4b8508 = new _0x21fbf.Vector4(_0x17ecce.x, _0x17ecce.y, _0x17ecce.z, 1).applyMatrix4(o.mapLastMVP);
    _0x22db76 = _0x4b8508.x, _0x3a2ed1 = _0x4b8508.y, _0x1e43e4 = _0x4b8508.z, _0x1472a4 = _0x4b8508.w;
  }
  if (_0x1472a4 <= 0) return null;
  let _0x5b0c13 = _0x22db76 / _0x1472a4, _0x4b9145 = _0x3a2ed1 / _0x1472a4, _0x34c667 = _0x1e43e4 / _0x1472a4;
  if (_0x34c667 < -1 || _0x34c667 > 1) return null;
  let _0x380722 = o.map.getCanvas().getBoundingClientRect();
  return { x: (_0x5b0c13 * 0.5 + 0.5) * _0x380722.width, y: (-_0x4b9145 * 0.5 + 0.5) * _0x380722.height, depth: _0x34c667 };
}
function Ma() {
  const _0x1a32b8 = a0_0x5df3f;
  if (!o.map || o.mode !== "floor" && o.mode !== "overview3d") return;
  let _0x106840 = o.map.getPitch(), _0xfe8224 = o.map.getZoom(), _0x3b4584 = window.innerWidth <= 900, _0x46b0af = _0x106840 > 40 || _0xfe8224 < 18.25 || _0x3b4584;
  if (o.mode === "floor" && o.floorUnitItems.length) {
    let _0x52a1dc = o.data?.towers?.[o.activeTowerIdx], _0x671c4e = _0x52a1dc?.geo?.badgeZoom ?? (_0x52a1dc?.geo?.initZoom ?? 17.8) + 0.45, _0x21ccbb = _0x3b4584 ? _0x671c4e - 0.55 : _0x671c4e, _0x5add1a = _0xfe8224 >= _0x21ccbb;
    if (o.floorBadgesVisible !== _0x5add1a) {
      o.floorBadgesVisible = _0x5add1a, _0x5add1a ? x.orbitPill.classList.remove("is-show") : (x.orbitPill.textContent = _0x3b4584 ? "🔍 Phóng to gần hơn để hiện số mã căn hộ" : "🔍 Phóng to gần mặt bằng để hiện số mã căn (hoặc bấm vào đây)", x.orbitPill.classList.add("is-show"), x.orbitPill.onclick = () => {
        const _0x54fb0f = _0x1a32b8;
        if (!o.map || !o.mapOrbitPivot) return;
        let _0x2f2466 = _0x21ccbb + 0.35, _0x5e927e = o.map.getBearing(), _0x2f2994 = o.map.getPitch();
        o.map.easeTo({ center: o.is2DView ? [o.mapOrbitPivot.lon, o.mapOrbitPivot.lat] : Ke(o.mapOrbitPivot, _0x5e927e, _0x2f2994), zoom: _0x2f2466, bearing: _0x5e927e, pitch: _0x2f2994, padding: _e(), duration: 620, essential: !0 });
      });
      for (let _0x1fc2df of o.floorUnitItems) _0x1fc2df.idx !== o.hoveredUnitIdx && (o.showInterior3D && o.interiorResult ? (_0x1fc2df.mesh.material.opacity = _0x1fc2df.dimmed ? 0.22 : 4e-3, _0x1fc2df.edges.material.opacity = 0) : (_0x1fc2df.mesh.material.opacity = _0x1fc2df.dimmed ? 0.06 : _0x5add1a ? 0.38 : 0.16, _0x1fc2df.edges.material.opacity = _0x1fc2df.dimmed ? 0.12 : _0x5add1a ? 0.72 : 0.34));
    }
    if (_0x5add1a) {
      let _0x4cbe43 = [];
      for (let _0x3b4615 of o.floorUnitItems) {
        let _0x30e56e = _0x3b4615.localCentroid.clone();
        _0x30e56e.y = o.activeFloorElev + 3.05 + (_0x3b4615.mesh.position.y - (o.activeFloorElev + 0.14)), o.mapActiveTowerGroup && _0x30e56e.applyMatrix4(o.mapActiveTowerGroup.matrixWorld);
        let _0x2c3c2a = De(_0x30e56e);
        _0x4cbe43.push({ item: _0x3b4615, pt: _0x2c3c2a });
      }
      _0x4cbe43.sort((_0x1256ee, _0x500ac0) => _0x1256ee.item.idx === o.hoveredUnitIdx ? -1 : _0x500ac0.item.idx === o.hoveredUnitIdx ? 1 : (_0x1256ee.pt?.depth ?? 9) - (_0x500ac0.pt?.depth ?? 9));
      let _0x4f480d = [], _0x2dde95 = _0x46b0af ? 15 : 19, _0x4c7f72 = _0x46b0af ? 12 : 16;
      for (let _0x1ced9d of _0x4cbe43) {
        let { item: _0x42266d, pt: _0x2576e8 } = _0x1ced9d, _0x564df4 = _0x42266d.badgeEl;
        if (o.showInterior3D && o.activeModalUnitIdx === _0x42266d.idx) {
          _0x564df4.style.display = "none";
          continue;
        }
        if (!_0x2576e8 || _0x2576e8.x < 12 || _0x2576e8.x > window.innerWidth - 12 || _0x2576e8.y < 60 || _0x2576e8.y > window.innerHeight - 12) {
          _0x564df4.style.display = "none";
          continue;
        }
        _0x564df4.style.display = "flex", _0x564df4.style.left = "".concat(_0x2576e8.x.toFixed(1), "px"), _0x564df4.style.top = "".concat(_0x2576e8.y.toFixed(1), "px"), _0x564df4.classList.toggle("is-compact", _0x46b0af);
        let _0x25b16e = !1;
        if (_0x42266d.idx !== o.hoveredUnitIdx && !_0x42266d.dimmed && (_0x106840 > 38 || _0x3b4584)) {
          for (let _0x34f79c of _0x4f480d) if (Math.abs(_0x2576e8.x - _0x34f79c.x) < _0x2dde95 && Math.abs(_0x2576e8.y - _0x34f79c.y) < _0x4c7f72) {
            _0x25b16e = !0;
            break;
          }
        }
        _0x564df4.classList.toggle("is-occluded", _0x25b16e), !_0x25b16e && !_0x42266d.dimmed && _0x4f480d.push(_0x2576e8);
      }
    } else
      for (let _0x236434 of o.floorUnitItems) _0x236434.badgeEl.style.display = "none";
  }
  let _0x4baa5b = o.mode === "overview3d" && _0xfe8224 < 15.75, _0x2a5db9 = null;
  if (o.mode === "overview3d" && o.data?.geo) {
    if (!x.projectBeacon || !x.projectBeacon.isConnected) {
      let _0x14fb6e = document.createElement("button");
      _0x14fb6e.type = "button", _0x14fb6e.className = "qt3d-project-beacon", _0x14fb6e.textContent = "★ ".concat(o.data.name), _0x14fb6e.addEventListener("click", (_0x220b11) => {
        _0x220b11.stopPropagation(), Pe(void 0, 54, 0, !0);
      }), x.labelsLayer.appendChild(_0x14fb6e), x.projectBeacon = _0x14fb6e;
    }
    if (_0x4baa5b) {
      let _0xf41c55 = De(new _0x21fbf.Vector3(0, 12, 0));
      if (_0xf41c55) {
        x.projectBeacon.style.display = "block", x.projectBeacon.style.transform = "translate3d(".concat(_0xf41c55.x.toFixed(2), "px, ").concat((_0xf41c55.y - 16).toFixed(2), "px, 0) translate(-50%, -100%)");
        let _0xa37401 = x.projectBeacon.offsetWidth || 150;
        _0x2a5db9 = { x1: _0xf41c55.x - _0xa37401 * 0.5 - 10, y1: _0xf41c55.y - 54, x2: _0xf41c55.x + _0xa37401 * 0.5 + 10, y2: _0xf41c55.y + 8 };
      } else x.projectBeacon.style.display = "none";
    } else x.projectBeacon.style.display = "none";
  } else x.projectBeacon && (x.projectBeacon.style.display = "none");
  if (x.infraLayer && o.infraLabels?.length)
    if (o.mode !== "overview3d") x.infraLayer.style.display = "none";
    else {
      x.infraLayer.style.display = "block";
      let _0x177846 = o.map.getCanvas().getBoundingClientRect(), _0x539e3e = _0x3b4584 ? 12 : 302, _0x1927dc = _0x177846.width - 14, _0x16cada = _0x3b4584 ? 110 : 78, _0x50125a = _0x177846.height - (_0x3b4584 ? 86 : 82), _0xbdd06b = _0x2a5db9 ? [_0x2a5db9] : [];
      for (let _0x1aa6b2 of o.infraLabels) {
        let { lm: _0x58f46c, el: _0xd47c95 } = _0x1aa6b2;
        if (_0x58f46c.tier === "region" && _0xfe8224 > 17.65) {
          _0xd47c95.style.display = "none";
          continue;
        }
        let _0x30c8c7 = De(_0x1aa6b2.worldPos), _0x10d289 = !_0x3b4584 && _0x30c8c7 && _0x30c8c7.y > 670 ? 24 : _0x539e3e;
        if (!_0x30c8c7 || _0x30c8c7.x < _0x10d289 || _0x30c8c7.x > _0x1927dc || _0x30c8c7.y < _0x16cada + 48 || _0x30c8c7.y > _0x50125a) {
          _0xd47c95.style.display = "none";
          continue;
        }
        (!_0x1aa6b2.cachedW || document.fonts?.status === "loaded" && !_0x1aa6b2.fontMeasured) && (_0xd47c95.style.visibility = "hidden", _0xd47c95.style.display = "flex", _0x1aa6b2.cachedW = _0xd47c95.offsetWidth || 110, _0x1aa6b2.cachedH = _0xd47c95.offsetHeight || 48, document.fonts?.status === "loaded" && (_0x1aa6b2.fontMeasured = !0), _0xd47c95.style.visibility = "");
        let _0x5d336e = _0x1aa6b2.cachedW, _0x523b0d = _0x1aa6b2.cachedH, _0x92bbbd = { x1: _0x30c8c7.x - _0x5d336e * 0.5 - 4, y1: _0x30c8c7.y - _0x523b0d - 4, x2: _0x30c8c7.x + _0x5d336e * 0.5 + 4, y2: _0x30c8c7.y + 8 }, _0x222a49 = _0x92bbbd.x1 < _0x10d289 - 6 || _0x92bbbd.x2 > _0x1927dc + 4 || _0x92bbbd.y1 < _0x16cada;
        if (!_0x222a49) {
          for (let _0x46d37d of _0xbdd06b) if (!(_0x92bbbd.x2 < _0x46d37d.x1 || _0x92bbbd.x1 > _0x46d37d.x2 || _0x92bbbd.y2 < _0x46d37d.y1 || _0x92bbbd.y1 > _0x46d37d.y2)) {
            _0x222a49 = !0;
            break;
          }
        }
        if (_0x222a49) {
          _0xd47c95.style.display = "none";
          continue;
        }
        _0xbdd06b.push(_0x92bbbd), _0xd47c95.style.display = "flex", _0xd47c95.style.transform = "translate3d(".concat(_0x30c8c7.x.toFixed(2), "px, ").concat(_0x30c8c7.y.toFixed(2), "px, 0) translate(-50%, -100%)");
      }
    }
  for (let _0x2f3f5e of o.siblingTags) {
    if (_0x4baa5b) {
      _0x2f3f5e.el.style.display = "none";
      continue;
    }
    let _0x4dfc2a = De(_0x2f3f5e.worldPos);
    !_0x4dfc2a || _0x4dfc2a.x < 20 || _0x4dfc2a.x > window.innerWidth - 20 || _0x4dfc2a.y < 64 || _0x4dfc2a.y > window.innerHeight - 20 ? _0x2f3f5e.el.style.display = "none" : (_0x2f3f5e.el.style.display = "block", _0x2f3f5e.el.style.transform = "translate3d(".concat(_0x4dfc2a.x.toFixed(2), "px, ").concat(_0x4dfc2a.y.toFixed(2), "px, 0) translate(-50%, -100%)"));
  }
}
function Ho(_0xcbea16) {
  const _0x5d8d23 = a0_0x5df3f;
  for (; _0xcbea16.children.length > 0; ) {
    let _0x4526c0 = _0xcbea16.children[0];
    _0xcbea16.remove(_0x4526c0), _0x4526c0.traverse((_0x1b92b0) => {
      const _0x59168c = _0x5d8d23;
      _0x1b92b0.geometry && _0x1b92b0.geometry.dispose(), _0x1b92b0.material && (Array.isArray(_0x1b92b0.material) ? _0x1b92b0.material : [_0x1b92b0.material]).forEach((_0x5a53b0) => _0x5a53b0.dispose());
    });
  }
}
function bo(_0x5bb893, _0x25e60c, _0x1b47fa) {
  let _0x40bd5c = !1;
  for (let _0x134987 = 0, _0x7bbbab = _0x1b47fa.length - 1; _0x134987 < _0x1b47fa.length; _0x7bbbab = _0x134987++) {
    let _0x12578d = _0x1b47fa[_0x134987][0], _0x525a40 = _0x1b47fa[_0x134987][1], _0x38b91c = _0x1b47fa[_0x7bbbab][0], _0x300d66 = _0x1b47fa[_0x7bbbab][1];
    _0x525a40 > _0x25e60c != _0x300d66 > _0x25e60c && _0x5bb893 < (_0x38b91c - _0x12578d) * (_0x25e60c - _0x525a40) / (_0x300d66 - _0x525a40 || 1e-9) + _0x12578d && (_0x40bd5c = !_0x40bd5c);
  }
  return _0x40bd5c;
}
function Sa() {
  const _0x33309c = a0_0x5df3f;
  if (o._groundTex) return o._groundTex;
  let _0x4ecf16 = 512, _0x267a60 = document.createElement("canvas");
  _0x267a60.width = _0x4ecf16, _0x267a60.height = _0x4ecf16;
  let _0x527a30 = _0x267a60.getContext("2d");
  _0x527a30.fillStyle = "#3d5434", _0x527a30.fillRect(0, 0, _0x4ecf16, _0x4ecf16);
  let _0x4065dd = 4219, _0x512622 = () => (_0x4065dd = _0x4065dd * 16807 % 2147483647, (_0x4065dd - 1) / 2147483646);
  for (let _0x423327 = 0; _0x423327 < 160; _0x423327++) {
    let _0x124105 = _0x512622() * _0x4ecf16, _0x4a543c = _0x512622() * _0x4ecf16, _0x59a46b = 14 + _0x512622() * 44, _0x5f36a5 = _0x527a30.createRadialGradient(_0x124105, _0x4a543c, 2, _0x124105, _0x4a543c, _0x59a46b), _0x38edb5 = _0x512622() > 0.45;
    _0x5f36a5.addColorStop(0, _0x38edb5 ? "rgba(34, 52, 30, 0.32)" : "rgba(94, 118, 72, 0.24)"), _0x5f36a5.addColorStop(1, "rgba(61, 84, 52, 0)"), _0x527a30.fillStyle = _0x5f36a5, _0x527a30.beginPath(), _0x527a30.arc(_0x124105, _0x4a543c, _0x59a46b, 0, Math.PI * 2), _0x527a30.fill();
  }
  _0x527a30.strokeStyle = "rgba(206, 198, 180, 0.42)", _0x527a30.lineWidth = 7, _0x527a30.beginPath(), _0x527a30.moveTo(0, _0x4ecf16 * 0.34), _0x527a30.bezierCurveTo(_0x4ecf16 * 0.33, _0x4ecf16 * 0.24, _0x4ecf16 * 0.66, _0x4ecf16 * 0.46, _0x4ecf16, _0x4ecf16 * 0.34), _0x527a30.moveTo(_0x4ecf16 * 0.52, 0), _0x527a30.bezierCurveTo(_0x4ecf16 * 0.44, _0x4ecf16 * 0.35, _0x4ecf16 * 0.62, _0x4ecf16 * 0.68, _0x4ecf16 * 0.52, _0x4ecf16), _0x527a30.stroke();
  for (let _0x15f16b = 0; _0x15f16b < 3200; _0x15f16b++) {
    let _0x36da41 = _0x512622() * _0x4ecf16, _0x3f50fd = _0x512622() * _0x4ecf16;
    _0x527a30.fillStyle = _0x512622() > 0.5 ? "rgba(255,255,240,0.055)" : "rgba(15,28,15,0.09)", _0x527a30.fillRect(_0x36da41, _0x3f50fd, 2, 2);
  }
  let _0x1a32fa = new _0x21fbf.CanvasTexture(_0x267a60);
  return _0x1a32fa.colorSpace = _0x21fbf.SRGBColorSpace, _0x1a32fa.wrapS = _0x21fbf.RepeatWrapping, _0x1a32fa.wrapT = _0x21fbf.RepeatWrapping, _0x1a32fa.anisotropy = 8, o._groundTex = _0x1a32fa, _0x1a32fa;
}
function Ca() {
  const _0x378706 = a0_0x5df3f;
  if (o._poolTex) return o._poolTex;
  let _0x405bea = 256, _0x455aed = document.createElement("canvas");
  _0x455aed.width = _0x405bea, _0x455aed.height = _0x405bea;
  let _0x3b1f2e = _0x455aed.getContext("2d"), _0x3e488a = _0x3b1f2e.createLinearGradient(0, 0, _0x405bea, _0x405bea);
  _0x3e488a.addColorStop(0, "#0284c7"), _0x3e488a.addColorStop(0.5, "#06b6d4"), _0x3e488a.addColorStop(1, "#0891b2"), _0x3b1f2e.fillStyle = _0x3e488a, _0x3b1f2e.fillRect(0, 0, _0x405bea, _0x405bea), _0x3b1f2e.strokeStyle = "rgba(255, 255, 255, 0.14)", _0x3b1f2e.lineWidth = 1;
  for (let _0x4dc680 = 0; _0x4dc680 < _0x405bea; _0x4dc680 += 16) _0x3b1f2e.beginPath(), _0x3b1f2e.moveTo(_0x4dc680, 0), _0x3b1f2e.lineTo(_0x4dc680, _0x405bea), _0x3b1f2e.stroke(), _0x3b1f2e.beginPath(), _0x3b1f2e.moveTo(0, _0x4dc680), _0x3b1f2e.lineTo(_0x405bea, _0x4dc680), _0x3b1f2e.stroke();
  let _0x42e18d = 9187, _0x133520 = () => (_0x42e18d = _0x42e18d * 16807 % 2147483647, (_0x42e18d - 1) / 2147483646);
  for (let _0x163f26 = 0; _0x163f26 < 95; _0x163f26++) {
    let _0x29b6c5 = _0x133520() * _0x405bea, _0x3b35b8 = _0x133520() * _0x405bea, _0x40454f = 6 + _0x133520() * 20, _0x24047c = 2 + _0x133520() * 7;
    _0x3b1f2e.fillStyle = _0x133520() > 0.35 ? "rgba(165, 243, 252, 0.28)" : "rgba(12, 74, 110, 0.20)", _0x3b1f2e.beginPath(), _0x3b1f2e.ellipse(_0x29b6c5, _0x3b35b8, _0x40454f, _0x24047c, _0x133520() * Math.PI, 0, Math.PI * 2), _0x3b1f2e.fill();
  }
  let _0x3518bb = new _0x21fbf.CanvasTexture(_0x455aed);
  return _0x3518bb.colorSpace = _0x21fbf.SRGBColorSpace, _0x3518bb.wrapS = _0x21fbf.RepeatWrapping, _0x3518bb.wrapT = _0x21fbf.RepeatWrapping, o._poolTex = _0x3518bb, _0x3518bb;
}
function Ro(_0x149cda, _0x415585) {
  const _0x40d612 = a0_0x5df3f;
  let _0x24cebf = new _0x21fbf.Group(), _0x3d4fee = Be(), _0x3b7597 = _0x149cda.parcelPoly || [];
  if (_0x3b7597.length < 3) return _0x24cebf;
  let _0x13d280 = _0x3b7597.map(([_0x3ffd61, _0x41da29]) => {
    let _0x6aaaeb = Xt(_0x3ffd61, _0x41da29);
    return [_0x6aaaeb.x, _0x6aaaeb.z];
  }), _0x25d74d = new _0x21fbf.Shape();
  _0x13d280.forEach(([_0x44df23, _0x55493e], _0x3cee1c) => {
    const _0x3a61c0 = _0x40d612;
    _0x3cee1c === 0 ? _0x25d74d.moveTo(_0x44df23, -_0x55493e) : _0x25d74d.lineTo(_0x44df23, -_0x55493e);
  }), _0x25d74d.closePath();
  let _0x76b2c1 = new _0x21fbf.ShapeGeometry(_0x25d74d, 6), _0x4d5bb0 = _0x76b2c1.attributes.position, _0x4fe998 = new Float32Array(_0x4d5bb0.count * 2);
  for (let _0x4f56a0 = 0; _0x4f56a0 < _0x4d5bb0.count; _0x4f56a0++) _0x4fe998[_0x4f56a0 * 2] = _0x4d5bb0.getX(_0x4f56a0) / 42, _0x4fe998[_0x4f56a0 * 2 + 1] = _0x4d5bb0.getY(_0x4f56a0) / 42;
  _0x76b2c1.setAttribute("uv", new _0x21fbf.BufferAttribute(_0x4fe998, 2)), _0x76b2c1.rotateX(-Math.PI / 2);
  let _0x24d309 = new _0x21fbf.Mesh(_0x76b2c1, new _0x21fbf.MeshStandardMaterial({ map: Sa(), roughness: 0.96, metalness: 0, transparent: !0, opacity: 0.74, side: _0x21fbf.DoubleSide, polygonOffset: !0, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  _0x24d309.position.y = 0.22, _0x24cebf.add(_0x24d309);
  let _0x484431 = [];
  for (let _0x4212ef of _0x415585) {
    if (!_0x4212ef.geo) continue;
    let _0x21c1ef = Xt(_0x4212ef.geo.lat, _0x4212ef.geo.lon), _0x3e39c9 = Math.max(22, (_0x4212ef.geo.widthM || 65) * 0.56);
    _0x484431.push({ x: _0x21c1ef.x, z: _0x21c1ef.z, r: _0x3e39c9 });
    let _0x489069 = _0x4212ef.floorGroups?.[0];
    if (_0x489069) {
      let _0x562190 = rn(_0x489069, _0x4212ef.geo.widthM || 70), _0x1a0f34 = new _0x21fbf.ExtrudeGeometry(_0x562190.shapes, { depth: 0.34, bevelEnabled: !0, bevelThickness: 0.14, bevelSize: 3.4, bevelSegments: 2, curveSegments: 8 });
      _0x1a0f34.rotateX(-Math.PI / 2);
      let _0x599be9 = new _0x21fbf.Mesh(_0x1a0f34, new _0x21fbf.MeshStandardMaterial({ color: "#c8bfb0", roughness: 0.88, metalness: 0.03 }));
      _0x599be9.position.set(_0x21c1ef.x, 0.24, _0x21c1ef.z), _0x599be9.rotation.y = -_0x21fbf.MathUtils.degToRad(_0x4212ef.geo.rotCW || 0), _0x24cebf.add(_0x599be9);
    }
  }
  for (let _0x52145c of _0x149cda.contextTowers || []) {
    let _0x1a52c2 = Xt(_0x52145c.lat, _0x52145c.lon);
    _0x484431.push({ x: _0x1a52c2.x, z: _0x1a52c2.z, r: Math.max(_0x52145c.w, _0x52145c.d) * 0.62 });
  }
  if (_0x3d4fee.poolOffset) {
    let _0x2080a5 = _0x3d4fee.poolOffset.dx, _0x4bcc08 = _0x3d4fee.poolOffset.dz;
    if (bo(_0x2080a5, _0x4bcc08, _0x13d280)) {
      let _0x51679b = _0x3d4fee.poolOffset.w, _0xe6c9e7 = _0x3d4fee.poolOffset.d, _0x5a5eb7 = new _0x21fbf.Shape(), _0x3d6d36 = _0x51679b * 0.5, _0x14f02d = _0xe6c9e7 * 0.5, _0x41bb52 = Math.min(_0x3d6d36, _0x14f02d) * 0.42;
      _0x5a5eb7.moveTo(-_0x3d6d36 + _0x41bb52, -_0x14f02d), _0x5a5eb7.lineTo(_0x3d6d36 - _0x41bb52, -_0x14f02d), _0x5a5eb7.quadraticCurveTo(_0x3d6d36, -_0x14f02d, _0x3d6d36, -_0x14f02d + _0x41bb52), _0x5a5eb7.lineTo(_0x3d6d36, _0x14f02d - _0x41bb52), _0x5a5eb7.quadraticCurveTo(_0x3d6d36, _0x14f02d, _0x3d6d36 - _0x41bb52, _0x14f02d), _0x5a5eb7.lineTo(-_0x3d6d36 + _0x41bb52, _0x14f02d), _0x5a5eb7.quadraticCurveTo(-_0x3d6d36, _0x14f02d, -_0x3d6d36, _0x14f02d - _0x41bb52), _0x5a5eb7.lineTo(-_0x3d6d36, -_0x14f02d + _0x41bb52), _0x5a5eb7.quadraticCurveTo(-_0x3d6d36, -_0x14f02d, -_0x3d6d36 + _0x41bb52, -_0x14f02d);
      let _0x3b6fb2 = new _0x21fbf.ExtrudeGeometry(_0x5a5eb7, { depth: 0.36, bevelEnabled: !0, bevelThickness: 0.1, bevelSize: 2.2, bevelSegments: 1, curveSegments: 10 });
      _0x3b6fb2.rotateX(-Math.PI / 2);
      let _0x4c1cc8 = new _0x21fbf.Mesh(_0x3b6fb2, new _0x21fbf.MeshStandardMaterial({ color: "#dfd6c5", roughness: 0.84 }));
      _0x4c1cc8.position.set(_0x2080a5, 0.26, _0x4bcc08), _0x24cebf.add(_0x4c1cc8);
      let _0x3f4ca3 = new _0x21fbf.ExtrudeGeometry(_0x5a5eb7, { depth: 0.22, bevelEnabled: !1, curveSegments: 10 }), _0x483b15 = _0x3f4ca3.attributes.position, _0x1af6e5 = new Float32Array(_0x483b15.count * 2);
      for (let _0x4b1d76 = 0; _0x4b1d76 < _0x483b15.count; _0x4b1d76++) _0x1af6e5[_0x4b1d76 * 2] = (_0x483b15.getX(_0x4b1d76) + _0x3d6d36) / 14, _0x1af6e5[_0x4b1d76 * 2 + 1] = (_0x483b15.getY(_0x4b1d76) + _0x14f02d) / 14;
      _0x3f4ca3.setAttribute("uv", new _0x21fbf.BufferAttribute(_0x1af6e5, 2)), _0x3f4ca3.rotateX(-Math.PI / 2);
      let _0x1b7022 = new _0x21fbf.Mesh(_0x3f4ca3, new _0x21fbf.MeshStandardMaterial({ map: Ca(), color: "#0284c7", emissive: "#0369a1", emissiveIntensity: 0.16, roughness: 0.28, metalness: 0.08, envMapIntensity: 0.35, side: _0x21fbf.DoubleSide, polygonOffset: !0, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
      _0x1b7022.position.set(_0x2080a5, 0.72, _0x4bcc08), _0x24cebf.add(_0x1b7022), _0x484431.push({ x: _0x2080a5, z: _0x4bcc08, r: Math.max(_0x3d6d36, _0x14f02d) + 3.5 });
    }
  }
  let _0x5a7984 = 1 / 0, _0x257cae = -1 / 0, _0x16cf4e = 1 / 0, _0x43412a = -1 / 0;
  for (let [_0x23804c, _0x3d892a] of _0x13d280) _0x23804c < _0x5a7984 && (_0x5a7984 = _0x23804c), _0x23804c > _0x257cae && (_0x257cae = _0x23804c), _0x3d892a < _0x16cf4e && (_0x16cf4e = _0x3d892a), _0x3d892a > _0x43412a && (_0x43412a = _0x3d892a);
  let _0x1e29a2 = [], _0x346d1e = he.charCodeAt(0) * 997 + 31 >>> 0, _0x5e60dc = () => (_0x346d1e = _0x346d1e * 16807 % 2147483647, (_0x346d1e - 1) / 2147483646);
  for (let _0x406236 = 0; _0x406236 < 460 && _0x1e29a2.length < 48; _0x406236++) {
    let _0x31fde5 = _0x5a7984 + 4 + _0x5e60dc() * Math.max(1, _0x257cae - _0x5a7984 - 8), _0x42cc75 = _0x16cf4e + 4 + _0x5e60dc() * Math.max(1, _0x43412a - _0x16cf4e - 8);
    if (!bo(_0x31fde5, _0x42cc75, _0x13d280)) continue;
    let _0x2d64b1 = !1;
    for (let _0x80689f of _0x484431) if (Math.hypot(_0x31fde5 - _0x80689f.x, _0x42cc75 - _0x80689f.z) < _0x80689f.r) {
      _0x2d64b1 = !0;
      break;
    }
    if (!_0x2d64b1) {
      for (let _0x596ba3 of _0x1e29a2) if (Math.hypot(_0x31fde5 - _0x596ba3.x, _0x42cc75 - _0x596ba3.z) < 6.8) {
        _0x2d64b1 = !0;
        break;
      }
      _0x2d64b1 || _0x1e29a2.push({ x: _0x31fde5, z: _0x42cc75, s: 0.62 + _0x5e60dc() * 0.52 });
    }
  }
  if (_0x1e29a2.length) {
    let _0x3af3c0 = new _0x21fbf.CylinderGeometry(0.24, 0.42, 3.2, 5), _0x379396 = new _0x21fbf.MeshStandardMaterial({ color: "#5c4634", roughness: 0.95, metalness: 0 }), _0x38a598 = new _0x21fbf.IcosahedronGeometry(2.35, 1), _0x4235ed = new _0x21fbf.MeshStandardMaterial({ color: "#ffffff", roughness: 0.96, metalness: 0, envMapIntensity: 0.2 }), _0x357f2e = new _0x21fbf.InstancedMesh(_0x3af3c0, _0x379396, _0x1e29a2.length), _0xcd44c4 = new _0x21fbf.InstancedMesh(_0x38a598, _0x4235ed, _0x1e29a2.length * 3), _0x558d15 = new _0x21fbf.Object3D(), _0x37cdc4 = new _0x21fbf.Color(), _0x392981 = [[0, 4.1, 0, 1.15, 0.72, 1.15], [1.2, 3.4, 0.85, 0.88, 0.65, 0.88], [-1.05, 3.6, -0.75, 0.92, 0.68, 0.92]], _0x40b544 = 0;
    _0x1e29a2.forEach((_0x515fba, _0xac0258) => {
      const _0x782ed4 = _0x40d612;
      let _0x2e0b8a = _0x5e60dc() * Math.PI * 2, _0x8bab7c = Math.cos(_0x2e0b8a), _0xdc436e = Math.sin(_0x2e0b8a);
      _0x558d15.position.set(_0x515fba.x, 1.55 * _0x515fba.s, _0x515fba.z), _0x558d15.scale.set(_0x515fba.s, _0x515fba.s, _0x515fba.s), _0x558d15.rotation.set(0, _0x2e0b8a, 0), _0x558d15.updateMatrix(), _0x357f2e.setMatrixAt(_0xac0258, _0x558d15.matrix);
      let _0x5dfdaf = 0.27 + _0x5e60dc() * 0.065, _0x2b7791 = 0.28 + _0x5e60dc() * 0.14, _0x375c98 = 0.18 + _0x5e60dc() * 0.09;
      for (let _0x192de3 = 0; _0x192de3 < 3; _0x192de3++) {
        let [_0x24a877, _0x29a0a9, _0xf938f7, _0x1f4b39, _0x4950e6, _0x3a2ea2] = _0x392981[_0x192de3], _0x1cd4cd = (_0x24a877 * _0x8bab7c - _0xf938f7 * _0xdc436e) * _0x515fba.s, _0x307752 = (_0x24a877 * _0xdc436e + _0xf938f7 * _0x8bab7c) * _0x515fba.s;
        _0x558d15.position.set(_0x515fba.x + _0x1cd4cd, _0x29a0a9 * _0x515fba.s, _0x515fba.z + _0x307752), _0x558d15.scale.set(_0x1f4b39 * _0x515fba.s, _0x4950e6 * _0x515fba.s, _0x3a2ea2 * _0x515fba.s), _0x558d15.rotation.set(_0x5e60dc() * 0.4, _0x2e0b8a + _0x192de3 * 1.4, _0x5e60dc() * 0.4), _0x558d15.updateMatrix(), _0xcd44c4.setMatrixAt(_0x40b544, _0x558d15.matrix), _0x37cdc4.setHSL(_0x5dfdaf + (_0x192de3 - 1) * 0.012, _0x2b7791, _0x375c98 + (_0x192de3 === 0 ? 0.03 : -0.015)), _0xcd44c4.setColorAt(_0x40b544, _0x37cdc4), _0x40b544++;
      }
    }), _0x357f2e.instanceMatrix.needsUpdate = !0, _0xcd44c4.instanceMatrix.needsUpdate = !0, _0xcd44c4.instanceColor && (_0xcd44c4.instanceColor.needsUpdate = !0), _0x24cebf.add(_0x357f2e, _0xcd44c4);
  }
  return _0x24cebf;
}
function Cn(_0x3ed68e, _0x4099ee, _0x3a0e82, _0x729bb8, _0x4df4c0) {
  const _0x5b1eea = a0_0x5df3f;
  let _0xe0d5d = Be(), _0x267847 = So(), _0x3a1b98 = _0x3ed68e.geo, _0x1571e3 = _0x3a1b98.floorH || 3.3, _0x2fde63 = _0x3a1b98.podiumH || 10, _0x53bbe5 = (_0x3ed68e.floorsTotal || 20) * _0x1571e3, _0x1a1e7f = Math.max(3.6, Math.min(_0x53bbe5, _0x729bb8)), _0x255598 = rn(_0x3a0e82, _0x3a1b98.widthM || 72), _0x40d4d8 = Xt(_0x3a1b98.lat, _0x3a1b98.lon), _0x2acc24 = new _0x21fbf.Group();
  _0x2acc24.position.set(_0x40d4d8.x, 0, _0x40d4d8.z), _0x2acc24.rotation.y = -_0x21fbf.MathUtils.degToRad(_0x3a1b98.rotCW || 0);
  let _0x1d1f98 = Math.min(_0x2fde63, Math.max(2.2, _0x1a1e7f - 0.4)), _0x37e091 = go(_0xe0d5d.tileW, _0x53bbe5), _0x15c8ba = new _0x21fbf.ExtrudeGeometry(_0x255598.shapes, { depth: _0x1d1f98, bevelEnabled: !0, bevelThickness: 0.35, bevelSize: 1.15, bevelSegments: 1, curveSegments: 8, UVGenerator: _0x37e091 });
  _0x15c8ba.rotateX(-Math.PI / 2);
  let _0xe2bccc = new _0x21fbf.MeshStandardMaterial({ map: _0x267847.albedo, bumpMap: _0x267847.bump, bumpScale: 0.38, roughnessMap: _0x267847.rough, roughness: 0.96, metalness: _0xe0d5d.wallMetal + 0.06, envMapIntensity: 0.72 }), _0x2a09e6 = new _0x21fbf.MeshStandardMaterial({ color: _0xe0d5d.podiumColor, roughness: 0.58, metalness: 0.22 });
  if (_0x2acc24.add(new _0x21fbf.Mesh(_0x15c8ba, [_0x2a09e6, _0xe2bccc])), _0x1a1e7f > _0x1d1f98 + 1.5) {
    let _0x55f448 = new _0x21fbf.ExtrudeGeometry(_0x255598.shapes, { depth: 0.42, bevelEnabled: !0, bevelThickness: 0.15, bevelSize: 1.05, bevelSegments: 1, curveSegments: 8 });
    _0x55f448.rotateX(-Math.PI / 2);
    let _0x288da6 = new _0x21fbf.Mesh(_0x55f448, new _0x21fbf.MeshStandardMaterial({ color: "#3b7d3c", roughness: 0.84 }));
    _0x288da6.position.y = _0x1d1f98 + 0.05, _0x2acc24.add(_0x288da6);
  }
  let _0x422732 = new _0x21fbf.ExtrudeGeometry(_0x255598.shapes, { depth: _0x1a1e7f, bevelEnabled: !1, curveSegments: 10, UVGenerator: go(_0xe0d5d.tileW, _0x53bbe5) });
  _0x422732.rotateX(-Math.PI / 2);
  let _0x29b4f8 = new _0x21fbf.MeshStandardMaterial({ map: _0x267847.albedo, bumpMap: _0x267847.bump, bumpScale: 0.48, roughnessMap: _0x267847.rough, roughness: 0.96, metalness: _0xe0d5d.wallMetal, envMapIntensity: 0.74 }), _0xeb6847 = new _0x21fbf.MeshStandardMaterial({ color: _0xe0d5d.roofColor, roughness: 0.65, metalness: 0.12 }), _0x52a178 = new _0x21fbf.Mesh(_0x422732, [_0xeb6847, _0x29b4f8]);
  _0x2acc24.add(_0x52a178);
  let _0x33949b = [], _0x4bab36 = Math.max(2, Math.ceil(_0x2fde63 / _0x1571e3)), _0x499bda = Math.floor(_0x1a1e7f / _0x1571e3);
  for (let _0x139124 = _0x4bab36; _0x139124 <= _0x499bda; _0x139124 += _0xe0d5d.bandStep) _0x33949b.push(_0x139124 * _0x1571e3 - 0.34);
  if (_0x33949b.length > 0) {
    let _0x47ca6f = new _0x21fbf.ExtrudeGeometry(_0x255598.shapes, { depth: 0.36, bevelEnabled: !1, curveSegments: 8 });
    _0x47ca6f.rotateX(-Math.PI / 2);
    let _0x475e4a = new _0x21fbf.MeshStandardMaterial({ color: _0xe0d5d.bandColor, roughness: _0xe0d5d.bandRough, metalness: _0xe0d5d.bandMetal, envMapIntensity: 1.35 }), _0x54c586 = new _0x21fbf.InstancedMesh(_0x47ca6f, _0x475e4a, _0x33949b.length), _0x420115 = new _0x21fbf.Object3D();
    _0x33949b.forEach((_0x462c60, _0x385a1e) => {
      const _0x16faa8 = _0x5b1eea;
      _0x420115.position.set(0, _0x462c60, 0), _0x420115.scale.set(1.018, 1, 1.018), _0x420115.updateMatrix(), _0x54c586.setMatrixAt(_0x385a1e, _0x420115.matrix);
    }), _0x54c586.instanceMatrix.needsUpdate = !0, _0x2acc24.add(_0x54c586);
  }
  if (_0xe0d5d.skyFloor > 0 && _0x1a1e7f >= (_0xe0d5d.skyFloor + 1.5) * _0x1571e3) {
    let _0x424a34 = _0xe0d5d.skyFloor * _0x1571e3, _0x5a7f18 = new _0x21fbf.ExtrudeGeometry(_0x255598.shapes, { depth: 1.15, bevelEnabled: !0, bevelThickness: 0.15, bevelSize: 0.75, bevelSegments: 1, curveSegments: 8 });
    if (_0x5a7f18.rotateX(-Math.PI / 2), _0xe0d5d.crownStyle === "monrei") {
      let _0xf96a24 = new _0x21fbf.Mesh(_0x5a7f18, new _0x21fbf.MeshStandardMaterial({ color: "#2f8037", roughness: 0.82, metalness: 0.04 }));
      _0xf96a24.position.y = _0x424a34, _0x2acc24.add(_0xf96a24);
    } else if (_0xe0d5d.crownStyle === "lusso") {
      let _0x4d33fd = new _0x21fbf.Mesh(_0x5a7f18, new _0x21fbf.MeshStandardMaterial({ color: "#fb923c", emissive: "#f59e0b", emissiveIntensity: 0.65, roughness: 0.28, metalness: 0.45 }));
      _0x4d33fd.position.y = _0x424a34, _0x2acc24.add(_0x4d33fd);
    }
  }
  if (_0x4df4c0) {
    let _0xa56297 = _0x1a1e7f, _0x21ff3f = new _0x21fbf.ExtrudeGeometry(_0x255598.shapes, { depth: 1.85, bevelEnabled: !0, bevelThickness: 0.25, bevelSize: 0.45, bevelSegments: 1, curveSegments: 8 });
    _0x21ff3f.rotateX(-Math.PI / 2);
    let _0x3bd25c = _0xe0d5d.crownStyle === "monrei" ? "#7a4b38" : _0xe0d5d.crownStyle === "lusso" ? "#e7dcc5" : "#f1f5f9", _0x403ec7 = new _0x21fbf.Mesh(_0x21ff3f, new _0x21fbf.MeshStandardMaterial({ color: _0x3bd25c, roughness: 0.5, metalness: 0.2 }));
    _0x403ec7.position.y = _0xa56297, _0x2acc24.add(_0x403ec7);
    let _0x29784c = new _0x21fbf.ShapeGeometry(_0x255598.shapes, 8);
    _0x29784c.rotateX(-Math.PI / 2);
    let _0x285283 = new _0x21fbf.Mesh(_0x29784c, new _0x21fbf.MeshStandardMaterial({ color: "#3f7d41", roughness: 0.85 }));
    if (_0x285283.scale.set(0.84, 1, 0.84), _0x285283.position.y = _0xa56297 + 1.92, _0x2acc24.add(_0x285283), _0xe0d5d.crownStyle === "alora") {
      let _0x9fa19f = new _0x21fbf.Mesh(new _0x21fbf.BoxGeometry(_0x255598.widthM * 0.34, 0.4, _0x255598.depthM * 0.24), new _0x21fbf.MeshStandardMaterial({ color: "#06b6d4", emissive: "#0891b2", emissiveIntensity: 0.3, roughness: 0.12, metalness: 0.4 }));
      _0x9fa19f.position.set(_0x255598.widthM * 0.08, _0xa56297 + 2.1, 0), _0x2acc24.add(_0x9fa19f);
      let _0x22da1a = new _0x21fbf.Mesh(new _0x21fbf.CylinderGeometry(8.5, 6.2, 2.2, 16), new _0x21fbf.MeshStandardMaterial({ color: "#c88a48", roughness: 0.28, metalness: 0.65 }));
      _0x22da1a.position.set(_0x255598.widthM * 0.36, _0xa56297 + 4.4, 0), _0x2acc24.add(_0x22da1a);
      let _0x49b243 = 12, _0x291c73 = new _0x21fbf.CylinderGeometry(0.28, 0.42, 4.8, 6), _0xfb5c16 = new _0x21fbf.MeshStandardMaterial({ color: "#785a3c", roughness: 0.88 }), _0x29d7bd = new _0x21fbf.ConeGeometry(2.8, 2.2, 7), _0x2a09f3 = new _0x21fbf.MeshStandardMaterial({ color: "#3b8c3b", roughness: 0.78 }), _0xd1ba10 = new _0x21fbf.InstancedMesh(_0x291c73, _0xfb5c16, _0x49b243), _0x1be1c9 = new _0x21fbf.InstancedMesh(_0x29d7bd, _0x2a09f3, _0x49b243), _0x1f9f0b = new _0x21fbf.Object3D();
      for (let _0x493edd = 0; _0x493edd < _0x49b243; _0x493edd++) {
        let _0x1861ca = -_0x255598.widthM * 0.36 + _0x493edd / (_0x49b243 - 1) * _0x255598.widthM * 0.64, _0x4964a7 = (_0x493edd % 2 === 0 ? -1 : 1) * Math.min(4.5, _0x255598.depthM * 0.14);
        _0x1f9f0b.position.set(_0x1861ca, _0xa56297 + 4.2, _0x4964a7), _0x1f9f0b.scale.set(1, 1, 1), _0x1f9f0b.rotation.set(0, _0x493edd * 0.9, 0), _0x1f9f0b.updateMatrix(), _0xd1ba10.setMatrixAt(_0x493edd, _0x1f9f0b.matrix), _0x1f9f0b.position.set(_0x1861ca, _0xa56297 + 7, _0x4964a7), _0x1f9f0b.updateMatrix(), _0x1be1c9.setMatrixAt(_0x493edd, _0x1f9f0b.matrix);
      }
      _0xd1ba10.instanceMatrix.needsUpdate = !0, _0x1be1c9.instanceMatrix.needsUpdate = !0, _0x2acc24.add(_0xd1ba10, _0x1be1c9);
    } else if (_0xe0d5d.crownStyle === "qtopia") {
      let _0x16f4c1 = new _0x21fbf.Mesh(new _0x21fbf.BoxGeometry(_0x255598.widthM * 0.44, 0.35, Math.max(5.5, _0x255598.depthM * 0.36)), new _0x21fbf.MeshStandardMaterial({ color: "#06b6d4", emissive: "#0891b2", emissiveIntensity: 0.3, roughness: 0.12, metalness: 0.4 }));
      _0x16f4c1.position.set(0, _0xa56297 + 2.1, 0), _0x2acc24.add(_0x16f4c1);
    } else if (_0xe0d5d.crownStyle === "monrei") {
      let _0x21fcc0 = new _0x21fbf.ExtrudeGeometry(_0x255598.shapes, { depth: 3.4, bevelEnabled: !1, curveSegments: 6 });
      _0x21fcc0.rotateX(-Math.PI / 2);
      let _0x3172fb = new _0x21fbf.Mesh(_0x21fcc0, new _0x21fbf.MeshStandardMaterial({ color: "#8f5f47", roughness: 0.65, metalness: 0.12 }));
      _0x3172fb.scale.set(0.76, 1, 0.76), _0x3172fb.position.y = _0xa56297 + 1.8, _0x2acc24.add(_0x3172fb);
    } else if (_0xe0d5d.crownStyle === "lusso") {
      let _0x556356 = new _0x21fbf.ExtrudeGeometry(_0x255598.shapes, { depth: 2.6, bevelEnabled: !0, bevelThickness: 0.4, bevelSize: 0.5, bevelSegments: 2, curveSegments: 8 });
      _0x556356.rotateX(-Math.PI / 2);
      let _0x3760e7 = new _0x21fbf.Mesh(_0x556356, new _0x21fbf.MeshStandardMaterial({ color: "#e6d8bd", roughness: 0.42, metalness: 0.32 }));
      _0x3760e7.scale.set(0.82, 1, 0.82), _0x3760e7.position.y = _0xa56297 + 1.85, _0x2acc24.add(_0x3760e7);
    }
  }
  return { group: _0x2acc24, shaftMesh: _0x52a178, fp: _0x255598, totalH: _0x53bbe5, floorH: _0x1571e3 };
}
function $o(_0x37e71c) {
  const _0x117648 = a0_0x5df3f;
  let _0x1d128d = new _0x21fbf.Group(), _0x259a9a = Be(), _0x2a2a33 = So(), _0x13ea91 = new _0x21fbf.MeshStandardMaterial({ map: _0x2a2a33.albedo, color: "#c9d2dd", roughness: 0.78, metalness: 0.12, envMapIntensity: 0.45 }), _0x51b811 = new _0x21fbf.MeshStandardMaterial({ color: _0x259a9a.roofColor, roughness: 0.82, metalness: 0.06 });
  for (let _0x13614d of _0x37e71c.contextTowers || []) {
    let _0x222831 = Xt(_0x13614d.lat, _0x13614d.lon), _0x2d4140 = new _0x21fbf.Group();
    _0x2d4140.position.set(_0x222831.x, 0, _0x222831.z), _0x2d4140.rotation.y = -_0x21fbf.MathUtils.degToRad(_0x13614d.rotCW || 0);
    let _0x3f5dc4 = new _0x21fbf.Mesh(new _0x21fbf.BoxGeometry(_0x13614d.w, _0x13614d.h, _0x13614d.d), [_0x13ea91, _0x13ea91, _0x51b811, _0x51b811, _0x13ea91, _0x13ea91]);
    _0x3f5dc4.position.y = _0x13614d.h * 0.5, _0x2d4140.add(_0x3f5dc4);
    let _0x27b9ac = new _0x21fbf.LineSegments(new _0x21fbf.EdgesGeometry(_0x3f5dc4.geometry), new _0x21fbf.LineBasicMaterial({ color: "#f1f5f9", transparent: !0, opacity: 0.22 }));
    _0x27b9ac.position.y = _0x13614d.h * 0.5, _0x2d4140.add(_0x27b9ac), _0x1d128d.add(_0x2d4140);
  }
  return _0x1d128d;
}
function An() {
  const _0x30af1f = a0_0x5df3f;
  if (!o.mapRootGroup || !o.data?.geo) return;
  Ho(o.mapRootGroup), x.labelsLayer.innerHTML = "", o.floorUnitItems = [], o.siblingTags = [], o.overviewTowerMeshes = [], o.overviewHoverHit = null, o.mapActiveTowerGroup = null, o.mapGhostGroup = null, o.mapSightlineGroup = null;
  let _0x1a3715 = o.data.geo;
  if (_0x1a3715.glb) {
    o.glbLoaded || Vn(), Eo(-1, 0), (o.data.towers || []).forEach((_0x280980, _0x455bac) => {
      const _0x3ee97f = _0x30af1f;
      if (!_0x280980.geo) return;
      let _0x4c2b5f = o.glbTowerMeshes[_0x455bac] || [];
      for (let _0x2f3ae9 of _0x4c2b5f) o.overviewTowerMeshes.push(_0x2f3ae9);
      let _0xea9453 = Xt(_0x280980.geo.lat, _0x280980.geo.lon), _0x3c4d22 = Sn(_0x280980), _0x148048 = document.createElement("button");
      _0x148048.type = "button", _0x148048.className = "qt3d-sibling-tag", _0x148048.textContent = "".concat(_0x280980.shortName, " · ").concat(_0x280980.floorsTotal, "T"), _0x148048.addEventListener("click", (_0x15afc4) => {
        const _0x5f184a = _0x3ee97f;
        _0x15afc4.stopPropagation(), Yt(_0x455bac, _0x280980.defaultFloor || te(_0x280980)[0]);
      }), x.labelsLayer.appendChild(_0x148048), o.siblingTags.push({ el: _0x148048, worldPos: new _0x21fbf.Vector3(_0xea9453.x, _0x3c4d22 + 9, _0xea9453.z) });
    });
    let _0x90737b = new _0x21fbf.Mesh(new _0x21fbf.BoxGeometry(1, 1, 1), new _0x21fbf.MeshBasicMaterial({ color: "#fbbf24", transparent: !0, opacity: 0.45, side: _0x21fbf.DoubleSide, depthWrite: !1 }));
    _0x90737b.visible = !1, _0x90737b.renderOrder = 18, o.mapRootGroup.add(_0x90737b), o.overviewHoverRing = _0x90737b, o.mapRootGroup.updateMatrixWorld(!0), o.map?.triggerRepaint();
    return;
  }
  o.mapRootGroup.add(Ro(_0x1a3715, o.data.towers || [])), o.mapRootGroup.add($o(_0x1a3715)), (o.data.towers || []).forEach((_0x179fd2, _0x2c1030) => {
    const _0x585f3e = _0x30af1f;
    if (!_0x179fd2.geo) return;
    let _0xa7b330 = _0x179fd2.floorGroups?.[0];
    if (!_0xa7b330) return;
    let _0x9c800c = _0x179fd2.geo.floorH || 3.3, _0x39f0f5 = (_0x179fd2.floorsTotal || 20) * _0x9c800c, _0x29b125 = Cn(_0x179fd2, _0x2c1030, _0xa7b330, _0x39f0f5, !0);
    o.mapRootGroup.add(_0x29b125.group);
    let _0x3a47df = new _0x21fbf.ExtrudeGeometry(_0x29b125.fp.shapes, { depth: _0x9c800c * 0.96, bevelEnabled: !1, curveSegments: 10 });
    _0x3a47df.rotateX(-Math.PI / 2), _0x3a47df.scale(1.032, 1, 1.032), _0x29b125.shaftMesh.userData = { kind: "overviewTower", towerIdx: _0x2c1030, floorH: _0x9c800c, floorsTotal: _0x179fd2.floorsTotal || 20, ringGeo: _0x3a47df }, o.overviewTowerMeshes.push(_0x29b125.shaftMesh);
    let _0x14d4f4 = Xt(_0x179fd2.geo.lat, _0x179fd2.geo.lon), _0x499572 = document.createElement("button");
    _0x499572.type = "button", _0x499572.className = "qt3d-sibling-tag", _0x499572.textContent = "".concat(_0x179fd2.shortName, " · ").concat(_0x179fd2.floorsTotal, "T"), _0x499572.addEventListener("click", (_0x1d3d7f) => {
      const _0x484134 = _0x585f3e;
      _0x1d3d7f.stopPropagation(), Yt(_0x2c1030, _0x179fd2.defaultFloor || te(_0x179fd2)[0]);
    }), x.labelsLayer.appendChild(_0x499572), o.siblingTags.push({ el: _0x499572, worldPos: new _0x21fbf.Vector3(_0x14d4f4.x, _0x39f0f5 + 9, _0x14d4f4.z) });
  });
  let _0x4589d0 = new _0x21fbf.Mesh(new _0x21fbf.BoxGeometry(1, 1, 1), new _0x21fbf.MeshBasicMaterial({ color: "#fbbf24", transparent: !0, opacity: 0.42, side: _0x21fbf.DoubleSide, depthWrite: !1 }));
  _0x4589d0.visible = !1, _0x4589d0.renderOrder = 18, o.mapRootGroup.add(_0x4589d0), o.overviewHoverRing = _0x4589d0, o.mapRootGroup.updateMatrixWorld(!0), o.map?.triggerRepaint();
}
function Nn(_0x36eedc, _0x188e7d, _0xf7c52c) {
  const _0x515bce = a0_0x5df3f;
  if (!o.mapRootGroup || !o.data?.geo) return;
  Ho(o.mapRootGroup), x.labelsLayer.innerHTML = "", o.floorUnitItems = [], o.floorBadgesVisible = null, o.siblingTags = [], o.overviewTowerMeshes = [], o.overviewHoverRing = null, o.overviewHoverHit = null, o.mapActiveTowerGroup = null, o.mapGhostGroup = null, o.mapSightlineGroup = null;
  let _0x5c5a38 = o.data.geo, _0x21f5fa = o.data.towers[_0x36eedc], _0x33debb = _0x21f5fa.geo || { lat: _0x5c5a38.center[0], lon: _0x5c5a38.center[1], widthM: 72, rotCW: 0, floorH: 3.3, podiumH: 10 }, _0xe4799b = _0x33debb.floorH || 3.3, _0x50ee2c = _0x21f5fa.floorsTotal || 20, _0x380c3d = Oe(_0x21f5fa, _0x188e7d), _0x346e08 = Sn(_0x21f5fa);
  o.activeFloorElev = _0x380c3d;
  let _0x55eced, _0x320777;
  if (_0x5c5a38.glb) {
    o.glbLoaded || Vn(), Eo(_0x36eedc, _0x380c3d), o.data.towers.forEach((_0x100851, _0x5a699c) => {
      const _0x3efa0d = _0x515bce;
      if (_0x5a699c === _0x36eedc || !_0x100851.geo) return;
      let _0x5e8ade = Xt(_0x100851.geo.lat, _0x100851.geo.lon), _0x106080 = Sn(_0x100851), _0x216759 = document.createElement("button");
      _0x216759.type = "button", _0x216759.className = "qt3d-sibling-tag", _0x216759.textContent = "".concat(_0x100851.shortName, " · ").concat(_0x100851.floorsTotal, "T"), _0x216759.addEventListener("click", (_0x1a3ce4) => {
        const _0x12e375 = _0x3efa0d;
        _0x1a3ce4.stopPropagation(), Yt(_0x5a699c, _0x100851.defaultFloor || te(_0x100851)[0]);
      }), x.labelsLayer.appendChild(_0x216759), o.siblingTags.push({ el: _0x216759, worldPos: new _0x21fbf.Vector3(_0x5e8ade.x, _0x106080 + 8, _0x5e8ade.z) });
    }), _0x320777 = rn(_0xf7c52c, _0x33debb.widthM || 72);
    let _0x1da867 = Xt(_0x33debb.lat, _0x33debb.lon);
    _0x55eced = new _0x21fbf.Group(), _0x55eced.position.set(_0x1da867.x, 0, _0x1da867.z), _0x55eced.rotation.y = -_0x21fbf.MathUtils.degToRad(_0x33debb.rotCW || 0), o.mapRootGroup.add(_0x55eced), o.mapActiveTowerGroup = _0x55eced;
    let _0xeea4fa = new _0x21fbf.ExtrudeGeometry(_0x320777.shapes, { depth: 0.42, bevelEnabled: !1, curveSegments: 10 });
    _0xeea4fa.rotateX(-Math.PI / 2);
    let _0x18b233 = new _0x21fbf.Mesh(_0xeea4fa, new _0x21fbf.MeshStandardMaterial({ color: "#f1f5f9", roughness: 0.88, metalness: 0.04 }));
    _0x18b233.position.y = _0x380c3d - 0.38, _0x55eced.add(_0x18b233);
  } else {
    o.mapRootGroup.add(Ro(_0x5c5a38, o.data.towers || [])), o.mapRootGroup.add($o(_0x5c5a38)), o.data.towers.forEach((_0x3d0930, _0x4ecaf6) => {
      const _0x58b551 = _0x515bce;
      if (_0x4ecaf6 === _0x36eedc || !_0x3d0930.geo) return;
      let _0x16ea8c = _0x3d0930.floorGroups?.[0];
      if (!_0x16ea8c) return;
      let _0x628a1b = Xt(_0x3d0930.geo.lat, _0x3d0930.geo.lon), _0xca9dc6 = (_0x3d0930.floorsTotal || 20) * (_0x3d0930.geo.floorH || 3.3), _0x37c577 = Cn(_0x3d0930, _0x4ecaf6, _0x16ea8c, _0xca9dc6, !0);
      o.mapRootGroup.add(_0x37c577.group);
      let _0x8711e = document.createElement("button");
      _0x8711e.type = "button", _0x8711e.className = "qt3d-sibling-tag", _0x8711e.textContent = "".concat(_0x3d0930.shortName, " · ").concat(_0x3d0930.floorsTotal, "T"), _0x8711e.addEventListener("click", (_0x40e8a5) => {
        const _0x3caa79 = _0x58b551;
        _0x40e8a5.stopPropagation(), Yt(_0x4ecaf6, _0x3d0930.defaultFloor || te(_0x3d0930)[0]);
      }), x.labelsLayer.appendChild(_0x8711e), o.siblingTags.push({ el: _0x8711e, worldPos: new _0x21fbf.Vector3(_0x628a1b.x, _0xca9dc6 + 8, _0x628a1b.z) });
    });
    let _0x6cd76b = Cn(_0x21f5fa, _0x36eedc, _0xf7c52c, _0x380c3d, !1);
    _0x55eced = _0x6cd76b.group, _0x320777 = _0x6cd76b.fp, o.mapRootGroup.add(_0x55eced), o.mapActiveTowerGroup = _0x55eced;
  }
  let _0x4be6db = new _0x21fbf.LineSegments(new _0x21fbf.EdgesGeometry(new _0x21fbf.ExtrudeGeometry(_0x320777.shapes, { depth: 0.55, bevelEnabled: !1, curveSegments: 10 }).rotateX(-Math.PI / 2), 24), new _0x21fbf.LineBasicMaterial({ color: _0xf7c52c?.isAmenity ? "#34d399" : "#fbbf24", transparent: !0, opacity: 0.96 }));
  _0x4be6db.position.y = _0x380c3d - 0.5, _0x55eced.add(_0x4be6db);
  let _0x12ff14 = new _0x21fbf.ShapeGeometry(_0x320777.shapes, 10);
  xa(_0x12ff14, _0x320777.vbW, _0x320777.vbH, _0x320777.bcx, _0x320777.bcy, _0x320777.mPerPx), _0x12ff14.rotateX(-Math.PI / 2);
  let _0x553aae = ya(_0xf7c52c.planImg), _0x427a38 = new _0x21fbf.Mesh(_0x12ff14, new _0x21fbf.MeshBasicMaterial({ map: _0x553aae, side: _0x21fbf.DoubleSide }));
  _0x427a38.position.y = _0x380c3d + 0.08, _0x55eced.add(_0x427a38);
  let _0x24312f = new _0x21fbf.Group(), _0x357a41 = Math.max(0, _0x346e08 - _0x380c3d - 3.4);
  if (_0x357a41 > 1.5) {
    let _0x4e199a = new _0x21fbf.ExtrudeGeometry(_0x320777.shapes, { depth: _0x357a41, bevelEnabled: !1, curveSegments: 8 });
    _0x4e199a.rotateX(-Math.PI / 2);
    let _0xe1136e = new _0x21fbf.Mesh(_0x4e199a, new _0x21fbf.MeshPhysicalMaterial({ color: "#bae6fd", transparent: !0, opacity: 0.14, roughness: 0.2, depthWrite: !1 }));
    _0xe1136e.position.y = _0x380c3d + 3.4, _0x24312f.add(_0xe1136e);
    let _0x938871 = new _0x21fbf.LineSegments(new _0x21fbf.EdgesGeometry(_0x4e199a, 26), new _0x21fbf.LineBasicMaterial({ color: "#7dd3fc", transparent: !0, opacity: 0.42 }));
    _0x938871.position.y = _0x380c3d + 3.4, _0x24312f.add(_0x938871);
  }
  if (_0x24312f.visible = o.showGhostUpper, _0x55eced.add(_0x24312f), o.mapGhostGroup = _0x24312f, o.interiorResult = null, !_0xf7c52c?.isAmenity && (_0xf7c52c.units || []).length > 0) try {
    o.interiorResult = Fn({ floorGroup: _0xf7c52c, fp: _0x320777, floorElev: _0x380c3d, rotCW: _0x33debb.rotCW || 0, svgLoader: o.svgLoader, towerGeo: _0x33debb, geoCenter: _0x5c5a38.center, slug: he }), o.interiorResult.rootGroup.visible = o.showInterior3D, _0x55eced.add(o.interiorResult.rootGroup);
  } catch (_0x351cce) {
    console.warn("[Qtopia 3D Interior] Fallback to CAD plan:", _0x351cce);
  }
  let _0x706012 = 1.94 / _0x320777.mPerPx, _0x32e388 = !!(o.showInterior3D && o.interiorResult);
  (_0xf7c52c.units || []).forEach((_0x5072e4, _0x1b7da8) => {
    const _0x28db48 = _0x515bce;
    if (!_0x5072e4.svgPath) return;
    let _0x1ee34d = [];
    try {
      let _0x466708 = o.svgLoader.parse('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '.concat(_0x320777.vbW, " ").concat(_0x320777.vbH, '"><path d="').concat(_0x5072e4.svgPath, '" fill="#ffffff"/></svg>'));
      for (let _0x4a269e of _0x466708.paths) _0x1ee34d.push(..._0x148d76.createShapes(_0x4a269e));
    } catch {
      return;
    }
    if (!_0x1ee34d.length) return;
    let _0x43f98a = new _0x21fbf.ExtrudeGeometry(_0x1ee34d, { depth: _0x706012, bevelEnabled: !1, curveSegments: 6 });
    if (!po(_0x43f98a)) {
      _0x43f98a.dispose();
      return;
    }
    if (_0x43f98a.translate(-_0x320777.bcx, -_0x320777.bcy, -_0x706012), _0x43f98a.scale(_0x320777.mPerPx, _0x320777.mPerPx, _0x320777.mPerPx), _0x43f98a.rotateX(Math.PI / 2), !po(_0x43f98a)) {
      _0x43f98a.dispose();
      return;
    }
    _0x43f98a.computeBoundingBox();
    let _0x3fe0b5 = _0x43f98a.boundingBox, _0x4bb51a = (_0x3fe0b5.min.x + _0x3fe0b5.max.x) * 0.5, _0x213419 = (_0x3fe0b5.min.z + _0x3fe0b5.max.z) * 0.5, _0x17c213 = new _0x21fbf.Color(_0x5072e4.color || "#38bdf8"), _0x47d4dd = new _0x21fbf.Mesh(_0x43f98a, new _0x21fbf.MeshPhysicalMaterial({ color: _0x17c213, emissive: _0x17c213.clone().multiplyScalar(0.24), emissiveIntensity: 0.35, transparent: !0, opacity: _0x32e388 ? 4e-3 : 0.16, roughness: 0.28, metalness: 0.08, side: _0x21fbf.DoubleSide, depthWrite: !1 }));
    _0x47d4dd.position.y = _0x380c3d + 0.14, _0x47d4dd.userData = { kind: "unit", unitIdx: _0x1b7da8 }, _0x55eced.add(_0x47d4dd);
    let _0x61aa7d = new _0x21fbf.LineSegments(new _0x21fbf.EdgesGeometry(_0x43f98a, 24), new _0x21fbf.LineBasicMaterial({ color: "#ffffff", transparent: !0, opacity: _0x32e388 ? 0 : 0.34 }));
    _0x47d4dd.add(_0x61aa7d);
    let _0xcaf5c = document.createElement("button");
    _0xcaf5c.type = "button", _0xcaf5c.className = "qt3d-unit-badge", _0xcaf5c.style.display = "none", _0xcaf5c.textContent = (() => {
      let _wm = String(_0x5072e4.unitCode || "").match(/^A1-([12])\.(\d+)/i);
      return _wm ? _wm[1] + "-" + _wm[2] : _0x5072e4.code;
    })(), _0xcaf5c.style.borderColor = _0x5072e4.color || "#fbbf24", _0xcaf5c.addEventListener("pointerenter", (_0x34147f) => qe(_0x1b7da8, _0x34147f.clientX, _0x34147f.clientY)), _0xcaf5c.addEventListener("pointermove", (_0x5a6e89) => {
      const _0x2eb156 = _0x28db48;
      o.hoveredUnitIdx === _0x1b7da8 && Hn(_0x5a6e89.clientX, _0x5a6e89.clientY);
    }), _0xcaf5c.addEventListener("pointerleave", () => {
      const _0x193ee3 = _0x28db48;
      o.hoveredUnitIdx === _0x1b7da8 && qe(-1);
    }), _0xcaf5c.addEventListener("click", (_0x3f5b2a) => {
      const _0xfa1927 = _0x28db48;
      _0x3f5b2a.stopPropagation(), cn(_0x1b7da8);
    }), x.labelsLayer.appendChild(_0xcaf5c), o.floorUnitItems.push({ unit: _0x5072e4, idx: _0x1b7da8, mesh: _0x47d4dd, edges: _0x61aa7d, baseColor: _0x17c213, localCentroid: new _0x21fbf.Vector3(_0x4bb51a, _0x380c3d + 3.05, _0x213419), badgeEl: _0xcaf5c, targetY: _0x380c3d + 0.14, dimmed: !1 });
  });
  let _0x2270bf = new _0x21fbf.Group(), _0x4207c3 = 13.5, _0x5070ca = new _0x21fbf.Mesh(new _0x21fbf.CylinderGeometry(0.18, 0.24, _0x4207c3, 12), new _0x21fbf.MeshBasicMaterial({ color: "#fef08a", transparent: !0, opacity: 0.94 }));
  _0x5070ca.rotation.x = Math.PI / 2, _0x5070ca.position.z = _0x4207c3 * 0.5, _0x5070ca.renderOrder = 26;
  let _0x66014 = new _0x21fbf.Mesh(new _0x21fbf.CylinderGeometry(0.46, 0.56, _0x4207c3 + 0.6, 12), new _0x21fbf.MeshBasicMaterial({ color: "#f59e0b", transparent: !0, opacity: 0.34, blending: _0x21fbf.AdditiveBlending, depthWrite: !1 }));
  _0x66014.rotation.x = Math.PI / 2, _0x66014.position.z = _0x4207c3 * 0.5, _0x66014.renderOrder = 25;
  let _0x3da23e = new _0x21fbf.Mesh(new _0x21fbf.ConeGeometry(1.12, 3.2, 16), new _0x21fbf.MeshBasicMaterial({ color: "#fde047", transparent: !0, opacity: 0.96 }));
  _0x3da23e.rotation.x = Math.PI / 2, _0x3da23e.scale.set(1, 1, 0.42), _0x3da23e.position.z = _0x4207c3 + 1.4, _0x3da23e.renderOrder = 27;
  let _0x372d44 = new _0x21fbf.Mesh(new _0x21fbf.ConeGeometry(1.65, 4.1, 16), new _0x21fbf.MeshBasicMaterial({ color: "#fbbf24", transparent: !0, opacity: 0.36, blending: _0x21fbf.AdditiveBlending, depthWrite: !1 }));
  _0x372d44.rotation.x = Math.PI / 2, _0x372d44.scale.set(1, 1, 0.45), _0x372d44.position.z = _0x4207c3 + 1.4, _0x372d44.renderOrder = 25;
  let _0x514724 = 30, _0x5933fc = _0x21fbf.MathUtils.degToRad(20), _0x2360b0 = new _0x21fbf.Shape();
  _0x2360b0.moveTo(0, 0), _0x2360b0.absarc(0, 0, _0x514724, Math.PI / 2 - _0x5933fc, Math.PI / 2 + _0x5933fc, !1), _0x2360b0.closePath();
  let _0x55326f = new _0x21fbf.ShapeGeometry(_0x2360b0, 20);
  _0x55326f.rotateX(Math.PI / 2);
  let _0x5a91e0 = new _0x21fbf.Mesh(_0x55326f, new _0x21fbf.MeshBasicMaterial({ color: "#fbbf24", transparent: !0, opacity: 0.16, side: _0x21fbf.DoubleSide, blending: _0x21fbf.AdditiveBlending, depthWrite: !1 }));
  _0x5a91e0.renderOrder = 24;
  let _0x1c6341 = [];
  _0x1c6341.push(new _0x21fbf.Vector3(0, 0.04, 0));
  for (let _0xde12eb = 0; _0xde12eb <= 20; _0xde12eb++) {
    let _0x503bd1 = -_0x5933fc + 2 * _0x5933fc * _0xde12eb / 20;
    _0x1c6341.push(new _0x21fbf.Vector3(Math.sin(_0x503bd1) * _0x514724, 0.04, Math.cos(_0x503bd1) * _0x514724));
  }
  _0x1c6341.push(new _0x21fbf.Vector3(0, 0.04, 0));
  let _0x1e6076 = new _0x21fbf.Line(new _0x21fbf.BufferGeometry().setFromPoints(_0x1c6341), new _0x21fbf.LineBasicMaterial({ color: "#fef08a", transparent: !0, opacity: 0.78, blending: _0x21fbf.AdditiveBlending, depthWrite: !1 }));
  _0x1e6076.renderOrder = 26, _0x2270bf.add(_0x5a91e0, _0x1e6076, _0x66014, _0x5070ca, _0x372d44, _0x3da23e), _0x2270bf.userData = { glowMats: [_0x66014.material, _0x372d44.material, _0x1e6076.material, _0x5a91e0.material] }, _0x2270bf.visible = !1, _0x55eced.add(_0x2270bf), o.mapSightlineGroup = _0x2270bf, o.activeFootprintAspect = _0x320777.widthM / Math.max(1, _0x320777.depthM), o.mapRootGroup.updateMatrixWorld(!0), o.map?.triggerRepaint();
}
function Pe(_0x1362d2, _0x55e66c, _0x2ef59b = 0, _0x424d08 = !0) {
  const _0x4121d6 = a0_0x5df3f;
  if (!o.map || !o.data?.geo) return;
  let _0xe7dd3b = o.data.geo;
  o.mapOrbitPivot = { lat: _0xe7dd3b.center[0], lon: _0xe7dd3b.center[1], elev: 0 };
  let _0x339685 = window.innerWidth <= 900, _0x3bd9ce = _0x1362d2 !== void 0 ? _0x1362d2 : _0xe7dd3b.overviewBearing ?? Be().overviewBearing ?? _0xe7dd3b.initBearing ?? 30, _0x1da983 = _0x55e66c !== void 0 ? _0x55e66c : 55, _0x1e0d28 = (_0xe7dd3b.overviewZoom ?? (_0xe7dd3b.initZoom ?? 17.8) - 0.65) + _0x2ef59b, _0x3f6161 = _0x339685 ? _0x1e0d28 - 0.65 : _0x1e0d28, _0x3f58d1 = { center: Ke(o.mapOrbitPivot, _0x3bd9ce, _0x1da983), zoom: _0x3f6161, pitch: _0x1da983, bearing: _0x3bd9ce, padding: _e(), duration: _0x424d08 ? 880 : 0, essential: !0 };
  _0x424d08 ? o.map.easeTo(_0x3f58d1) : o.map.jumpTo(_0x3f58d1);
}
function Pa() {
  const _0x23b7e8 = a0_0x5df3f;
  if (x.amenityPanel) return x.amenityPanel;
  let _0x28692c = document.getElementById("qt3d-app") || document.body, _0x3457a7 = document.createElement("aside");
  return _0x3457a7.id = "qt3d-amenity-panel", _0x3457a7.className = "qt3d-amenity-panel", _0x28692c.appendChild(_0x3457a7), x.amenityPanel = _0x3457a7, _0x3457a7;
}
function ln(_0x559143) {
  const _0x1a08a4 = a0_0x5df3f;
  let _0x7a1976 = Pa();
  if (!_0x559143 || !(_0x559143.isAmenity || _0x559143.skyAmenity)) {
    _0x7a1976.classList.remove("is-open"), _0x7a1976.innerHTML = "";
    return;
  }
  let _0x4f86a8 = _0x559143.amenities || [], _0x4d81e4 = _0x559143.amenityCgiImg ? '<div class="qt3d-amenity-cgi-wrap" data-zoom="'.concat(jt + _0x559143.amenityCgiImg, `">
         <img src="`).concat(jt + _0x559143.amenityCgiImg, '" alt="').concat(_0x559143.amenityTitle || "Phối cảnh tiện ích", `" />
         <div class="qt3d-amenity-cgi-cap">🔍 Phối cảnh thực tế CĐT · Bấm phóng to</div>
       </div>`) : "", _0x10167b = _0x559143.amenityFullImg ? '<button type="button" class="qt3d-amenity-zoom-btn" data-zoom="'.concat(jt + _0x559143.amenityFullImg, `">
         📋 Phóng to sơ đồ mặt bằng gốc CĐT
       </button>`) : "", _0x354fa0 = _0x4f86a8.map((_0x5442e7) => `
    <li class="qt3d-amenity-item">
      <span class="qt3d-amenity-num">`.concat(_0x5442e7.num, `</span>
      <span>`).concat(_0x5442e7.name, `</span>
    </li>`)).join("");
  _0x7a1976.classList.remove("is-collapsed"), _0x7a1976.innerHTML = `
    <div class="qt3d-amenity-head">
      <div class="qt3d-amenity-head-top">
        <span class="qt3d-amenity-kicker">`.concat(_0x559143.isAmenity ? "✨ Tầng Tiện Ích" : "★ Tầng đặc thù · Căn hộ + Tiện ích riêng", `</span>
        <button type="button" class="qt3d-amenity-collapse">Thu gọn ▾</button>
      </div>
      <h3 class="qt3d-amenity-title">`).concat(_0x559143.amenityTitle || _0x559143.label, `</h3>
      <p class="qt3d-amenity-sub">`).concat(_0x559143.amenitySubtitle || "", `</p>
    </div>
    <div class="qt3d-amenity-body">
      `).concat(_0x4d81e4, `
      `).concat(_0x10167b, `
      <ul class="qt3d-amenity-list">`).concat(_0x354fa0, `</ul>
    </div>
  `), _0x7a1976.classList.add("is-open");
  let _0xa96ba2 = _0x7a1976.querySelector(".qt3d-amenity-collapse");
  _0xa96ba2?.addEventListener("click", () => {
    const _0x146108 = _0x1a08a4;
    let _0xd61887 = _0x7a1976.classList.toggle("is-collapsed");
    _0xa96ba2.textContent = _0xd61887 ? "Mở chi tiết ▸" : "Thu gọn ▾", o.map && o.mode === "floor" && Se(o.map.getBearing(), o.map.getPitch());
  }), _0x7a1976.querySelectorAll("[data-zoom]").forEach((_0x376931) => {
    _0x376931.addEventListener("click", () => {
      const _0x3d3d1c = a0_0x4940;
      x.lightboxImg && x.lightbox && (x.lightboxImg.src = _0x376931.dataset.zoom, x.lightbox.classList.add("is-open"));
    });
  });
}
function Ue(_0x5ab4f0 = !0) {
  const _0xbf8145 = a0_0x5df3f;
  if (!o.data?.geo) {
    Ce(o.data?.real360?.["defaultView"]);
    return;
  }
  let _0x39b216 = x.mapWrap?.classList.contains("is-active");
  o.mode = "overview3d", o.activeView = { id: "overview3d", type: "overview3d" }, o.hoveredUnitIdx = -1, o.activeFloorGroupIdx = null, o.autoRotate = !1, o.mapAutoSpin = !1, o.isInfraView = !1, ee(), Ge(), ln(null), x.realStage.classList.remove("is-active"), x.canvasWrap.style.display = "none", x.mapWrap?.classList.add("is-active"), x.floorBar.classList.remove("is-open"), x.bottomDock.style.display = "flex", Vo(null), Fe(), x.orbitPill.innerHTML = window.innerWidth <= 900 ? '<span class="qt3d-pill-dot"></span><span>Vuốt xoay 360° · Chạm tòa nhà chọn tầng</span>' : '<span class="qt3d-pill-dot"></span><span>Kéo chuột xoay 360° · Rê lên tòa nhà chọn tầng</span>', x.orbitPill.classList.add("is-show"), x.orbitPill.onclick = () => {
    const _0x31144e = _0xbf8145;
    o.mapAutoSpin = !o.mapAutoSpin, se();
  }, Mo(), Co(), o.map && (o.map.resize(), o.mapReady ? (An(), Pe(void 0, void 0, 0, _0x5ab4f0 && _0x39b216)) : o.mapPendingBuild = { kind: "overview3d" });
}
function Ee(_0x441432, _0x83d088, _0x53c955 = !1, _0x1fa909 = !0) {
  const _0x4f41ac = a0_0x5df3f;
  if (!o.map || !_0x441432?.geo) return;
  let _0x498c20 = o.data.geo, _0x5f541b = Oe(_0x441432, _0x83d088);
  o.mapOrbitPivot = { lat: _0x441432.geo.lat, lon: _0x441432.geo.lon, elev: _0x5f541b };
  let _0x7b89ba = window.innerWidth <= 900, _0x1c61e6 = !!ce(_0x441432, _0x83d088)?.group?.isAmenity, _0x118311 = _0x53c955 ? 0 : _0x441432.geo.initPitch ?? _0x498c20.initPitch ?? 50, _0x26d645 = _0x53c955 ? _0x441432.geo.rotCW || 0 : _0x441432.geo.initBearing ?? _0x498c20.initBearing ?? 30, _0x139015 = _0x53c955 ? (_0x441432.geo.badgeZoom ?? 18.3) + 0.45 : (_0x441432.geo.initZoom ?? _0x498c20.initZoom ?? 17.8) + (_0x1c61e6 ? 0.35 : 0), _0x420dfa = _0x7b89ba ? _0x139015 - 0.65 : _0x139015, _0x1346bd = { center: _0x53c955 ? [_0x441432.geo.lon, _0x441432.geo.lat] : Ke(o.mapOrbitPivot, _0x26d645, _0x118311), zoom: _0x420dfa, pitch: _0x118311, bearing: _0x26d645, padding: _e(), duration: _0x1fa909 ? 820 : 0, essential: !0 };
  _0x1fa909 ? o.map.easeTo(_0x1346bd) : o.map.jumpTo(_0x1346bd);
}
function Yt(_0x405fd0, _0x50182e) {
  const _0x5e054f = a0_0x5df3f;
  let _0x200817 = o.data.towers[_0x405fd0];
  if (!_0x200817) return;
  let _0x3c71a1 = ce(_0x200817, _0x50182e);
  if (!_0x3c71a1) {
    let _0x3a57ce = te(_0x200817);
    if (!_0x3a57ce.length) return;
    _0x50182e = _0x3a57ce[0], _0x3c71a1 = ce(_0x200817, _0x50182e);
  }
  let _0x324581 = o.mode === "floor" || o.mode === "overview3d", _0x2a01fe = o.mode === "floor" && o.activeTowerIdx === _0x405fd0;
  o.mode = "floor", o.activeTowerIdx = _0x405fd0, o.activeFloorNum = _0x50182e, o.activeFloorGroupIdx = _0x3c71a1.groupIdx, o.hoveredUnitIdx = -1, o.studioCtrl?.["closeUnitDrawer"]?.(!1), o.autoRotate = !1, o.mapAutoSpin = !1, Fe(), ee(), x.realStage.classList.remove("is-active"), x.orbitPill.classList.remove("is-show"), x.canvasWrap.style.display = "none", x.mapWrap?.classList.add("is-active"), Bn(_0x405fd0), Vo(_0x50182e), x.floorBar.classList.add("is-open"), x.bottomDock.style.display = "none";
  let _0x59b909 = !!_0x3c71a1.group.isAmenity, _0x1bc5e1 = ze(_0x200817, _0x50182e, _0x3c71a1.group);
  x.floorCurrentLbl.textContent = _0x59b909 ? "".concat(_0x200817.shortName, " · ").concat(_0x1bc5e1, " (Tiện ích)") : "".concat(_0x200817.shortName, " · ").concat(_0x1bc5e1), x.sidebar.classList.remove("is-open"), o.activeFilter = "all", _0x2a01fe || (o.is2DView = !1, We()), Ea(_0x3c71a1.group.units, _0x3c71a1.group), ln(_0x3c71a1.group), o.mapOrbitPivot = { lat: _0x200817.geo?.lat ?? o.data.geo.center[0], lon: _0x200817.geo?.lon ?? o.data.geo.center[1], elev: Oe(_0x200817, _0x50182e) }, Co(), o.map && (o.map.resize(), o.mapReady ? (Nn(_0x405fd0, _0x50182e, _0x3c71a1.group), _0x2a01fe ? (Se(o.map.getBearing(), o.map.getPitch()), o.map.triggerRepaint()) : Ee(_0x200817, _0x50182e, o.is2DView, _0x324581)) : o.mapPendingBuild = { kind: "floor", towerIdx: _0x405fd0, floorNum: _0x50182e, group: _0x3c71a1.group });
}
function Pn() {
  Ue(!0);
}
function Ea(_0x309ed5, _0x3d17c6 = null) {
  const _0x559896 = a0_0x5df3f;
  x.filterWrap.innerHTML = "";
  let _0x19cde4 = () => {
    const _0x38937a = _0x559896;
    let _0x3626f0 = document.createElement("button");
    _0x3626f0.type = "button", _0x3626f0.className = "qt3d-filter-chip is-amenity-pill", _0x3626f0.textContent = _0x3d17c6?.skyAmenity && !_0x3d17c6?.isAmenity ? "★ ".concat((_0x3d17c6.amenities || []).length, " tiện ích riêng tầng") : "✨ ".concat((_0x3d17c6.amenities || []).length, " tiện ích"), _0x3626f0.title = "Mở/thu gọn danh sách tiện ích tầng này", _0x3626f0.addEventListener("click", () => {
      const _0x304050 = _0x38937a;
      if (x.amenityPanel) {
        let _0x472430 = x.amenityPanel.classList.toggle("is-collapsed"), _0x4401e4 = x.amenityPanel.querySelector(".qt3d-amenity-collapse");
        _0x4401e4 && (_0x4401e4.textContent = _0x472430 ? "Mở chi tiết ▸" : "Thu gọn ▾"), o.map && o.mode === "floor" && Se(o.map.getBearing(), o.map.getPitch());
      }
    }), x.filterWrap.appendChild(_0x3626f0);
  };
  if (_0x3d17c6?.isAmenity) {
    _0x19cde4();
    return;
  }
  _0x3d17c6?.skyAmenity && (_0x3d17c6.amenities || []).length && _0x19cde4();
}
function Ba(_0x261e22) {
  const _0x2ae0b1 = a0_0x5df3f;
  o.activeFilter = _0x261e22, x.filterWrap.querySelectorAll(".qt3d-filter-chip[data-key]").forEach((_0x3aa276) => {
    const _0x11b665 = _0x2ae0b1;
    _0x3aa276.classList.toggle("is-active", _0x3aa276.dataset.key === _0x261e22);
  }), o.floorUnitItems.forEach((_0x4f856a) => {
    const _0x2d6f35 = _0x2ae0b1;
    let _0x147302 = _0x261e22 === "all" || _0x4f856a.unit.typeKey === _0x261e22;
    _0x4f856a.dimmed = !_0x147302, _0x4f856a.badgeEl.classList.toggle("is-dimmed", !_0x147302), o.showInterior3D && o.interiorResult ? (_0x4f856a.mesh.material.color.set(_0x147302 ? _0x4f856a.baseColor : "#0f172a"), _0x4f856a.mesh.material.opacity = _0x147302 ? 4e-3 : 0.42, _0x4f856a.edges.material.opacity = 0) : (_0x4f856a.mesh.material.opacity = _0x147302 ? o.floorBadgesVisible ? 0.38 : 0.16 : 0.06, _0x4f856a.edges.material.opacity = _0x147302 ? o.floorBadgesVisible ? 0.72 : 0.34 : 0.12);
  }), o.map?.triggerRepaint();
}
function En(_0x340cfd) {
  const _0x1bbbfb = a0_0x5df3f;
  if (!o.mapSightlineGroup) return;
  if (_0x340cfd < 0 || o.studioCtrl?.["isBalconyMode"]?.()) {
    o.mapSightlineGroup.visible = !1;
    return;
  }
  let _0x63cf16 = o.floorUnitItems.find((_0x473bef) => _0x473bef.idx === _0x340cfd);
  if (!_0x63cf16) {
    o.mapSightlineGroup.visible = !1;
    return;
  }
  let _0x44b1f9 = o.interiorResult?.unitMeta?.get(_0x340cfd), _0x5fcd89, _0x4d5d50, _0x5dedf6, _0xe1d104;
  if (_0x44b1f9 && _0x44b1f9.vAxis && _0x44b1f9.balconyLocal) _0x5dedf6 = _0x44b1f9.vAxis[0], _0xe1d104 = _0x44b1f9.vAxis[1], _0x5fcd89 = _0x44b1f9.balconyLocal.x + _0x5dedf6 * 1.55, _0x4d5d50 = _0x44b1f9.balconyLocal.z + _0xe1d104 * 1.55;
  else {
    let _0xfb0c9b = _0x63cf16.localCentroid.x, _0x3c8cbd = _0x63cf16.localCentroid.z, _0x3ef0db = o.activeFootprintAspect || 1;
    _0x5dedf6 = _0x3ef0db > 1.7 || _0x3ef0db < 0.6 ? _0xfb0c9b * (1 / (_0x3ef0db * _0x3ef0db)) : _0xfb0c9b, _0xe1d104 = _0x3ef0db > 1.7 ? _0x3c8cbd : _0x3ef0db < 0.6 ? _0x3c8cbd * (_0x3ef0db * _0x3ef0db) : _0x3c8cbd, Math.hypot(_0x5dedf6, _0xe1d104) < 0.5 && (_0xe1d104 = -1);
    let _0x767b45 = Math.hypot(_0x5dedf6, _0xe1d104);
    _0x5dedf6 /= _0x767b45, _0xe1d104 /= _0x767b45, _0x5fcd89 = _0xfb0c9b + _0x5dedf6 * 5.4, _0x4d5d50 = _0x3c8cbd + _0xe1d104 * 5.4;
  }
  let _0x4ed5be = o.activeFloorElev + 1.55;
  o.mapSightlineGroup.position.set(_0x5fcd89, _0x4ed5be, _0x4d5d50), o.mapSightlineGroup.rotation.set(0, Math.atan2(_0x5dedf6, _0xe1d104), 0), o.mapSightlineGroup.visible = !0;
}
function qe(_0x2fc42b, _0x4fcde2, _0x4c1e8b) {
  const _0x43091a = a0_0x5df3f;
  if (o.hoveredUnitIdx === _0x2fc42b) return;
  if (o.hoveredUnitIdx >= 0) {
    let _0x2d4b76 = o.floorUnitItems.find((_0xc027ab) => _0xc027ab.idx === o.hoveredUnitIdx);
    _0x2d4b76 && (_0x2d4b76.targetY = o.activeFloorElev + 0.14, _0x2d4b76.mesh.material.color.copy(_0x2d4b76.baseColor), _0x2d4b76.mesh.material.emissive.copy(_0x2d4b76.baseColor).multiplyScalar(0.24), o.showInterior3D && o.interiorResult ? (_0x2d4b76.mesh.material.opacity = _0x2d4b76.dimmed ? 0.42 : 4e-3, _0x2d4b76.edges.material.opacity = 0) : _0x2d4b76.idx === o.activeModalUnitIdx ? (_0x2d4b76.mesh.material.color.set("#fbbf24"), _0x2d4b76.mesh.material.opacity = 0.42, _0x2d4b76.edges.material.opacity = 0.95, _0x2d4b76.edges.material.color.set("#f59e0b")) : (_0x2d4b76.mesh.material.opacity = _0x2d4b76.dimmed ? 0.06 : o.floorBadgesVisible ? 0.38 : 0.16, _0x2d4b76.edges.material.opacity = _0x2d4b76.dimmed ? 0.12 : o.floorBadgesVisible ? 0.72 : 0.34), (_0x2d4b76.idx !== o.activeModalUnitIdx || o.showInterior3D) && _0x2d4b76.edges.material.color.set("#ffffff"), _0x2d4b76.badgeEl.classList.remove("is-hovered"));
  }
  if (o.hoveredUnitIdx = _0x2fc42b, _0x2fc42b < 0) {
    x.mapWrap?.classList.remove("is-hovering"), En(o.activeModalUnitIdx >= 0 ? o.activeModalUnitIdx : -1), ee(), o.map?.triggerRepaint();
    return;
  }
  let _0x26ea47 = o.floorUnitItems.find((_0x142e9f) => _0x142e9f.idx === _0x2fc42b);
  if (!_0x26ea47 || _0x26ea47.dimmed) {
    o.hoveredUnitIdx = -1, ee();
    return;
  }
  x.mapWrap?.classList.add("is-hovering");
  let _0x4c8527 = !!(o.showInterior3D && o.interiorResult);
  _0x26ea47.targetY = o.activeFloorElev + (_0x4c8527 ? 0.18 : 1.65), _0x26ea47.mesh.material.color.set("#fbbf24"), _0x26ea47.mesh.material.emissive.set("#f59e0b"), _0x26ea47.mesh.material.opacity = _0x4c8527 ? 0.22 : 0.82, _0x26ea47.edges.material.color.set("#fef08a"), _0x26ea47.edges.material.opacity = _0x4c8527 ? 0.92 : 0.85, _0x26ea47.badgeEl.classList.add("is-hovered"), En(_0x2fc42b);
  let _0x5e081f = o.data.towers[o.activeTowerIdx], _0x4a0a98 = sn(_0x5e081f, o.activeFloorNum, _0x26ea47.unit), _0x4963fd = ze(_0x5e081f, o.activeFloorNum);
  Ln("".concat(_0x5e081f.shortName, " · ").concat(_0x4963fd, " (cao ~").concat(Math.round(o.activeFloorElev), "m)"), "Căn ".concat(_0x4a0a98, " — ").concat(_0x26ea47.unit.type), "Tim tường: ".concat(_0x26ea47.unit.nfa, " · Thông thủy: ").concat(_0x26ea47.unit.nsa, "<br>Hướng: ").concat(_0x26ea47.unit.direction), "👆 Bấm để xem chi tiết căn 3D, phòng ngủ & View Ban Công", _0x4fcde2, _0x4c1e8b), o.map?.triggerRepaint();
}
function cn(_0x5f4983) {
  const _0x5bb2db = a0_0x5df3f;
  if (o.studioCtrl) {
    o.studioCtrl.openUnitDrawer(_0x5f4983, !0);
    return;
  }
  let _0x3b88fe = o.floorUnitItems.find((_0x398994) => _0x398994.idx === _0x5f4983);
  if (!_0x3b88fe) return;
  o.activeModalUnitIdx = _0x5f4983, ee();
  let _0x3610fe = o.data.towers[o.activeTowerIdx], _0x160151 = _0x3b88fe.unit, _0x4e69e9 = sn(_0x3610fe, o.activeFloorNum, _0x160151);
  x.modalImg.src = jt + _0x160151.layoutImg, x.modalImg.alt = "Mặt bằng Layout căn ".concat(_0x4e69e9, " – ").concat(o.data.name), x.modalKicker.textContent = "".concat(o.data.name, " · ").concat(_0x3610fe.shortName, " · ").concat(ze(_0x3610fe, o.activeFloorNum)), x.modalHeading.textContent = "Căn hộ ".concat(_0x4e69e9), x.modalTypeTag.innerHTML = '<span style="width:9px;height:9px;border-radius:50%;background:'.concat(_0x160151.color || "#fbbf24", ';display:inline-block;"></span> ').concat(_0x160151.type), x.modalNfa.textContent = _0x160151.nfa || "Đang cập nhật", x.modalNsa.textContent = _0x160151.nsa || "Đang cập nhật", x.modalDir.textContent = _0x160151.direction || "Đang cập nhật", x.modalView.textContent = _0x160151.view || "Đang cập nhật", x.modalZalo && (x.modalZalo.href = "#share-".concat(pe.zaloNumber || "")), x.quoteMsg && (x.quoteMsg.style.display = "none", x.quoteMsg.textContent = ""), x.unitModal.classList.add("is-open");
}
function Ge() {
  const _0x359faa = a0_0x5df3f;
  o.studioCtrl?.["closeUnitDrawer"]?.(!1), x.unitModal.classList.remove("is-open"), o.activeModalUnitIdx = -1;
}
function yo(_0x18ea3d) {
  const _0x5e6c3d = a0_0x5df3f;
  let _0x13e032 = o.floorUnitItems.filter((_0x22bfa0) => !_0x22bfa0.dimmed);
  if (!_0x13e032.length) return;
  let _0x2e0a6e = _0x13e032.findIndex((_0x3491ba) => _0x3491ba.idx === o.activeModalUnitIdx);
  cn(_0x13e032[(_0x2e0a6e + _0x18ea3d + _0x13e032.length) % _0x13e032.length].idx);
}
function La() {
  const _0x306690 = a0_0x5df3f;
  x.realStage.addEventListener("pointerdown", (_0x28467a) => {
    const _0x4d7f59 = _0x306690;
    o.autoRotate = !1, o.orbitTargetFrame = null, o.realDrag = { startX: _0x28467a.clientX, startY: _0x28467a.clientY, lastX: _0x28467a.clientX, lastY: _0x28467a.clientY, moved: !1, startOrbit: o.orbitFloat };
  }), window.addEventListener("pointermove", (_0x1b2b49) => {
    const _0x1c2db8 = _0x306690;
    if (!o.realDrag || !x.realStage.classList.contains("is-active")) return;
    let _0x11be50 = _0x1b2b49.clientX - o.realDrag.lastX, _0x51fed1 = _0x1b2b49.clientY - o.realDrag.lastY;
    Math.hypot(_0x1b2b49.clientX - o.realDrag.startX, _0x1b2b49.clientY - o.realDrag.startY) > 5 && (o.realDrag.moved = !0), o.realDrag.lastX = _0x1b2b49.clientX, o.realDrag.lastY = _0x1b2b49.clientY, o.activeView?.type === "orbit360" ? o.realDrag.moved && (o.orbitFloat -= _0x11be50 * 0.085, Ie(o.orbitFloat), se()) : o.activeView?.type === "picker" && o.realDrag.moved && (o.photoPanX += _0x11be50, o.photoPanY += _0x51fed1, Tn());
  }), window.addEventListener("pointerup", () => {
    const _0x2c356e = _0x306690;
    if (o.realDrag) {
      let _0x13e126 = o.realDrag.moved;
      setTimeout(() => {
        o.realDrag = null;
      }, _0x13e126 ? 60 : 0);
    }
  }), x.realStage.addEventListener("wheel", (_0x1e1eea) => {
    const _0x42f344 = _0x306690;
    if (o.activeView?.type !== "picker") return;
    _0x1e1eea.preventDefault();
    let _0x3e547b = _0x1e1eea.deltaY < 0 ? 1.12 : 0.89;
    o.photoZoom = Math.max(1, Math.min(2.6, o.photoZoom * _0x3e547b)), Tn();
  }, { passive: !1 });
}
function Ha(_0x4a676b) {
  const _0x59e216 = a0_0x5df3f;
  x.projBadge.textContent = _0x4a676b.badge || "Sa bàn 360° Thực tế", x.projTitle.textContent = _0x4a676b.name, x.projSub.textContent = _0x4a676b.subtitle, x.projPrice && (x.projPrice.textContent = _0x4a676b.priceHint || ""), x.towerTabs.innerHTML = "", _0x4a676b.towers.forEach((_0x46e1c5, _0x3afb5d) => {
    const _0x37b810 = _0x59e216;
    let _0x1e862d = document.createElement("button");
    _0x1e862d.type = "button", _0x1e862d.className = "qt3d-tower-btn" + (_0x3afb5d === 0 ? " is-active" : ""), _0x1e862d.textContent = _0x46e1c5.shortName, _0x1e862d.addEventListener("click", () => {
      const _0x5db997 = _0x37b810;
      Bn(_0x3afb5d), o.mode === "floor" && Yt(_0x3afb5d, _0x46e1c5.defaultFloor || te(_0x46e1c5)[0]);
    }), x.towerTabs.appendChild(_0x1e862d);
  }), Bn(0);
}
function Bn(_0x4a13e2) {
  const _0x450105 = a0_0x5df3f;
  o.activeTowerIdx = _0x4a13e2;
  let _0x3e1c56 = o.data.towers[_0x4a13e2];
  if (!_0x3e1c56) return;
  x.towerTabs.querySelectorAll(".qt3d-tower-btn").forEach((_0x24e24f, _0x1aba5d) => _0x24e24f.classList.toggle("is-active", _0x1aba5d === _0x4a13e2));
  let _0x5b588c = te(_0x3e1c56), _0xf520f9 = 0, _0x4202f5 = 0;
  for (let _0x3288e0 of _0x5b588c) ce(_0x3e1c56, _0x3288e0)?.group?.isAmenity ? _0xf520f9++ : _0x4202f5++;
  x.floorCountLbl.textContent = _0xf520f9 > 0 ? "".concat(_0x4202f5, " tầng căn hộ · ").concat(_0xf520f9, " tầng tiện ích") : "".concat(_0x4202f5, " tầng căn hộ"), x.floorGrid.innerHTML = "", [..._0x5b588c].reverse().forEach((_0x4706bf) => {
    const _0x55b383 = _0x450105;
    let _0x5c3853 = ce(_0x3e1c56, _0x4706bf), _0xae6ee6 = !!_0x5c3853?.group?.isAmenity, _0x138821 = document.createElement("button");
    _0x138821.type = "button", _0x138821.className = "qt3d-fl-btn" + (_0xae6ee6 ? " is-amenity" : "") + (o.mode === "floor" && o.activeFloorNum === _0x4706bf ? " is-active" : ""), _0x138821.dataset.floor = String(_0x4706bf);
    let _0x36d6b8 = pa(_0x3e1c56, _0x4706bf, _0x5c3853?.group), _0x56ee42 = _0xae6ee6 || !!_0x5c3853?.group?.skyAmenity;
    if (_0x138821.textContent = _0x36d6b8, _0x56ee42) {
      let _0x27960c = document.createElement("span");
      _0x27960c.className = "qt3d-fl-star", _0x27960c.textContent = "★", _0x138821.appendChild(_0x27960c), _0x138821.title = _0x5c3853.group.label || "Tầng Tiện Ích";
    } else _0x5c3853?.group?.special && (_0x138821.title = _0x5c3853.group.label || "");
    _0x138821.addEventListener("click", () => Yt(_0x4a13e2, _0x4706bf)), x.floorGrid.appendChild(_0x138821);
  });
}
function Vo(_0x2a4478) {
  const _0x2c4c0d = a0_0x5df3f;
  x.floorGrid.querySelectorAll(".qt3d-fl-btn").forEach((_0x5d4d70) => {
    const _0x4347a9 = _0x2c4c0d;
    let _0xedbb98 = _0x2a4478 !== null && Number(_0x5d4d70.dataset.floor) === _0x2a4478;
    if (_0x5d4d70.classList.toggle("is-active", _0xedbb98), _0xedbb98) try {
      _0x5d4d70.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    } catch {
    }
  });
}
function Fe() {
  const _0x4182a3 = a0_0x5df3f;
  x.toggleSpinBtn && x.toggleSpinBtn.classList.toggle("is-active", !!o.mapAutoSpin);
}
function We() {
  const _0xeb9874 = a0_0x5df3f;
  x.toggle2dBtn && (x.toggle2dBtn.textContent = o.is2DView ? "🧊 Góc 3D" : "🗺️ Góc 2D", x.toggle2dBtn.classList.toggle("is-active", o.is2DView));
}
function Ra() {
  const _0x147477 = a0_0x5df3f;
  x.toggleGhostBtn && x.toggleGhostBtn.classList.toggle("is-active", o.showGhostUpper);
}
function an() {
  const _0x3b8fd4 = a0_0x5df3f;
  x.toggleSatBtn && (o.data?.geo?.["masterplanImage"] && o.data?.geo?.["masterplanCoords"] && o.showMasterplan ? (x.toggleSatBtn.textContent = "🗺️ Tổng MB", x.toggleSatBtn.classList.add("is-active")) : (x.toggleSatBtn.textContent = o.satProvider === "google" ? "🛰️ Google" : "🛰️ Esri", x.toggleSatBtn.classList.remove("is-active")));
}
function $a() {
  const _0x13e003 = a0_0x5df3f;
  La(), x.mobToggle?.addEventListener("click", () => x.sidebar.classList.toggle("is-open")), x.backOverviewBtn?.addEventListener("click", Pn), x.floorDownBtn?.addEventListener("click", () => {
    const _0x3c3dff = _0x13e003;
    let _0x1a23a0 = te(o.data.towers[o.activeTowerIdx]), _0x47ac44 = _0x1a23a0.indexOf(o.activeFloorNum);
    _0x47ac44 > 0 && Yt(o.activeTowerIdx, _0x1a23a0[_0x47ac44 - 1]);
  }), x.floorUpBtn?.addEventListener("click", () => {
    const _0x36930d = _0x13e003;
    let _0x512ddc = te(o.data.towers[o.activeTowerIdx]), _0x256d90 = _0x512ddc.indexOf(o.activeFloorNum);
    _0x256d90 >= 0 && _0x256d90 < _0x512ddc.length - 1 && Yt(o.activeTowerIdx, _0x512ddc[_0x256d90 + 1]);
  }), x.toggle3dIntBtn?.addEventListener("click", () => {
    const _0x5b9f24 = _0x13e003;
    o.showInterior3D = !o.showInterior3D, x.toggle3dIntBtn.classList.toggle("is-active", o.showInterior3D), x.toggle3dIntBtn.textContent = o.showInterior3D ? "🏠 Nội thất 3D" : "📐 Mặt bằng CĐT", o.interiorResult?.rootGroup && (o.interiorResult.rootGroup.visible = o.showInterior3D), Ba(o.activeFilter), o.map?.triggerRepaint();
  }), x.toggleSpinBtn?.addEventListener("click", () => {
    const _0xc5d4b2 = _0x13e003;
    if (o.mapAutoSpin = !o.mapAutoSpin, o.mapOrbitVel.bearing = 0, o.mapAutoSpin && o.is2DView) {
      o.is2DView = !1, We();
      let _0x1f6dc5 = o.data.towers[o.activeTowerIdx];
      Ee(_0x1f6dc5, o.activeFloorNum, !1, !0);
    }
    Fe();
  }), x.toggle2dBtn?.addEventListener("click", () => {
    const _0x1f056c = _0x13e003;
    o.is2DView = !o.is2DView, o.is2DView && (o.mapAutoSpin = !1, Fe()), We();
    let _0x246e7f = o.data.towers[o.activeTowerIdx];
    Ee(_0x246e7f, o.activeFloorNum, o.is2DView, !0);
  }), x.toggleGhostBtn?.addEventListener("click", () => {
    const _0x873ce8 = _0x13e003;
    o.showGhostUpper = !o.showGhostUpper, Ra(), o.mapGhostGroup && (o.mapGhostGroup.visible = o.showGhostUpper, o.map?.triggerRepaint());
  }), x.toggleSatBtn?.addEventListener("click", () => {
    const _0x4541b8 = _0x13e003;
    let _0xba24f0 = !!(o.data?.geo?.["masterplanImage"] && o.data?.geo?.["masterplanCoords"]);
    _0xba24f0 && o.showMasterplan ? (o.satProvider = "esri", o.map && o.mapReady && (o.map.setLayoutProperty("layer-sat-esri", "visibility", "visible"), o.map.setLayoutProperty("layer-sat-google", "visibility", "none")), Mn(!1)) : o.satProvider === "esri" ? (o.satProvider = "google", an(), o.map && o.mapReady && (o.map.setLayoutProperty("layer-sat-esri", "visibility", "none"), o.map.setLayoutProperty("layer-sat-google", "visibility", "visible"))) : _0xba24f0 ? Mn(!0) : (o.satProvider = "esri", an(), o.map && o.mapReady && (o.map.setLayoutProperty("layer-sat-esri", "visibility", "visible"), o.map.setLayoutProperty("layer-sat-google", "visibility", "none")));
  }), x.modalClose?.addEventListener("click", Ge), x.unitModal?.addEventListener("click", (_0x5588dd) => {
    const _0x1ff21c = _0x13e003;
    _0x5588dd.target === x.unitModal && Ge();
  }), x.prevUnitBtn?.addEventListener("click", () => yo(-1)), x.nextUnitBtn?.addEventListener("click", () => yo(1)), x.modalImg?.addEventListener("click", () => {
    const _0x4b9ac1 = _0x13e003;
    x.lightboxImg.src = x.modalImg.src, x.lightbox.classList.add("is-open");
  }), x.lightbox?.addEventListener("click", () => x.lightbox.classList.remove("is-open")), window.addEventListener("keydown", (_0x56dea4) => {
    const _0x4d7efd = _0x13e003;
    _0x56dea4.key === "Escape" && (x.lightbox.classList.contains("is-open") ? x.lightbox.classList.remove("is-open") : x.unitModal.classList.contains("is-open") ? Ge() : o.mode === "floor" && Pn());
  }), x.quoteForm?.addEventListener("submit", async (_0x2eae70) => {
    const _0x5dc3d8 = _0x13e003;
    _0x2eae70.preventDefault();
    let _0x2341c7 = (x.quoteName.value || "").trim(), _0x4ef3f1 = (x.quotePhone.value || "").trim();
    if (x.quoteMsg.style.display = "block", !_0x2341c7 || _0x2341c7.length < 2) {
      x.quoteMsg.style.color = "#f87171", x.quoteMsg.textContent = "Vui lòng nhập họ tên để Gửi kèm bảng giá chi tiết.";
      return;
    }
    if (!To(_0x4ef3f1)) {
      x.quoteMsg.style.color = "#f87171", x.quoteMsg.textContent = "Vui lòng nhập số điện thoại Việt Nam hợp lệ (10 số, VD: Tham khảo 3D).";
      return;
    }
    let _0x51bbe6 = o.data.towers[o.activeTowerIdx], _0xbbefe7 = o.floorUnitItems.find((_0xf8ec1e) => _0xf8ec1e.idx === o.activeModalUnitIdx), _0x47421c = _0xbbefe7 ? sn(_0x51bbe6, o.activeFloorNum, _0xbbefe7.unit) : "", _0x443ec0 = "".concat(_0x2341c7, " (").concat(o.data.name, " ").concat(_0x47421c, ")").slice(0, 68), _0x4eed55 = pe.cf7FormId || 42, _0x595713 = pe.cf7Endpoint || "/local-api/inquiry/".concat(_0x4eed55, "/feedback");
    x.quoteSubmit.disabled = !0, x.quoteSubmit.textContent = "ĐANG GỬI YÊU CẦU...";
    try {
      let _0x851849 = new FormData();
      _0x851849.append("_wpcf7", String(_0x4eed55)), _0x851849.append("_wpcf7_unit_tag", "wpcf7-f".concat(_0x4eed55, "-o1")), _0x851849.append("qt_company_website", ""), _0x851849.append("_qt_guard", wo(_0x4eed55)), _0x851849.append("ho-ten", _0x443ec0), _0x851849.append("dienthoai", _0x4ef3f1);
      let _0x2e6270 = await (await fetch(_0x595713, { method: "POST", body: _0x851849 })).json().catch(() => ({}));
      _0x2e6270.status === "mail_sent" ? (x.quoteMsg.style.color = "#4ade80", x.quoteMsg.textContent = "Đã nhận yêu cầu căn ".concat(_0x47421c, "! Hệ thống sẽ gửi bảng giá & 3 lịch TT qua Zalo ngay."), x.quoteForm.reset()) : (x.quoteMsg.style.color = "#fbbf24", x.quoteMsg.textContent = _0x2e6270.message || "Vui lòng gọi/Zalo trực tiếp ".concat(pe.hotlineDisplay || "Tham khảo 3D", "."));
    } catch {
      x.quoteMsg.style.color = "#fbbf24", x.quoteMsg.textContent = "Vui lòng nhắn Zalo hoặc gọi Hotline ".concat(pe.hotlineDisplay || "Tham khảo 3D", " để nhận báo giá căn ").concat(_0x47421c, ".");
    } finally {
      x.quoteSubmit.disabled = !1, x.quoteSubmit.textContent = "NHẬN BẢNG GIÁ & 3 LỊCH THANH TOÁN CĂN NÀY";
    }
  });
}
function Ao() {
  const _0xd3c7c5 = a0_0x5df3f;
  requestAnimationFrame(Ao);
  let _0x234e1e = Math.min(o.animClock.getDelta(), 0.05);
  if ((o.mode === "overview3d" || o.mode === "floor") && o.map && o.mapReady && o.mapOrbitPivot) {
    if (o.pendingOrbit) {
      let { bearing: _0x41fccc, pitch: _0xaa3acc } = o.pendingOrbit;
      o.pendingOrbit = null, Se(_0x41fccc, _0xaa3acc);
    } else if (!o.mapOrbitDrag)
      if (o.mapAutoSpin && !o.is2DView) {
        let _0x544a37 = o.map.getBearing() + _0x234e1e * 11.5;
        Se(_0x544a37, o.map.getPitch());
      } else if (Math.abs(o.mapOrbitVel.bearing) > 0.025 || Math.abs(o.mapOrbitVel.pitch) > 0.025) {
        let _0x59de35 = Math.min(2, _0x234e1e * 60), _0x12b358 = o.map.getBearing() + o.mapOrbitVel.bearing * _0x59de35, _0x4c78f5 = o.map.getPitch() + o.mapOrbitVel.pitch * _0x59de35, _0x18ae5a = Math.pow(0.05, _0x234e1e);
        o.mapOrbitVel.bearing *= _0x18ae5a, o.mapOrbitVel.pitch *= _0x18ae5a, Se(_0x12b358, _0x4c78f5);
      } else o.mapOrbitVel.bearing = 0, o.mapOrbitVel.pitch = 0;
  }
  if (o.mode === "overview" && o.activeView?.type === "orbit360") {
    let _0xf2ebc = o.activeView.frameCount || 48;
    if (o.orbitTargetFrame !== null) {
      let _0xa32c43 = (o.orbitFloat % _0xf2ebc + _0xf2ebc) % _0xf2ebc, _0x488586 = o.orbitTargetFrame - _0xa32c43;
      _0x488586 > _0xf2ebc / 2 && (_0x488586 -= _0xf2ebc), _0x488586 < -_0xf2ebc / 2 && (_0x488586 += _0xf2ebc), Math.abs(_0x488586) < 0.25 ? (o.orbitFloat = o.orbitTargetFrame, o.orbitTargetFrame = null, Ie(o.orbitFloat), se()) : (o.orbitFloat += Math.sign(_0x488586) * Math.min(Math.abs(_0x488586), _0x234e1e * 26), Ie(o.orbitFloat));
    } else o.autoRotate && (o.orbitFloat += _0x234e1e * 7.5, Ie(o.orbitFloat));
    return;
  }
  if (o.mode === "overview" && o.activeView?.type === "pano360") {
    o.autoRotate && (o.panoYaw += _0x234e1e * 7);
    let _0x353dbb = _0x21fbf.MathUtils.degToRad(90 - o.panoPitch), _0x522552 = _0x21fbf.MathUtils.degToRad(o.panoYaw - 90), _0x2251aa = new _0x21fbf.Vector3(Math.sin(_0x353dbb) * Math.cos(_0x522552), Math.cos(_0x353dbb), Math.sin(_0x353dbb) * Math.sin(_0x522552));
    o.panoCamera.position.set(0, 0, 0), o.panoCamera.lookAt(_0x2251aa), x.compassDial && o.data && (x.compassDial.style.transform = "rotate(".concat((-o.panoYaw + (o.data.compassNorthDeg || 0)).toFixed(1), "deg)")), o.panoRenderer.render(o.panoScene, o.panoCamera);
  }
}
function Va() {
  const _0x1bef9b = a0_0x5df3f;
  if (Rn(), o.panoRenderer && o.panoCamera) {
    let _0x2ba4e5 = x.canvasWrap.clientWidth || window.innerWidth, _0x54463f = x.canvasWrap.clientHeight || window.innerHeight;
    o.panoCamera.aspect = _0x2ba4e5 / _0x54463f, o.panoCamera.updateProjectionMatrix(), o.panoRenderer.setSize(_0x2ba4e5, _0x54463f);
  }
  o.map && o.map.resize();
}
async function Aa() {
  const _0x492a31 = a0_0x5df3f;
  try {
    ha(), $a(), window.addEventListener("resize", Va);
    let _0x3c582a = new URL(import.meta.url).searchParams.get("v") || "20261206", _0x23ada7 = await fetch("".concat(jt, "data/").concat(he, ".json?v=").concat(encodeURIComponent(_0x3c582a)), { cache: "no-cache" });
    if (!_0x23ada7.ok) throw new Error("HTTP ".concat(_0x23ada7.status));
    let _0x5a2c84 = await _0x23ada7.json();
    o.data = _0x5a2c84, Ha(_0x5a2c84), document.querySelector(".qt3d-proj-link.is-active")?.scrollIntoView({ inline: "center", block: "nearest" }), o.studioCtrl = lo({ state: o, dom: x, CFG: pe, ASSETS_BASE: jt, SLUG: he, formatDisplayUnitCode: sn, getFloorDisplayName: ze, computeOrbitGroundCenter: Ke, getMapPadding: _e, projectWorldMetersToScreen: De, hideTooltip: ee, update2DButton: We, flyMapToFloor: Ee, enterFloorMode: Yt, syncSelectedSightline: En, isValidVnPhone: To, makeCf7GuardToken: wo }), o.studioCtrl.handleInitialUrlParams() || Ue(!1), window.__QT3D = { state: o, enterOverview3DMode: Ue, activateOverviewView: Ce, enterFloorMode: Yt, exitFloorMode: Pn, openUnitModal: cn, closeUnitModal: Ge, spinOrbitToFrame: $n, flyMapToOverview: Pe, flyMapToFloor: Ee }, Ao(), _0x5a2c84?.geo?.glb && await Promise.race([Vn(), new Promise((_0x192437) => setTimeout(_0x192437, 1e4))]), setTimeout(() => x.loader?.classList.add("is-done"), 240);
  } catch (_0xb20684) {
    console.error("[Qtopia 360 Engine] Init error:", _0xb20684), x.loaderText && (x.loaderText.textContent = "Không tải được dữ liệu 360 (".concat(_0xb20684.message, "). Vui lòng tải lại trang."));
  }
}
Aa();
