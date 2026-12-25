// KiberPróba — saját, minimális JavaScript. Nincs követés, nincs külső kérés.
(function () {
  // Mobil navigáció nyitás/zárás
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav.main");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Kétkattintásos videóbeágyazás:
  // A helykitöltőre kattintva töltődik csak be a külső videó iframe-je.
  // Kattintás előtt semmilyen kérés nem megy a videómegosztó felé.
  document.querySelectorAll(".video-ph").forEach(function (box) {
    var btn = box.querySelector(".play");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var provider = box.getAttribute("data-provider");
      var id = box.getAttribute("data-video-id");
      if (!provider || !id || id === "PELDA_ID") {
        box.querySelector("small").textContent =
          "Ez még helykitöltő példa — a valódi videó hamarosan érkezik.";
        return;
      }
      var src = null;
      if (provider === "youtube") {
        // youtube-nocookie: a lejátszó sem sütizik lejátszás előtt
        src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      } else if (provider === "tiktok") {
        src = "https://www.tiktok.com/embed/v2/" + id;
      } else if (provider === "instagram") {
        src = "https://www.instagram.com/reel/" + id + "/embed";
      }
      if (!src) return;
      var iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = box.getAttribute("data-title") || "Videó";
      iframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("referrerpolicy", "strict-origin");
      box.innerHTML = "";
      box.appendChild(iframe);
    });
  });
})();
