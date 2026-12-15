// Activity section: metric cards, a year of contributions as a heatmap, the language mix and recently
// pushed repos. Reads data/activity.json, which .github/workflows/activity.yml refreshes daily.
// The section stays hidden until that file exists.
(function () {
  var section = document.getElementById("activity");
  if (!section) return;
  var SVGNS = "http://www.w3.org/2000/svg";
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function svg(tag, attrs) { var e = document.createElementNS(SVGNS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function parse(d) { var p = d.split("-"); return new Date(+p[0], p[1] - 1, +p[2]); }
  function ago(d) {
    var days = Math.round((Date.now() - parse(d)) / 864e5);
    return days <= 0 ? "today" : days === 1 ? "yesterday" : days < 30 ? days + " days ago"
      : days < 365 ? Math.round(days / 30) + " mo ago" : Math.round(days / 365) + " yr ago";
  }

  function streaks(days) {
    var longest = 0, run = 0, current = 0;
    days.forEach(function (d) { run = d[1] > 0 ? run + 1 : 0; if (run > longest) longest = run; });
    // The current streak may still count today as zero if nothing is pushed yet.
    for (var i = days.length - 1; i >= 0; i--) {
      if (days[i][1] > 0) current++;
      else if (i === days.length - 1) continue;
      else break;
    }
    return { longest: longest, current: current };
  }

  function stats(data, countries) {
    var s = data.stats || {}, cal = data.calendar, st = streaks(cal.days);
    var busiest = cal.days.reduce(function (a, d) { return d[1] > a[1] ? d : a; }, ["", 0]);
    var years = s.since ? Math.floor((Date.now() - parse(s.since)) / (365.25 * 864e5)) : null;
    var cards = [
      [fmt(cal.total), "contributions", "in the last year"],
      [st.longest, "day streak", st.current ? "longest · " + st.current + " going now" : "longest this year"],
      [busiest[1], "on the busiest day", busiest[0] ? parse(busiest[0]).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""],
      [fmt(s.repos), "public repos", s.stars ? fmt(s.stars) + " stars · " + fmt(s.forks || 0) + " forks" : ""],
      [years != null ? years : "–", "years on GitHub", s.since ? "since " + parse(s.since).getFullYear() : ""],
      [countries || "–", "countries visited", "see the map below"]
    ];
    document.getElementById("stats").innerHTML = cards.map(function (c) {
      return '<div class="stat"><div class="v">' + esc(c[0]) + '</div><div class="k">' + esc(c[1]) + '</div><div class="s">' + esc(c[2]) + "</div></div>";
    }).join("");
  }

  function heatmap(cal) {
    var el = document.getElementById("heat"), cell = 11, gap = 3, top = 18, left = 28;
    var nonzero = cal.days.map(function (d) { return d[1]; }).filter(Boolean).sort(function (a, b) { return a - b; });
    var q = function (p) { return nonzero.length ? nonzero[Math.min(nonzero.length - 1, Math.floor(p * nonzero.length))] : 1; };
    var cuts = [q(0.25), q(0.5), q(0.75)];
    var level = function (n) { return n === 0 ? 0 : n <= cuts[0] ? 1 : n <= cuts[1] ? 2 : n <= cuts[2] ? 3 : 4; };
    var start = parse(cal.days[0][0]), offset = start.getDay(), lastMonth = -1;
    var weeks = Math.ceil((cal.days.length + offset) / 7);
    el.setAttribute("viewBox", "0 0 " + (left + weeks * (cell + gap)) + " " + (top + 7 * (cell + gap)));
    el.setAttribute("width", left + weeks * (cell + gap));
    el.innerHTML = "";
    ["Mon", "Wed", "Fri"].forEach(function (t, i) {
      var y = svg("text", { x: 0, y: top + (1 + 2 * i) * (cell + gap) + cell - 2, class: "lbl" }); y.textContent = t; el.appendChild(y);
    });
    cal.days.forEach(function (d, i) {
      var idx = i + offset, w = Math.floor(idx / 7), dow = idx % 7, date = parse(d[0]);
      if (dow === 0 && date.getMonth() !== lastMonth && date.getDate() <= 7) {
        lastMonth = date.getMonth();
        var m = svg("text", { x: left + w * (cell + gap), y: 11, class: "lbl" }); m.textContent = MONTHS[lastMonth]; el.appendChild(m);
      }
      var r = svg("rect", { x: left + w * (cell + gap), y: top + dow * (cell + gap), width: cell, height: cell, rx: 2.5, class: "lv" + level(d[1]) });
      var t = svg("title", {});
      t.textContent = (d[1] ? d[1] + " contribution" + (d[1] > 1 ? "s" : "") : "No contributions") + " on " +
        date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
      r.appendChild(t); el.appendChild(r);
    });
    document.getElementById("heat-total").textContent = fmt(cal.total) + " contributions in the last year";
    var sc = el.parentNode; sc.scrollLeft = sc.scrollWidth;
  }

  function languages(list) {
    var bar = document.getElementById("lang-bar"), ul = document.getElementById("lang-list");
    var color = function (l, i) { return l.name === "Other" ? "var(--cb-muted)" : "var(--cb-chart-" + ((i % 6) + 1) + ")"; };
    bar.innerHTML = list.map(function (l, i) {
      return '<span style="flex-grow:' + l.share + ";background:" + color(l, i) + '" title="' + esc(l.name) + '"></span>';
    }).join("");
    ul.innerHTML = list.map(function (l, i) {
      return '<li><i style="background:' + color(l, i) + '"></i>' + esc(l.name) + ' <span class="pct">' + (l.share * 100).toFixed(l.share < 0.1 ? 1 : 0) + "%</span></li>";
    }).join("");
  }

  function recent(list) {
    document.getElementById("recent-list").innerHTML = list.map(function (r) {
      return '<li><a href="' + esc(r.url) + '">' + esc(r.name) + "</a>" +
        (r.description ? '<span class="desc">' + esc(r.description) + "</span>" : "") +
        '<span class="meta">' + (r.language ? esc(r.language) + " · " : "") + esc(ago(r.pushed)) + "</span></li>";
    }).join("");
  }

  var get = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); }); };
  Promise.all([get("data/activity.json"), get("data/visited.geojson").catch(function () { return null; })])
    .then(function (res) {
      var data = res[0], visited = res[1];
      if (!data || !data.calendar || !data.calendar.days.length) return;
      section.hidden = false;
      stats(data, visited ? visited.features.length : null);
      heatmap(data.calendar);
      if (data.languages && data.languages.length) languages(data.languages);
      if (data.recent) recent(data.recent);
      if (data.updated) document.getElementById("activity-updated").textContent =
        "From GitHub, updated " + new Date(data.updated.replace("Z", ":00Z")).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    })
    .catch(function () { /* no data yet: keep the section hidden */ });
})();
