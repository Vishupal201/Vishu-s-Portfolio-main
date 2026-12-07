(function () {
  const d = DATA, $ = (s) => document.querySelector(s);
  const P = (x) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${x}</svg>`;
  const IC = {
    github: P('<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.4-.4-2.7-1.3-3.7.4-1.2.4-2.5 0-3.7 0 0-1.2-.4-3.8 1.4a13.4 13.4 0 0 0-7 0C6.3 2.1 5.1 2.5 5.1 2.5a5.2 5.2 0 0 0 0 3.7A5.4 5.4 0 0 0 4 9.5c0 3.5 3 5.5 6 5.5a4.8 4.8 0 0 0-1 3.5v4"/><path d="M9 18c-4.5 2-5-2-7-2"/>'),
    linkedin: P('<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>'),
    sun: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: P('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),
    menu: P('<path d="M3 6h18M3 12h18M3 18h18"/>'), close: P('<path d="M18 6 6 18M6 6l12 12"/>'),
    mail: P('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
    dl: P('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
    ext: P('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>'),
    arrow: P('<path d="M5 12h14M12 5l7 7-7 7"/>'),
    code: P('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),
    layout: P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>'),
    server: P('<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>'),
    db: P('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>'),
    ai: P('<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>'),
    tool: P('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'),
    job: P('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'),
    edu: P('<path d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5"/>'),
    award: P('<circle cx="12" cy="8" r="6"/><path d="M15.5 13.9 17 22l-5-3-5 3 1.5-8.1"/>')
  };
  const gmail = "https://mail.google.com/mail/?view=cm&to=" + encodeURIComponent(d.email);
  const range = (a, b) => [a, b].filter(Boolean).join(" – ");
  const btnContact = (c = "btn") => `<a class="${c}" href="${gmail}" target="_blank" rel="noopener noreferrer">${IC.mail} Contact Me</a>`;
  const btnResume = (c = "btn", t = "Resume") => `<a class="${c}" href="${d.resume}" download="Vishu-Pal-Resume.pdf">${IC.dl} ${t}</a>`;
  const social = (c = "social") => `<div class="${c}"><a class="ib" href="${d.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${IC.linkedin}</a><a class="ib" href="${d.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${IC.github}</a></div>`;
  const chips = (a) => a.map((t) => `<span class="chip">${t}</span>`).join("");

  const nav = [["/", "Home"], ["/about", "About"], ["/projects", "Projects"]];
  const route = () => (location.hash.replace(/^#/, "") || "/").split("?")[0];

  function header() {
    const r = route(), dark = document.documentElement.classList.contains("dark");
    const links = (cls) => nav.map(([p, l]) => `<a href="#${p}" class="${r === p ? "active" : ""}" ${r === p ? 'aria-current="page"' : ""}>${l}</a>`).join("");
    $("#header").innerHTML = `<header><nav class="wrap nav" aria-label="Main">
      <div class="links">${links()}</div>
      <button class="ib burger" id="burger" aria-label="Toggle menu" aria-expanded="false">${IC.menu}</button>
      <a class="logo" href="#/" aria-label="Go to homepage">${d.logo}</a>
      <div class="right">${social("soc").replace('<div class="soc">', '<div class="soc" style="display:flex">')}
        <button class="ib" id="theme" aria-label="${dark ? "Switch to light mode" : "Switch to dark mode"}">${dark ? IC.sun : IC.moon}</button></div>
    </nav><div class="mobile" id="mobile">${links()}${social("social")}</div></header>`;
    $("#burger").onclick = () => { const m = $("#mobile"), o = m.classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); $("#burger").innerHTML = o ? IC.close : IC.menu; };
    $("#theme").onclick = () => {
      const on = document.documentElement.classList.toggle("dark");
      try { localStorage.setItem("theme", on ? "dark" : "light"); } catch (e) {}
      header();
    };
  }

  function footer() {
    $("#footer").innerHTML = `<footer><div class="wrap fin">
      <div><strong>${d.footer.madeWith}</strong><small>${d.footer.copyright}</small></div>
      <div class="fr">${social("social").replace("margin", "margin")}<a class="btn p" href="${d.linkedin}" target="_blank" rel="noopener noreferrer">${d.footer.sayHello}</a></div></div></footer>`;
    document.querySelector("#footer .social").style.margin = "0";
  }

  const home = () => `<section class="hero"><div class="wrap hgrid">
    <div class="in"><p class="hi">${d.hero.greeting}</p><h1>${d.hero.headline}</h1><p class="d">${d.hero.description}</p>
      <div class="tags">${chips(d.hero.tags)}</div>
      <div class="row"><a class="btn p" href="#/projects">View My Work ${IC.arrow}</a>${btnContact()}${btnResume()}</div>${social()}</div>
    <div class="pic"><img src="${d.profileImage}" alt="Portrait of ${d.name}" width="600" height="600" /><div class="badge card">&lt;${d.role} /&gt;</div></div>
  </div></section>`;

  const timeline = (items, icon) => `<ol class="tl">${items.map((x) => `<li class="rv"><span class="dot">${icon}</span><div class="card">
    <h3>${x.title}</h3><div class="sub">${x.sub}</div>${x.date ? `<div class="dt">${x.date}</div>` : ""}
    ${x.body && x.body.length ? `<ul>${x.body.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
    ${x.tags && x.tags.length ? `<div class="chips">${chips(x.tags)}</div>` : ""}</div></li>`).join("")}</ol>`;

  function about() {
    const exp = d.experience.map((e) => ({ title: e.position, sub: e.company, date: range(e.start, e.end), body: e.description, tags: e.technologies }));
    const jr = d.learningJourney.map((e) => ({ title: e.title, sub: e.sub || "", date: e.date, body: e.body ? [e.body] : [] }));
    const items = exp.length ? exp : jr;
    const edu = d.education.map((e) => ({ title: e.degree, sub: e.institution, date: range(e.start, e.end), body: e.description ? [e.description] : [] }));
    return `<div class="wrap page">
    <section class="sec agrid" id="about"><div class="rv"><img src="${d.profileImage}" alt="Portrait of ${d.name}" width="500" height="500" /></div>
      <div class="rv"><h1>${d.about.title}</h1>${d.about.paragraphs.map((p) => `<p>${p}</p>`).join("")}
      <div class="row" style="margin-top:22px">${btnResume("btn p", "Download Resume")}${btnContact()}</div>
      <p class="alt">Prefer another mail app? <a href="mailto:${d.email}">${d.email}</a></p></div></section>
    <section class="sec" id="skills"><h2>Skills</h2><div class="sgrid">${d.skills.map((g) => `<div class="card sk rv"><h3><span class="sico">${IC[g.icon] || IC.code}</span>${g.category}</h3>${g.items.map((i) => `<span class="pill">${i}</span>`).join("")}</div>`).join("")}</div>
      ${d.certifications && d.certifications.length ? `<div class="card sk rv" style="margin-top:20px"><h3><span class="sico">${IC.award}</span>Certifications</h3>${d.certifications.map((c) => `<span class="pill">${c}</span>`).join("")}</div>` : ""}</section>
    ${items.length ? `<section class="sec" id="experience"><h2>${exp.length ? "Experience" : "Learning Journey"}</h2>${timeline(items, IC.job)}</section>` : ""}
    <section class="sec" id="education"><h2>Education</h2>${timeline(edu, IC.edu)}</section></div>`;
  }

  const projects = () => `<div class="wrap page"><h1 class="t">Projects</h1><p style="margin:-18px 0 34px;max-width:560px">Full-stack, AI and front-end projects I've built.</p>
    <div class="pgrid">${d.projects.map((p) => `<article class="card pc rv"><div class="pimg"><img src="${p.image}" alt="${p.title} preview" width="640" height="360" loading="lazy" /></div>
      <div class="pb"><h2>${p.title}</h2><p>${p.description}</p><div class="chips">${chips(p.tech)}</div>
      <div class="row">${p.live ? `<a class="btn p sm" href="${p.live}" target="_blank" rel="noopener noreferrer">${IC.ext} Live Demo</a>` : `<span class="btn sm off" aria-disabled="true">Demo coming soon</span>`}
      <a class="btn sm" href="${p.repo}" target="_blank" rel="noopener noreferrer">${IC.github} GitHub</a></div></div></article>`).join("")}</div></div>`;

  function reveal() {
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("show"));
    const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -50px" });
    els.forEach((e) => io.observe(e));
  }

  function render() {
    const r = route(), pages = { "/": home, "/about": about, "/projects": projects };
    if (!pages[r]) { location.hash = "#/"; return; }
    const app = $("#app"); app.style.animation = "none"; void app.offsetWidth; app.style.animation = "";
    app.innerHTML = pages[r]();
    header(); footer(); window.scrollTo(0, 0); reveal();
    document.title = (r === "/" ? "" : r.slice(1)[0].toUpperCase() + r.slice(2) + " | ") + d.name + " | Developer Portfolio";
  }
  window.addEventListener("hashchange", render);
  render();
})();
