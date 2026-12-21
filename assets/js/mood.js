// Mood-based entry: no account, no server. The visitor's choice lives
// only in this browser's localStorage and can be changed or cleared anytime.
(function () {
  var KEY = "mg-mood";
  var choicesEl = document.getElementById("mood-choices");
  if (!choicesEl) return;
  var resultsEl = document.getElementById("mood-results");
  var headingEl = document.getElementById("mood-heading");
  var listEl = document.getElementById("mood-list");
  var actionsEl = document.getElementById("mood-actions");
  var topics = JSON.parse(document.getElementById("topics-data").textContent);
  var items = JSON.parse(document.getElementById("universe-data").textContent);
  var ORDER = { "Principle": 0, "Thought process": 1, "Quote": 2, "Essay": 3, "Experience": 4 };

  function topicBySlug(slug) {
    for (var i = 0; i < topics.length; i++) if (topics[i].slug === slug) return topics[i];
    return null;
  }
  function mark(slug) {
    var btns = choicesEl.querySelectorAll("button");
    btns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.mood === slug ? "true" : "false"); });
  }
  function clearMood() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    document.body.classList.remove("mood-on");
    document.documentElement.style.removeProperty("--accent");
    document.documentElement.style.removeProperty("--wash");
    resultsEl.hidden = true;
    actionsEl.hidden = true;
    mark(null);
  }
  function apply(slug, remember) {
    if (slug === "browsing") { clearMood(); document.getElementById("orbit").scrollIntoView({ behavior: "smooth" }); return; }
    var topic = topicBySlug(slug);
    if (!topic) return;
    if (remember) { try { localStorage.setItem(KEY, slug); } catch (e) {} }
    document.documentElement.style.setProperty("--accent", topic.color);
    document.documentElement.style.setProperty("--wash", topic.wash);
    document.body.classList.add("mood-on");
    mark(slug);
    var mine = items.filter(function (i) { return i.topic === slug; })
      .sort(function (a, b) { return (ORDER[a.kind] || 9) - (ORDER[b.kind] || 9); });
    headingEl.textContent = "Arriving with " + topic.name.toLowerCase() + " — begin here";
    listEl.innerHTML = "";
    if (!mine.length) {
      var li = document.createElement("li");
      li.innerHTML = '<span class="kind">Being prepared</span>' +
        '<span>This room of the universe is still being written. Madhu will fill it, in her own words, as she shares them. ' +
        'Until then, you are welcome to wander the rest of the universe below.</span>';
      listEl.appendChild(li);
    }
    mine.forEach(function (item) {
      var li = document.createElement("li");
      var kind = document.createElement("span"); kind.className = "kind"; kind.textContent = item.kind;
      li.appendChild(kind);
      if (item.kind === "Quote") {
        var bq = document.createElement("blockquote"); bq.textContent = "\u201C" + item.title + "\u201D"; li.appendChild(bq);
      } else {
        var a = document.createElement("a"); a.href = item.url; a.textContent = item.title; li.appendChild(a);
      }
      if (item.lede) { var s = document.createElement("span"); s.textContent = item.lede; li.appendChild(s); }
      listEl.appendChild(li);
    });
    var more = document.createElement("li");
    var link = document.createElement("a");
    link.href = "/principles/" + slug + "/";
    link.textContent = "Enter the " + topic.name + " room \u2192";
    more.appendChild(link);
    listEl.appendChild(more);
    resultsEl.hidden = false;
    actionsEl.hidden = false;
  }

  choicesEl.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-mood]");
    if (btn) apply(btn.dataset.mood, true);
  });
  document.getElementById("mood-clear").addEventListener("click", clearMood);
  document.getElementById("mood-change").addEventListener("click", function () {
    document.getElementById("mood").scrollIntoView({ behavior: "smooth" });
  });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved && topicBySlug(saved)) apply(saved, false);
})();
