/* ─────────────────────────────────────────────────────────────
   Simple access gate (DETERRENT ONLY — not real security).
   Anyone technical can bypass this by reading the page source.
   Use it to keep casual visitors out, not to protect secrets.

   ► To change the password, edit the line below.
───────────────────────────────────────────────────────────── */
var SITE_PASSWORD = "tim2026";
/* ───────────────────────────────────────────────────────────── */

(function () {
  var KEY = "site-unlocked";
  try { if (sessionStorage.getItem(KEY) === "yes") return; } catch (e) {}

  var CSS = [
    "#__gate{position:fixed;inset:0;z-index:2147483647;background:rgb(247,246,243);display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;font-family:Figtree,Geist,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:rgb(17,17,17);-webkit-font-smoothing:antialiased;}",
    "#__gate *{box-sizing:border-box;}",
    "#__gate .g-card{width:100%;max-width:420px;background:#fff;border-radius:28px;padding:40px 36px 32px;box-shadow:0 0 0 1px rgba(0,0,0,0.05),0 30px 60px -30px rgba(30,30,60,0.25);animation:gRise .7s cubic-bezier(.16,1,.3,1) both;}",
    "#__gate .g-brand{display:flex;align-items:center;gap:10px;font-weight:600;font-size:18px;letter-spacing:-0.01em;margin-bottom:36px;}",
    "#__gate h1{margin:0 0 10px;font-weight:500;font-size:34px;line-height:1.08;letter-spacing:-0.02em;}",
    "#__gate p{margin:0 0 28px;font-size:17px;line-height:1.55;color:rgb(81,79,86);}",
    "#__gate label{display:block;font-weight:500;font-size:14px;margin-bottom:8px;}",
    "#__gate input{width:100%;height:52px;padding:0 18px;border-radius:14px;border:1px solid rgba(17,17,17,0.14);background:rgb(255,255,255);font-family:inherit;font-size:16px;color:rgb(17,17,17);outline:none;transition:border-color .2s ease,box-shadow .2s ease;}",
    "#__gate input:focus{border-color:rgb(97,85,245);box-shadow:0 0 0 4px rgba(97,85,245,0.14);}",
    "#__gate input[aria-invalid=true]{border-color:rgb(210,51,51);box-shadow:0 0 0 4px rgba(210,51,51,0.1);}",
    "#__gate .g-err{height:22px;margin:8px 0 10px;font-size:14px;color:rgb(190,40,40);opacity:0;transition:opacity .2s ease;}",
    "#__gate .g-err[data-on]{opacity:1;}",
    "#__gate button{width:100%;height:52px;display:inline-flex;align-items:center;justify-content:center;gap:10px;border:0;border-radius:999px;background:rgb(17,17,17);color:#fff;font-family:inherit;font-weight:500;font-size:17px;cursor:pointer;transition:background .25s ease,transform .15s ease;}",
    "#__gate button:hover{background:rgb(97,85,245);}",
    "#__gate button:active{transform:translateY(1px);}",
    "#__gate button:focus-visible{outline:2px solid rgb(97,85,245);outline-offset:3px;}",
    "#__gate .g-foot{margin-top:24px;padding-top:20px;border-top:1px solid rgba(17,17,17,0.08);font-size:15px;color:rgb(105,102,111);}",
    "#__gate .g-foot a{color:rgb(17,17,17);font-weight:500;text-decoration:none;border-bottom:1.5px solid currentColor;padding-bottom:1px;transition:color .2s ease;}",
    "#__gate .g-foot a:hover{color:rgb(97,85,245);}",
    "#__gate .g-shake{animation:gShake .4s cubic-bezier(.36,.07,.19,.97);}",
    "@keyframes gRise{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:none;}}",
    "@keyframes gShake{20%,60%{transform:translateX(-6px);}40%,80%{transform:translateX(6px);}}",
    "@media (prefers-reduced-motion: reduce){#__gate .g-card,#__gate .g-shake{animation:none;}}",
    "@media (max-width:480px){#__gate .g-card{padding:32px 24px 24px;border-radius:24px;}#__gate h1{font-size:30px;}}"
  ].join("");

  var LOGO = '<svg width="28" height="27" viewBox="0 0 115 112" fill="none" aria-hidden="true" style="display:block"><path d="M115 102C115 107.523 110.523 112 105 112L10 112C4.47715 112 0 107.523 0 102L0 10C0 4.47716 4.47715 0 10 0L105 0C110.523 0 115 4.47715 115 10L115 102Z" fill="rgb(17,17,17)"/><circle cx="56.96" cy="55.96" r="30.96" stroke="white" stroke-width="2.88"/><path d="M56.9592 53.08L57.0038 86.021" stroke-width="2.88" stroke-linecap="square" stroke="white"/><path d="M39.6809 30.76V80.44" stroke-width="2.88" stroke-linecap="square" stroke="white"/><path d="M73.5208 30.04V79.72" stroke-width="2.88" stroke-linecap="square" stroke="white"/><path d="M39.6797 53.08H73.5197" stroke-width="2.88" stroke-linecap="square" stroke="white"/></svg>';
  var ARROW = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style="display:block"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function track(name) {
    var tries = 0;
    (function go() {
      if (window.goatcounter && window.goatcounter.count) { try { window.goatcounter.count({ path: name, title: name, event: true }); } catch (x) {} }
      else if (tries++ < 40) setTimeout(go, 250);
    })();
  }

  function build() {
    if (document.getElementById("__gate")) return;
    var head = document.head || document.documentElement;
    if (!document.querySelector('link[href*="family=Figtree"]')) {
      var f = document.createElement("link");
      f.rel = "stylesheet";
      f.href = "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&display=swap";
      head.appendChild(f);
    }
    var st = document.createElement("style");
    st.textContent = CSS;
    head.appendChild(st);

    var wrap = document.createElement("div");
    wrap.id = "__gate";
    wrap.innerHTML =
      '<form class="g-card" novalidate>' +
        '<div class="g-brand">' + LOGO + 'Tim He</div>' +
        '<h1>Welcome! Thanks for stopping by.</h1>' +
        '<p>My work sits behind a password to keep client details safe. Pop in the one I shared with you and have a look around.</p>' +
        '<label for="__gate-pw">Password</label>' +
        '<input id="__gate-pw" type="password" autocomplete="current-password">' +
        '<div class="g-err" role="alert" aria-live="polite">That password didn&rsquo;t match. Try again.</div>' +
        '<button type="submit">Enter ' + ARROW + '</button>' +
        '<div class="g-foot">Don&rsquo;t have it? <a href="https://www.linkedin.com/in/timtianlehe/" target="_blank" rel="noopener">Ask me on LinkedIn</a></div>' +
      '</form>';

    var form = wrap.querySelector("form"), input = wrap.querySelector("input"), err = wrap.querySelector(".g-err");

    input.addEventListener("input", function () {
      if (err.hasAttribute("data-on")) { err.removeAttribute("data-on"); input.removeAttribute("aria-invalid"); }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (input.value === SITE_PASSWORD) {
        try { sessionStorage.setItem(KEY, "yes"); } catch (x) {}
        track("gate-unlocked");
        wrap.style.transition = "opacity .35s ease";
        wrap.style.opacity = "0";
        setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); if (st.parentNode) st.parentNode.removeChild(st); }, 380);
      } else {
        err.setAttribute("data-on", "");
        input.setAttribute("aria-invalid", "true");
        form.classList.remove("g-shake"); void form.offsetWidth; form.classList.add("g-shake");
        input.select();
      }
    });

    (document.body || document.documentElement).appendChild(wrap);
    setTimeout(function () { input.focus(); }, 50);
    track("gate-shown");
  }

  if (document.body) build();
  else document.addEventListener("DOMContentLoaded", build);
})();
