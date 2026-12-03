(() => {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#nav");
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
  if (!button || !nav) return;
  const close = () => {
    button.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  };
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") { close(); button.focus(); }
  });

  // Carga de widgets públicos administrados desde Supabase.
  const widgetsRoot = document.querySelector("#potencia-widgets");
  if (widgetsRoot) {
    const api = "https://wguvjpgounjmznzpqoku.supabase.co/rest/v1/widgets?select=id,title,kind,source_url,embed_code,placement,sort_order&active=eq.true&placement=eq.inicio&order=sort_order.asc";
    const key = "sb_publishable_Q9i44uAZXJGd_yBxj9SOOA_s90IT94-";
    fetch(api, { headers: { apikey: key, Authorization: "Bearer " + key } })
      .then(response => { if (!response.ok) throw new Error("HTTP " + response.status); return response.json(); })
      .then(widgets => {
        widgetsRoot.replaceChildren();
        widgets.forEach(widget => {
          const card = document.createElement("article");
          card.className = "feature widget-card";
          const heading = document.createElement("h3");
          heading.textContent = widget.title;
          card.append(heading);
          if (widget.kind === "youtube" && widget.source_url) {
            const match = widget.source_url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
            if (match) {
              const frame = document.createElement("iframe");
              frame.src = "https://www.youtube-nocookie.com/embed/" + match[1];
              frame.title = widget.title; frame.loading = "lazy"; frame.allowFullscreen = true;
              frame.style.cssText = "width:100%;aspect-ratio:16/9;border:0";
              card.append(frame);
            }
          } else if (widget.kind === "x_profile" && widget.source_url) {
            const link = document.createElement("a");
            link.className = "twitter-timeline";
            link.href = widget.source_url;
            link.textContent = "Ver publicaciones";
            link.dataset.theme = "light";
            link.dataset.height = "460";
            card.append(link);
          } else if (widget.kind === "iframe" && widget.source_url) {
            try {
              const u = new URL(widget.source_url);
              if (u.protocol === "https:") {
                const frame = document.createElement("iframe");
                frame.src = u.href; frame.title = widget.title; frame.loading = "lazy";
                frame.referrerPolicy = "strict-origin-when-cross-origin";
                frame.style.cssText = "width:100%;min-height:420px;border:0";
                frame.sandbox = "allow-scripts allow-same-origin allow-forms allow-presentation";
                card.append(frame);
              }
            } catch (_) {}
          } else if (widget.kind === "embed") {
            const note = document.createElement("p");
            note.textContent = "Este tipo de inserción requiere revisión y alta por un administrador.";
            card.append(note);
          }
          if (widget.source_url) {
            const source = document.createElement("a");
            source.className = "underlink"; source.href = widget.source_url;
            source.target = "_blank"; source.rel = "noopener noreferrer";
            source.textContent = "Abrir fuente ↗"; card.append(source);
          }
          widgetsRoot.append(card);
        });
        if (window.twttr && window.twttr.widgets) window.twttr.widgets.load(widgetsRoot);
        if (!widgets.length) widgetsRoot.textContent = "No hay widgets activos por el momento.";
      })
      .catch(() => { widgetsRoot.textContent = "Los widgets no están disponibles en este momento."; });
  }

})();