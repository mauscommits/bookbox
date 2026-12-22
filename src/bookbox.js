/* The Bookbox · public version
   Builds a box from three answers (mood, time, world) using the reading pool.
   Loaded after data.js and before app.js. */
(function () {
  var RP = window.__RP;

  // Reading only. Tags: m = moods, w = worlds, min = reading time in minutes.
  var TAGS = {
    coue: { m: "curious", w: "literary", min: 15 },
    peppercarrot: { m: "cosy", w: "fantasy", min: 40 },
    canterville: { m: "cosy moved", w: "fantasy literary", min: 50 },
    crystal: { m: "curious edge", w: "scifi mystery", min: 30 },
    accelerator: { m: "curious", w: "scifi", min: 25 },
    machines: { m: "curious", w: "scifi", min: 45 },
    moxon: { m: "edge", w: "mystery scifi", min: 15 },
    star: { m: "moved edge", w: "scifi", min: 20 },
    sullivan: { m: "curious", w: "literary", min: 25 },
    barnum: { m: "curious", w: "literary", min: 45 },
    rur: { m: "edge", w: "scifi", min: 30 },
    marie: { m: "edge", w: "mystery", min: 85 },
    james: { m: "curious", w: "literary", min: 30 },
    nightingale: { m: "moved cosy", w: "fantasy literary", min: 10 },
    mrwh: { m: "curious moved", w: "mystery literary", min: 50 },
    lilliput: { m: "cosy curious", w: "fantasy", min: 15 },
    civil: { m: "moved", w: "literary", min: 40 },
    frankenstein: { m: "moved edge", w: "scifi", min: 325 },
    walking: { m: "cosy", w: "literary", min: 55 },
    muir: { m: "cosy", w: "literary", min: 35 },
    sacks: { m: "curious", w: "literary mystery", min: 420 },
    capote: { m: "edge", w: "mystery", min: 540 },
    nagel: { m: "curious", w: "literary", min: 40 },
    octopus: { m: "cosy moved", w: "literary", min: 420 },
    kidder: { m: "curious", w: "scifi literary", min: 540 },
    norman: { m: "curious", w: "literary", min: 540 },
    sutton: { m: "curious", w: "scifi", min: 5 },
    lifecycle: { m: "moved curious", w: "scifi", min: 180 },
    piranesi: { m: "cosy curious", w: "fantasy mystery", min: 360 },
    zevin: { m: "moved", w: "literary", min: 660 },
    chiang: { m: "moved curious", w: "scifi", min: 90 },
    atlas: { m: "curious cosy", w: "literary", min: 180 },
    weschler: { m: "curious", w: "literary", min: 480 },
    sontag: { m: "curious", w: "literary", min: 45 },
    flatland: { m: "curious", w: "scifi fantasy", min: 140 },
    pg: { m: "curious", w: "literary", min: 20 },
    orwell: { m: "curious", w: "literary", min: 30 },
    howl: { m: "cosy", w: "fantasy", min: 360 },
    nacirema: { m: "curious", w: "literary mystery", min: 15 }
  };
  Object.keys(TAGS).forEach(function (k) { if (!RP.items[k]) delete TAGS[k]; });

  var MOODS = { Cosy: "cosy", Curious: "curious", Moved: "moved", "On edge": "edge" };
  var TIMES = { "20 min a day": "short", "An evening": "evening", "A slow weekend": "weekend" };
  var WORLDS = { Literary: "literary", Fantasy: "fantasy", Mystery: "mystery", "Sci-fi": "scifi", "Surprise me": "surprise" };
  // Box look per world, taken from the four shelves.
  var LOOK = {
    literary: { shelf: 3, quote: "corbusier" },
    fantasy: { shelf: 2, quote: "leguin" },
    mystery: { shelf: 0, quote: "jamesq" },
    scifi: { shelf: 1, quote: "kay" }
  };
  var PRESETS = {
    "The commuter": ["Curious", "20 min a day", "Sci-fi"],
    "Slow Sunday": ["Cosy", "A slow weekend", "Literary"],
    "Deep diver": ["Curious", "A slow weekend", "Mystery"],
    "Generalist": ["Moved", "An evening", "Surprise me"]
  };

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function timeFit(min, t) {
    if (!t) return 0;
    if (t === "short") return min <= 45 ? 2 : min <= 90 ? 0 : -3;
    if (t === "evening") return min >= 25 && min <= 200 ? 2 : min < 25 ? 0 : -2;
    return min >= 90 ? 2 : 0.5; // weekend
  }
  function has(list, v) { return (" " + list + " ").indexOf(" " + v + " ") >= 0; }

  // answers: [moodLabel, timeLabel, worldLabel] (any may be missing)
  function build(answers, prev) {
    var mood = MOODS[answers[0]], time = TIMES[answers[1]], worldL = answers[2];
    var world = WORLDS[worldL];
    var seed = hash((answers[0] || "") + "|" + (answers[1] || "") + "|" + (worldL || ""));
    if (world === "surprise") world = ["literary", "fantasy", "mystery", "scifi"][seed % 4];
    function score(k) {
      var t = TAGS[k], s = 0;
      if (mood && has(t.m, mood)) s += 3;
      s += timeFit(t.min, time);
      if (world && has(t.w, world)) s += 4;
      return s + ((hash(k + seed) % 100) / 400);
    }
    var keys = Object.keys(TAGS);
    var ranked = keys.slice().sort(function (a, b) { return score(b) - score(a); });
    // keep picks already shown if they still fit
    var picks = [];
    (prev || []).forEach(function (k) { if (k && picks.length < 3 && score(k) >= score(ranked[2]) - 1.5) picks.push(k); });
    ranked.forEach(function (k) { if (picks.length < 3 && picks.indexOf(k) < 0) picks.push(k); });
    // wildcard: fits the mood, from a world you didn't choose
    var wild = keys.filter(function (k) { return picks.indexOf(k) < 0 && (!world || !has(TAGS[k].w, world)); })
      .sort(function (a, b) {
        var sa = (mood && has(TAGS[a].m, mood) ? 3 : 0) + timeFit(TAGS[a].min, time) + (hash(a + seed) % 100) / 100;
        var sb = (mood && has(TAGS[b].m, mood) ? 3 : 0) + timeFit(TAGS[b].min, time) + (hash(b + seed) % 100) / 100;
        return sb - sa;
      })[0];
    var look = LOOK[world || "literary"], shelf = RP.shelves[look.shelf];
    var kraft = !world; // plain kraft box until a world is chosen
    return {
      lang: "en",
      colour: kraft ? "#D9B45F" : shelf.colour, colourIn: kraft ? "#B8953F" : shelf.colourIn, hand: kraft ? "#171615" : shelf.hand,
      stickers: kraft ? [] : shelf.stickers.slice(),
      genres: [answers[0] || "Your mood", answers[1] || "your time", worldL || "your world"],
      picks: picks, wild: wild, wildBand: true, quote: look.quote
    };
  }

    // Same box everywhere: build step by step, keeping picks that still fit.
  function buildSeq(answers) {
    var box = build([]), prev = [];
    for (var i = 1; i <= answers.length; i++) { box = build(answers.slice(0, i), prev); prev = box.picks; }
    box.answers = answers.slice(0, 3);
    return box;
  }
  // A box as a link: the three answers after #box=, e.g. curious.an-evening.mystery
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
  function encode(answers) { return answers.map(slug).join("."); }
  function decode(code) {
    var lists = [MOODS, TIMES, WORLDS], parts = String(code || "").split(".");
    if (parts.length !== 3) return null;
    var out = parts.map(function (p, i) { return Object.keys(lists[i]).filter(function (k) { return slug(k) === p; })[0]; });
    return out.every(Boolean) ? out : null;
  }
  window.__BB = { build: build, buildSeq: buildSeq, PRESETS: PRESETS, encode: encode, decode: decode };

  // The visitor's box lives under ?r=you, rebuilt from their saved answers.
  var q = new URLSearchParams(location.search);
  if (q.get("r") === "you") {
    var a = [];
    try { a = JSON.parse(localStorage.getItem("bookbox-answers") || "[]"); } catch (e) {}
    if (q.get("p") && PRESETS[q.get("p")]) a = PRESETS[q.get("p")];
    if (decode(q.get("b"))) a = decode(q.get("b"));
    RP.readers.you = buildSeq(a);
  }
})();
