// A share link: play.html?t=<link>[&lang=fr]. Anyone with the link can play, without signing in. The game runs in a
// sandboxed frame with no origin of its own, so it can't reach anything on this site.
//
// While the playable downloads, this page shows the build's own loading screen: the panda (this page's copy, kept in a
// template) only when the build has the panda, a screen made in Unity from a GIF or frames when it has one of those,
// and nothing when it has none. The portal's server says which in a small answer (play_look) that comes well before
// the playable. The screen stays through the game's own loading: the build's copy of it is switched off, and the game
// waits paused until the screen has played its ending and faded, as in an ad.
(function () {
  "use strict";
  var C = window.PLAYSPELL || {}, q = new URLSearchParams(location.search), msg = document.getElementById("msg");
  var splash = null, settled = false, shown = false;
  // until the server says which screen, nothing; the words only if that takes a while
  msg.style.display = "none";
  var slow = setTimeout(function () { if (!settled) msg.style.display = "flex"; }, 3000); // the answer takes about 2 s
  var say = function (text) {
    settled = true;
    clearTimeout(slow);
    if (splash) { splash.remove(); splash = null; }
    msg.textContent = text;
    msg.style.display = "flex";
  };
  var token = q.get("t") || "";
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(token)) return say("This playable link isn't complete. Copy the whole link and try again.");
  var post = function (o) {
    return fetch(C.gatekeeper, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(o), credentials: "omit", cache: "no-store" });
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
    root: { id: /^playspell-splash$/, "data-kind": /^frames$/, "data-at": /^[0-9.,]{0,200}$/, "aria-hidden": /^true$/ },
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
    var frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("allow", "autoplay; fullscreen");
    frame.title = "Playable";
    var started = false;
    var start = function () {
      if (started) return;
      started = true;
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

  post({ action: "play_look", t: token }).then(function (r) { return r.json(); }).then(function (j) {
    if (j && (j.kind === "panda" || j.kind === "frames" || j.kind === "none")) settle(j, true);
  }).catch(function () { /* an older server: the playable itself says */ });

  (async function load(attempt) {
    var text;
    try {
      text = await readAll(await post({ action: "play", t: token, lang: q.get("lang") || "" }));
    } catch (e) {
      if (attempt < 2) return setTimeout(function () { load(attempt + 1); }, 800 * (attempt + 1));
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
