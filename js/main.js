/* Portfolio scripts. Edit the SETTINGS section below. */
(function () {
  /* ===== SETTINGS ===== */
  var FORM_ENDPOINT =
    ""; /* for real email delivery paste https://api.web3forms.com/submit */
  var FORM_KEY = ""; /* paste your free Web3Forms access key */
  var PHOTO_URL =
    "images/Photo.jpeg"; /* optional: your photo path, e.g. 'images/me.jpg' */
  var WA_NUMBER =
    "910000000000"; /* your WhatsApp number with country code, no + or spaces */
  var TAWK =
    ""; /* optional live chat: paste Tawk.to id like 'propertyId/widgetId' */
  function route() {
    var h = document.body.dataset.page;
    document.querySelectorAll("#nav a").forEach(function (a) {
      a.classList.toggle("on", a.dataset.p === h);
    });
    if (h === "home") count();
  }

  /* typing */
  var roles = ["Java Developer", "Creative Problem Solver", "Freelancer"],
    ri = 0,
    ci = 0,
    del = false,
    t = document.getElementById("type");
  function tick() {
    var w = roles[ri];
    t.textContent = w.slice(0, ci);
    if (!del && ci === w.length) {
      del = true;
      return setTimeout(tick, 1500);
    }
    if (del && ci === 0) {
      del = false;
      ri = (ri + 1) % roles.length;
    }
    ci += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 90);
  }
  if (t) tick();

  /* counters */
  function count() {
    document.querySelectorAll("[data-n]").forEach(function (el) {
      var to = +el.dataset.n,
        s = null;
      el.textContent = 0;
      function f(ts) {
        s = s || ts;
        var p = Math.min((ts - s) / 1400, 1);
        el.textContent =
          Math.round(to * (1 - Math.pow(1 - p, 3))) + (to > 20 ? "+" : "");
        if (p < 1) requestAnimationFrame(f);
      }
      requestAnimationFrame(f);
    });
  }

  /* cursor spotlight */
  // var sp = document.getElementById("spot");
  // window.addEventListener("pointermove", function (e) {
  //   sp.style.left = e.clientX + "px";
  //   sp.style.top = e.clientY + "px";
  // });

  /* tilt cards */
  document.querySelectorAll(".proj").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform =
        "perspective(800px) rotateY(" +
        x * 12 +
        "deg) rotateX(" +
        -y * 12 +
        "deg) translateY(-4px)";
    });
    c.addEventListener("pointerleave", function () {
      c.style.transform = "";
    });
  });

  /* filters */
  var flt = document.getElementById("filters");
  if (flt)
    flt.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      document.querySelectorAll("#filters button").forEach(function (x) {
        x.classList.toggle("on", x === b);
      });
      document.querySelectorAll(".proj").forEach(function (p) {
        p.classList.toggle(
          "hide",
          b.dataset.f !== "all" && p.dataset.c !== b.dataset.f,
        );
      });
    });

  /* contact form -> mailto */
  var cf = document.getElementById("form");
  if (cf)
    cf.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = document.getElementById("n").value,
        em = document.getElementById("e").value,
        m = document.getElementById("m").value;
      var ok = document.getElementById("ok");
      if (FORM_ENDPOINT) {
        ok.style.display = "block";
        ok.textContent = "Sending…";
        fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: FORM_KEY,
            name: n,
            email: em,
            message: m,
            subject: "New portfolio message from " + n,
          }),
        })
          .then(function (r) {
            return r.json();
          })
          .then(function (d) {
            var good = d.success !== false;
            ok.textContent = good
              ? "Thanks! Your message has been sent."
              : "Could not send. Please email me directly.";
            if (good) document.getElementById("form").reset();
          })
          .catch(function () {
            ok.textContent = "Could not send. Please email me directly.";
          });
        return;
      }
      ok.style.display = "block";
      location.href =
        "mailto:Gulshanpatel329@gmail.com?subject=" +
        encodeURIComponent("Portfolio message from " + n) +
        "&body=" +
        encodeURIComponent(m + "\n\n" + n + " (" + em + ")");
    });

  /* theme */
  var root = document.documentElement;
  var tb = document.getElementById("theme");
  function applyTheme(t) {
    root.dataset.theme = t;
    tb.textContent = t === "dark" ? "☀️" : "🌙";
    tb.title = t === "dark" ? "Switch to light mode" : "Switch to dark mode";
  }
  var st = null;
  try {
    st = localStorage.getItem("theme");
  } catch (x) {}
  applyTheme(
    st || "dark",
  );
  tb.addEventListener("click", function () {
    var n = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(n);
    try {
      localStorage.setItem("theme", n);
    } catch (x) {}
  });

  /* photo */
  var av = document.getElementById("av"),
    inp = document.getElementById("photoIn");
  function setPhoto(src) {
    if (av) {
      var i = av.querySelector("img");
      if (!i) {
        i = new Image();
        i.alt = "Prashant Kumar";
        av.appendChild(i);
      }
      i.src = src;
    }
    var ph = document.querySelector(".photo");
    if (ph) {
      ph.style.backgroundImage = "url(" + src + ")";
      ph.style.backgroundSize = "cover";
      ph.style.backgroundPosition = "center";
      ph.childNodes[0].nodeValue = "";
      ph.querySelector("small").style.display = "none";
    }
  }
  try {
    var sv = localStorage.getItem("photo");
    if (sv) setPhoto(sv);
  } catch (x) {}
  if (PHOTO_URL) setPhoto(PHOTO_URL);
  if (inp)
    inp.addEventListener("change", function () {
      var f = inp.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        var im = new Image();
        im.onload = function () {
          var c = document.createElement("canvas"),
            s = Math.min(1, 700 / Math.max(im.width, im.height));
          c.width = im.width * s;
          c.height = im.height * s;
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          var d = c.toDataURL("image/jpeg", 0.85);
          setPhoto(d);
          try {
            localStorage.setItem("photo", d);
          } catch (x) {}
        };
        im.src = r.result;
      };
      r.readAsDataURL(f);
    });
  /* hire modal */
  var ov = document.getElementById("ov"),
    rok = document.getElementById("rok");
  function openM() {
    ov.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeM() {
    ov.classList.remove("open");
    document.body.style.overflow = "";
  }
  document.getElementById("fab").addEventListener("click", openM);
  document.getElementById("xb").addEventListener("click", closeM);
  ov.addEventListener("click", function (e) {
    if (e.target === ov) closeM();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeM();
  });
  document.getElementById("opts").addEventListener("click", function (e) {
    var b = e.target.closest(".opt");
    if (b) b.classList.toggle("on");
  });
  function req() {
    var t = [].map
      .call(document.querySelectorAll(".opt.on"), function (b) {
        return b.dataset.v;
      })
      .join(", ");
    return {
      types: t,
      bud: document.getElementById("bud").value,
      tm: document.getElementById("tm").value,
      n: document.getElementById("rn").value.trim(),
      c: document.getElementById("rc").value.trim(),
      d: document.getElementById("rd").value.trim(),
    };
  }
  function msg(r) {
    return (
      "Hi! I want to build: " +
      (r.types || "not selected") +
      "\nBudget: " +
      r.bud +
      "\nTimeline: " +
      r.tm +
      "\nDetails: " +
      (r.d || "-") +
      "\nName: " +
      (r.n || "-") +
      "\nContact: " +
      (r.c || "-")
    );
  }
  function say(t, good) {
    rok.style.display = "block";
    rok.style.color = good ? "#22c55e" : "#ef4444";
    rok.textContent = t;
  }
  document.getElementById("rw").addEventListener("click", function () {
    var r = req();
    window.open(
      "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg(r)),
      "_blank",
      "noopener",
    );
  });
  document.getElementById("rs").addEventListener("click", function () {
    var r = req();
    if (!r.types) return say("Please select at least one project type.");
    if (!r.c) return say("Please add your email or phone so I can reply.");
    if (FORM_ENDPOINT) {
      say("Sending\u2026", true);
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: "New project request: " + r.types,
          name: r.n,
          email: r.c,
          message: msg(r),
        }),
      })
        .then(function (x) {
          return x.json();
        })
        .then(function (d) {
          say(
            d.success === false
              ? "Could not send. Try WhatsApp instead."
              : "Thanks! Your request is sent. I will contact you soon.",
            d.success !== false,
          );
        })
        .catch(function () {
          say("Could not send. Try WhatsApp instead.");
        });
      return;
    }
    say("Opening your email app with the request ready to send.", true);
    location.href =
      "mailto:Gulshanpatel329@gmail.com?subject=" +
      encodeURIComponent("Project request: " + r.types) +
      "&body=" +
      encodeURIComponent(msg(r));
  });
  if (TAWK) {
    var ts = document.createElement("script");
    ts.async = true;
    ts.src = "https://embed.tawk.to/" + TAWK;
    ts.charset = "UTF-8";
    ts.setAttribute("crossorigin", "*");
    document.head.appendChild(ts);
  }
  document.getElementById("fh").addEventListener("click", function (e) {
    e.preventDefault();
    openM();
  });
  document.getElementById("top").addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  /* scroll reveal */
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("vis");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".rv").forEach(function (x) {
    io.observe(x);
  });
  route();
})();

/* copy button on code windows */
document.addEventListener("click", function (e) {
  var b = e.target.closest(".copy");
  if (!b) return;
  navigator.clipboard.writeText(b.closest(".code").querySelector("code").textContent)
    .then(function () { b.textContent = "Copied"; })
    .catch(function () { b.textContent = "Select and copy"; });
});
