var PlaySpellConvert=(()=>{var Y=Object.defineProperty;var Le=Object.getOwnPropertyDescriptor;var Ce=Object.getOwnPropertyNames;var Pe=Object.prototype.hasOwnProperty;var $e=(e,t)=>{for(var n in t)Y(e,n,{get:t[n],enumerable:!0})},Te=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Ce(t))!Pe.call(e,a)&&a!==n&&Y(e,a,{get:()=>t[a],enumerable:!(i=Le(t,a))||i.enumerable});return e};var Me=e=>Te(Y({},"__esModule",{value:!0}),e);var ct={};$e(ct,{CHECK:()=>oe,NETWORKS:()=>G,NETWORK_IDS:()=>Q,build:()=>Se,checkPage:()=>rt,fieldsOf:()=>be,flatten:()=>Xe,inspect:()=>ke,issues:()=>ot,makeZip:()=>ye,pack:()=>at,portalFiles:()=>lt,read:()=>He,readZip:()=>we,stemOf:()=>ve,testCalls:()=>st});function je(e,t,n,i,a,o,d){let r=x=>new Uint16Array(x).fill(1024),u=r(768<<a+o),s=r(192),k=r(12),l=r(12),h=r(12),c=r(12),b=r(192),f=r(256),$=r(128),T=r(16),O=()=>({c:r(2),low:r(128),mid:r(128),high:r(256)}),N=O(),z=O(),Z=(1<<d)-1,H=(1<<o)-1,V=n+i,p=1,y=4294967295,_=0,g=n,m=0,w=0,v=0,S=0,L=0;for(let x=0;x<4;x++)_=(_<<8|e[p++])>>>0;let E=(x,P)=>{let C=x[P],A=(y>>>11)*C,M;return _<A?(y=A,x[P]=C+(2048-C>>5),M=0):(y-=A,_-=A,x[P]=C-(C>>5),M=1),y<16777216&&(y=y<<8>>>0,_=(_<<8|e[p++])>>>0),M},j=(x,P,C)=>{let A=1;for(let M=0;M<C;M++)A=A<<1|E(x,P+A);return A-(1<<C)},J=(x,P,C)=>{let A=1,M=0;for(let R=0;R<C;R++){let B=E(x,P+A);A=A<<1|B,M|=B<<R}return M},Ee=x=>{let P=0;for(;x--;){y>>>=1;let C=0;_>=y&&(_-=y,C=1),y<16777216&&(y=y<<8>>>0,_=(_<<8|e[p++])>>>0),P=P<<1|C}return P},re=(x,P)=>E(x.c,0)?E(x.c,1)?16+j(x.high,0,8):8+j(x.mid,P<<3,3):j(x.low,P<<3,3);for(;g<V;){let x=g-n,P=x&Z;if(!E(s,(m<<4)+P)){let A=x?t[g-1]:0,M=768*(((x&H)<<a)+(A>>8-a)),R=1;if(m>=7){let B=t[g-w-1];do{let se=B>>7&1;B<<=1;let le=E(u,M+(1+se<<8)+R);if(R=R<<1|le,se!==le)break}while(R<256)}for(;R<256;)R=R<<1|E(u,M+R);t[g++]=R,m=m<4?0:m<10?m-3:m-6;continue}let C;if(E(k,m)){if(E(l,m)){let A;E(h,m)?(E(c,m)?(A=L,L=S):A=S,S=v):A=v,v=w,w=A}else if(!E(b,(m<<4)+P)){m=m<7?9:11,t[g]=t[g-w-1],g++;continue}C=re(z,P),m=m<7?8:11}else{L=S,S=v,v=w,C=re(N,P),m=m<7?7:10;let A=j(f,(C>3?3:C)<<6,6);if(A<4)w=A;else{let M=(A>>1)-1;w=(2|A&1)<<M,A<14?w+=J($,w-A,M):w=w+Ee(M-4)*16+J(T,0,4)|0}}if(C+=2,w<0||w>=g-n)throw new Error("damaged archive");for(let A=g-w-1;C--&&g<V;)t[g++]=t[A++]}}function ce(e){let t=e[0],n=new DataView(e.buffer,e.byteOffset,e.byteLength),i=[],a=0,o=1+t*12;for(let u=0;u<t;u++){let s=1+u*12,k=n.getUint32(s+4,!0),l=n.getUint32(s+8,!0);i.push([e[s],e[s+1],e[s+2],e[s+3],k,l]),a+=k}let d=new Uint8Array(a),r=0;for(let[u,s,k,l,h,c]of i){let b=e.subarray(o,o+c);l?d.set(b,r):je(b,d,r,h,u,s,k),o+=c,r+=h}return d}var de=e=>JSON.stringify(e??""),U=e=>`
  var IOS = ${de(e.ios)}, AND = ${de(e.android)};
  function storeUrl(){
    var ua = navigator.userAgent || "";
    var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && "ontouchend" in document);
    return (ios ? (IOS || AND) : (AND || IOS)) || "";
  }
  var fired = false;
  function guard(){ if (fired) return false; fired = true; setTimeout(function(){ fired = false; }, 1200); return true; }
  window.__playspellPaused = false; window.__playspellMuted = false;
  function pause(p){ window.__playspellPaused = !!p; try { if (window.PlaySpell && PlaySpell.setPaused) PlaySpell.setPaused(!!p); } catch(e){} }
  function mute(m){ window.__playspellMuted = !!m; try { if (window.PlaySpell && PlaySpell.setMuted) PlaySpell.setMuted(!!m); } catch(e){} }
  window.__playspellPause = pause; window.__playspellMute = mute;
  if (!window.__gameEnd) window.__gameEnd = function(){};`,Oe={mraid:`
  if (!window.mraid) window.mraid = { getVersion:function(){return "2.0";}, getState:function(){return "default";},
    getPlacementType:function(){return "interstitial";}, isViewable:function(){return true;}, supports:function(){return false;},
    addEventListener:function(e,cb){ if (e==="ready") setTimeout(cb,0); if (e==="viewableChange") setTimeout(function(){cb(true);},0); },
    removeEventListener:function(){}, open:function(u){ __cta(u); }, close:function(){}, useCustomClose:function(){},
    getScreenSize:function(){return {width:innerWidth,height:innerHeight};}, getMaxSize:function(){return {width:innerWidth,height:innerHeight};},
    setOrientationProperties:function(){}, getOrientationProperties:function(){return {allowOrientationChange:true,forceOrientation:"none"};} };`,dapi:`
  if (!window.dapi) window.dapi = { isReady:function(){return true;}, isViewable:function(){return true;}, getAudioVolume:function(){return 1;},
    addEventListener:function(e,cb){ if (e==="ready") setTimeout(cb,0); }, removeEventListener:function(){}, openStoreUrl:function(){ __cta(); },
    getScreenSize:function(){return {width:innerWidth,height:innerHeight};} };`,exitapi:`
  window.ExitApi = window.ExitApi || {}; if (!window.ExitApi.exit) window.ExitApi.exit = function(){ __cta(); };`,fbplayable:`
  if (!window.FbPlayableAd) window.FbPlayableAd = { onCTAClick: function(){ __cta(); } };`,openappstore:`
  if (!window.openAppStore) window.openAppStore = function(){ __cta(); };`,scplayable:`
  if (!window.ScPlayableAd) window.ScPlayableAd = { onCTAClick: function(){ __cta(); } };`,install:`
  if (!window.install) window.install = function(){ __cta(); };`};function F(e){let t="";for(let[n,i]of Object.entries(Oe))n!==e&&(t+=i);return t+`
  window.open = function(u){ __cta(typeof u === "string" ? u : null); return null; };`}var I=e=>`<script>
(function(){${e}
})();
<\/script>`;function K(e){return e?.analytics==="auto"||e?.analytics==="off"?e.analytics:"scripts"}function pe(e,t){let n=K(t);return n==="auto"||n==="scripts"&&!!e?.challenge}var Re=(e,t)=>{let n=K(t)==="auto",i=n?Math.max(0,Math.floor(Number(t?.tapsToFinish)||0)):0;return`
  var AL = { loading:"LOADING", loaded:"LOADED", displayed:"DISPLAYED", challengeStarted:"CHALLENGE_STARTED",
    challengePass25:"CHALLENGE_PASS_25", challengePass50:"CHALLENGE_PASS_50", challengePass75:"CHALLENGE_PASS_75",
    challengeSolved:"CHALLENGE_SOLVED", challengeFailed:"CHALLENGE_FAILED", challengeRetry:"CHALLENGE_RETRY",
    endCardShown:"ENDCARD_SHOWN", cta:"CTA_CLICKED" };
  var tracking = ${pe(e,t)?"true":"false"}, auto = ${n?"true":"false"}, sent = {}, early = [], out = [], since = Date.now(), waiting = false, gone = false;
  // automatic: the round's end is the challenge solved, unless the game lost it (and didn't try again)
  function solve(){ if (!sent.CHALLENGE_FAILED || sent.CHALLENGE_RETRY) window.__track("challengeSolved"); }
  function deliver(){
    var a = window.ALPlayableAnalytics;
    if (!a || typeof a.trackEvent !== "function") return false;
    while (out.length) { try { a.trackEvent(out.shift()); } catch(e){} }
    return true;
  }
  function send(e){
    if (sent[e] || gone) return;
    sent[e] = true; out.push(e);
    if (deliver() || waiting) return;
    // AppLovin's object may come a moment later; anywhere else it never does
    waiting = true;
    (function poll(){
      if (deliver()) { waiting = false; return; }
      if (Date.now() - since > 10000) { gone = true; out = []; return; }
      setTimeout(poll, 100);
    })();
  }
  window.__track = function(name){
    if (!tracking) return;
    if (name === "gameEnded") { if (auto) solve(); return; }
    if (name === "endCardShown" && auto) solve();
    var e = AL[name];
    if (!e) return;
    if (name === "loading" || name === "loaded") { if (!sent.DISPLAYED) send(e); return; }
    if (name === "displayed") { send(e); var held = early; early = []; held.forEach(window.__track); return; }
    if (!sent.DISPLAYED) { early.push(name); return; }
    if (name === "challengeRetry" && !sent.CHALLENGE_FAILED) return;
    if (/^challengePass/.test(name) && sent.CHALLENGE_SOLVED) return;
    if (/^challenge(Pass|Solved|Failed|Retry)/.test(name) && !sent.CHALLENGE_STARTED) send(AL.challengeStarted);
    send(e);
  };
  ${!pe(e,t)||e?.challengeStart?"":`addEventListener("pointerdown", function first(){
    if (!sent.DISPLAYED) return;
    removeEventListener("pointerdown", first, true);
    window.__track("challengeStarted");
  }, true);`}
  ${i?`// automatic, by taps: ${i} finish the challenge
  var taps = 0, goal = ${i};
  addEventListener("pointerdown", function(){
    if (!sent.DISPLAYED || sent.CHALLENGE_SOLVED) return;
    taps++;
    if (taps * 4 >= goal) window.__track("challengePass25");
    if (taps * 2 >= goal) window.__track("challengePass50");
    if (taps * 4 >= goal * 3) window.__track("challengePass75");
    if (taps >= goal) solve();
  }, true);`:""}`},X=(e,t)=>`
  ${t?"pause(true);":""}
  function arm(m){
    function viewable(v){ pause(!v); }
    try { m.addEventListener("viewableChange", viewable); } catch(e){}
    try { m.addEventListener("audioVolumeChange", function(v){ mute(v === 0); }); } catch(e){}
    try { if (m.isViewable) viewable(m.isViewable()); } catch(e){ pause(false); }
  }
  (function wait(n){
    var m = window.mraid;
    if (m) {
      try { if (m.getState && m.getState() === "loading") { m.addEventListener("ready", function(){ arm(m); }); return; } } catch(e){}
      return arm(m);
    }
    if (n > 40) return pause(false); // no MRAID container (local test): just run
    setTimeout(function(){ wait(n + 1); }, 50);
  })(0);`,G={applovin:{label:"AppLovin",pkg:"html",limit:5*1024*1024,orientation:"both",tags:()=>'<script src="mraid.js"><\/script>',bridge:(e,t)=>I(`${U(e)}${Re(t,e)}
  window.__cta = function(url){
    if (!guard()) return;
    window.__track("cta");
    var dest = (typeof url === "string" && /^https?:/i.test(url)) ? url : storeUrl();
    try { if (window.mraid && mraid.open) { mraid.open(dest); return; } } catch(e){}
  };${X(e,!1)}${F("mraid")}`),notes:["Single HTML with every asset inside.","mraid.js is served by AppLovin; the tag 404s when you open the file locally, which is expected."],gameNotes:(e,t)=>{let n=K(t),i=Math.max(0,Math.floor(Number(t?.tapsToFinish)||0)),a=" AppLovin wants it only in playables with a real challenge: at least three interactions to finish, and no jump to the store within 5 seconds of the first tap.";return n==="off"?["Playable analytics off (PlaySpell Settings \u25B8 AppLovin analytics)."]:n==="auto"?["Playable analytics on, automatic: the challenge starts on the first tap and is solved "+(i?`after ${i} taps (25, 50 and 75% of them reported on the way), or when the game ends`:"when the game ends (GameEnded) or its end card shows")+(e?.gameEnd||e?.endCard||i?".":". No script ends the game or shows an end card, so it's never solved: set Taps to finish in PlaySpell Settings.")+a]:[e?.challenge?"Playable analytics on: AppLovin's reports show how far players get (loading, displayed, challenge started, 25/50/75%, solved or failed, retry, end card, CTA clicked)."+a:"Playable analytics off: no script reports a challenge solved or failed. Turn on PlaySpell Settings \u25B8 AppLovin analytics \u25B8 Automatic, or call PlaySpell.Analytics.ChallengeSolved() and ChallengeFailed() (or Luna's LevelWon and LevelFailed events)."]}},unity:{label:"Unity Ads",pkg:"html",limit:5*1024*1024,file:()=>"index.html",orientation:"both",tags:()=>"",bridge:e=>I(`${U(e)}
  window.__cta = function(){
    if (!guard()) return;
    try { if (window.mraid && mraid.open) { mraid.open(storeUrl()); return; } } catch(e){}
  };${X(e,!0)}${F("mraid")}`),notes:["A single index.html. MRAID is injected by the ad: the game waits until the ad is viewable, pauses when hidden and follows the mute switch.","Store URLs are required."]},ironsource:{label:"ironSource",pkg:"html",limit:5*1024*1024,notice:{level:"warning",text:"ironSource Ads closed to new creatives on April 15, 2026, and direct demand ended on April 30. Upload to Unity Ads instead"},tags:()=>"",bridge:e=>I(`${U(e)}
  window.__cta = function(){
    if (!guard()) return;
    try { if (window.dapi && dapi.openStoreUrl) { dapi.openStoreUrl(); return; } } catch(e){}
    try { if (window.mraid && mraid.open) { mraid.open(storeUrl()); return; } } catch(e){}
  };
  pause(true);
  (function wait(n){
    var d = window.dapi;
    if (!d) { if (n > 40) return pause(false); return setTimeout(function(){ wait(n + 1); }, 50); }
    function go(){
      try { d.addEventListener("viewableChange", function(e){ pause(!(e && e.isViewable)); }); } catch(e){}
      try { d.addEventListener("audioVolumeChange", function(v){ mute(!v); }); mute(!d.getAudioVolume()); } catch(e){}
      try { pause(!d.isViewable()); } catch(e){ pause(false); }
    }
    try { if (d.isReady()) go(); else d.addEventListener("ready", go); } catch(e){ pause(false); }
  })(0);${F("dapi")}`),notes:["DAPI (ironSource's playable API): starts when viewable, CTA through dapi.openStoreUrl()."]},facebook:{label:"Meta (Facebook)",pkg:"html",limit:2*1024*1024,tags:()=>"",bridge:e=>I(`${U(e)}
  window.__cta = function(){
    if (!guard()) return;
    try { if (window.FbPlayableAd && FbPlayableAd.onCTAClick) { FbPlayableAd.onCTAClick(); return; } } catch(e){}
  };${F("fbplayable")}`),notes:["Single HTML, 2 MB limit. CTA through FbPlayableAd.onCTAClick()."]},moloco:{label:"Moloco",pkg:"html",limit:5*1024*1024,tags:()=>"",bridge:e=>I(`${U(e)}
  window.__cta = function(){
    if (!guard()) return;
    try { if (window.FbPlayableAd && FbPlayableAd.onCTAClick) { FbPlayableAd.onCTAClick(); return; } } catch(e){}
  };${F("fbplayable")}`),notes:["Single HTML, never zipped. CTA through FbPlayableAd.onCTAClick(). The runtime makes no XMLHttpRequest."]},google:{label:"Google Ads",pkg:"zip",limit:5*1024*1024,tags:e=>`<meta name="ad.orientation" content="${e.orientation==="landscape"?"landscape":e.orientation==="portrait"?"portrait":"portrait,landscape"}">
<script src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"><\/script>`,bridge:e=>I(`${U(e)}
  window.__cta = function(){
    if (!guard()) return;
    try { if (window.ExitApi && ExitApi.exit) { ExitApi.exit(); return; } } catch(e){}
  };${F("exitapi")}`),notes:["ZIP with index.html at the root. Upload under App campaigns (ExitApi)."]},mintegral:{label:"Mintegral",pkg:"zip",limit:5*1024*1024,entry:e=>`${e}/${e}.html`,needsGameEnd:"error",orientation:"both",tags:()=>"",bridge:e=>I(`${U(e)}
  var ended = false;
  window.__gameEnd = function(){
    if (ended) return; ended = true;
    try { if (typeof window.gameEnd === "function") window.gameEnd(); } catch(e){}
  };
  window.__cta = function(){
    if (!guard()) return;
    try { if (typeof window.install === "function") { window.install(); return; } } catch(e){}
  };
  if (typeof window.gameStart !== "function") window.gameStart = function(){ pause(false); };
  if (typeof window.gameClose !== "function") window.gameClose = function(){ pause(true); };
  window.__playspellReady = function(){ try { if (typeof window.gameReady === "function") window.gameReady(); } catch(e){} };${F("install")}`),notes:["The ZIP, its folder and the HTML share one name (letters, numbers, underscores). Call Playable.GameEnded() on win and lose: Mintegral rejects builds that never call gameEnd.","A CTA has to stay visible for the whole playable, and it has to play with a mouse in a PC browser, where Mintegral's test tool runs it."]},tiktok:{label:"TikTok / Pangle",pkg:"zip",limit:5*1024*1024,warnAt:3*1024*1024,tags:()=>"",bodyTags:()=>'<script src="https://sf16-muse-va.ibytedtos.com/obj/union-fe-nc-i18n/playable/sdk/playable-sdk.js"><\/script>',bridge:e=>I(`${U(e)}
  window.__cta = function(){
    if (!guard()) return;
    try { if (typeof window.openAppStore === "function") { window.openAppStore(); return; } } catch(e){}
  };${F("openappstore")}`),extraFiles:e=>[{path:"config.json",text:JSON.stringify({playable_orientation:e.orientation==="portrait"?1:e.orientation==="landscape"?2:0},null,2)}],notes:["ZIP with index.html and config.json. Upload it with a video or image, as TikTok pairs playables with one."]},vungle:{label:"Liftoff (Vungle)",pkg:"zip",limit:5*1024*1024,needsGameEnd:"warning",tags:()=>"",bridge:e=>I(`${U(e)}
  // 'complete' opens the store by itself, so it and 'download' may never come together. Liftoff's verifier
  // looks for these calls as written, so they stay literal.
  var lastCall = 0, completed = false;
  function together(){ return Date.now() - lastCall < 1500; }
  window.__cta = function(){
    if (!guard() || together()) return;
    lastCall = Date.now();
    parent.postMessage('download','*');
  };
  window.__gameEnd = function(){
    if (completed || together()) return;
    completed = true; lastCall = Date.now();
    parent.postMessage('complete','*');
  };
  addEventListener("message", function(e){
    if (e.data === "ad-event-pause") pause(true);
    if (e.data === "ad-event-resume") pause(false);
  });${F("vungle")}`),notes:["ZIP with index.html. CTA sends 'download'; GameEnded sends 'complete', which opens the store by itself, so call it when the game has really ended."]},adcolony:{label:"AdColony / generic MRAID",pkg:"html",limit:5*1024*1024,tags:()=>'<script src="mraid.js"><\/script>',bridge:e=>I(`${U(e)}
  window.__cta = function(){
    if (!guard()) return;
    try { if (window.mraid && mraid.open) { mraid.open(storeUrl()); return; } } catch(e){}
  };${X(e,!0)}${F("mraid")}`),notes:["Any MRAID 2.0 network (AdColony, Chartboost, InMobi, Digital Turbine\u2026)."]},snapchat:{label:"Snapchat",pkg:"zip",limit:5*1024*1024,orientation:"portrait",tags:()=>"",bridge:e=>I(`${U(e)}
  window.__cta = function(){
    if (!guard()) return;
    try { if (window.ScPlayableAd && ScPlayableAd.onCTAClick) { ScPlayableAd.onCTAClick(); return; } } catch(e){}
  };${F("scplayable")}`),extraFiles:()=>[{path:"config.json",text:JSON.stringify({playable_orientation:1,orientation:1},null,2)}],notes:["ZIP with index.html and config.json, portrait only, no MRAID. CTA through ScPlayableAd.onCTAClick(); the store comes from the campaign."]}},Q=Object.keys(G),ue=e=>I(`${U(e)}
  if (!window.__cta) window.__cta = function(){
    var el = document.getElementById("playspell-preview-note");
    if (!el) { el = document.createElement("div"); el.id = "playspell-preview-note"; el.style.cssText = "position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:99;font:600 13px system-ui;background:#111c;color:#fff;padding:8px 14px;border-radius:6px;pointer-events:none"; document.body.appendChild(el); }
    el.textContent = "Install tapped: the real ad opens the store here"; el.style.display = "block";
    clearTimeout(el.t); el.t = setTimeout(function(){ el.style.display = "none"; }, 2200);
  };${F(null)}`);var De=new TextDecoder,q=new TextEncoder,D=e=>De.decode(e).replace(/^\uFEFF/,""),W=1048576;async function ae(e,t){return new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(t)).arrayBuffer())}async function we(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=new Map,i=e.length-22,a=Math.max(0,e.length-65557);for(;i>=a&&t.getUint32(i,!0)!==101010256;)i--;if(i<a)throw new Error("This isn't a ZIP file, or it's damaged.");let o=t.getUint32(i+16,!0);for(let d=0,r=t.getUint16(i+10,!0);d<r;d++){if(t.getUint32(o,!0)!==33639248)throw new Error("The ZIP file is damaged.");let u=t.getUint16(o+8,!0),s=t.getUint16(o+10,!0),k=t.getUint32(o+20,!0),l=t.getUint16(o+28,!0),h=t.getUint16(o+30,!0),c=t.getUint16(o+32,!0),b=t.getUint32(o+42,!0),f=ge(D(e.subarray(o+46,o+46+l)));if(o+=46+l+h+c,!f||f.endsWith("/")||Ue(f))continue;if(u&1)throw new Error("The ZIP file has a password. Make it again without one.");let $=b+30+t.getUint16(b+26,!0)+t.getUint16(b+28,!0),T=e.subarray($,$+k);if(s===0)n.set(f,T.slice());else if(s===8)n.set(f,await ae(T,new DecompressionStream("deflate-raw")));else throw new Error(`${f} is packed in a way browsers can't open (method ${s}). Make the ZIP again with your system's own zip.`)}return n}var ge=e=>e.replace(/\\/g,"/").replace(/^\.?\//,""),Ue=e=>/(^|\/)(__MACOSX\/|\.DS_Store$|Thumbs\.db$|desktop\.ini$|\.git\/)/i.test(e),Fe=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let i=0;i<8;i++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})(),Ie=e=>{let t=4294967295;for(let n=0;n<e.length;n++)t=Fe[(t^e[n])&255]^t>>>8;return(t^4294967295)>>>0};async function ye(e){let t=[],n=[],i=0,a=new Date,o=a.getHours()<<11|a.getMinutes()<<5|a.getSeconds()>>1,d=a.getFullYear()-1980<<9|a.getMonth()+1<<5|a.getDate();for(let s of e){let k=q.encode(s.path),l=s.bytes??q.encode(s.text??""),h=await ae(l,new CompressionStream("deflate-raw")),c=h.length<l.length,b=c?h:l,f=Ie(l),$=new DataView(new ArrayBuffer(30));[[0,67324752,4],[4,20,2],[6,2048,2],[8,c?8:0,2],[10,o,2],[12,d,2],[14,f,4],[18,b.length,4],[22,l.length,4],[26,k.length,2],[28,0,2]].forEach(([O,N,z])=>z===4?$.setUint32(O,N,!0):$.setUint16(O,N,!0)),t.push(new Uint8Array($.buffer),k,b);let T=new DataView(new ArrayBuffer(46));[[0,33639248,4],[4,20,2],[6,20,2],[8,2048,2],[10,c?8:0,2],[12,o,2],[14,d,2],[16,f,4],[20,b.length,4],[24,l.length,4],[28,k.length,2],[42,i,4]].forEach(([O,N,z])=>z===4?T.setUint32(O,N,!0):T.setUint16(O,N,!0)),n.push(new Uint8Array(T.buffer),k),i+=30+k.length+b.length}let r=n.reduce((s,k)=>s+k.length,0),u=new DataView(new ArrayBuffer(22));return u.setUint32(0,101010256,!0),u.setUint16(8,e.length,!0),u.setUint16(10,e.length,!0),u.setUint32(12,r,!0),u.setUint32(16,i,!0),Ne([...t,...n,new Uint8Array(u.buffer)])}function Ne(e){let t=new Uint8Array(e.reduce((i,a)=>i+a.length,0)),n=0;for(let i of e)t.set(i,n),n+=i.length;return t}function ze(e){let t=[...e.keys()].filter(o=>/\.html?$/i.test(o));if(!t.length)throw new Error("There's no HTML page in this ZIP.");let n=o=>o.split("/").length,i=t.filter(o=>/(^|\/)index\.html?$/i.test(o)).sort((o,d)=>n(o)-n(d))[0];if(i)return i;let a=t.find(o=>{let d=o.split("/");return d.length===2&&d[1].replace(/\.html?$/i,"")===d[0]});return a||t.sort((o,d)=>n(o)-n(d)||e.get(d).length-e.get(o).length)[0]}async function He(e,t){let n=t[0]===80&&t[1]===75,i,a;if(n)i=await we(t),a=ze(i);else{if(!/\.html?$/i.test(e)&&!/<(html|head|body|script|canvas)[\s>]/i.test(D(t.subarray(0,4096))))throw new Error("Drop an HTML file or a ZIP.");a=ge(e.split(/[\\/]/).pop()||"index.html"),i=new Map([[a,t]])}let o=D(i.get(a)),{fields:d,html:r}=Ve(o,await be(o));return{name:e,stem:ve(e,i.get(a)),kind:n?"zip":"html",files:i,entry:a,html:r,fields:d,size:t.length}}var We=[0,10,13,34,38,92,60];function Ge(e){let t=new Uint8Array(Math.floor(e.length*1.75)+1),n=0,i=0,a=0,o=d=>{i=(i<<7|d)&16383,a+=7,a>=8&&(a-=8,t[n++]=i>>a&255)};for(let d=0;d<e.length;d++){let r=e.charCodeAt(d);if(r<128){o(r);continue}let u=r>>8&7;u!==7&&o(We[u]),o(r&127)}return t.subarray(0,n)}async function be(e){let t=/<script id="playspell-payload"([^>]*)>([\s\S]*?)<\/script>/.exec(e);if(!t)return[];try{let n=/data-encoding="base122"/.test(t[1])?Ge(t[2]):Uint8Array.from(atob(t[2].trim()),s=>s.charCodeAt(0)),i=/data-lzma=/.test(t[1])?ce(n):await ae(n,new DecompressionStream("deflate-raw")),a=new DataView(i.buffer,i.byteOffset,i.byteLength).getUint32(0,!0),o=4+a,[d,r]=JSON.parse(D(i.subarray(4,o))).scene,u=JSON.parse(D(i.subarray(o+d,o+d+r))).playground;return Array.isArray(u)?u:[]}catch{return[]}}function Ve(e,t){let n=t.length?/<script>window\.__PLAYSPELL_FIELDS__ = (\{[\s\S]*?\});<\/script>/.exec(e.split('<script id="playspell-payload"')[0]):null;if(!n)return{fields:t,html:e};let i;try{i=JSON.parse(n[1])}catch{return{fields:t,html:e}}return{fields:t.map(a=>Object.hasOwn(i,a.key)?{...a,value:i[a.key]}:a),html:e.slice(0,n.index)+`<script>window.__PLAYSPELL_FIELDS__ = Object.assign(${n[1]}, window.__PLAYSPELL_FIELDS__);<\/script>`+e.slice(n.index+n[0].length)}}function ve(e,t){let n=String(e).split(/[\\/]/).pop().replace(/\.(html?|zip)$/i,"").replace(new RegExp("[_ .-]("+Q.join("|")+"|ironsrc|meta|fb|pangle|liftoff|mraid)$","i"),"");return/^index$/i.test(n)&&t&&(n=(/<title>([^<]*)<\/title>/i.exec(D(t))||[])[1]||n),n.replace(/[^A-Za-z0-9_]+/g,"_").replace(/^_+|_+$/g,"").slice(0,60)||"playable"}var fe=[{id:"playspell",label:"PlaySpell",re:/id="playspell-payload"/},{id:"mintegral",label:"Mintegral",re:/\bgameReady\s*\(|\bwindow\.install\s*\(|\bwindow\.gameEnd\b/,call:"install()"},{id:"vungle",label:"Liftoff (Vungle)",re:/postMessage\(\s*["'](?:download|complete)["']/,call:"__cta()"},{id:"google",label:"Google Ads",re:/exitapi\.js|\bExitApi\.exit\b/,call:"ExitApi.exit()"},{id:"tiktok",label:"TikTok / Pangle",re:/playable-sdk\.js|\bopenAppStore\s*\(/,call:"openAppStore()"},{id:"snapchat",label:"Snapchat",re:/\bScPlayableAd\b/,call:"ScPlayableAd.onCTAClick()"},{id:"facebook",label:"Meta / Moloco",re:/\bFbPlayableAd\b/,call:"FbPlayableAd.onCTAClick()"},{id:"ironsource",label:"ironSource",re:/\bdapi\.(?:openStoreUrl|isReady|addEventListener)\b/,call:"dapi.openStoreUrl()"},{id:"mraid",label:"MRAID (AppLovin, Unity Ads\u2026)",re:/mraid\.js|\bmraid\.(?:open|addEventListener|getState|isViewable)\b/,call:"mraid.open(URL)"},{id:"open",label:"a web page",re:/\bwindow\.open\s*\(/,call:"window.open(URL)"}],he={applovin:"mraid",unity:"mraid",adcolony:"mraid",mraid:"mraid",ironsource:"ironsource",facebook:"facebook",moloco:"facebook",google:"google",mintegral:"mintegral",tiktok:"tiktok",pangle:"tiktok",vungle:"vungle",liftoff:"vungle",snapchat:"snapchat"};function ke(e){let t=_e(e),n=fe.filter(l=>l.re.test(t)),i=/window\.\$environment\s*=|id=["']?LUNA_PLAYGROUND_BUNDLES/.test(e.html),a=i?(/targetPlatform:\s*["'](\w+)["']/.exec(e.html)?.[1]??"").toLowerCase():"";i&&he[a]&&(n=fe.filter(l=>l.id===he[a]||l.id==="open"&&n.includes(l)));let o=/https?:\/\/(?:apps|itunes)\.apple\.com\/[^\s"'<>\\)`,;]+/i.exec(t)?.[0]??"",d=/https?:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+/i.exec(t)?.[0]??(/market:\/\/details\?id=([\w.]+)/i.exec(t)?"https://play.google.com/store/apps/details?id="+/market:\/\/details\?id=([\w.]+)/i.exec(t)[1]:""),r=/var IOS = ("(?:[^"\\]|\\.)*"), AND = ("(?:[^"\\]|\\.)*")/.exec(e.html),u=/<meta\s+name=["']ad\.orientation["']\s+content=["']([^"']*)["']/i.exec(e.html)?.[1]??"",s=/portrait/.test(u)&&/landscape/.test(u)?"both":/portrait/.test(u)?"portrait":/landscape/.test(u)?"landscape":"both",k=[...e.files.keys()].find(l=>/(^|\/)config\.json$/i.test(l));if(k)try{let l=JSON.parse(D(e.files.get(k))).playable_orientation;l===1&&(s="portrait"),l===2&&(s="landscape")}catch{}return{made:n.map(l=>l.id),madeFor:n.some(l=>l.id==="playspell")?["PlaySpell"]:i?["Luna Playground, for "+(G[a]?.label??(a||"an unnamed network"))]:n.filter(l=>l.id!=="open").map(l=>l.label),luna:i,offline:/collector\.lunalabs\.io|lunalabs\.io\/api/.test(t)?["lunalabs.io"]:[],playspell:n.some(l=>l.id==="playspell"),calls:n.filter(l=>l.call).map(l=>l.call),ios:r&&JSON.parse(r[1])||o,android:r&&JSON.parse(r[2])||d,title:(/<title>([^<]*)<\/title>/i.exec(e.html)?.[1]??"").trim()||e.stem,orientation:s,ends:/\bgameEnd\s*\(|postMessage\(\s*["']complete["']|\bGameEnded\s*\(|__gameEnd/.test(t)||n.some(l=>l.id==="playspell"),readies:/\bgameReady\s*\(/.test(t)}}function _e(e){let t=e.html;for(let[n,i]of e.files)/\.(m?js|css|json|html?)$/i.test(n)&&n!==e.entry&&(t+=`
`+D(i));return t}var Be={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",avif:"image/avif",svg:"image/svg+xml",ico:"image/x-icon",mp3:"audio/mpeg",wav:"audio/wav",ogg:"audio/ogg",oga:"audio/ogg",m4a:"audio/mp4",aac:"audio/aac",mp4:"video/mp4",webm:"video/webm",m4v:"video/mp4",js:"text/javascript",mjs:"text/javascript",css:"text/css",json:"application/json",html:"text/html",htm:"text/html",txt:"text/plain",xml:"application/xml",atlas:"text/plain",fnt:"text/plain",plist:"application/xml",csv:"text/csv",glsl:"text/plain",vert:"text/plain",frag:"text/plain",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",wasm:"application/wasm",glb:"model/gltf-binary",gltf:"model/gltf+json",bin:"application/octet-stream",ktx:"image/ktx",ktx2:"image/ktx2",basis:"application/octet-stream"},Ae=e=>Be[(/\.([a-z0-9]+)$/i.exec(e)?.[1]??"").toLowerCase()]??"application/octet-stream";function xe(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode.apply(null,e.subarray(n,n+32768));return btoa(t)}var me=(e,t)=>`data:${Ae(e)};base64,${xe(t)}`,ee=e=>e.slice(0,e.lastIndexOf("/")+1);function qe(e){let t=[];for(let n of e.split("/"))n===".."?t.pop():n&&n!=="."&&t.push(n);return t.join("/")}function Ze(e){let t=new Map([...e.keys()].map(n=>[n.toLowerCase(),n]));return(n,i)=>{if(n=String(n??"").trim(),!n||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(n))return null;let a=n.split(/[?#]/)[0];try{a=decodeURIComponent(a)}catch{}return a=qe(a.startsWith("/")?a:i+a),e.has(a)?a:t.get(a.toLowerCase())??null}}var ne=e=>{let t=[];for(let n of String(e).matchAll(/([^\s=\/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+)))?/g))t.push({name:n[1].toLowerCase(),raw:n[0],value:n[2]??n[3]??n[4]??""});return t},Je=/(^|\/)(mraid|dapi)\.js$|exitapi\.js$|playable-sdk\.js$|\/mintegral[^/]*\.js$|playturbo|mindworks-creative/i,te=e=>e.replace(/(?:window\.)?(?:parent|top)\.postMessage\(\s*(["'])download\1\s*,\s*(["'])\*\2\s*\)/g,"window.__cta()").replace(/(?:window\.)?(?:parent|top)\.postMessage\(\s*(["'])complete\1\s*,\s*(["'])\*\2\s*\)/g,"window.__gameEnd()"),ie="<!--ps:before-game-->",Ye=e=>e.replace(/<\/script/gi,"<\\/script").replace(/<!--/g,"<\\!--");function Xe(e){let t=ke(e),n=e.files,i=Ze(n),a=ee(e.entry),o=[],d=[],r=new Set([e.entry]),u=new Set,s=new Set,k=new Set,l=new Set,h=(p,y,_=new Set)=>p.replace(/@import\s+(?:url\(\s*)?(["']?)([^"')\s;]+)\1\s*\)?\s*;/gi,(g,m,w)=>{let v=i(w,y);return!v||_.has(v)?g:(r.add(v),_.add(v),h(D(n.get(v)),ee(v),_))}).replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/gi,(g,m,w)=>{let v=i(w,y);return v?(r.add(v),u.add(v),`url(${me(v,n.get(v))})`):(/^(https?:)?\/\//i.test(w.trim())&&s.add(w.trim()),g)}),c=e.html,b;do b="psScript"+Math.random().toString(36).slice(2,10);while(c.includes(b));let f=p=>b+p+b,$=[],T=[],O=!1;if(c=c.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,(p,y,_)=>{let g=ne(y),m=g.find(L=>L.name==="src"),w=g.find(L=>L.name==="type")?.value.toLowerCase()??"",v=g.filter(L=>!["src","integrity","crossorigin","async","defer","charset","nonce"].includes(L.name)).map(L=>" "+L.raw).join(""),S;if(m){let L=m.value;if(Je.test(L.split(/[?#]/)[0]))o.push(`Took out ${L.split("/").pop()}: each network's file gets its own`),S="";else{let E=i(L,a);if(E){r.add(E);let j=D(n.get(E));w==="module"&&/(?:^|[;\s}])import\s*(?:[\w*{$][^'"]*?from\s*)?["']\.{0,2}\/|\bimport\(\s*["']\.{0,2}\//.test(j)&&l.add(E),S=`<script${v}>${Ye(te(j))}<\/script>`,(g.some(J=>J.name==="defer")||w==="module")&&(T.push(S),S="")}else/^(https?:)?\/\//i.test(L)?s.add(L):k.add(L),S=p}}else if(/^\s*\(function\(\)\{\s*var IOS = /.test(_)&&/__playspellPaused/.test(_))S="";else{if(w&&!/javascript|module|^text\/babel$/.test(w))return S=p,$.push(S),f($.length-1);S=`<script${y}>${te(_)}<\/script>`}return S&&!O&&(S=ie+S,O=!0),$.push(S),f($.length-1)}),c=c.replace(/<link\b([^>]*)>/gi,(p,y)=>{let _=ne(y),g=_.find(v=>v.name==="rel")?.value.toLowerCase()??"",m=_.find(v=>v.name==="href")?.value??"",w=i(m,a);if(/stylesheet/.test(g)){if(!w)return/^(https?:)?\/\//i.test(m)?s.add(m):m&&k.add(m),p;r.add(w);let v=_.find(S=>S.name==="media");return`<style${v?" "+v.raw:""}>${h(D(n.get(w)),ee(w)).replace(/<\/style/gi,"<\\/style")}</style>`}return w&&/icon|preload|prefetch|modulepreload|manifest/.test(g)||/^(https?:)?\/\//i.test(m)&&/preconnect|dns-prefetch/.test(g)?"":(/^(https?:)?\/\//i.test(m)&&s.add(m),p)}),c=c.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi,(p,y,_,g)=>y+h(_,a)+g),c=c.replace(/(\sstyle\s*=\s*)("([^"]*)"|'([^']*)')/gi,(p,y,_,g,m)=>{let w=g??m,v=h(w,a);return v===w?p:y+(g!==void 0?`"${v}"`:`'${v}'`)}),c=c.replace(/<([a-zA-Z][\w-]*)\b([^>]*)>/g,(p,y,_)=>{if(!/\s(?:src|href|poster|data-src|xlink:href)\s*=/i.test(_))return p;let g=y.toLowerCase()==="a";return"<"+y+_.replace(/(\s(?:src|href|poster|data-src|xlink:href)\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s>"']+))/gi,(m,w,v,S,L)=>{let E=v??S??L,j=i(E,a);return j?g||/\.html?$/i.test(j)?m:(r.add(j),u.add(j),w+`"${me(j,n.get(j))}"`):(!g&&/^(https?:)?\/\//i.test(E)&&s.add(E),m)})+">"}),c=c.replace(/<meta\s+name=["']ad\.(?:orientation|size)["'][^>]*>\s*/gi,"").replace(/<meta\s+charset\s*=\s*["']?[^"'>\s]*["']?\s*\/?>\s*/gi,"").replace(/<meta\s+http-equiv=["']content-type["'][^>]*>\s*/gi,"").replace(/^\uFEFF?\s*(<!--[\s\S]*?-->\s*)*<!doctype[^>]*>\s*/i,""),c=c.replace(new RegExp(b+"(\\d+)"+b,"g"),(p,y)=>$[y]),T.length&&!O&&(T[0]=ie+T[0],O=!0),T.length){let p=c.search(/<\/body>/i);c=p<0?c+T.join(`
`):c.slice(0,p)+T.join(`
`)+`
`+c.slice(p)}/<head[\s>]/i.test(c)||(c=/<html[^>]*>/i.test(c)?c.replace(/<html[^>]*>/i,p=>p+"<head></head>"):"<head></head>"+c),/<html[\s>]/i.test(c)||(c="<html>"+c+"</html>"),c=`<!DOCTYPE html>
`+c;let N=c.replace(/data:[^;,"')\s]+;base64,[A-Za-z0-9+/=]+/g,""),z={},Z=0,H=[];for(let[p,y]of n){if(r.has(p)&&!u.has(p))continue;if(/\.(map|md|psd|ts|scss|less)$/i.test(p)||/(^|\/)(readme|license|changelog)[^/]*$/i.test(p)){H.push(p);continue}if(/(^|\/)config\.json$/i.test(p)&&/playable_orientation/.test(D(y)))continue;if(/\.html?$/i.test(p)&&p!==e.entry){H.push(p);continue}let _=p.split("/").pop();if(u.has(p)&&!N.includes(_))continue;let g=p.startsWith(a)?p.slice(a.length):p;z[g]=[Ae(p),xe(/\.m?js$/i.test(p)?q.encode(te(D(y))):y)],Z+=y.length}let V=Object.keys(z).length;e.kind==="zip"&&o.push(`${n.size} files in the ZIP; ${r.size} went into the page${V?`, and ${V} more the game loads by itself are packed in with it`:""}`),t.offline.length&&o.push(`${t.luna?"Luna's analytics":"Its analytics"} (${t.offline.join(", ")}) get their answers inside each file, as ad networks block calls to the internet. These files report nothing to ${t.luna?"Luna's":"that"} dashboard`),H.length&&o.push("Left out, as no game needs them: "+H.slice(0,6).join(", ")+(H.length>6?` and ${H.length-6} more`:""));for(let p of s)d.push(`Loads ${p} from the internet. Ad networks block that: put the file in the ZIP and link to it there`);for(let p of l)d.push(`${p} imports other code files (JavaScript modules), which a one-file ad can't do. Build the game into one script, without code splitting, and drop it again`);for(let p of k)d.push(`The page asks for ${p}, which isn't in the ${e.kind==="zip"?"ZIP":"upload. Drop a ZIP of the page with its files instead"}`);return!t.calls.length&&!t.playspell&&d.push("No install button found: the game calls none of the networks' store APIs (mraid.open, ExitApi.exit, FbPlayableAd.onCTAClick, window.open\u2026), so no network can open the store from it"),{page:c,vfs:V?z:null,vfsBytes:Z,usesXhr:/XMLHttpRequest/.test(_e(e)),info:t,notes:o,problems:d,stem:e.stem,source:e}}function Ke(e){let t=[];for(let n of e.matchAll(/<([a-zA-Z][\w-]*)\b([^>]*)>/g))if(n[1].toLowerCase()!=="a")for(let i of ne(n[2]))["src","href","poster","data-src"].includes(i.name)&&/^(https?:)?\/\//i.test(i.value)&&t.push(i.value);return t}var Qe=e=>`(function(){
  var el = document.getElementById("ps-files"); if (!el) return;
  var F = JSON.parse(el.textContent), keys = Object.keys(F), made = {};
  el.parentNode.removeChild(el);
  function bytes(k){ var b = atob(F[k][1]), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function url(k){ return made[k] || (made[k] = URL.createObjectURL(new Blob([bytes(k)], { type: F[k][0] }))); }
  var here = String(document.URL).split(/[?#]/)[0]; here = here.slice(0, here.lastIndexOf("/") + 1);
  function norm(p){ var o = []; p.split("/").forEach(function(s){ if (s === "..") o.pop(); else if (s && s !== ".") o.push(s); }); return o.join("/"); }
  function find(u){
    if (u && typeof u === "object") u = u.url || u.href || String(u);
    if (typeof u !== "string" || /^(data|blob):/i.test(u)) return null;
    var p = u.split(/[?#]/)[0];
    if (here && p.indexOf(here) === 0) p = p.slice(here.length);
    p = p.replace(/^[a-z][a-z0-9+.-]*:\\/\\/[^\\/]*/i, "").replace(/^\\/\\/[^\\/]*/, "");
    try { p = decodeURIComponent(p); } catch(e){}
    p = norm(p);
    if (F.hasOwnProperty(p)) return p;
    var best = null;
    for (var i = 0; i < keys.length; i++) { var k = keys[i]; if (p.length > k.length && p.slice(-k.length - 1) === "/" + k && (!best || k.length > best.length)) best = k; }
    return best;
  }
  window.__psFile = function(u){ var k = find(u); return k ? url(k) : null; };
  if (window.fetch) { var f = window.fetch; window.fetch = function(input){ var k = find(input); if (k) return Promise.resolve(new Response(new Blob([bytes(k)], { type: F[k][0] }), { status: 200, headers: { "Content-Type": F[k][0] } })); return f.apply(this, arguments); }; }
  ${e?"var X = window.XMLHttpRequest; if (X) { var open = X.prototype.open; X.prototype.open = function(m, u){ var k = find(u), a = Array.prototype.slice.call(arguments); if (k) a[1] = url(k); return open.apply(this, a); }; }":""}
  function hook(C, prop){ if (!C) return; var d = Object.getOwnPropertyDescriptor(C.prototype, prop); if (!d || !d.set) return;
    Object.defineProperty(C.prototype, prop, { configurable: true, enumerable: d.enumerable, get: d.get, set: function(v){ var k = find(String(v)); d.set.call(this, k ? url(k) : v); } }); }
  hook(window.HTMLImageElement, "src"); hook(window.HTMLMediaElement, "src"); hook(window.HTMLSourceElement, "src"); hook(window.HTMLScriptElement, "src"); hook(window.HTMLLinkElement, "href");
  var sa = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function(n, v){ if (/^(src|href|xlink:href)$/i.test(n)) { var k = find(String(v)); if (k) v = url(k); } return sa.call(this, n, v); };
  if (window.Audio) { var A = window.Audio, Au = function(s){ var a = new A(); if (s !== undefined) a.src = s; return a; }; Au.prototype = A.prototype; window.Audio = Au; }
  if (window.Worker) { var W = window.Worker, Wo = function(u, o){ var k = find(String(u)); return new W(k ? url(k) : u, o); }; Wo.prototype = W.prototype; window.Worker = Wo; }
})();`,et=e=>`(function(){
  var H = ${JSON.stringify(e)};
  function ours(u){ try { var h = new URL(String(u && u.url || u), document.URL).hostname; return H.some(function(x){ return h === x || h.slice(-x.length - 1) === "." + x; }); } catch(e){ return false; } }
  if (window.fetch) { var f = window.fetch; window.fetch = function(input){ if (ours(input)) return Promise.resolve(new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } })); return f.apply(this, arguments); }; }
  if (navigator.sendBeacon) { var b = navigator.sendBeacon; navigator.sendBeacon = function(u){ return ours(u) ? true : b.apply(navigator, arguments); }; }
})();`,tt=`(function(){
  if (window.PlaySpell && window.PlaySpell.setPaused) return;
  // a page that shows its own loading screen first (the share page) says so before the game starts
  var held = !!window.__playspellPaused, muted = false, frames = 0, seq = 0, parked = {}, live = {};
  var raf = window.requestAnimationFrame && window.requestAnimationFrame.bind(window), caf = window.cancelAnimationFrame && window.cancelAnimationFrame.bind(window);
  function run(id, cb){ live[id] = raf(function(t){ delete live[id]; if (held) { parked[id] = cb; return; } frames++; cb(t); }); }
  if (raf) {
    window.requestAnimationFrame = window.webkitRequestAnimationFrame = function(cb){ var id = ++seq; if (held) parked[id] = cb; else run(id, cb); return id; };
    window.cancelAnimationFrame = window.webkitCancelAnimationFrame = function(id){ delete parked[id]; if (live[id] !== undefined) { caf(live[id]); delete live[id]; } };
  }
  function quiet(){ return held || muted; }
  var contexts = [], media = [];
  ["AudioContext", "webkitAudioContext"].forEach(function(n){
    var A = window[n]; if (!A || A.__ps) return;
    var W = function(o){ var c = arguments.length ? new A(o) : new A(); keep(c); return c; };
    W.prototype = A.prototype; W.__ps = true; try { Object.setPrototypeOf(W, A); } catch(e){}
    window[n] = W;
  });
  function keep(c){
    contexts.push(c);
    var resume = c.resume, suspend = c.suspend;
    c.resume = function(){ if (quiet()) { c.__psWant = true; return Promise.resolve(); } return resume.apply(c, arguments); };
    c.suspend = function(){ c.__psWant = false; return suspend.apply(c, arguments); };
    c.__psResume = function(){ try { var p = resume.call(c); if (p && p.catch) p.catch(function(){}); } catch(e){} };
    c.__psSuspend = function(){ try { var p = suspend.call(c); if (p && p.catch) p.catch(function(){}); } catch(e){} };
    if (quiet()) { c.__psWant = true; c.__psSuspend(); }
  }
  var M = window.HTMLMediaElement, play = M && M.prototype.play;
  if (play) M.prototype.play = function(){ if (media.indexOf(this) < 0) media.push(this); if (quiet()) { this.__psWant = true; return Promise.resolve(); } return play.apply(this, arguments); };
  function sound(){
    var q = quiet();
    contexts.forEach(function(c){
      if (q) { if (c.state === "running") { c.__psWant = true; c.__psSuspend(); } }
      else if (c.__psWant) { c.__psWant = false; c.__psResume(); }
    });
    media.forEach(function(m){
      try {
        if (q) { if (!m.paused) { m.__psWant = true; m.pause(); } }
        else if (m.__psWant) { m.__psWant = false; var p = play.call(m); if (p && p.catch) p.catch(function(){}); }
      } catch(e){}
    });
  }
  window.PlaySpell = window.PlaySpell || {};
  window.PlaySpell.setPaused = function(p){
    p = !!p; if (p === held) return; held = p;
    if (!held) { var ids = Object.keys(parked), was = parked; parked = {}; ids.forEach(function(id){ run(id, was[id]); }); }
    sound();
  };
  window.PlaySpell.setMuted = function(m){ muted = !!m; sound(); };
  window.__psGame = function(){ return { held: held, muted: muted, frames: frames }; };
})();`,nt=(e,t)=>{let n="";return e==="mintegral"?(n+=`var names = ["install", "gameEnd", "gameReady"], mine = {};
  window.__psKeep = function(){ names.forEach(function(k){ if (!mine[k] && typeof window[k] === "function") mine[k] = window[k]; }); };
  window.__psKeep();
  addEventListener("load", function(){
    names.forEach(function(k){ if (typeof mine[k] === "function" && window[k] !== mine[k]) window[k] = mine[k]; });
    ${t.ends?"":'if (typeof window.install === "function") { var i = window.install; window.install = function(){ try { window.__gameEnd(); } catch(e){} return i.apply(this, arguments); }; }'}
  });
  `,t.ends||(n+="var cta = window.__cta; window.__cta = function(u){ try { window.__gameEnd(); } catch(e){} return cta(u); };"),t.readies||(n+='addEventListener("load", function(){ setTimeout(function(){ if (window.__playspellReady) window.__playspellReady(); }, 0); });'),n+=`addEventListener("load", function(){
    var start = window.gameStart, close = window.gameClose;
    window.gameStart = function(){ window.__playspellPause(false); if (typeof start === "function") return start.apply(this, arguments); };
    window.gameClose = function(){ window.__playspellPause(true); if (typeof close === "function") return close.apply(this, arguments); };
  });`):t.made.includes("mintegral")&&(n+=`if (typeof window.gameReady !== "function") window.gameReady = function(){};
  if (typeof window.gameEnd !== "function") window.gameEnd = function(){ window.__gameEnd(); };
  addEventListener("load", function(){ setTimeout(function(){ if (typeof window.gameStart === "function") try { window.gameStart(); } catch(e){} }, 0); });`),t.luna&&(n+=`
  addEventListener("luna:ended", function(){ try { window.__gameEnd(); } catch(e){} });`),e==="preview"&&(n+=`
  addEventListener("load", function(){ setTimeout(function(){ if (window.__playspellReady) try { window.__playspellReady(); } catch(e){} }, 0); });`),n?`<script>
(function(){
  ${n}
})();
<\/script>`:""},it={label:"Preview",pkg:"html",tags:()=>"",bridge:ue};function Se(e,t,n={}){let i=t==="preview"?it:G[t];if(!i)throw new Error("No network called "+t);let a={title:n.title||e.info.title,ios:n.ios??e.info.ios,android:n.android??e.info.android,orientation:n.orientation||e.info.orientation,analytics:"off"},o=!e.info.playspell,d=!!e.vfs&&e.usesXhr,r=e.page,u="width=device-width,initial-scale=1";r=r.replace(/<meta\s+name=["']viewport["']\s+content=["']([^"']*)["'][^>]*>\s*/i,(f,$)=>(u=$,""));let s=u.split(/[,;]/).map(f=>f.trim()).filter(Boolean).filter(f=>!/^(user-scalable|maximum-scale|minimum-scale)\s*=/i.test(f));s.some(f=>/^width\s*=/i.test(f))||s.unshift("width=device-width"),s.some(f=>/^initial-scale\s*=/i.test(f))||s.push("initial-scale=1"),s.push("maximum-scale=1","user-scalable=no");let k=`<meta charset="utf-8">
<meta name="viewport" content="${s.join(",").replace(/"/g,"")}">
`+(i.tags(a)?i.tags(a)+`
`:"")+(e.info.offline.length?`<script>${et(e.info.offline)}<\/script>
`:"")+(e.vfs?`<script type="application/json" id="ps-files">${JSON.stringify(e.vfs).replace(/</g,"\\u003c")}<\/script>
<script>${Qe(d)}<\/script>
`:"")+(o?`<script>${tt}<\/script>
`:"")+i.bridge(a,{})+`
`+(o?nt(t,e.info):""),l=r.replace(/<head\b[^>]*>/i,f=>f+`
`+k).replace(ie,o&&t==="mintegral"?"<script>window.__psKeep && window.__psKeep();<\/script>":""),h=i.bodyTags?.(a)??"";h&&(l=/<body\b[^>]*>/i.test(l)?l.replace(/<body\b[^>]*>/i,f=>f+`
`+h):l.replace(/<\/head>/i,f=>f+`
<body>
`+h));let c=`${n.stem||e.stem}_${t}`;if(i.pkg==="zip"){let f=i.entry?i.entry(c):"index.html";return{network:t,label:i.label,pkg:"zip",name:c+".zip",entry:f,html:l,files:[{path:f,text:l},...i.extraFiles?i.extraFiles(a):[]],cfg:a,tags:i.tags(a)+h}}let b=i.file?i.file(c):c+".html";return{network:t,label:i.label,pkg:"html",name:b,entry:b,html:l,files:[{path:b,text:l}],cfg:a,tags:i.tags(a)+h}}async function at(e){return{name:e.name,bytes:e.pkg==="zip"?await ye(e.files):q.encode(e.html)}}function ot(e,t,n){let i=G[e.network],a=[],o=[],d=e.network==="facebook"?2*W:i.limit||5*W;n>d?a.push(`${(n/W).toFixed(2)} MB is over ${i.label}'s ${d/W} MB limit`):i.warnAt&&n>i.warnAt&&o.push(`${(n/W).toFixed(2)} MB; ${i.label} recommends under ${i.warnAt/W} MB`),i.notice&&o.push(i.notice.text);let r=e.html.replace(/<script id="playspell-payload"[\s\S]*?<\/script>/,"").replace(/<script type="application\/json" id="ps-files">[\s\S]*?<\/script>/,"");for(let h of new Set(Ke(r)))!e.tags.includes(h)&&!t.problems.some(c=>c.includes(h))&&a.push(`Loads ${h} from the internet; ${i.label} only takes files that hold everything`);let u=oe[e.network],s=r+(e.files.find(h=>h.path==="config.json")?.text??""),k=r.search(/<\/head>/i);for(let h of u.has||[])s.includes(h)||a.push("Missing "+h);u.noMraid&&/<script\b[^>]*\bsrc\s*=\s*["'][^"']*mraid\.js/i.test(r)&&a.push(`Must not load mraid.js: ${i.label} has no MRAID`);for(let h of u.head||[])(r.indexOf(h)<0||r.indexOf(h)>k)&&a.push(h+" has to be in <head>");for(let h of u.body||[])r.indexOf(h)<k&&a.push(h+" has to be in <body>");if(/^<!DOCTYPE html>/.test(e.html)||a.push("No <!DOCTYPE html>"),/<meta charset="utf-8">/i.test(e.html.slice(0,1024))||a.push("No UTF-8 charset at the top"),/<meta name="viewport" content="[^"]*user-scalable=no/.test(e.html.slice(0,2048))||a.push("The page can be zoomed: Mintegral turns that down"),e.network==="mintegral"&&!/^[A-Za-z0-9_]+\.zip$/.test(e.name)&&a.push("Mintegral's names may only use letters, numbers and underscores"),e.pkg==="zip"){let h=e.network==="mintegral"?[e.entry]:["index.html",...["tiktok","snapchat"].includes(e.network)?["config.json"]:[]],c=e.files.map(f=>f.path);h.slice().sort().join()!==c.slice().sort().join()&&a.push(`The ZIP should hold ${h.join(", ")}; it holds ${c.join(", ")}`);let b=e.files.find(f=>f.path==="config.json");if(b)try{JSON.parse(b.text)}catch{a.push("config.json isn't valid JSON")}}return e.network==="moloco"&&/XMLHttpRequest/.test(r)&&a.push("The game's code has XMLHttpRequest in it, and Moloco rejects files that do"),/(?:^|[^.\w$])(?:window\.|top\.|self\.|parent\.)?location(?:\.href)?\s*=(?!=)|\blocation\.(?:assign|replace)\s*\(/.test(r)&&o.push("The game's code can send the page somewhere by itself (location = \u2026): networks reject a store that opens without a tap"),(["unity","adcolony"].includes(e.network)||e.network==="applovin"&&!t.info.made.includes("mraid")&&!t.info.made.includes("open"))&&!e.cfg.ios&&!e.cfg.android&&a.push(`Add the store links: ${i.label} opens the store from them`),!t.info.ends&&e.network==="mintegral"&&o.push(t.info.luna?"gameEnd goes out when the game calls Luna's LifeCycle.GameEnded, or else when the player taps install. Play it to the end in Mintegral's test tool":"The game never says when it ends, so gameEnd goes out when the player taps install. Play it to the end in Mintegral's test tool"),!t.info.ends&&e.network==="vungle"&&o.push(t.info.luna?"'complete' goes out when the game calls Luna's LifeCycle.GameEnded; check the game calls it":"The game never says when it ends; Liftoff likes a 'complete' message at the end"),{problems:[...new Set([...t.problems,...a])],warnings:[...new Set(o)]}}var oe={applovin:{kind:"mraid",cta:"mraid.open",has:['<script src="mraid.js"><\/script>']},unity:{kind:"mraid",cta:"mraid.open",noMraid:!0},adcolony:{kind:"mraid",cta:"mraid.open",has:['<script src="mraid.js"><\/script>']},ironsource:{kind:"dapi",cta:"dapi.openStoreUrl",noMraid:!0},facebook:{kind:"plain",api:"FbPlayableAd.onCTAClick",noMraid:!0},moloco:{kind:"plain",api:"FbPlayableAd.onCTAClick",noMraid:!0},google:{kind:"plain",api:"ExitApi.exit",noMraid:!0,has:['<meta name="ad.orientation"','<script src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"><\/script>'],head:["exitapi.js"]},tiktok:{kind:"plain",api:"openAppStore",noMraid:!0,has:['"playable_orientation"',"playable-sdk.js"],body:["playable-sdk.js"]},snapchat:{kind:"plain",api:"ScPlayableAd.onCTAClick",noMraid:!0,has:['"playable_orientation"']},mintegral:{kind:"mintegral",cta:"install",end:"gameEnd",noMraid:!0},vungle:{kind:"vungle",cta:"download",end:"complete",noMraid:!0,has:["parent.postMessage('download','*')","parent.postMessage('complete','*')"]}};function rt(e,t){let n=oe[t],i=`<script>(function(){
  function post(t, x){ parent.postMessage({ psCheck: true, type: t, text: x === undefined ? "" : String(x) }, "*"); }
  var L = {}, ready = false, viewable = false, kind = "${n.kind}";
  function fire(e, v){ (L[e] || []).slice().forEach(function(f){ try { f(v); } catch(x){ post("error", x && x.message); } }); }
  var on = function(e, f){ (L[e] = L[e] || []).push(f); }, off = function(e, f){ L[e] = (L[e] || []).filter(function(g){ return g !== f; }); };
  var size = function(){ return { width: innerWidth, height: innerHeight }; };
  addEventListener("securitypolicyviolation", function(e){ post("outside", e.blockedURI + " (" + e.violatedDirective + ")"); });
  addEventListener("error", function(e){ post("error", e.message || (e.target && e.target.src ? "couldn't load " + e.target.src.slice(0, 80) : "")); }, true);
  addEventListener("unhandledrejection", function(e){ post("error", e.reason && e.reason.message || e.reason); });
  if (kind === "mraid") window.mraid = { getVersion: function(){ return "3.0"; }, getState: function(){ return ready ? "default" : "loading"; }, getPlacementType: function(){ return "interstitial"; },
    isViewable: function(){ return viewable; }, supports: function(){ return false; }, addEventListener: on, removeEventListener: off, open: function(u){ post("cta", "mraid.open"); post("url", u); },
    close: function(){}, useCustomClose: function(){}, expand: function(){}, getScreenSize: size, getMaxSize: size, getCurrentPosition: function(){ return { x: 0, y: 0, width: innerWidth, height: innerHeight }; },
    getDefaultPosition: function(){ return { x: 0, y: 0, width: innerWidth, height: innerHeight }; }, setOrientationProperties: function(){}, getOrientationProperties: function(){ return { allowOrientationChange: true, forceOrientation: "none" }; },
    getAudioVolume: function(){ return 1; } };
  if (kind === "dapi") window.dapi = { isReady: function(){ return ready; }, isViewable: function(){ return viewable; }, getAudioVolume: function(){ return 1; }, addEventListener: on, removeEventListener: off,
    openStoreUrl: function(){ post("cta", "dapi.openStoreUrl"); }, getScreenSize: size };
  if (kind === "mintegral") { window.gameReady = function(){ post("gameReady"); }; window.gameEnd = function(){ post("end", "gameEnd"); }; window.install = function(){ post("cta", "install"); }; }
  ${n.api?`(function(){ var p = ${JSON.stringify(n.api)}.split("."), o = window; p.slice(0, -1).forEach(function(k){ o = o[k] = o[k] || {}; }); o[p[p.length - 1]] = function(){ post("cta", ${JSON.stringify(n.api)}); }; })();`:""}
  // the picture stays readable after it's shown, so the check can see it isn't blank
  var gc = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function(t, o){ if (/webgl/.test(t)) { o = o || {}; o.preserveDrawingBuffer = true; } return gc.call(this, t, o); };
  function state(){
    var g = window.__playspell, f = window.__psGame && window.__psGame();
    return g ? { booted: g.ready !== false, paused: !!g.world.paused, frames: g.Time.frameCount, canvas: !!document.querySelector("canvas"), hidden: document.hidden, own: true }
      : { booted: document.readyState === "complete", paused: !!(f && f.held), frames: f ? f.frames : 0, canvas: !!document.querySelector("canvas"), hidden: document.hidden };
  }
  function colours(){
    var g = window.__playspell, list = Array.prototype.slice.call(document.querySelectorAll("canvas")).filter(function(c){ return c.width * c.height > 0; });
    var c = list.sort(function(a, b){ return b.width * b.height - a.width * a.height; })[0];
    if (!c) return -1;
    if (g) g.step(1);
    var seen = {}, px = new Uint8Array(4), gl = c.__psGl || null, x2 = null;
    try { gl = c.getContext("webgl2") || c.getContext("webgl"); } catch(e){}
    if (!gl) try { x2 = c.getContext("2d"); } catch(e){}
    for (var y = 1; y < 10; y++) for (var x = 1; x < 10; x++) {
      var X = Math.floor(c.width * x / 10), Y = Math.floor(c.height * y / 10);
      if (gl) gl.readPixels(X, Y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); else if (x2) px = x2.getImageData(X, Y, 1, 1).data; else return -2;
      seen[px[0] + "," + px[1] + "," + px[2]] = 1;
    }
    return Object.keys(seen).length;
  }
  addEventListener("message", function(e){
    var m = e.data; if (!m || !m.cmd) return;
    try {
      if (m.cmd === "ready") { ready = true; fire("ready"); }
      if (m.cmd === "show" || m.cmd === "hide") { viewable = m.cmd === "show"; fire("viewableChange", kind === "dapi" ? { isViewable: viewable } : viewable);
        if (kind === "vungle") window.postMessage(viewable ? "ad-event-resume" : "ad-event-pause", "*");
        if (kind === "mintegral") (viewable ? window.gameStart : window.gameClose)(); }
      if (m.cmd === "call") (0, eval)(m.code);
      if (m.cmd === "end") window.__gameEnd();
      if (m.cmd === "state") setTimeout(function(){ post("state", JSON.stringify(state())); }, 50);
      if (m.cmd === "colours") post("colours", colours());
      if (m.cmd === "hooks") post("hooks", typeof window.gameStart + " " + typeof window.gameClose);
    } catch(x){ post("error", x && x.message); }
  });
  (function poll(){ var s = state(); if (s.booted) post("booted"); else setTimeout(poll, 50); })();
})();<\/script>`;return e.replace(/<script src="(https?:\/\/[^"]+|mraid\.js)"><\/script>/g,"<!-- $1 comes from the ad -->").replace(/<head\b[^>]*>/i,a=>a+i)}function st(e){let t=JSON.stringify(e.info.android||e.info.ios||"https://example.com/store"),n=e.info.playspell?["__cta()"]:e.info.calls.map(i=>i.replace("URL",t));return n.length?[...new Set(n)]:["__cta()"]}function lt(e,t,n={}){let i=s=>q.encode(s),a=[],o=[];for(let{out:s,file:k,result:l}of t){let h="networks/"+s.network+"/",c=G[s.network],b={network:s.network,label:s.label,file:h+s.name,size:k.bytes.length,limit:s.network==="facebook"?2*W:c.limit||5*W,issues:[...(l?.problems??[]).map(f=>({level:"error",text:f})),...(l?.warnings??[]).map(f=>({level:"warning",text:f}))],notes:c.notes||[]};if(a.push({path:b.file,bytes:k.bytes}),s.pkg==="zip"){b.source=h+"source/"+s.entry,b.zip={entry:s.entry,extra:s.files.slice(1).map(f=>h+"source/"+f.path)},a.push({path:b.source,bytes:i(s.html)});for(let f of s.files.slice(1))a.push({path:h+"source/"+f.path,bytes:i(f.text)})}o.push(b)}let d=t[0]?.out.cfg??{title:n.title||e.info.title,ios:n.ios??e.info.ios,android:n.android??e.info.android,orientation:n.orientation||e.info.orientation},r={from:e.source.name,madeFor:e.info.madeFor},u=s=>i(JSON.stringify(s,null,1));return a.push({path:"release/index.html",bytes:i(Se(e,"preview",n).html)},{path:"networks/report.json",bytes:u({built:new Date().toISOString(),converted:r,settings:{title:d.title,ios:d.ios,android:d.android,orientation:d.orientation,languages:[]},builds:o})},{path:"networks/fields.json",bytes:u(e.source.fields??[])},{path:"build.json",bytes:u({built:new Date().toISOString(),converted:r})},{path:"PlaySpellVariations.json",bytes:u({store:{ios:d.ios||"",android:d.android||""},variations:[]})}),a}return Me(ct);})();
