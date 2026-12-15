// Map of places lived, worked and visited. Data: data/places.json. Needs Leaflet (loaded in index.html).
(function () {
  var el = document.getElementById("places-map");
  if (!el || !window.L) return;

  var KINDS = [
    { key: "lived", label: "Lived" },
    { key: "worked", label: "Worked" },
    { key: "visited", label: "Visited" }
  ];
  var root = document.documentElement;
  var isDark = function () {
    return root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  };
  var css = function (name) { return getComputedStyle(root).getPropertyValue(name).trim(); };
  var color = function (kind) { return css("--map-" + kind); };

  var map = L.map(el, { scrollWheelZoom: false, worldCopyJump: true, zoomSnap: 0.5 }).setView([30, -40], 2);
  var tiles = null;
  function setTiles() {
    var style = isDark() ? "dark_all" : "light_all";
    if (tiles) map.removeLayer(tiles);
    tiles = L.tileLayer("https://{s}.basemaps.cartocdn.com/" + style + "/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd", maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);
  }
  setTiles();

  var places = [];
  var active = { lived: true, worked: true, visited: true };
  var layer = L.layerGroup().addTo(map);

  // A place with several kinds is drawn in the colour of the first of lived, worked, visited.
  function mainKind(p) {
    for (var i = 0; i < KINDS.length; i++) if (p.kinds.indexOf(KINDS[i].key) !== -1) return KINDS[i].key;
    return "visited";
  }
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; }

  function draw(fit) {
    layer.clearLayers();
    var shown = [];
    places.forEach(function (p) {
      if (!p.kinds.some(function (k) { return active[k]; })) return;
      var k = mainKind(p);
      var m = L.circleMarker([p.lat, p.lng], {
        radius: k === "visited" ? 6 : 8, weight: 2, color: css("--cb-card"), fillColor: color(k), fillOpacity: 0.95
      });
      var tags = p.kinds.map(function (x) { return '<span class="map-tag map-' + x + '">' + x + "</span>"; }).join(" ");
      m.bindPopup('<strong>' + esc(p.name) + '</strong><div class="map-tags">' + tags + "</div>" +
        (p.years ? '<div class="map-meta">' + esc(p.years) + "</div>" : "") +
        (p.note ? '<div class="map-meta">' + esc(p.note) + "</div>" : ""));
      m.bindTooltip(esc(p.name), { direction: "top", offset: [0, -6] });
      m.addTo(layer);
      shown.push([p.lat, p.lng]);
    });
    if (fit && shown.length) map.fitBounds(shown, { padding: [40, 40], maxZoom: 6 });
  }

  function counts() {
    KINDS.forEach(function (k) {
      var n = places.filter(function (p) { return p.kinds.indexOf(k.key) !== -1; }).length;
      var b = document.querySelector('.map-filter[data-kind="' + k.key + '"] .n');
      if (b) b.textContent = n;
    });
  }

  document.querySelectorAll(".map-filter").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.kind;
      active[k] = !active[k];
      b.setAttribute("aria-pressed", String(active[k]));
      draw(false);
    });
  });

  // Follow the light/dark toggle and the system setting.
  new MutationObserver(function () { setTiles(); draw(false); }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { setTiles(); draw(false); });

  fetch("data/places.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      places = (d.places || []).filter(function (p) { return typeof p.lat === "number" && typeof p.lng === "number" && p.kinds && p.kinds.length; });
      counts();
      draw(true);
    })
    .catch(function () { el.classList.add("map-error"); });
})();
