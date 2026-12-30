// A share link: play.html?t=<link>[&lang=fr]. Anyone with the link can play, without signing in. The game runs in a
// sandboxed frame with no origin of its own, so it can't reach anything on this site.
//
// From the moment it opens, this page shows the build's own loading screen: the panda (this page's copy, kept in a
// template) only when the build has the panda, a screen made in Unity from a GIF or frames when it has one of those,
// and nothing when it has none. Which one, and the screen itself, are on this site, scrambled with a key only the link
// gives (the gatekeeper puts them there: see its notes on links/ and screens/), so they come at once. A link whose
// screen isn't on the site yet asks the portal's server (play_look), which takes 2 s or so. The screen stays through
// the game's own loading: the build's copy of it is switched off, and the game waits paused until the screen has
// played its ending and faded, as in an ad.
(function () {
  "use strict";
  var C = window.PLAYSPELL || {}, q = new URLSearchParams(location.search), msg = document.getElementById("msg");
  var splash = null, settled = false, shown = false;
  // until the server says which screen, nothing; the words only if that takes a while
  msg.style.display = "none";
  var slow = setTimeout(function () { if (!settled) msg.style.display = "flex"; }, 5000); // the answer takes 2 to 4 s
  var say = function (text) {
    settled = true;
    clearTimeout(slow);
    if (splash) { splash.remove(); splash = null; }
    msg.textContent = text;
    msg.style.display = "flex";
  };

  // The page never shows zoomed. Safari lets people zoom any page (it ignores user-scalable=no and maximum-scale) and
  // puts the zoom back when the page is reloaded, so a playable could open with its edges cut off.
  // First, pinching and double-tapping don't zoom: here, and in the game's page (its touches never reach this one).
  // Only those gestures are stopped, so taps, drags and several fingers reach the game as before.
  var noZoom = function () {
    ["gesturestart", "gesturechange", "gestureend", "dblclick"].forEach(function (type) {
      document.addEventListener(type, function (e) { e.preventDefault(); }, { capture: true, passive: false });
    });
  };
  noZoom();
  var NO_ZOOM = "<script>(" + noZoom + ")();</script>";
  // Then, a zoom that's there all the same is undone: a page can't set Safari's zoom (nor does a new viewport tag, once
  // a person has zoomed), so everything is drawn that much smaller, over the part that shows. The game keeps its size.
  var view = window.visualViewport;
  var unzoom = function () {
    if (!view) return;
    var z = view.scale, zoomed = z > 1.01, st = document.body.style;
    st.width = zoomed ? Math.round(view.width * z) + "px" : "";
    st.height = zoomed ? Math.round(view.height * z) + "px" : "";
    st.transformOrigin = zoomed ? "0 0" : "";
    st.transform = zoomed ? "translate(" + view.pageLeft + "px," + view.pageTop + "px) scale(" + 1 / z + ")" : "";
  };
  if (view) ["resize", "scroll"].forEach(function (type) { view.addEventListener(type, unzoom); });
  ["load", "pageshow", "resize"].forEach(function (type) { window.addEventListener(type, unzoom); });
  unzoom();

  var token = q.get("t") || "";
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(token)) return say("This playable link isn't complete. Copy the whole link and try again.");
  // Google's servers sometimes hold an answer back (see shared.js): each try has a time limit (ms), for the answer and
  // all of its download, and is then given up so it can be sent again. What it does with the answer runs in it.
  var post = function (o, ms, use) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, ms) : 0;
    return fetch(C.gatekeeper, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(o), credentials: "omit", cache: "no-store", signal: ctl ? ctl.signal : undefined })
      .then(use).then(function (v) { clearTimeout(timer); return v; }, function (e) { clearTimeout(timer); throw e; });
  };

  // The build's loading screen, once: from play_look (early: the playable is still on its way, and the bar creeps
  // while that lasts), or from the playable itself (an older server, or a slow answer).
  function settle(look, early) {
    if (settled) return;
    settled = true;
    clearTimeout(slow);
    var el = !look ? null : look.kind === "frames" ? framesScreen(look.splash) : look.kind === "panda" ? pandaScreen() : null;
    if (el && window.PlaySpellSplash) {
      document.body.insertBefore(el, document.body.firstChild);
      splash = window.PlaySpellSplash.makeSplash();
    }
    if (!splash) { if (el && el.parentNode) el.parentNode.removeChild(el); if (!shown) msg.style.display = "flex"; return; }
    msg.style.display = "none";
    if (!early) return splash.progress(0.5, 800);
    splash.progress(0.5, 4500);
    setTimeout(function () { if (splash && !shown) splash.progress(0.7, 12000); }, 4500);
  }
  function pandaScreen() {
    var t = document.getElementById("playspell-panda");
    return t && t.content && t.content.firstElementChild ? document.importNode(t.content.firstElementChild, true) : null;
  }

  // A frames screen as tools/splash.mjs makes it, rebuilt here from parts that are checked one by one. It comes from
  // the build, and unlike the game it isn't sandboxed, so nothing in it may act on this page: only these elements and
  // attributes, pictures as data, and styles with no links. Anything else in it, and there's no screen.
  var PICTURE = /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+\/]+=*$/;
  var ALLOWED = {
    root: { id: /^playspell-splash$/, "data-kind": /^frames$/, "data-at": /^[0-9.,]{0,200}$/, "data-loop": /^[0-9]{1,6}$/, "data-t": /^[0-9,]{0,200}$/, "aria-hidden": /^true$/ },
    DIV: { "class": /^ps-stage$/ },
    IMG: { "class": /^ps-(base|f)$/, "data-s": /^[0-9]{1,3}$/, "data-ms": /^[0-9]{1,5}$/, alt: /^$/, src: PICTURE,
      style: /^(?:(?:left|top|width|height):[0-9]{1,4}(?:\.[0-9]{1,6})?%?;?)+$/ },
  };
  function framesScreen(markup) {
    if (typeof markup !== "string" || !markup || !window.DOMParser) return null;
    // a parsed document that's never shown: nothing in it loads or runs
    var doc = new DOMParser().parseFromString("<!doctype html><html><body>" + markup + "</body></html>", "text/html");
    var root = doc.body.firstElementChild;
    if (!root || root.tagName !== "DIV" || doc.body.children.length !== 1) return null;
    try { return rebuild(root, true); } catch (e) { return null; }
  }
  function rebuild(node, isRoot) {
    var tag = node.tagName, rules = isRoot ? (tag === "DIV" ? ALLOWED.root : null) : ALLOWED[tag];
    if (!rules && tag !== "STYLE") throw new Error("not allowed: " + tag);
    var out = document.createElement(tag.toLowerCase());
    for (var i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], rule = rules && Object.prototype.hasOwnProperty.call(rules, a.name) ? rules[a.name] : null;
      if (!rule || !rule.test(a.value)) throw new Error("not allowed: " + a.name);
      out.setAttribute(a.name, a.value);
    }
    if (tag === "STYLE") {
      var css = node.textContent;
      if (node.children.length || css.length > 20000 || /[<\\]|@import|url\s*\(|expression|binding|behavior|javascript/i.test(css)) throw new Error("not allowed: style");
      out.textContent = css;
      return out;
    }
    for (var c = node.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 1) out.appendChild(rebuild(c, false));
      else if (c.nodeType === 3) { if (/\S/.test(c.nodeValue)) throw new Error("not allowed: text"); out.appendChild(document.createTextNode(c.nodeValue)); }
      else if (c.nodeType !== 8) throw new Error("not allowed: node");
    }
    if (tag === "IMG" && !out.getAttribute("src")) throw new Error("a picture with none");
    return out;
  }
  // The same reading of a build's page as the server's (lookOf_ in the gatekeeper).
  function lookOf(text) {
    var at = text.indexOf('<div id="playspell-splash"');
    if (at < 0) return { kind: "none" };
    var tag = text.slice(at, text.indexOf(">", at) + 1), kind = (/ data-kind="([a-z]+)"/.exec(tag) || [])[1] || "panda";
    if (kind === "panda") return { kind: "panda" };
    var end = text.indexOf("<!--/playspell-splash-->", at);
    return kind === "frames" && end > at ? { kind: "frames", splash: text.slice(at, end) } : { kind: "none" };
  }

  // In the game's page: start paused, say when loaded, and go when this page says so.
  var HELD = "<script>window.__playspellPaused = true;" +
    "window.__playspellReady = function () { parent.postMessage({ playspellShare: \"ready\" }, \"*\"); };" +
    "addEventListener(\"message\", function (e) { if (e.source === parent && e.data && e.data.playspellShare === \"start\") {" +
    " window.__playspellPaused = false; if (window.PlaySpell && PlaySpell.setPaused) PlaySpell.setPaused(false); } });</script>";

  function show(html) {
    shown = true;
    if (splash) {
      // one loading screen: this page's; the game is held until it has gone
      html = html.replace('<div id="playspell-splash"', '<div id="playspell-splash-off" hidden').replace(/<head>/i, function (m) { return m + HELD; });
    }
    // first in the game's page (after its doctype, when it has no head of its own)
    html = html.replace(/<head(?:\s[^>]*)?>/i.test(html) ? /<head(?:\s[^>]*)?>/i : /^\s*(?:<!doctype[^>]*>)?/i, function (m) { return m + NO_ZOOM; });
    var frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("allow", "autoplay; fullscreen");
    frame.title = "Playable";
    var started = false;
    var start = function () {
      if (started) return;
      started = true;
      unzoom();
      var go = function () { if (frame.contentWindow) frame.contentWindow.postMessage({ playspellShare: "start" }, "*"); };
      if (splash) splash.finish().then(go); else go();
    };
    window.addEventListener("message", function (e) {
      if (e.source === frame.contentWindow && e.data && e.data.playspellShare === "ready") start();
    });
    frame.addEventListener("load", function () {
      if (splash) splash.progress(0.88, 2500); // the game unpacks and gets its shaders ready
      setTimeout(start, 20000); // a build too old to say when it's ready
    });
    frame.srcdoc = html;
    document.body.appendChild(frame);
    if (!splash) msg.style.display = "none";
  }

  var PLAYABLE = "PS1 text\n";
  async function readAll(res) {
    if (!res.body || !res.body.getReader || typeof TextDecoder === "undefined") return await res.text();
    var reader = res.body.getReader(), dec = new TextDecoder(), text = "";
    for (;;) {
      var part = await reader.read();
      if (part.done) break;
      text += dec.decode(part.value, { stream: true });
      // a server that sends the playable bit by bit: its loading screen is near the start
      if (!settled && text.lastIndexOf(PLAYABLE, 0) === 0 && (text.indexOf("<!--/playspell-splash-->") >= 0 || text.length > 600000)) settle(lookOf(text), true);
    }
    return text + dec.decode();
  }

  // The link's screen as the site keeps it. Both the file's name and its key come from the token, as the gatekeeper
  // works them out (linkFileId_, linkKey_); a frames screen's own file and key are in the link's file.
  async function fromSite() {
    var subtle = window.crypto && window.crypto.subtle;
    if (!subtle || typeof DecompressionStream === "undefined" || typeof TextEncoder === "undefined") throw new Error("an older browser");
    var enc = new TextEncoder();
    var id = hex(new Uint8Array(await subtle.digest("SHA-256", enc.encode("playspell link id:" + token)))).slice(0, 32);
    var hk = await subtle.importKey("raw", enc.encode(token), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    var key = new Uint8Array(await subtle.sign("HMAC", hk, enc.encode("playspell link key")));
    // the link's file can change (its build replaced): asked for afresh; a screen's never does
    var entry = JSON.parse(new TextDecoder().decode(unseal(key, await bytesAt("links/" + id + ".bin", "no-cache"))));
    if (!entry || entry.v !== 1) throw new Error("not a link's file");
    if (entry.kind === "panda" || entry.kind === "none") return { kind: entry.kind };
    if (entry.kind !== "frames" || !/^[0-9a-f]{32}$/.test(entry.screen) || !/^[A-Za-z0-9_-]{43}$/.test(entry.key)) throw new Error("not a link's file");
    var packed = unseal(fromB64url(entry.key), await bytesAt("screens/" + entry.screen + ".bin", "default"));
    var markup = await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
    return { kind: "frames", splash: markup };
  }
  function bytesAt(file, cache) {
    return fetch(file, { credentials: "omit", cache: cache }).then(function (r) {
      if (!r.ok) throw new Error(file + ": " + r.status);
      return r.arrayBuffer();
    }).then(function (b) { return new Uint8Array(b); });
  }
  function hex(b) { var s = ""; for (var i = 0; i < b.length; i++) s += (b[i] < 16 ? "0" : "") + b[i].toString(16); return s; }
  function fromB64url(s) {
    var bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  // a 12-byte nonce, then the scrambled bytes
  function unseal(key, sealed) {
    if (key.length !== 32 || sealed.length < 12) throw new Error("not scrambled here");
    return chacha20(key, sealed.subarray(0, 12), sealed.subarray(12));
  }
  // ChaCha20 (RFC 8439, block counter from 1): the same as the gatekeeper's chacha20_
  function chacha20(key, nonce, data) {
    var st = new Uint32Array(16), x = new Uint32Array(16), out = new Uint8Array(data.length), i, j, v;
    var word = function (b, o) { return (b[o] | b[o + 1] << 8 | b[o + 2] << 16 | b[o + 3] << 24) >>> 0; };
    var rotl = function (a, n) { return (a << n | a >>> (32 - n)) >>> 0; };
    var qr = function (a, b, c, d) {
      x[a] += x[b]; x[d] = rotl(x[d] ^ x[a], 16); x[c] += x[d]; x[b] = rotl(x[b] ^ x[c], 12);
      x[a] += x[b]; x[d] = rotl(x[d] ^ x[a], 8); x[c] += x[d]; x[b] = rotl(x[b] ^ x[c], 7);
    };
    st[0] = 0x61707865; st[1] = 0x3320646e; st[2] = 0x79622d32; st[3] = 0x6b206574;
    for (i = 0; i < 8; i++) st[4 + i] = word(key, i * 4);
    st[12] = 1;
    for (i = 0; i < 3; i++) st[13 + i] = word(nonce, i * 4);
    for (var at = 0; at < data.length; at += 64) {
      x.set(st);
      for (i = 0; i < 10; i++) { qr(0, 4, 8, 12); qr(1, 5, 9, 13); qr(2, 6, 10, 14); qr(3, 7, 11, 15); qr(0, 5, 10, 15); qr(1, 6, 11, 12); qr(2, 7, 8, 13); qr(3, 4, 9, 14); }
      for (i = 0; i < 16; i++) {
        v = (x[i] + st[i]) >>> 0;
        for (j = 0; j < 4; j++) if (at + i * 4 + j < data.length) out[at + i * 4 + j] = data[at + i * 4 + j] ^ (v >>> (8 * j) & 255);
      }
      st[12]++;
    }
    return out;
  }

  // not on the site (yet): the server says, a little later
  var askServer = function (attempt) {
    post({ action: "play_look", t: token }, 15000, function (r) { return r.json(); }).then(function (j) {
      if (j && (j.kind === "panda" || j.kind === "frames" || j.kind === "none")) settle(j, true);
    }).catch(function () { if (!settled && attempt < 2) askServer(attempt + 1); /* else the playable itself says */ });
  };
  fromSite().then(function (look) { settle(look, true); }, function () { askServer(0); });

  (async function load(attempt) {
    var text;
    try {
      text = await post({ action: "play", t: token, lang: q.get("lang") || "" }, 60000, readAll);
    } catch (e) {
      if (attempt < 3) return setTimeout(function () { load(attempt + 1); }, 500 * (attempt + 1));
      return say("Couldn't load the playable. Check your connection and try again.");
    }
    if (text.lastIndexOf(PLAYABLE, 0) !== 0) {
      var j = null;
      try { j = JSON.parse(text); } catch (e) { /* not an answer */ }
      if (j && j.code === "get_not_supported" && attempt < 2) return load(attempt + 1);
      return say(j && j.error ? j.error : "Couldn't load the playable. Try again in a moment.");
    }
    var html = text.slice(PLAYABLE.length);
    settle(lookOf(html), false);
    show(html);
  })(0);
})();
