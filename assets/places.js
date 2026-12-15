// Map of places: countries visited (shaded, data/visited.geojson) and places lived or worked
// (pins, data/places.json). Needs Leaflet (loaded in index.html).
(function () {
  var el = document.getElementById("places-map");
  if (!el || !window.L) return;

  var root = document.documentElement;
  var isDark = function () {
    return root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  };
  var css = function (name) { return getComputedStyle(root).getPropertyValue(name).trim(); };
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; }

  var map = L.map(el, { scrollWheelZoom: false, worldCopyJump: true, zoomSnap: 0.5, minZoom: 1 }).setView([25, -20], 2);
  var tiles = null;
  function setTiles() {
    var style = isDark() ? "dark_all" : "light_all";
    if (tiles) map.removeLayer(tiles);
    tiles = L.tileLayer("https://{s}.basemaps.cartocdn.com/" + style + "/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd", maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a> · borders: Natural Earth'
    }).addTo(map);
    tiles.bringToBack();
  }
  setTiles();

  var active = { lived: true, worked: true, visited: true };
  var countries = null, countryLayer = L.layerGroup().addTo(map), pinLayer = L.layerGroup().addTo(map);
  var places = [];

  // Countries too small to see at world zoom (Monaco, Vatican, Aruba...) also get a dot.
  function tiny(layer) {
    var b = layer.getBounds();
    return (b.getNorth() - b.getSouth()) * (b.getEast() - b.getWest()) < 0.6;
  }

  function drawCountries() {
    countryLayer.clearLayers();
    if (!countries || !active.visited) return;
    var fill = css("--map-visited");
    L.geoJSON(countries, {
      style: function () { return { color: fill, weight: 1, opacity: 0.9, fillColor: fill, fillOpacity: isDark() ? 0.32 : 0.28 }; },
      pointToLayer: function (f, ll) { return L.circleMarker(ll, { radius: 4, weight: 1, color: fill, fillColor: fill, fillOpacity: 0.9 }); },
      onEachFeature: function (f, layer) {
        layer.bindTooltip(esc(f.properties.name), { sticky: true });
        if (layer.getBounds && tiny(layer)) {
          L.circleMarker(layer.getBounds().getCenter(), { radius: 4, weight: 1, color: fill, fillColor: fill, fillOpacity: 0.9 })
            .bindTooltip(esc(f.properties.name)).addTo(countryLayer);
        }
      }
    }).addTo(countryLayer);
  }

  // A pin that is both lived and worked is drawn in the lived colour.
  function drawPins(fit) {
    pinLayer.clearLayers();
    var shown = [];
    places.forEach(function (p) {
      var kinds = p.kinds.filter(function (k) { return active[k]; });
      if (!kinds.length) return;
      var k = p.kinds.indexOf("lived") !== -1 && active.lived ? "lived" : "worked";
      var m = L.circleMarker([p.lat, p.lng], {
        radius: k === "lived" ? 8 : 6.5, weight: 2, color: css("--cb-card"), fillColor: css("--map-" + k), fillOpacity: 1
      });
      var tags = p.kinds.map(function (x) { return '<span class="map-tag map-' + x + '">' + x + "</span>"; }).join(" ");
      m.bindPopup("<strong>" + esc(p.name) + '</strong><div class="map-tags">' + tags + "</div>" +
        (p.years ? '<div class="map-meta">' + esc(p.years) + "</div>" : "") +
        (p.note ? '<div class="map-meta">' + esc(p.note) + "</div>" : ""));
      m.bindTooltip(esc(p.name), { direction: "top", offset: [0, -6] });
      m.addTo(pinLayer);
      shown.push([p.lat, p.lng]);
    });
    if (fit && shown.length) map.fitBounds(shown, { padding: [40, 40], maxZoom: 4 });
  }

  function redraw() { drawCountries(); drawPins(false); }

  function setCount(kind, n) {
    var b = document.querySelector('.map-filter[data-kind~="' + kind + '"] .n');
    if (b) b.textContent = n;
  }

  document.querySelectorAll(".map-filter").forEach(function (b) {
    b.addEventListener("click", function () {
      var ks = b.dataset.kind.split(" ");
      var on = b.getAttribute("aria-pressed") !== "true";
      ks.forEach(function (k) { active[k] = on; });
      b.setAttribute("aria-pressed", String(on));
      redraw();
    });
  });

  // Follow the light/dark toggle and the system setting.
  function retheme() { setTiles(); redraw(); }
  new MutationObserver(retheme).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", retheme);

  var get = function (u) { return fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw r; return r.json(); }); };
  Promise.all([get("data/places.json"), get("data/visited.geojson")])
    .then(function (res) {
      places = (res[0].places || []).filter(function (p) {
        return typeof p.lat === "number" && typeof p.lng === "number" && p.kinds && p.kinds.length;
      });
      countries = res[1];
      // A pill may cover several kinds ("lived worked"): count places with any of them.
      document.querySelectorAll(".map-filter").forEach(function (b) {
        var ks = b.dataset.kind.split(" ");
        if (ks.indexOf("visited") !== -1) return;
        b.querySelector(".n").textContent = places.filter(function (p) {
          return p.kinds.some(function (k) { return ks.indexOf(k) !== -1; });
        }).length;
      });
      setCount("visited", countries.features.length);
      drawCountries();
      drawPins(false);
    })
    .catch(function () { el.classList.add("map-error"); });
})();
