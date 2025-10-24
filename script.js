const _0xa638a0 = _0x23d0;
(function (_0x369561, _0x168b92) {
  const _0x20adf6 = _0x23d0,
    _0x5c8594 = _0x369561();
  while (!![]) {
    try {
      const _0xe01451 =
        (-parseInt(_0x20adf6(0x180)) / 0x1) * (-parseInt(_0x20adf6(0x1a0)) / 0x2) +
        (parseInt(_0x20adf6(0x1ae)) / 0x3) * (parseInt(_0x20adf6(0x161)) / 0x4) +
        parseInt(_0x20adf6(0x1b5)) / 0x5 +
        parseInt(_0x20adf6(0x164)) / 0x6 +
        (parseInt(_0x20adf6(0x1ad)) / 0x7) * (-parseInt(_0x20adf6(0x188)) / 0x8) +
        -parseInt(_0x20adf6(0x19b)) / 0x9 +
        -parseInt(_0x20adf6(0x1b3)) / 0xa;
      if (_0xe01451 === _0x168b92) break;
      else _0x5c8594["push"](_0x5c8594["shift"]());
    } catch (_0x379cfc) {
      _0x5c8594["push"](_0x5c8594["shift"]());
    }
  }
})(_0xc78f, 0xc44b5);
const API_BASE = _0xa638a0(0x173);
let autoRefreshInterval = null,
  currentSport = _0xa638a0(0x182),
  allMatches = [],
  searchTerm = "";
async function fetchMatches(_0x21a63b = _0xa638a0(0x182)) {
  const _0x256979 = _0xa638a0;
  try {
    let _0x52c1b6;
    _0x21a63b === _0x256979(0x182) ? (_0x52c1b6 = API_BASE + _0x256979(0x1a5)) : (_0x52c1b6 = API_BASE + _0x256979(0x1a9) + _0x21a63b);
    const _0x580493 = await fetch(_0x52c1b6);
    if (!_0x580493["ok"]) throw new Error(_0x256979(0x15d));
    return await _0x580493[_0x256979(0x175)]();
  } catch (_0x45837a) {
    return console[_0x256979(0x18c)]("Error\x20fetching\x20matches:", _0x45837a), [];
  }
}
async function fetchStreams(_0x1cbb7f, _0x28e1e1) {
  const _0x14b193 = _0xa638a0;
  try {
    const _0x1e894c = await fetch(API_BASE + _0x14b193(0x19a) + _0x1cbb7f + "/" + _0x28e1e1);
    if (!_0x1e894c["ok"]) return [];
    return await _0x1e894c[_0x14b193(0x175)]();
  } catch (_0x22c199) {
    return console[_0x14b193(0x18c)](_0x14b193(0x171), _0x22c199), [];
  }
}
function filterMatchesByTime(_0x2fff05) {
  const _0x427aa8 = _0xa638a0,
    _0x334bff = new Date(),
    _0x27e631 = new Date(_0x334bff[_0x427aa8(0x19f)]() + 0x18 * 0x3c * 0x3c * 0x3e8);
  return _0x2fff05[_0x427aa8(0x16f)]((_0xcacf22) => {
    const _0x4f9bcf = _0x427aa8;
    if (!_0xcacf22[_0x4f9bcf(0x1a6)]) return ![];
    const _0x23707e = new Date(_0xcacf22["date"]),
      _0x5eb78f = new Date(_0x334bff[_0x4f9bcf(0x19f)]() - 0x3 * 0x3c * 0x3c * 0x3e8);
    return _0x23707e >= _0x5eb78f && _0x23707e <= _0x27e631;
  });
}
function formatMatchTime(_0x5b88b9) {
  const _0x1b3b26 = _0xa638a0,
    _0x5449f2 = new Date(_0x5b88b9),
    _0x596ffd = new Date(),
    _0x2f6f26 = new Date(_0x596ffd[_0x1b3b26(0x19f)]() - 0x3 * 0x3c * 0x3c * 0x3e8);
  if (_0x5449f2 < _0x596ffd && _0x5449f2 > _0x2f6f26) return { text: _0x1b3b26(0x19c), isLive: !![] };
  const _0x45e42c = { month: "short", day: _0x1b3b26(0x197), hour: _0x1b3b26(0x198), minute: _0x1b3b26(0x198), hour12: ![] },
    _0x521db9 = _0x5449f2[_0x1b3b26(0x170)](undefined, _0x45e42c),
    _0x10d4d6 = Math[_0x1b3b26(0x150)]((_0x5449f2 - _0x596ffd) / (0x3e8 * 0x3c * 0x3c)),
    _0x42c719 = Math[_0x1b3b26(0x150)](((_0x5449f2 - _0x596ffd) % (0x3e8 * 0x3c * 0x3c)) / (0x3e8 * 0x3c));
  let _0x13f281 = "";
  if (_0x10d4d6 > 0x0) _0x13f281 = "\x20(in\x20" + _0x10d4d6 + "h\x20" + _0x42c719 + "m)";
  else _0x42c719 > 0x0 && (_0x13f281 = _0x1b3b26(0x178) + _0x42c719 + "m)");
  return { text: _0x521db9 + _0x13f281, isLive: ![] };
}
function _0x23d0(_0x56397d, _0x4e3ec5) {
  const _0xc78fa0 = _0xc78f();
  return (
    (_0x23d0 = function (_0x23d0f2, _0x240921) {
      _0x23d0f2 = _0x23d0f2 - 0x14d;
      let _0x41ca0e = _0xc78fa0[_0x23d0f2];
      return _0x41ca0e;
    }),
    _0x23d0(_0x56397d, _0x4e3ec5)
  );
}
function createMatchCard(_0x5c12b7) {
  const _0x52fb9a = _0xa638a0,
    _0x23a504 = document[_0x52fb9a(0x167)]("div");
  _0x23a504[_0x52fb9a(0x19d)] = _0x52fb9a(0x18a);
  const _0x21d86c = formatMatchTime(_0x5c12b7[_0x52fb9a(0x1a6)]);
  let _0x230e03 = "";
  _0x5c12b7["poster"] ? (_0x230e03 = _0x52fb9a(0x1b6) + _0x5c12b7["poster"] + ".webp\x22\x20alt=\x22" + _0x5c12b7["title"] + _0x52fb9a(0x163) + _0x5c12b7["title"] + _0x52fb9a(0x16a)) : (_0x230e03 = _0x5c12b7[_0x52fb9a(0x152)]);
  let _0x6ca6ce = "";
  _0x5c12b7[_0x52fb9a(0x19e)] &&
    (_0x5c12b7[_0x52fb9a(0x19e)]["home"] || _0x5c12b7[_0x52fb9a(0x19e)][_0x52fb9a(0x160)]) &&
    ((_0x6ca6ce = _0x52fb9a(0x169)),
    _0x5c12b7[_0x52fb9a(0x19e)]["home"] &&
      _0x5c12b7[_0x52fb9a(0x19e)]["home"][_0x52fb9a(0x1b1)] &&
      (_0x6ca6ce += _0x52fb9a(0x185) + API_BASE + "/images/badge/" + _0x5c12b7[_0x52fb9a(0x19e)][_0x52fb9a(0x16b)]["badge"] + _0x52fb9a(0x1ac) + _0x5c12b7["teams"][_0x52fb9a(0x16b)][_0x52fb9a(0x191)] + _0x52fb9a(0x174)),
    _0x5c12b7[_0x52fb9a(0x19e)][_0x52fb9a(0x16b)] && _0x5c12b7[_0x52fb9a(0x19e)][_0x52fb9a(0x160)] && (_0x6ca6ce += _0x52fb9a(0x1a8)),
    _0x5c12b7["teams"]["away"] &&
      _0x5c12b7[_0x52fb9a(0x19e)][_0x52fb9a(0x160)][_0x52fb9a(0x1b1)] &&
      (_0x6ca6ce += _0x52fb9a(0x185) + API_BASE + _0x52fb9a(0x15c) + _0x5c12b7["teams"][_0x52fb9a(0x160)][_0x52fb9a(0x1b1)] + _0x52fb9a(0x1ac) + _0x5c12b7[_0x52fb9a(0x19e)][_0x52fb9a(0x160)][_0x52fb9a(0x191)] + _0x52fb9a(0x174)),
    (_0x6ca6ce += _0x52fb9a(0x1a7)));
  const _0x36b595 = _0x21d86c["isLive"] ? _0x52fb9a(0x16d) : "<span\x20class=\x22upcoming-badge\x22>📅\x20UPCOMING</span>";
  return (
    (_0x23a504[_0x52fb9a(0x1b2)] =
      _0x52fb9a(0x199) +
      _0x230e03 +
      _0x52fb9a(0x15f) +
      _0x5c12b7["title"] +
      _0x52fb9a(0x15e) +
      _0x36b595 +
      "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span>⏰\x20" +
      _0x21d86c["text"] +
      _0x52fb9a(0x183) +
      (_0x5c12b7[_0x52fb9a(0x184)] || "Sports") +
      _0x52fb9a(0x1a2) +
      (_0x5c12b7["sources"] ? _0x5c12b7[_0x52fb9a(0x192)][_0x52fb9a(0x196)] : 0x0) +
      _0x52fb9a(0x193) +
      _0x6ca6ce +
      _0x52fb9a(0x15b)),
    _0x23a504[_0x52fb9a(0x14e)]("click", () => openMatchModal(_0x5c12b7)),
    _0x23a504
  );
}
async function openMatchModal(_0x11d6f2) {
  const _0x393937 = _0xa638a0,
    _0x9feed4 = document["getElementById"](_0x393937(0x15a)),
    _0x361079 = document[_0x393937(0x1a1)](_0x393937(0x189)),
    _0x36a02a = document[_0x393937(0x1a1)]("modalTime"),
    _0x43fbe6 = document[_0x393937(0x1a1)](_0x393937(0x195));
  _0x361079[_0x393937(0x187)] = _0x11d6f2[_0x393937(0x152)];
  const _0x1c0a19 = formatMatchTime(_0x11d6f2[_0x393937(0x1a6)]);
  (_0x36a02a["textContent"] = "⏰\x20" + _0x1c0a19[_0x393937(0x17a)]), (_0x43fbe6["innerHTML"] = "<div\x20class=\x22loader\x22></div><p\x20style=\x22text-align:center;\x22>Loading\x20streams...</p>"), _0x9feed4[_0x393937(0x17f)][_0x393937(0x18d)](_0x393937(0x168));
  const _0x4c6eeb = [];
  for (const _0x3b2ca4 of _0x11d6f2[_0x393937(0x192)] || []) {
    const _0x38936a = await fetchStreams(_0x3b2ca4[_0x393937(0x1a3)], _0x3b2ca4["id"]);
    _0x38936a[_0x393937(0x162)]((_0x303a63) => {
      const _0x1995bb = _0x393937;
      _0x4c6eeb["push"]({ ..._0x303a63, sourceType: _0x3b2ca4[_0x1995bb(0x1a3)] });
    });
  }
  _0x4c6eeb["length"] > 0x0
    ? (_0x43fbe6["innerHTML"] = _0x4c6eeb[_0x393937(0x17d)]((_0xc39ad9, _0x4d0e0d) => {
        const _0x349980 = _0x393937,
          _0xa4144a = _0xc39ad9["hd"] ? _0x349980(0x166) : "📹\x20SD";
        return (
          _0x349980(0x17c) +
          _0xc39ad9[_0x349980(0x16c)] +
          _0x349980(0x1a4) +
          (_0x4d0e0d + 0x1) +
          _0x349980(0x1b0) +
          _0xc39ad9["language"] +
          "</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22stream-quality\x22>" +
          _0xa4144a +
          _0x349980(0x1b4) +
          _0xc39ad9[_0x349980(0x158)] +
          "</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</a>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20"
        );
      })[_0x393937(0x155)](""))
    : (_0x43fbe6["innerHTML"] = _0x393937(0x151));
}
function _0xc78f() {
  const _0x50702b = [
    "/matches/all",
    "date",
    "</div>",
    "<span\x20class=\x22vs-text\x22>VS</span>",
    "/matches/",
    "sort",
    "matchesGrid",
    ".webp\x22\x20alt=\x22",
    "805119CjvOoX",
    "3EmMfUx",
    "\x20match(es)",
    "\x20-\x20",
    "badge",
    "innerHTML",
    "4675370mnSlRw",
    "\x20|\x20Source:\x20",
    "1099475GnNDho",
    "<img\x20src=\x22https://streamed.pk",
    "toLocaleTimeString",
    "\x20matching\x20\x22",
    "addEventListener",
    "remove",
    "floor",
    "<p\x20style=\x22text-align:center;\x22>No\x20streams\x20available\x20for\x20this\x20match.</p>",
    "title",
    "toLowerCase",
    "searchInput",
    "join",
    "<p>No\x20matches\x20found",
    "status",
    "sourceType",
    "</p>",
    "streamModal",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20",
    "/images/badge/",
    "Failed\x20to\x20fetch\x20matches",
    "</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22match-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22match-time\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20",
    "</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22match-info\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22match-title\x22>",
    "away",
    "1076156lYNlnq",
    "forEach",
    "\x22\x20onerror=\x22this.parentElement.innerHTML=\x27",
    "9384150fCVNmn",
    "target",
    "🎬\x20HD",
    "createElement",
    "active",
    "<div\x20class=\x22teams\x22>",
    "\x27\x22>",
    "home",
    "embedUrl",
    "<span\x20class=\x22live-badge\x22>🔴\x20LIVE</span>",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22no-matches\x22\x20style=\x22grid-column:\x201\x20/\x20-1;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h2>📭\x20No\x20Matches\x20Found</h2>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<p>Try\x20a\x20different\x20search\x20term</p>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    "filter",
    "toLocaleString",
    "Error\x20fetching\x20streams:",
    "\x20within\x20the\x20next\x2024\x20hours",
    "https://streamed.pk/api",
    "\x22\x20onerror=\x22this.style.display=\x27none\x27\x22>",
    "json",
    "appendChild",
    "input",
    "\x20(in\x20",
    "<p>✅\x20Found\x20",
    "text",
    "status\x20loading",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20href=\x22",
    "map",
    "sport",
    "classList",
    "784968HIBqFG",
    "querySelectorAll",
    "all",
    "</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22category-badge\x22>",
    "category",
    "<img\x20class=\x22team-badge\x22\x20src=\x22",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22no-matches\x22\x20style=\x22grid-column:\x201\x20/\x20-1;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h2>📭\x20No\x20Matches\x20Found</h2>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<p>Check\x20back\x20later\x20or\x20try\x20a\x20different\x20sport\x20category</p>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    "textContent",
    "24UqQUKd",
    "modalTitle",
    "match-card",
    "<div\x20class=\x22loader\x22></div><p>Loading\x20matches...</p>",
    "error",
    "add",
    "value",
    "status\x20success",
    "click",
    "name",
    "sources",
    "\x20source(s)</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20",
    ".sport-tab",
    "streamList",
    "length",
    "numeric",
    "2-digit",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22match-poster\x22>",
    "/stream/",
    "10991862VcdykD",
    "LIVE\x20NOW",
    "className",
    "teams",
    "getTime",
    "2fesPMx",
    "getElementById",
    "</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22stream-count\x22>📺\x20",
    "source",
    "\x22\x20target=\x22_blank\x22\x20class=\x22stream-link\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>Stream\x20",
  ];
  _0xc78f = function () {
    return _0x50702b;
  };
  return _0xc78f();
}
function closeModal() {
  const _0x132578 = _0xa638a0;
  document["getElementById"](_0x132578(0x15a))["classList"][_0x132578(0x14f)](_0x132578(0x168));
}
async function loadMatches() {
  const _0x5423f3 = _0xa638a0,
    _0x1377e5 = document[_0x5423f3(0x1a1)](_0x5423f3(0x157)),
    _0x1b1622 = document[_0x5423f3(0x1a1)](_0x5423f3(0x1ab));
  (_0x1377e5[_0x5423f3(0x19d)] = _0x5423f3(0x17b)), (_0x1377e5[_0x5423f3(0x1b2)] = _0x5423f3(0x18b));
  const _0x29af62 = await fetchMatches(currentSport),
    _0x46e095 = filterMatchesByTime(_0x29af62);
  allMatches = _0x46e095;
  let _0x25b85c = allMatches;
  searchTerm && (_0x25b85c = allMatches[_0x5423f3(0x16f)]((_0x587d85) => _0x587d85["title"][_0x5423f3(0x153)]()["includes"](searchTerm[_0x5423f3(0x153)]())));
  _0x25b85c["sort"]((_0x378e11, _0xadfbaf) => _0x378e11[_0x5423f3(0x1a6)] - _0xadfbaf[_0x5423f3(0x1a6)]);
  if (_0x25b85c[_0x5423f3(0x196)] > 0x0) {
    _0x1377e5["className"] = _0x5423f3(0x18f);
    const _0x410259 = new Date(),
      _0xc363cd = _0x410259[_0x5423f3(0x1b7)](undefined, { hour: _0x5423f3(0x198), minute: "2-digit", second: "2-digit" }),
      _0x579140 = searchTerm ? _0x5423f3(0x14d) + searchTerm + "\x22" : "";
    (_0x1377e5["innerHTML"] = _0x5423f3(0x179) + _0x25b85c[_0x5423f3(0x196)] + _0x5423f3(0x1af) + _0x579140 + "\x20|\x20Last\x20updated:\x20" + _0xc363cd + _0x5423f3(0x159)),
      (_0x1b1622[_0x5423f3(0x1b2)] = ""),
      _0x25b85c[_0x5423f3(0x162)]((_0xe74d9a) => {
        const _0x338a19 = _0x5423f3;
        _0x1b1622[_0x338a19(0x176)](createMatchCard(_0xe74d9a));
      });
  } else {
    _0x1377e5["className"] = _0x5423f3(0x157);
    const _0x267b76 = searchTerm ? _0x5423f3(0x14d) + searchTerm + "\x22" : _0x5423f3(0x172);
    (_0x1377e5["innerHTML"] = _0x5423f3(0x156) + _0x267b76 + _0x5423f3(0x159)), (_0x1b1622[_0x5423f3(0x1b2)] = _0x5423f3(0x186));
  }
}
document[_0xa638a0(0x1a1)]("searchInput")[_0xa638a0(0x14e)](_0xa638a0(0x177), (_0x559997) => {
  const _0x4c28f4 = _0xa638a0;
  searchTerm = _0x559997[_0x4c28f4(0x165)][_0x4c28f4(0x18e)];
  const _0x29b0ea = document["getElementById"](_0x4c28f4(0x1ab)),
    _0x5677c0 = document["getElementById"](_0x4c28f4(0x157));
  let _0x29f161 = allMatches;
  searchTerm && (_0x29f161 = allMatches[_0x4c28f4(0x16f)]((_0x47f243) => _0x47f243[_0x4c28f4(0x152)][_0x4c28f4(0x153)]()["includes"](searchTerm[_0x4c28f4(0x153)]())));
  _0x29f161[_0x4c28f4(0x1aa)]((_0xd51177, _0x5972cb) => _0xd51177["date"] - _0x5972cb[_0x4c28f4(0x1a6)]);
  if (_0x29f161[_0x4c28f4(0x196)] > 0x0) {
    _0x5677c0[_0x4c28f4(0x19d)] = _0x4c28f4(0x18f);
    const _0x91cedd = new Date(),
      _0x210352 = _0x91cedd["toLocaleTimeString"](undefined, { hour: _0x4c28f4(0x198), minute: _0x4c28f4(0x198), second: _0x4c28f4(0x198) }),
      _0x5ed01a = searchTerm ? _0x4c28f4(0x14d) + searchTerm + "\x22" : "";
    (_0x5677c0[_0x4c28f4(0x1b2)] = "<p>✅\x20Found\x20" + _0x29f161["length"] + _0x4c28f4(0x1af) + _0x5ed01a + "\x20|\x20Last\x20updated:\x20" + _0x210352 + _0x4c28f4(0x159)),
      (_0x29b0ea[_0x4c28f4(0x1b2)] = ""),
      _0x29f161["forEach"]((_0x4fe117) => {
        const _0x13d2a4 = _0x4c28f4;
        _0x29b0ea[_0x13d2a4(0x176)](createMatchCard(_0x4fe117));
      });
  } else {
    _0x5677c0[_0x4c28f4(0x19d)] = "status";
    const _0x109b7f = searchTerm ? "\x20matching\x20\x22" + searchTerm + "\x22" : "";
    (_0x5677c0[_0x4c28f4(0x1b2)] = _0x4c28f4(0x156) + _0x109b7f + "</p>"), (_0x29b0ea["innerHTML"] = _0x4c28f4(0x16e));
  }
}),
  document[_0xa638a0(0x181)](_0xa638a0(0x194))[_0xa638a0(0x162)]((_0x1481b8) => {
    const _0x32cc9e = _0xa638a0;
    _0x1481b8[_0x32cc9e(0x14e)](_0x32cc9e(0x190), () => {
      const _0x44de92 = _0x32cc9e;
      document[_0x44de92(0x181)](".sport-tab")["forEach"]((_0x533f25) => _0x533f25["classList"][_0x44de92(0x14f)](_0x44de92(0x168))),
        _0x1481b8["classList"][_0x44de92(0x18d)](_0x44de92(0x168)),
        (currentSport = _0x1481b8["dataset"][_0x44de92(0x17e)]),
        (searchTerm = ""),
        (document[_0x44de92(0x1a1)](_0x44de92(0x154))["value"] = ""),
        loadMatches();
    });
  }),
  document[_0xa638a0(0x1a1)](_0xa638a0(0x15a))[_0xa638a0(0x14e)]("click", (_0x5f22c4) => {
    const _0x3e8282 = _0xa638a0;
    _0x5f22c4["target"]["id"] === _0x3e8282(0x15a) && closeModal();
  }),
  loadMatches(),
  (autoRefreshInterval = setInterval(loadMatches, 0x2bf20));
