/* ==========================================================================
   ui.js — Interface: HUD, diálogos RPG, janelas de conteúdo, pausa,
   missões, conquistas, mapa/navegação acessível e portfólio tradicional.
   ========================================================================== */

(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const D = () => window.PORTFOLIO;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isTouch = () => window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;

  /* --------------------------------------------------------------- ícones */
  const ICON = {
    map: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 3.2 5.2 1.6l5.6 2 3.7-1.6v11.2l-3.7 1.6-5.6-2-3.7 1.6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.2 1.6v11.2M10.8 3.6v11.2" stroke="currentColor" stroke-width="1.5"/></svg>',
    quest: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5h8.5l1.5 1.5v11.5H3z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke="currentColor" stroke-width="1.5"/></svg>',
    sound: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h3l4-3.5v11L5 10H2z" fill="currentColor"/><path d="M11 5.5c1.2 1.4 1.2 3.6 0 5M12.8 3.6c2.2 2.4 2.2 6.4 0 8.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    mute: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h3l4-3.5v11L5 10H2z" fill="currentColor"/><path d="m11 5.5 4 5M15 5.5l-4 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    gear: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="2.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1v2.2M8 12.8V15M1 8h2.2M12.8 8H15M3 3l1.6 1.6M11.4 11.4 13 13M13 3l-1.6 1.6M4.6 11.4 3 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" fill="currentColor"/><rect x="9.5" y="2.5" width="3" height="11" fill="currentColor"/></svg>',
    book: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5C6.5 2.4 4.2 2 1.5 2.2v10.5c2.7-.2 5 .2 6.5 1.3 1.5-1.1 3.8-1.5 6.5-1.3V2.2C11.8 2 9.5 2.4 8 3.5zM8 3.5v10.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    trophy: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2h7v4.2a3.5 3.5 0 0 1-7 0zM4.5 3.5H2v1.3a2.4 2.4 0 0 0 2.6 2.3M11.5 3.5H14v1.3a2.4 2.4 0 0 1-2.6 2.3M8 9.7V12M5.5 14h5M6 12h4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    pad: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="4" width="13" height="8" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4.5 6.5v3M3 8h3" stroke="currentColor" stroke-width="1.4"/><circle cx="10.6" cy="7" r=".9" fill="currentColor"/><circle cx="12" cy="9" r=".9" fill="currentColor"/></svg>',
    ext: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9 2h5v5M14 2 7.5 8.5M12 9.5V14H2V4h4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8.5M4.5 7 8 10.5 11.5 7M2.5 14h11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  const SOCIAL = {
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M7 2.8h10A4.2 4.2 0 0 1 21.2 7v10a4.2 4.2 0 0 1-4.2 4.2H7A4.2 4.2 0 0 1 2.8 17V7A4.2 4.2 0 0 1 7 2.8Z"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.82.83-3.03-.2-.31a8.2 8.2 0 1 1 6.95 3.85Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43l-.75-1.8c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.17 3.68c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.1-.22-.17-.47-.29Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M3.5 5.5h17v13h-17z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="m3.5 6 8.5 7 8.5-7"/></svg>',
  };

  /* ------------------------------------------------------ blocos de HTML */
  function pend(label) { return `<span class="pending" title="Conteúdo a preencher a partir do index.html original">⚠ ${esc(label || "Pendente — preencher com o conteúdo original")}</span>`; }
  function val(v, label) { return isPending(v) ? pend(label) : esc(v); }
  function para(list, label) {
    const items = (list || []).filter((x) => !isPending(x));
    if (!items.length) return `<p>${pend(label)}</p>`;
    return items.map((p) => `<p>${esc(p)}</p>`).join("");
  }
  function linkBtn(url, label, opts = {}) {
    if (isPending(url)) return `<span class="btn btn-disabled" aria-disabled="true">${esc(label)} <small>— link pendente</small></span>`;
    const dl = opts.download ? (typeof opts.download === "string" ? ` download="${esc(opts.download)}"` : " download") : "";
    const ext = /^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a class="btn ${opts.primary ? "btn-primary" : ""}" href="${esc(url)}"${ext}${dl} data-track="${esc(opts.track || "")}">${opts.icon ? ICON[opts.icon] : ""}<span>${esc(label)}</span></a>`;
  }
  function tags(list) {
    const real = (list || []).filter((t) => !isPending(t));
    const pendings = (list || []).filter((t) => isPending(t));
    if (!real.length && !pendings.length) return pend("Tecnologias pendentes");
    return `<ul class="tags">${real.map((t) => `<li>${esc(t)}</li>`).join("")}${pendings.map((t) => `<li class="tag-pending">${esc(t)}</li>`).join("")}</ul>`;
  }
  function chip(text, color) { return `<span class="chip" style="--c:${esc(color)}">${esc(text)}</span>`; }

  function whatsappUrl() {
    const w = D().contact.whatsapp;
    if (!w || isPending(w.number)) return null;
    return `https://wa.me/${String(w.number).replace(/\D/g, "")}${w.message ? "?text=" + encodeURIComponent(w.message) : ""}`;
  }
  function channels() {
    const c = D().contact;
    const list = [
      { id: "whatsapp", label: "WhatsApp", url: whatsappUrl(), detail: c.whatsapp && !isPending(c.whatsapp.number) ? c.whatsapp.display || "+" + c.whatsapp.number : null, color: "#5fd47a", note: "Conversa direta pelo WhatsApp." },
      { id: "email", label: "E-mail", url: isPending(c.email) ? null : "mailto:" + c.email, detail: c.email, color: "#4ea8ff", note: "Para propostas, orçamentos e oportunidades." },
      { id: "github", label: "GitHub", url: c.github, detail: c.github ? c.github.replace(/^https?:\/\//, "") : null, color: "#d6dde9", note: "Repositórios e código-fonte." },
      { id: "instagram", label: "Instagram", url: c.instagram && c.instagram.url, detail: c.instagram && c.instagram.handle, color: "#ff6fb5", note: "Bastidores e novidades." },
    ];
    if (!isPending(c.linkedin)) list.push({ id: "linkedin", label: "LinkedIn", url: c.linkedin, detail: c.linkedin.replace(/^https?:\/\/(www\.)?/, ""), color: "#4ea8ff", note: "Perfil profissional." });
    list.push({ id: "resume", label: "Currículo", url: D().resume.url, detail: D().resume.url ? "PDF" : null, color: "#f6c35b", note: "Versão completa do currículo.", download: D().resume.fileName || true });
    return list;
  }

  /* ----------------------------------------------- construtores de conteúdo */
  const C = {
    codeCard() {
      const p = D().profile, s = D().skills;
      const stack = ["python", "javascript", "sqlite", "figma"].map((id) => s.find((x) => x.id === id)).filter(Boolean).map((x) => `<span class="tk-s">"${esc(x.name)}"</span>`).join(", ");
      const nproj = (p.stats.find((x) => /projeto/i.test(x.label)) || {}).value || "";
      return `<div class="code-window" aria-label="Apresentação em formato de código"><div class="code-window__bar"><i></i><i></i><i></i><span>matheus.js</span></div><pre><code><span class="tk-k">const</span> <span class="tk-v">matheus</span> = {
  <span class="tk-p">nome</span>: <span class="tk-s">"${esc(p.name)}"</span>,
  <span class="tk-p">cargo</span>: [<span class="tk-s">"Full Stack"</span>, <span class="tk-s">"UI Designer"</span>],
  <span class="tk-p">local</span>: <span class="tk-s">"Cajamar, SP"</span>,
  <span class="tk-p">stack</span>: [${stack}],
  <span class="tk-p">projetos</span>: <span class="tk-n">${esc(nproj.replace("+", ""))}</span>,
  <span class="tk-p">disponivel</span>: <span class="tk-k">${p.available ? "true" : "false"}</span>,
};

<span class="tk-c">// Bora construir algo juntos?</span>
<span class="tk-v">matheus</span>.<span class="tk-p">criar</span>(<span class="tk-s">"seu próximo projeto"</span>); <span class="caret"></span></code></pre></div>`;
    },
    stats() { return `<div class="stats">${D().profile.stats.map((x) => `<div><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></div>`).join("")}</div>`; },
    about() {
      const p = D().profile;
      return `
        <p class="lead">${esc(p.headline)}</p>
        <p>${esc(p.intro)}</p>
        ${p.codeCard ? C.codeCard() : ""}
        <h3>${esc(p.aboutTitle)}</h3>
        ${para(p.about, "Texto da seção Sobre pendente")}
        <div class="chips">${(p.chips || []).map((c) => `<span class="chip-soft">${esc(c)}</span>`).join("")}</div>
        ${C.stats()}
        <dl class="facts">
          <div><dt>Área</dt><dd>${val(p.role)}</dd></div>
          <div><dt>Formação</dt><dd>${val(p.education)}</dd></div>
          <div><dt>Localização</dt><dd>${val(p.location)}</dd></div>
        </dl>
        <div class="actions">${linkBtn(D().resume.url, "Baixar currículo", { icon: "down", download: D().resume.fileName || true, primary: true })}<button class="btn" data-open="contact">Fale comigo</button><button class="btn" data-open="trajectory">Trajetória</button></div>`;
    },
    profile() {
      const p = D().profile;
      const photo = isPending(p.photo) ? `<div class="sheet-avatar"><canvas data-avatar width="18" height="26"></canvas></div>` : `<div class="sheet-avatar"><img src="${esc(p.photo)}" alt="Foto de ${esc(p.name)}" onerror="this.replaceWith(Object.assign(document.createElement('canvas'),{width:18,height:26,className:'avatar-fallback'}));UI.drawAvatar(document.querySelector('.avatar-fallback'))"></div>`;
      return `<div class="sheet">${photo}<dl class="sheet-stats">
          <div><dt>Nome</dt><dd>${esc(p.name)}</dd></div>
          <div><dt>Classe</dt><dd>${val(p.role)}</dd></div>
          <div><dt>Guilda</dt><dd>${val(p.education)}</dd></div>
          <div><dt>Base</dt><dd>${val(p.location)}</dd></div>
          <div><dt>Especialidade</dt><dd>${esc(p.headline)}</dd></div>
          <div><dt>Status</dt><dd>${p.available ? "Disponível para projetos e vagas" : "—"}</dd></div>
        </dl></div>
        <h3>Atributos</h3>${tags(D().skills.map((s) => s.name))}
        ${D().languages.length ? `<h3>Idiomas</h3>${tags(D().languages.map((l) => `${l.name} — ${l.level}`))}` : ""}
        ${C.stats()}`;
    },
    trajectory() { return `<h3>Trajetória</h3>${para(D().profile.trajectory, "Trajetória pendente — copiar do index.html original")}`; },
    goals() { return `<h3>Objetivos</h3>${para(D().profile.goals, "Objetivos pendentes — copiar do index.html original")}`; },
    resume() {
      const r = D().resume;
      if (isPending(r.url)) return `<p>${pend("PDF do currículo pendente: adicione o arquivo em assets/ e informe o caminho em resume.url")}</p><p>Enquanto isso, todas as informações estão no <button class="linklike" data-classic>portfólio tradicional</button>.</p>`;
      return `<p>${esc(r.label)}</p><p class="muted">Sobre, habilidades técnicas, experiência, formação, certificações, projetos e idiomas em uma página.</p><div class="actions">${linkBtn(r.url, "Abrir currículo", { icon: "ext", primary: true })}${linkBtn(r.url, "Baixar PDF", { icon: "down", download: r.fileName || true })}</div>`;
    },
    skillCard(s, big) {
      const area = (D().skillAreas || []).find((a) => a.id === s.area);
      const projs = D().projects.filter((p) => (p.technologies || []).some((t) => t.toLowerCase() === s.name.toLowerCase()));
      return `<article class="card skill-card ${big ? "big" : ""}" style="--c:${esc(s.color)}">
        <div class="skill-icon">${esc(s.icon || s.name.slice(0, 2))}</div>
        <div><h3>${esc(s.name)}</h3><p class="muted">${val(s.category, "Categoria pendente")}</p>
        ${area ? (big ? `<p><strong>${esc(area.title)}</strong> — ${esc(area.description)}</p>` : `<p class="muted small">${esc(area.title)}</p>`) : !isPending(s.description) ? `<p>${esc(s.description)}</p>` : ""}
        ${big && projs.length ? `<p class="muted">Usada em: ${projs.map((p) => esc(p.name)).join(", ")}</p>` : ""}</div></article>`;
    },
    areas() { return `<div class="grid areas">${(D().skillAreas || []).map((a) => `<article class="card"><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p><p class="tk-line">${esc(a.tech)}</p></article>`).join("")}</div>`; },
    skills() { return `<p class="lead">Do design à automação, com cuidado em cada etapa.</p>${C.areas()}<h3>Tecnologias e ferramentas</h3><div class="grid">${D().skills.map((s) => C.skillCard(s)).join("")}</div>`; },
    skill(id) { return C.skillCard(D().skills.find((s) => s.id === id), true); },
    projectCard(p, big) {
      const img = !isPending(p.image) ? `<img class="proj-img" src="${esc(p.image)}" alt="${esc(p.imageAlt || "Imagem do projeto " + p.name)}" loading="lazy" onerror="this.remove()">` : (big ? `<div class="proj-img placeholder" aria-hidden="true"><span>Sem imagem cadastrada</span></div>` : "");
      return `<article class="card project-card">${img}
        ${p.tag ? `<p class="tile-tag">${esc(p.tag)}</p>` : ""}<h3>${val(p.name)}</h3>
        <p>${val(p.description, "Descrição pendente")}</p>
        ${p.note ? `<p>${pend(p.note.replace(/^⚠\s*/, ""))}</p>` : ""}
        <h4>Tecnologias</h4>${tags(p.technologies)}
        <div class="actions">${linkBtn(p.repo, "Repositório GitHub", { icon: "ext", primary: true })}${!isPending(p.demo) ? linkBtn(p.demo, "Ver site", { icon: "ext" }) : ""}</div>
        ${p.source ? `<p class="muted small">Fonte: ${esc(p.source)}</p>` : ""}
      </article>`;
    },
    projects() { return `<p class="lead">Projetos acadêmicos e independentes, tudo direto do meu GitHub.</p><div class="stack">${D().projects.map((p) => C.projectCard(p)).join("")}</div>${C.repos()}`; },
    repos() {
      if (!D().autoRepos) return `<div class="actions">${linkBtn(D().githubProfile, "Ver perfil completo", { icon: "ext" })}</div>`;
      return `<div class="repos-head"><h3>Mais no GitHub</h3>${linkBtn(D().githubProfile, "Ver perfil completo", { icon: "ext" })}</div><div class="repos" data-repos><p class="muted">Carregando repositórios…</p></div>`;
    },
    project(id) { return C.projectCard(D().projects.find((p) => p.id === id), true); },
    expItem(e, i) {
      return `<li class="tl-item"><span class="tl-dot">${i + 1}</span><div class="card">
        <p class="tl-period">${isPending(e.period) ? pend("Período pendente") : esc(e.period)}</p>
        <h3>${val(e.role)}</h3><p class="muted">${isPending(e.company) ? (isPending(e.role) ? "" : pend("Empresa/local pendente")) : esc(e.company)}</p>
        ${isPending(e.description) ? "" : `<p>${esc(e.description)}</p>`}
        ${(e.tasks || []).filter((t) => !isPending(t)).length ? `<ul class="list">${e.tasks.filter((t) => !isPending(t)).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      </div></li>`;
    },
    experience() { return `<ol class="timeline">${D().experience.map((e, i) => C.expItem(e, i)).join("")}</ol>`; },
    experienceItem(id) { const i = D().experience.findIndex((e) => e.id === id); return `<ol class="timeline">${C.expItem(D().experience[i], i)}</ol>`; },
    eduCard(e) {
      return `<article class="card"><p class="tl-period">${isPending(e.period) ? pend("Período pendente") : esc(e.period)} ${e.status ? chip(e.status, "#4fe3c1") : ""}</p>
        <h3>${esc(e.course)}</h3><p class="muted">${esc(e.institution)}</p>${isPending(e.description) ? "" : `<p>${esc(e.description)}</p>`}</article>`;
    },
    certCard(c) {
      return `<article class="card"><h3>${val(c.name)}</h3>
        <p class="muted">${isPending(c.issuer) ? (isPending(c.name) ? "" : pend("Instituição pendente")) : esc(c.issuer)}${!isPending(c.date) ? " · " + esc(c.date) : ""}</p>
        ${c.description ? `<p>${val(c.description)}</p>` : ""}
        ${c.url !== undefined && !isPending(c.name) ? `<div class="actions">${linkBtn(c.url, "Ver certificado", { icon: "ext" })}</div>` : ""}</article>`;
    },
    education() {
      const d = D();
      return `<h3>Formação acadêmica</h3><div class="stack">${d.education.map(C.eduCard).join("")}</div>
        ${d.languages.length ? `<h3>Idiomas</h3>${tags(d.languages.map((l) => `${l.name} — ${l.level}`))}` : ""}
        <h3>Cursos e certificados</h3><div class="stack">${d.certificates.map(C.certCard).join("")}</div>`;
    },
    educationItem(id) { return C.eduCard(D().education.find((e) => e.id === id)); },
    certificate(id) { return C.certCard(D().certificates.find((c) => c.id === id)); },
    languages() { return `<ul class="list">${D().languages.map((l) => `<li><strong>${esc(l.name)}</strong> — nível ${esc(l.level)}</li>`).join("")}</ul>`; },
    testiCard(t) {
      const flag = "";
      return `<figure class="card quote">${flag}<blockquote>${isPending(t.text) ? pend("Texto do depoimento pendente — copiar do index.html original") : "“" + esc(t.text) + "”"}</blockquote>
        <figcaption>${!isPending(t.photo) ? `<img src="${esc(t.photo)}" alt="" loading="lazy">` : ""}<span><strong>${esc(t.name)}</strong><br><span class="muted">${isPending(t.role) ? pend("Cargo/relação pendente") : esc(t.role)}</span></span></figcaption></figure>`;
    },
    testimonials() { return `<p class="lead">Quem já trabalhou comigo.</p><div class="stack">${D().testimonials.map(C.testiCard).join("")}</div>`; },
    testimonial(id) { return C.testiCard(D().testimonials.find((t) => t.id === id)); },
    channelRow(ch) {
      return `<li class="channel" style="--c:${ch.color}"><div><strong>${esc(ch.label)}</strong><br><span class="muted">${ch.detail ? esc(ch.detail) : pend(ch.id === "whatsapp" ? "Número pendente" : "Pendente")}</span></div>
        ${linkBtn(ch.url, ch.id === "resume" ? "Baixar" : "Abrir", { icon: ch.id === "resume" ? "down" : "ext", download: ch.download, track: "contact-" + ch.id })}</li>`;
    },
    contact() { return `<p class="lead">${esc(D().contact.intro || "")}</p><ul class="channels">${channels().map(C.channelRow).join("")}</ul>${D().contact.form && D().contact.form.enabled ? `<h3>Ou mande uma mensagem por aqui</h3>${C.form()}` : ""}`; },
    channel(id) {
      const ch = channels().find((c) => c.id === id);
      return `<div class="channel-hero" style="--c:${ch.color}"><p>${esc(ch.note)}</p><p class="big">${ch.detail ? esc(ch.detail) : pend(ch.id === "whatsapp" ? "Número de WhatsApp pendente" : "Link pendente")}</p>
        <div class="actions">${linkBtn(ch.url, ch.id === "resume" ? "Baixar currículo" : "Abrir " + ch.label, { icon: ch.id === "resume" ? "down" : "ext", primary: true, download: ch.download })}</div></div>
        <h3>Outros canais</h3><ul class="channels">${channels().filter((c) => c.id !== id).map(C.channelRow).join("")}</ul>`;
    },
    form() {
      const uid = Math.random().toString(36).slice(2, 7);
      return `<form class="contact-form" novalidate>
        <label for="f-name-${uid}">Nome</label><input id="f-name-${uid}" name="name" required autocomplete="name">
        <label for="f-mail-${uid}">E-mail</label><input id="f-mail-${uid}" name="email" type="email" required autocomplete="email">
        <label for="f-msg-${uid}">Mensagem</label><textarea id="f-msg-${uid}" name="message" rows="4" required></textarea>
        <button class="btn btn-primary" type="submit">Enviar mensagem</button>
        <p class="form-status" role="status"></p></form>`;
    },
  };

  /* metadados de cada janela */
  const META = {
    about: { t: "Apresentação", z: "about" }, profile: { t: "Ficha do personagem", z: "about" }, trajectory: { t: "Trajetória", z: "about" },
    goals: { t: "Objetivos", z: "about" }, resume: { t: "Currículo", z: "about" },
    skills: { t: "Arsenal técnico", z: "skills" }, skill: { t: "Habilidade", z: "skills" },
    projects: { t: "Projetos", z: "projects" }, project: { t: "Projeto", z: "projects" },
    experience: { t: "Linha do tempo", z: "exp" }, experienceItem: { t: "Missão", z: "exp" },
    education: { t: "Formação e certificados", z: "edu" }, educationItem: { t: "Formação", z: "edu" }, certificate: { t: "Certificado", z: "edu" }, languages: { t: "Idiomas", z: "edu" },
    testimonials: { t: "Depoimentos", z: "testi" }, testimonial: { t: "Depoimento", z: "testi" },
    contact: { t: "Central de contato", z: "contact" }, channel: { t: "Contato", z: "contact" }, form: { t: "Enviar mensagem", z: "contact" },
  };

  /* ================================================================= UI */
  const UI = {
    modalStack: [], dialogState: null, menuOpen: true, classicOpen: false,

    init() {
      this.hud = $("#hud"); this.prompt = $("#prompt"); this.hint = $("#hint");
      this.modal = $("#modal"); this.modalBody = $("#modal .modal-body"); this.modalTitle = $("#modal-title"); this.modalBadge = $("#modal .modal-badge");
      this.dlg = $("#dialog"); this.toasts = $("#toasts"); this.banner = $("#zone-banner"); this.fadeEl = $("#fade");
      $("#modal .modal-close").addEventListener("click", () => this.closeModal());
      this.modal.addEventListener("mousedown", (e) => { if (e.target === this.modal) this.closeModal(); });
      this.modal.addEventListener("click", (e) => this.handleModalClick(e));
      this.modal.addEventListener("submit", (e) => this.handleForm(e));
      this.dlg.addEventListener("click", () => this.advanceDialog());

      // HUD
      const acts = $("#hud-actions");
      acts.innerHTML = [
        ["map", "Mapa", "M", "map"], ["quest", "Missões", "Q", "quests"], ["sound", "Áudio", "", "audio"],
        ["gear", "Ajustes", "", "settings"], ["pause", "Menu", "ESC", "pause"],
      ].map(([i, l, k, a]) => `<button class="hud-btn" data-hud="${a}" aria-label="${l}${k ? ` (${k})` : ""}" data-tip="${l}${k ? " · " + k : ""}"><span class="hb-ico">${ICON[i]}</span></button>`).join("");
      $("#hotbar").innerHTML = [["Shift", "Dash", "dash"], ["Espaço", "Pular", "jump"], ["E", "Interagir", "act"]].map(([k, l, id]) => `<div class="slot" data-slot="${id}"><kbd>${k}</kbd><span>${l}</span><i class="cd"></i></div>`).join("");
      setInterval(() => this.updateHotbar(), 90);
      const cdx = $("#codex");
      cdx.addEventListener("click", (e) => this.handleCodexClick(e));
      cdx.addEventListener("mousedown", (e) => { if (e.target === cdx) this.closeCodex(); });
      acts.addEventListener("click", (e) => {
        const b = e.target.closest("[data-hud]"); if (!b) return;
        GameAudio.play("select");
        ({ map: () => this.openMap(), quests: () => this.openQuests(), audio: () => this.toggleAudio(), settings: () => this.openSettings(), pause: () => this.openPause() })[b.dataset.hud]();
      });
      $("#minimap-btn").addEventListener("click", () => this.openMap());
      $("#hud-name").textContent = D().profile.shortName;
      $("#hud-role").textContent = D().profile.role;
      this.drawAvatar($("#hud-avatar"));
      $("#area-pips").innerHTML = WorldMap.ZONES.map((z) => `<span class="pip" data-zone="${z.id}" style="--c:${z.color}" title="Área ${z.n}: ${z.title}"></span>`).join("");
      Game.onZoneChange = (z) => this.updateLocation(z);
      this.updateLocation(null);

      // toque
      Input.bindJoystick($("#joy-base"), $("#joy-knob"));
      $("#touch-e").addEventListener("pointerdown", (e) => { e.preventDefault(); this.actionKey(); });
      $("#touch-pause").addEventListener("click", () => this.openPause());
      $("#touch-jump").addEventListener("pointerdown", (e) => { e.preventDefault(); this.jump(); });
      $("#touch-dash").addEventListener("pointerdown", (e) => { e.preventDefault(); this.dash(); });
      $("#cine-skip").addEventListener("click", () => Cutscene.skip());

      State.on((type, p) => {
        if (type === "achievement") { this.toast(`<b>Conquista desbloqueada</b><span>${esc(p.title)}</span>`, p.badge, "ach"); GameAudio.play("achievement"); }
        if (type === "quest") { this.toast(`<b>Missão concluída</b><span>${esc(p.title)}</span>`, "✓", "quest"); GameAudio.play("quest"); }
        this.updateHud();
      });
      Game.onZoneEnter = (z, silent) => this.enterZone(z, silent);
      Game.onTargetChange = (o) => this.setPrompt(o);
      this.buildMinimap();
      this.updateHud();
      setInterval(() => this.drawMinimap(), 120);
      this.renderClassic();
    },

    /* ----------------------------------------------- estado de bloqueio */
    isBlocking() { return this.menuOpen || this.classicOpen || this.codexOpen || !!this.cutscene || !!this.dialogState || this.modalStack.length > 0; },
    sync() {
      const block = this.isBlocking();
      Game.paused = block;
      if (block) Input.clear();
      const playing = !this.menuOpen && !this.classicOpen;
      this.hud.hidden = !playing;
      const touchMode = State.data.settings.touch;
      $("#touch").hidden = !(playing && !this.cutscene && !this.codexOpen && !this.modalStack.length && (touchMode === "always" || (touchMode === "auto" && isTouch())));
      document.body.classList.toggle("is-playing", playing);
    },

    /* ----------------------------------------------------------- HUD */
    updateLocation(z) {
      const el = $("#hud-location"), name = z ? z.title : "Praça central", color = z ? z.color : "#4fe3c1";
      el.style.setProperty("--c", color);
      el.querySelector(".loc-name").textContent = z ? `Área ${z.n} · ${z.title}` : name;
      $("#mm-zone").textContent = name;
      el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse");
    },
    updateHotbar() {
      if (this.hud.hidden || !Game.player) return;
      const P = Game.player, block = this.isBlocking();
      const dash = $('#hotbar [data-slot="dash"]'), jump = $('#hotbar [data-slot="jump"]'), act = $('#hotbar [data-slot="act"]');
      dash.classList.toggle("cool", P.dashCd > 0); dash.style.setProperty("--cd", (P.dashCd / 0.5).toFixed(2));
      jump.classList.toggle("cool", P.z > 0);
      act.classList.toggle("ready", !!Game.target && !block);
    },
    updateHud() {
      const pct = Math.round(State.progress() * 100), L = this.level();
      $("#progress-fill").style.width = (L.done ? 100 : Math.round(L.frac * 100)) + "%";
      $("#progress-label").textContent = `${pct}% explorado`;
      const lv = $("#hud-level"); if (lv.textContent !== String(L.lvl)) { const up = lv.textContent && Number(lv.textContent) < L.lvl; lv.textContent = L.lvl; if (up) { lv.classList.remove("up"); void lv.offsetWidth; lv.classList.add("up"); this.toast(`<b>Subiu de nível</b><span>Nível ${L.lvl} de exploração</span>`, "↑", "quest"); } }
      $("#progress-bar").setAttribute("aria-valuenow", pct);
      document.querySelectorAll("#area-pips .pip").forEach((p) => p.classList.toggle("on", State.hasVisited(p.dataset.zone)));
      const q = QUESTS.find((x) => !State.data.questsDone.includes(x.id));
      const qd = State.data.questsDone.length;
      $("#quest-tracker").innerHTML = q
        ? `<div class="qt-top"><span class="qt-label">Missão atual</span><span class="qt-count">${qd}/${QUESTS.length}</span></div><strong>${esc(q.title)}</strong><span class="qt-desc">${esc(q.desc)}</span><div class="qbar"><span style="width:${Math.round(Math.min(1, q.progress(State.data, D())) * 100)}%"></span></div>${q.count ? `<small>${q.count(State.data)}</small>` : ""}`
        : `<div class="qt-top"><span class="qt-label">Missões</span><span class="qt-count">${qd}/${QUESTS.length}</span></div><strong>Todas concluídas</strong><span class="qt-desc">Obrigado por explorar o portfólio.</span>`;
      const mute = !State.data.settings.sfx && !State.data.settings.music;
      const ab = document.querySelector('[data-hud="audio"]'); if (ab) { ab.innerHTML = mute ? ICON.mute : ICON.sound; ab.setAttribute("aria-pressed", String(!mute)); }
    },
    setPrompt(o) {
      if (!o) { this.prompt.classList.remove("show"); return; }
      const key = isTouch() && State.data.settings.touch !== "never" ? "Toque em E" : "E";
      const z = o.zone ? WorldMap.zone(o.zone) : null;
      this.prompt.style.setProperty("--c", z ? z.color : "#4fe3c1");
      this.prompt.innerHTML = `<kbd>${key}</kbd><span class="pr-text"><strong>${esc(o.prompt || "Interagir")}</strong><small>${esc(o.label || "")}${State.hasSeen(o.id) ? "" : " · novo"}</small></span>`;
      this.prompt.classList.add("show");
    },
    showHint(text) { this.hint.innerHTML = text; this.hint.classList.add("show"); },
    hideHint() { this.hint.classList.remove("show"); },
    enterZone(z, silent) {
      if (!z) return;
      const first = State.markVisited(z.id);
      if (silent && !first) return;
      this.banner.style.setProperty("--c", z.color);
      this.banner.innerHTML = `<span>Área ${z.n}</span><strong>${esc(z.title)}</strong><em>${esc(z.place)}</em>`;
      this.banner.classList.remove("show"); void this.banner.offsetWidth; this.banner.classList.add("show");
      clearTimeout(this._bt); this._bt = setTimeout(() => this.banner.classList.remove("show"), 2600);
      GameAudio.play("zone");
      if (first && Cutscene.enabled()) setTimeout(() => { if (!this.isBlocking()) Cutscene.zoneIntro(z); }, silent ? 380 : 60);
      document.body.classList.remove("zone-flash"); void document.body.offsetWidth; document.body.classList.add("zone-flash");
    },
    toast(html, badge, kind) {
      const el = document.createElement("div");
      el.className = "toast " + (kind || "");
      el.innerHTML = `<span class="toast-badge">${esc(badge || "!")}</span><div class="toast-body">${html}</div><i class="toast-shine" aria-hidden="true"></i>`;
      this.toasts.appendChild(el);
      while (this.toasts.children.length > 3) this.toasts.firstElementChild.remove();
      setTimeout(() => el.classList.add("out"), 3600);
      setTimeout(() => el.remove(), 4200);
    },
    drawAvatar(cv, scale) {
      if (!cv) return;
      const spr = Sprites.charFrame(Object.assign({ id: "player" }, D().profile.avatar), "down", 0, false);
      const g = cv.getContext("2d"); cv.width = spr.width; cv.height = spr.height; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(spr, 0, 0);
    },

    /* ------------------------------------------- tela inicial: arquivo de save */
    renderSaveCard() {
      const d = State.data, L = this.level(), has = d.started;
      const last = d.lastPlayed ? new Date(d.lastPlayed) : null;
      const when = last ? last.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }) + ", " + last.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : null;
      const gems = WorldMap.ZONES.map((z) => `<span class="pip ${State.hasVisited(z.id) ? "on" : ""}" style="--c:${z.color}" title="Área ${z.n}: ${z.title}"></span>`).join("");
      $("#save-card").innerHTML = `
        <div class="sc-head"><span class="sc-slot">${has ? "Arquivo 1" : "Arquivo vazio"}</span>${when ? `<span class="sc-when">Jogado em ${esc(when)}</span>` : ""}</div>
        <div class="sc-body">
          <div class="sc-avatar"><canvas id="sc-avatar" width="18" height="26" aria-hidden="true"></canvas></div>
          <div class="sc-info">
            <strong>${esc(D().profile.name)}</strong>
            <span>${has ? `Nível ${L.lvl}` : "Começa na praça central"}</span>
            <div class="xpbar"><span style="width:${L.done ? 100 : Math.round(L.frac * 100)}%"></span></div>
            <div class="sc-gems" aria-label="${d.visited.length} de 7 áreas visitadas">${gems}</div>
          </div>
        </div>
        <dl class="sc-stats">
          <div><dt>Explorado</dt><dd>${L.pct}%</dd></div>
          <div><dt>Missões</dt><dd>${d.questsDone.length}/${QUESTS.length}</dd></div>
          <div><dt>Conquistas</dt><dd>${d.achievements.length}/${ACHIEVEMENTS.length}</dd></div>
        </dl>`;
      const cv = $("#sc-avatar"), g = cv.getContext("2d"), pal = Object.assign({ id: "player" }, D().profile.avatar);
      cancelAnimationFrame(this._scRaf); let t = 0, last2 = performance.now();
      const loop = (ts) => {
        if (!this.menuOpen) return;
        t += (ts - last2) / 1000; last2 = ts;
        const red = State.data.settings.reduceMotion;
        const spr = Sprites.charFrame(pal, "down", red ? 0 : Math.floor(t * 1.6) % 2, false, !red && t % 3.4 < 0.13);
        cv.width = spr.width; cv.height = spr.height; g.clearRect(0, 0, 99, 99); g.drawImage(spr, 0, 0);
        this._scRaf = requestAnimationFrame(loop);
      };
      this._scRaf = requestAnimationFrame(loop);
      const c = D().contact;
      $("#menu-socials").innerHTML = [
        ["GitHub", c.github, "code"], ["Instagram", c.instagram && c.instagram.url, "camera"], ["WhatsApp", whatsappUrl(), "phone"], ["E-mail", "mailto:" + c.email, "mail"],
      ].filter((x) => x[1]).map(([l, u, i]) => `<a href="${esc(u)}" ${/^https?:/.test(u) ? 'target="_blank" rel="noopener noreferrer"' : ""} aria-label="${l}" data-tip="${l}">${SOCIAL[i]}</a>`).join("");
    },

    /* ------------------------------------------------------- minimapa */
    buildMinimap() {
      const W = WorldMap.W * 16, H = WorldMap.H * 16, s = 0.125;
      const c = Sprites.canvas(Math.round(W * s), Math.round(H * s)); const g = c.getContext("2d");
      g.imageSmoothingEnabled = true; g.drawImage(WorldMap.staticCanvas, 0, 0, c.width, c.height);
      g.fillStyle = "rgba(10,10,30,0.25)"; g.fillRect(0, 0, c.width, c.height);
      this.miniBase = c; this.miniScale = s;
      const mm = $("#minimap"); mm.width = c.width; mm.height = c.height;
    },
    drawMinimap(target, big) {
      const cv = target || $("#minimap"); if (!cv || !this.miniBase) return;
      if (!target && this.hud.hidden) return;
      const g = cv.getContext("2d"); const s = cv.width / (WorldMap.W * 16);
      g.drawImage(this.miniBase, 0, 0, cv.width, cv.height);
      WorldMap.ZONES.forEach((z) => {
        const v = State.hasVisited(z.id);
        g.fillStyle = v ? z.color + "55" : "rgba(10,10,30,0.55)"; g.strokeStyle = v ? z.color : "rgba(255,255,255,0.35)"; g.lineWidth = big ? 2 : 1;
        g.fillRect(z.x * 16 * s, z.y * 16 * s, z.w * 16 * s, z.h * 16 * s); g.strokeRect(z.x * 16 * s + 0.5, z.y * 16 * s + 0.5, z.w * 16 * s - 1, z.h * 16 * s - 1);
        g.fillStyle = "#fff"; g.font = `bold ${big ? 11 : 9}px "Pixelify Sans", monospace`; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText(big ? `${z.n} · ${z.title.split(" ")[0]}` : (v ? String(z.n) : "?"), (z.x + z.w / 2) * 16 * s, (z.y + z.h / 2) * 16 * s);
      });
      const p = Game.player, on = Math.floor(performance.now() / 400) % 2;
      g.fillStyle = on ? "#ffffff" : "#4fe3c1"; const r = big ? 5 : 2.5;
      g.beginPath(); g.arc(p.x * s, p.y * s, r, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#17121f"; g.lineWidth = 1; g.stroke();
    },

    /* --------------------------------------------------------- diálogo */
    dialog(lines, onDone) {
      if (!lines || !lines.length) return onDone && onDone();
      this.dialogState = { lines, i: 0, onDone, typed: 0, full: false };
      this.dlg.hidden = false;
      this.sync();
      this.showLine();
    },
    showLine() {
      const st = this.dialogState; const line = st.lines[st.i];
      $(".dlg-name", this.dlg).textContent = line.who || "";
      this.drawPortrait(line.who);
      const el = $(".dlg-text", this.dlg);
      clearInterval(st.timer);
      if (State.data.settings.reduceMotion) { el.textContent = line.text; st.full = true; return; }
      st.full = false; st.typed = 0; el.textContent = "";
      st.timer = setInterval(() => {
        st.typed += 2; el.textContent = line.text.slice(0, st.typed);
        if (st.typed % 4 === 0) GameAudio.play("type");
        if (st.typed >= line.text.length) { clearInterval(st.timer); st.full = true; }
      }, 22);
    },
    advanceDialog() {
      const st = this.dialogState; if (!st) return;
      if (!st.full) { clearInterval(st.timer); $(".dlg-text", this.dlg).textContent = st.lines[st.i].text; st.full = true; return; }
      st.i++;
      if (st.i < st.lines.length) { GameAudio.play("select"); this.showLine(); return; }
      clearInterval(st.timer);
      this.dialogState = null; this.dlg.hidden = true;
      this.sync();
      if (st.onDone) st.onDone();
    },
    drawPortrait(who) {
      const cv = $(".portrait", this.dlg), g = cv.getContext("2d");
      g.clearRect(0, 0, cv.width, cv.height);
      let spr;
      if (who === "Byte") spr = Sprites.robotFrame(0);
      else if (who === "Visitante") spr = Sprites.charFrame({ id: "visitor", hair: "#d9a441", hairLight: "#f0c46a", skin: "#e8b894", skinShade: "#c99472", hoodie: "#6d3a4f", hoodieLight: "#8a4c66", accent: "#ffd166", pants: "#2c3044", shoes: "#3a2620" }, "down", 0, false);
      else if (Game.target && Game.target.type !== "npc") spr = Sprites.object(Game.target.type, 0, Game.target.opts);
      else spr = Sprites.robotFrame(0);
      const s = Math.max(1, Math.floor(Math.min(cv.width / spr.width, cv.height / spr.height)));
      g.imageSmoothingEnabled = false;
      g.drawImage(spr, Math.round((cv.width - spr.width * s) / 2), Math.round((cv.height - spr.height * s) / 2), spr.width * s, spr.height * s);
    },
    guideDialog() {
      const next = WorldMap.ZONES.find((z) => !State.hasVisited(z.id));
      const lines = [];
      if (!State.data.tutorialDone) {
        lines.push(
          { who: "Byte", text: `Olá, visitante! Eu sou o Byte, assistente deste mundo. Aqui você conhece o portfólio de ${D().profile.name}.` },
          { who: "Byte", text: isTouch() ? "Use o joystick no canto da tela para andar e o botão E para interagir com objetos e pessoas." : "Ande com W A S D ou com as setas. Shift dá um dash, Espaço pula e E interage com objetos e pessoas." },
          { who: "Byte", text: "Objetos com um ! amarelo ainda não foram explorados. Cada área visitada desbloqueia uma conquista." },
          { who: "Byte", text: "M abre o mapa com viagem rápida e a lista de todo o conteúdo. ESC abre a pausa, onde também fica o Portfólio Tradicional." },
          { who: "Byte", text: "São 7 áreas ao redor desta praça. Boa exploração!" },
        );
      } else if (next) {
        const dirs = { about: "a noroeste", skills: "ao norte", projects: "a nordeste", exp: "a oeste", edu: "ao sul", testi: "a leste", contact: "a sudeste" };
        lines.push({ who: "Byte", text: `Sugestão de próxima parada: Área ${next.n} — ${next.title}, ${dirs[next.id]} da praça.` }, { who: "Byte", text: "Se preferir, aperte M e use a viagem rápida." });
      } else {
        lines.push({ who: "Byte", text: "Você visitou todas as áreas! Se quiser falar com o Matheus, a Central de Contato fica a sudeste." });
      }
      this.dialog(lines, () => { if (!State.data.tutorialDone) { State.data.tutorialDone = true; State.save(); } });
    },

    /* ----------------------------------------------------------- modais */
    openModal(opts) {
      if (this.dialogState) { clearInterval(this.dialogState.timer); this.dialogState = null; this.dlg.hidden = true; }
      if (opts.replace) this.modalStack.pop();
      this.modalStack.push(opts);
      this.renderModal();
      GameAudio.play("open");
      this.sync();
    },
    renderModal() {
      const o = this.modalStack[this.modalStack.length - 1];
      this.modal.hidden = false;
      this.modal.style.setProperty("--c", o.color || "#4fe3c1");
      this.modal.className = "modal " + (o.cls || "");
      this.modalTitle.textContent = o.title;
      this.modalBadge.textContent = o.badge || "";
      this.modalBadge.hidden = !o.badge;
      this.modalBody.innerHTML = typeof o.body === "function" ? o.body() : o.body;
      this.modalBody.scrollTop = 0;
      this.modalBody.querySelectorAll("canvas[data-avatar]").forEach((c) => this.drawAvatar(c));
      this.loadRepos(this.modalBody);
      if (o.after) o.after(this.modalBody);
      const back = $("#modal .modal-back");
      back.hidden = this.modalStack.length < 2;
      back.onclick = () => this.closeModal();
      const focusable = this.modalBody.querySelector("[autofocus]") || $("#modal .modal-close");
      setTimeout(() => focusable.focus({ preventScroll: true }), 30);
    },
    closeModal(all) {
      if (!this.modalStack.length) return;
      const o = all ? null : this.modalStack.pop();
      if (all) this.modalStack.length = 0;
      if (o && o.onClose) o.onClose();
      GameAudio.play("close");
      if (this.modalStack.length) this.renderModal();
      else { this.modal.hidden = true; $("#game").focus({ preventScroll: true }); }
      this.sync();
    },
    handleModalClick(e) {
      const t = e.target.closest("[data-open],[data-goto],[data-classic],[data-action],a[data-track]");
      if (!t) return;
      if (t.matches("a[data-track]")) { const id = t.dataset.track; if (id) State.markSeen(id); return; }
      if (t.dataset.open) { GameAudio.play("select"); this.openContent(t.dataset.open, t.dataset.id); }
      if (t.dataset.goto) { GameAudio.play("select"); this.travel(t.dataset.goto); }
      if (t.hasAttribute("data-classic")) this.openClassic();
      if (t.dataset.action) this.modalAction(t.dataset.action, t);
    },
    /** Abre uma janela de conteúdo (do jogo ou da navegação acessível). */
    openContent(key, id) {
      const m = META[key] || { t: key, z: "about" };
      const z = WorldMap.zone(m.z);
      let title = m.t;
      const d = D();
      if (key === "skill") title = d.skills.find((s) => s.id === id).name;
      if (key === "project") title = d.projects.find((p) => p.id === id).name.replace(/^⚠\s*/, "");
      if (key === "experienceItem") title = "Missão " + (d.experience.findIndex((e) => e.id === id) + 1);
      if (key === "channel") title = (channels().find((c) => c.id === id) || {}).label || "Contato";
      this.openModal({ title, badge: `Área ${z.n}`, color: z.color, body: () => (id ? C[key](id) : C[key]()), cls: "content" });
    },
    openFromObject(o) {
      State.markSeen(o.id);
      const a = o.action;
      const map = { panel: [a.panel], skill: ["skill", a.id], project: ["project", a.id], experience: ["experienceItem", a.id], education: ["educationItem", a.id], certificate: ["certificate", a.id], testimonial: ["testimonial", a.id], contact: ["channel", a.id] };
      const args = map[a.kind];
      if (args) this.openContent(args[0], args[1]);
    },
    handleForm(e) {
      const form = e.target.closest(".contact-form"); if (!form) return;
      e.preventDefault();
      const st = $(".form-status", form);
      const name = form.name.value.trim(), email = form.email.value.trim(), message = form.message.value.trim();
      if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) { st.textContent = "Preencha nome, um e-mail válido e a mensagem."; st.className = "form-status err"; return; }
      State.markSeen("contact-form");
      const cfg = D().contact.form || {};
      if (cfg.formEndpoint) {
        st.textContent = "Enviando…"; st.className = "form-status";
        fetch(cfg.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
          .then((r) => { if (!r.ok) throw new Error(); st.textContent = "Mensagem enviada! Obrigado pelo contato."; st.className = "form-status ok"; form.reset(); })
          .catch(() => { st.textContent = "Não foi possível enviar agora. Tente pelo e-mail ou WhatsApp."; st.className = "form-status err"; });
        return;
      }
      const subject = encodeURIComponent(`Contato pelo portfólio — ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${D().contact.email}?subject=${subject}&body=${body}`;
      st.textContent = "Abrindo seu aplicativo de e-mail com a mensagem pronta…"; st.className = "form-status ok";
    },

    /** Lista "Mais no GitHub" carregada da API pública do GitHub (como no site original). */
    loadRepos(root) {
      const boxes = root.querySelectorAll("[data-repos]"); if (!boxes.length) return;
      const featured = D().projects.map((p) => (p.repo || "").toLowerCase());
      const render = (list) => boxes.forEach((b) => {
        if (!list) { b.innerHTML = `<p class="muted">Não foi possível carregar os repositórios agora. ${linkBtn(D().githubProfile, "Abrir o GitHub", { icon: "ext" })}</p>`; return; }
        const items = list.filter((r) => !r.fork && !featured.includes(r.html_url.toLowerCase())).slice(0, 9);
        b.innerHTML = items.length ? items.map((r) => `<a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(r.name)}</strong><span>${esc(r.description || "Sem descrição")}</span><small>${esc(r.language || "")}${r.stargazers_count ? " · ★ " + r.stargazers_count : ""}</small></a>`).join("") : `<p class="muted">Nenhum outro repositório público.</p>`;
      });
      if (this._repos !== undefined) return render(this._repos);
      if (!this._reposP) {
        this._reposP = fetch(`https://api.github.com/users/${encodeURIComponent(D().githubUser)}/repos?sort=updated&per_page=30`)
          .then((r) => (r.ok ? r.json() : null)).catch(() => null).then((j) => (this._repos = Array.isArray(j) ? j : null));
      }
      this._reposP.then(render);
    },

    /* ================================================ MENU DO JOGO (CODEX) */
    codexOpen: false, codexTab: "missoes",
    level() { const p = State.progress(); return { lvl: 1 + Math.floor(p * 9 + 1e-6), frac: (p * 9) % 1, pct: Math.round(p * 100), done: p >= 1 }; },
    codexTabs() {
      return {
        mapa: { label: "Mapa", icon: "map", key: "M", html: () => this.tabMap(), after: (r) => this.afterMap(r) },
        missoes: { label: "Missões", icon: "quest", key: "Q", html: () => this.tabQuests() },
        conquistas: { label: "Conquistas", icon: "trophy", html: () => this.tabAchievements() },
        ajustes: { label: "Ajustes", icon: "gear", html: () => this.tabSettings(), after: (r) => this.afterSettings(r) },
        controles: { label: "Controles", icon: "pad", html: () => this.tabControls() },
      };
    },
    openCodex(tab) {
      if (this.menuOpen || this.classicOpen) return;
      if (this.dialogState) { clearInterval(this.dialogState.timer); this.dialogState = null; this.dlg.hidden = true; }
      if (tab) this.codexTab = tab;
      const first = !this.codexOpen;
      this.codexOpen = true;
      $("#codex").hidden = false;
      if (first) { GameAudio.play("open"); this.renderCodexSide(); this.codexAnim(); }
      this.renderCodexTab();
      this.sync();
    },
    closeCodex() {
      if (!this.codexOpen) return;
      this.codexOpen = false; $("#codex").hidden = true;
      cancelAnimationFrame(this._codexRaf);
      GameAudio.play("close"); this.sync(); $("#game").focus({ preventScroll: true });
    },
    codexSwitch(dir) {
      const keys = Object.keys(this.codexTabs()); const i = keys.indexOf(this.codexTab);
      this.codexTab = keys[(i + dir + keys.length) % keys.length]; GameAudio.play("select"); this.renderCodexTab(true);
    },
    renderCodexSide() {
      const p = D().profile, L = this.level();
      $("#codex .codex-role").textContent = p.role;
      $("#codex-lvl").textContent = L.lvl;
      $("#codex-xp").style.width = (L.done ? 100 : Math.round(L.frac * 100)) + "%";
      $("#codex-xp-label").textContent = L.done ? "Portfólio 100% explorado" : `${L.pct}% do portfólio explorado`;
      const stats = (p.stats || []).slice(0, 4).map((x) => `<div><dd>${esc(x.value)}</dd><dt>${esc(x.label)}</dt></div>`).join("");
      $("#codex-stats").innerHTML = stats;
    },
    codexAnim() {
      const cv = $("#codex-avatar"), g = cv.getContext("2d"), pal = Object.assign({ id: "player" }, D().profile.avatar);
      const dirs = ["down", "right", "up", "left"]; let t = 0, last = performance.now();
      const loop = (ts) => {
        if (!this.codexOpen) return;
        t += (ts - last) / 1000; last = ts;
        const red = State.data.settings.reduceMotion;
        const dir = red ? "down" : dirs[Math.floor(t / 2.2) % 4];
        const spr = Sprites.charFrame(pal, dir, red ? 0 : Math.floor(t * 7) % 4, !red, !red && t % 3.1 < 0.12);
        cv.width = spr.width; cv.height = spr.height; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(spr, 0, 0);
        this._codexRaf = requestAnimationFrame(loop);
      };
      this._codexRaf = requestAnimationFrame(loop);
    },
    renderCodexTab(focusTab) {
      const tabs = this.codexTabs(), cur = tabs[this.codexTab];
      $("#codex-tabs").innerHTML = Object.entries(tabs).map(([id, t]) => `<button role="tab" id="tab-${id}" class="codex-tab" aria-selected="${id === this.codexTab}" tabindex="${id === this.codexTab ? 0 : -1}" data-tab="${id}">${ICON[t.icon]}<span>${t.label}</span>${t.key ? `<kbd>${t.key}</kbd>` : ""}</button>`).join("");
      const panel = $("#codex-panel");
      panel.setAttribute("aria-labelledby", "tab-" + this.codexTab);
      panel.innerHTML = cur.html(); panel.scrollTop = 0;
      if (cur.after) cur.after(panel);
      if (focusTab) $("#tab-" + this.codexTab).focus({ preventScroll: true });
      else setTimeout(() => { const b = $("#tab-" + this.codexTab); if (b && this.codexOpen) b.focus({ preventScroll: true }); }, 20);
    },
    handleCodexClick(e) {
      const tab = e.target.closest("[data-tab]");
      if (tab) { this.codexTab = tab.dataset.tab; GameAudio.play("select"); return this.renderCodexTab(true); }
      const t = e.target.closest("[data-goto],[data-obj],[data-classic],[data-action],[data-open]");
      if (!t) return;
      if (t.dataset.goto) { GameAudio.play("select"); return this.travel(t.dataset.goto); }
      if (t.dataset.obj) {
        const o = WorldMap.objects.find((x) => x.id === t.dataset.obj); GameAudio.play("select");
        if (o.action.kind === "panel" || ["skill", "project", "experience", "education", "certificate", "testimonial", "contact"].includes(o.action.kind)) return this.openFromObject(o);
        this.closeCodex(); return Interactions.trigger(o);
      }
      if (t.dataset.open) return this.openContent(t.dataset.open, t.dataset.id);
      if (t.hasAttribute("data-classic")) { this.closeCodex(); return this.openClassic(); }
      const a = t.dataset.action;
      if (a === "resume") return this.closeCodex();
      if (a === "menu") { this.closeCodex(); return Main.showMenu(); }
      if (a === "reset") {
        if (!t.dataset.armed) { t.dataset.armed = "1"; t.textContent = "Clique de novo para confirmar"; return; }
        State.reset(); Game.teleport(WorldMap.SPAWN.x, WorldMap.SPAWN.y, "up"); Game.currentZone = undefined; this.updateHud(); this.renderCodexSide();
        t.textContent = "Progresso zerado"; return;
      }
    },
    tabQuests() {
      const d = State.data, done = d.questsDone.length;
      return `<header class="tab-head"><h3>Missões</h3><p>${done} de ${QUESTS.length} concluídas</p></header>
        <div class="xpbar wide"><span style="width:${Math.round((done / QUESTS.length) * 100)}%"></span></div>
        <ol class="quests">${QUESTS.map((q) => {
          const ok = d.questsDone.includes(q.id), pr = Math.min(1, q.progress(d, D()));
          return `<li class="${ok ? "done" : ""}"><span class="check" aria-hidden="true">${ok ? "✓" : ""}</span><div><strong>${esc(q.title)}</strong><span>${esc(q.desc)}</span>${!ok && q.count ? `<div class="qbar"><span style="width:${Math.round(pr * 100)}%"></span></div><small>${q.count(d)}</small>` : ""}</div><span class="sr-only">${ok ? "concluída" : "pendente"}</span></li>`;
        }).join("")}</ol>`;
    },
    tabAchievements() {
      const d = State.data;
      return `<header class="tab-head"><h3>Conquistas</h3><p>${d.achievements.length} de ${ACHIEVEMENTS.length} desbloqueadas</p></header>
        <ul class="achievements">${ACHIEVEMENTS.map((a) => { const on = d.achievements.includes(a.id); return `<li class="${on ? "on" : ""}"><span class="ach-badge">${on ? esc(a.badge) : "?"}</span><div><strong>${on ? esc(a.title) : "Bloqueada"}</strong><span>${esc(a.desc)}</span></div></li>`; }).join("")}</ul>`;
    },
    tabMap() {
      const zones = WorldMap.ZONES.map((z) => {
        const items = WorldMap.objects.filter((o) => o.zone === z.id && o.interactive);
        const seen = items.filter((o) => State.hasSeen(o.id)).length;
        const visited = State.hasVisited(z.id);
        return `<section class="map-zone ${visited ? "visited" : ""}" style="--c:${z.color}">
          <header><span class="zone-n">${z.n}</span><div><h4>${esc(z.title)}</h4><p>${esc(z.place)}</p></div>
          <button class="btn btn-small" data-goto="${z.id}" aria-label="Viajar até ${esc(z.title)}">Ir até lá</button></header>
          <div class="qbar"><span style="width:${items.length ? Math.round((seen / items.length) * 100) : 0}%"></span></div>
          <details><summary>${seen} de ${items.length} itens descobertos</summary>
          <ul>${items.map((o) => `<li><button class="linklike ${State.hasSeen(o.id) ? "seen" : ""}" data-obj="${esc(o.id)}">${esc(o.label)}</button></li>`).join("")}</ul></details></section>`;
      }).join("");
      return `<header class="tab-head"><h3>Mapa</h3><p>Viaje até qualquer área ou abra o conteúdo direto pela lista, sem precisar andar.</p></header>
        <div class="map-wrap"><canvas id="bigmap" aria-label="Mapa do mundo com as 7 áreas e a sua posição"></canvas><button class="btn btn-small map-home" data-goto="plaza">Voltar à praça</button></div>
        <div class="map-zones">${zones}</div>`;
    },
    afterMap(root) {
      const cv = root.querySelector("#bigmap");
      cv.width = this.miniBase.width * 3; cv.height = this.miniBase.height * 3;
      this.drawMinimap(cv, true);
    },
    tabSettings() {
      const s = State.data.settings;
      return `<header class="tab-head"><h3>Ajustes</h3><p>Ficam salvos neste navegador.</p></header>
        <form class="settings" onsubmit="return false">
          <fieldset><legend>Áudio</legend>
            <label class="toggle"><input type="checkbox" name="sfx" ${s.sfx ? "checked" : ""}><span>Efeitos sonoros</span></label>
            <label class="toggle"><input type="checkbox" name="music" ${s.music ? "checked" : ""}><span>Música</span></label>
            <label class="range"><span>Volume</span><input type="range" name="volume" min="0" max="1" step="0.05" value="${s.volume}"></label>
          </fieldset>
          <fieldset><legend>Experiência</legend>
            <label class="toggle"><input type="checkbox" name="cutscenes" ${s.cutscenes !== false ? "checked" : ""}><span>Cutscenes de abertura e das áreas</span></label>
            <label class="toggle"><input type="checkbox" name="reduceMotion" ${s.reduceMotion ? "checked" : ""}><span>Reduzir movimento e animações</span></label>
            <label class="select"><span>Controles de toque</span><select name="touch">
              <option value="auto" ${s.touch === "auto" ? "selected" : ""}>Automático</option>
              <option value="always" ${s.touch === "always" ? "selected" : ""}>Sempre mostrar</option>
              <option value="never" ${s.touch === "never" ? "selected" : ""}>Nunca mostrar</option></select></label>
          </fieldset>
          <fieldset><legend>Progresso</legend>
            <p class="muted">Apaga missões, conquistas e áreas visitadas. Os ajustes continuam.</p>
            <button type="button" class="btn btn-danger" data-action="reset">Zerar progresso salvo</button>
          </fieldset>
        </form>`;
    },
    afterSettings(root) {
      root.querySelector("form").addEventListener("change", (e) => {
        const f = e.currentTarget; const st = State.data.settings;
        st.sfx = f.sfx.checked; st.music = f.music.checked; st.cutscenes = f.cutscenes.checked; st.reduceMotion = f.reduceMotion.checked; st.touch = f.touch.value; st.volume = parseFloat(f.volume.value);
        Main.applySettings(); State.save(); this.updateHud();
      });
    },
    controlsHtml() {
      return `<table class="keys"><tbody>
          <tr><td><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ou setas</td><td>Andar</td></tr>
          <tr><td><kbd>Shift</kbd></td><td>Dash, uma arrancada rápida</td></tr>
          <tr><td><kbd>Espaço</kbd></td><td>Pular</td></tr>
          <tr><td><kbd>E</kbd> ou <kbd>Enter</kbd></td><td>Interagir, avançar diálogo, pular cutscene</td></tr>
          <tr><td><kbd>ESC</kbd></td><td>Abrir e fechar este menu</td></tr>
          <tr><td><kbd>M</kbd></td><td>Mapa com viagem rápida</td></tr>
          <tr><td><kbd>Q</kbd></td><td>Missões</td></tr>
          <tr><td><kbd>←</kbd> <kbd>→</kbd></td><td>Trocar de aba neste menu</td></tr>
        </tbody></table>
        <h4>No celular e tablet</h4>
        <p>Arraste o joystick no canto esquerdo para andar. O botão <strong>E</strong> interage, <strong>⤒</strong> pula, <strong>»</strong> dá dash e <strong>II</strong> abre o menu.</p>
        <h4>Sem jogar</h4>
        <p>Tudo o que existe no mapa também está na aba Mapa e no <button class="linklike" data-classic>portfólio tradicional</button>.</p>`;
    },
    tabControls() { return `<header class="tab-head"><h3>Controles</h3><p>Teclado, toque e atalhos.</p></header>${this.controlsHtml()}`; },

    openPause() { this.openCodex(); },
    openQuests() { this.openCodex("missoes"); },
    openMap() { this.openCodex("mapa"); },
    openSettings() { this.openCodex("ajustes"); },
    openControls() {
      if (!this.menuOpen) return this.openCodex("controles");
      this.openModal({ title: "Controles", color: "#f6c35b", body: this.controlsHtml() });
    },
    modalAction(a) {
      GameAudio.play("select");
      if (a === "resume") return this.closeModal(true);
      if (a === "map") { this.closeModal(true); return this.openMap(); }
    },
    toggleAudio() {
      const s = State.data.settings; const on = !(s.sfx || s.music);
      s.sfx = on; s.music = on; Main.applySettings(); State.save(); this.updateHud();
      this.toast(`<b>Áudio ${on ? "ligado" : "desligado"}</b><span>Ajuste o volume no menu, em Ajustes.</span>`, on ? "♪" : "×");
    },
    travel(zoneId) {
      const go = () => {
        if (zoneId === "plaza") Game.teleport(WorldMap.SPAWN.x, WorldMap.SPAWN.y, "up");
        else { const e = WorldMap.zoneEntry(zoneId); Game.teleport(e.x, e.y, e.dir); }
      };
      this.closeModal(true); this.closeCodex();
      this.banner.classList.remove("show");
      GameAudio.play("warp");
      this.fade(go);
    },
    fade(mid) {
      if (State.data.settings.reduceMotion) { mid(); return; }
      this.fadeEl.classList.add("on");
      setTimeout(() => { mid(); setTimeout(() => this.fadeEl.classList.remove("on"), 60); }, 260);
    },

    /* ----------------------------------------------- ação do botão E */
    jump() { if (!this.isBlocking()) Game.player.jump(); },
    dash() { if (!this.isBlocking()) Game.player.dash(Input.vector()); },
    actionKey() {
      if (this.dialogState) return this.advanceDialog();
      if (this.isBlocking()) return;
      if (Game.target) Interactions.trigger(Game.target);
    },

    /* =========================================== PORTFÓLIO TRADICIONAL */
    renderClassic() {
      const d = D(), p = d.profile, c = d.contact;
      const sec = (id, eyebrow, title, html) => `<section id="${id}" class="c-section" aria-labelledby="${id}-t"><div class="c-sec-head"><p class="c-eyebrow">${eyebrow}</p><h2 id="${id}-t">${title}</h2></div><div class="c-sec-body">${html}</div></section>`;
      const photo = !isPending(p.photo) ? `<img class="c-photo" src="${esc(p.photo)}" alt="Foto de ${esc(p.name)}" onerror="this.parentElement.classList.add('no-photo');this.remove()">` : "";
      const aboutBody = `<div class="c-about">${photo}<div>${para(p.about)}<div class="chips">${(p.chips || []).map((x) => `<span class="chip-soft">${esc(x)}</span>`).join("")}</div></div></div>${C.stats()}${C.trajectory()}${C.goals()}`;
      const navLinks = [["c-sobre", "Sobre"], ["c-projetos", "Projetos"], ["c-habilidades", "Habilidades"], ["c-experiencia", "Experiência"], ["c-formacao", "Formação"], ["c-depoimentos", "Depoimentos"], ["c-contato", "Contato"]];
      $("#classic").innerHTML = `
        <header class="c-header">
          <nav class="c-nav" aria-label="Seções">
            <a class="c-brand" href="#c-top">${esc(p.name)}<b>.</b></a>
            <ul>${navLinks.map(([h, l]) => `<li><a href="#${h}">${l}</a></li>`).join("")}</ul>
            <button class="btn btn-small c-theme" data-theme aria-label="Alternar tema claro/escuro">☀ / ☾</button>
            <button class="btn btn-small" data-menu>Menu do jogo</button>
            <button class="btn btn-primary btn-small" data-play>▶ Jogar</button>
          </nav>
          <div class="c-hero" id="c-top">
            <div class="c-hero-text">
              <div class="c-pills">${(p.roles || [p.role]).map((r) => `<span class="pill">${esc(r)}</span>`).join("")}</div>
              <h1>${esc(p.name)}</h1>
              <p class="c-headline">${esc(p.headline)}</p>
              <p class="lead">${esc(p.intro)}</p>
              <div class="actions"><a class="btn btn-primary" href="#c-contato">Fale comigo</a>${linkBtn(d.resume.url, "Baixar currículo", { icon: "down", download: d.resume.fileName || true })}<a class="btn" href="#c-projetos">Ver projetos</a></div>
            </div>
            <div class="c-hero-media">${p.codeCard ? C.codeCard() : `<canvas data-avatar class="c-avatar" width="18" height="26" aria-hidden="true"></canvas>`}</div>
          </div>
        </header>
        <aside class="c-invite" aria-label="Versão em jogo">
          <canvas data-avatar class="c-invite-av" width="18" height="26" aria-hidden="true"></canvas>
          <div><strong>Este portfólio também é um jogo.</strong><span>Explore 7 áreas em pixel art, cumpra missões e descubra cada projeto andando pelo mapa.</span></div>
          <button class="btn btn-primary" data-play>▶ Jogar agora</button>
        </aside>
        <div class="c-main">
          ${sec("c-sobre", "Sobre mim", esc(p.aboutTitle || "Sobre mim"), aboutBody)}
          ${sec("c-projetos", "Projetos", "Coisas que eu construí.", C.projects())}
          ${sec("c-habilidades", "Habilidades", "O que eu faço.", C.skills())}
          ${sec("c-experiencia", "Experiência", "Onde coloco a mão na massa.", C.experience())}
          ${sec("c-formacao", "Formação", "Sempre aprendendo.", C.education())}
          ${sec("c-depoimentos", "Depoimentos", "Quem já trabalhou comigo.", C.testimonials().replace(/^<p class="lead">.*?<\/p>/, ""))}
          ${sec("c-contato", "Contato", esc(c.title || "Contato"), C.contact())}
        </div>
        <footer class="c-footer">
          <div class="c-footer-grid">
            <div><h4>Navegar</h4><ul>${navLinks.slice(0, 5).map(([h, l]) => `<li><a href="#${h}">${l}</a></li>`).join("")}</ul></div>
            <div><h4>Redes</h4><ul><li><a href="${esc(c.github)}" target="_blank" rel="noopener">GitHub</a></li><li><a href="${esc(c.instagram.url)}" target="_blank" rel="noopener">Instagram</a></li>${!isPending(c.linkedin) ? `<li><a href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>` : ""}</ul></div>
            <div><h4>Contato</h4><ul><li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>${whatsappUrl() ? `<li><a href="${esc(whatsappUrl())}" target="_blank" rel="noopener">${esc(c.whatsapp.display)}</a></li>` : ""}</ul></div>
            <div><h4>Localização</h4><ul><li>Cajamar, São Paulo, Brasil</li></ul></div>
          </div>
          <div class="c-footer-bottom"><span>Copyright © ${new Date().getFullYear()} ${esc(p.name)}. Todos os direitos reservados.</span><span>Feito com código e café no Brasil.</span></div>
          <button class="btn" data-play>▶ Explorar a versão em jogo</button>
        </footer>`;
      const root = $("#classic");
      try { if (localStorage.getItem("mar-classic-theme") === "light") root.classList.add("light"); } catch (e) {}
      root.querySelectorAll("canvas[data-avatar]").forEach((cv) => this.drawAvatar(cv));
      root.addEventListener("click", (e) => {
        if (e.target.closest("[data-play]")) { this.closeClassic(); Main.startGame(); }
        if (e.target.closest("[data-menu]")) { this.closeClassic(); Main.showMenu(); }
        if (e.target.closest("[data-theme]")) { root.classList.toggle("light"); try { localStorage.setItem("mar-classic-theme", root.classList.contains("light") ? "light" : "dark"); } catch (er) {} }
        const o = e.target.closest("[data-open]"); if (o) { const a = document.querySelector("#c-" + ({ contact: "contato", trajectory: "sobre" }[o.dataset.open] || "sobre")); if (a) a.scrollIntoView(); }
        const cl = e.target.closest("[data-classic]"); if (cl) e.preventDefault();
        const nav = e.target.closest('a[href^="#c-"]'); if (nav) { e.preventDefault(); const t = document.querySelector(nav.getAttribute("href")); if (t) { t.scrollIntoView({ behavior: State.data.settings.reduceMotion ? "auto" : "smooth" }); const h = t.querySelector("h2, h1"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } }
      });
      root.addEventListener("submit", (e) => this.handleForm(e));
      root.querySelectorAll(".c-section h2").forEach((h) => (h.tabIndex = -1));
      root.insertAdjacentHTML("afterbegin", `<div class="c-progress" aria-hidden="true"><span></span></div>`);
      root.insertAdjacentHTML("beforeend", `<button class="c-top" type="button" aria-label="Voltar ao topo">↑</button>`);
      root.querySelector(".c-top").addEventListener("click", () => { window.scrollTo({ top: 0, behavior: State.data.settings.reduceMotion ? "auto" : "smooth" }); root.querySelector("h1").focus({ preventScroll: true }); });
      // depoimentos em carrossel (como no site original)
      const tbody = root.querySelector("#c-depoimentos .c-sec-body"), track = tbody && tbody.querySelector(".stack");
      if (track) {
        track.classList.add("c-carousel"); track.setAttribute("tabindex", "0"); track.setAttribute("aria-label", "Depoimentos (role para os lados)");
        tbody.insertAdjacentHTML("beforeend", `<div class="c-car-ctrl"><button class="btn btn-small" data-car="-1" aria-label="Depoimento anterior">‹</button><span class="c-car-count" aria-live="polite"></span><button class="btn btn-small" data-car="1" aria-label="Próximo depoimento">›</button></div>`);
        const count = tbody.querySelector(".c-car-count"), n = track.children.length;
        const cur = () => Math.round(track.scrollLeft / Math.max(1, track.children[0].getBoundingClientRect().width + 16));
        const upd = () => { count.textContent = `${Math.min(n, cur() + 1)} de ${n}`; };
        tbody.querySelectorAll("[data-car]").forEach((b) => b.addEventListener("click", () => { const i = Math.max(0, Math.min(n - 1, cur() + Number(b.dataset.car))); track.children[i].scrollIntoView({ behavior: State.data.settings.reduceMotion ? "auto" : "smooth", block: "nearest", inline: "start" }); }));
        track.addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true }); upd();
      }
      this.bindClassicScroll(root);
      this._classicReposLoaded = false;
    },
    bindClassicScroll(root) {
      const bar = root.querySelector(".c-progress span"), top = root.querySelector(".c-top");
      const links = [...root.querySelectorAll('.c-nav a[href^="#c-"]')];
      const secs = links.map((a) => root.querySelector(a.getAttribute("href"))).filter(Boolean);
      const onScroll = () => {
        if (!this.classicOpen) return;
        const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
        bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
        top.classList.toggle("show", h.scrollTop > 600);
        let act = null; secs.forEach((sct) => { if (sct.getBoundingClientRect().top < 140) act = sct.id; });
        links.forEach((a) => { const on = a.getAttribute("href") === "#" + act; a.classList.toggle("active", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      };
      window.addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
      // números do "Sobre" contam ao aparecer (respeita movimento reduzido)
      const nums = [...root.querySelectorAll(".stats strong")];
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((ents) => ents.forEach((en) => {
          if (!en.isIntersecting) return; io.unobserve(en.target);
          const el = en.target, txt = el.dataset.v || el.textContent, m = txt.match(/^(\d+)(.*)$/);
          el.dataset.v = txt; if (!m || State.data.settings.reduceMotion) return;
          const end = +m[1], suf = m[2], t0 = performance.now();
          const step = (ts) => { const k = Math.min(1, (ts - t0) / 900); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
          requestAnimationFrame(step);
        }), { threshold: 0.6 });
        nums.forEach((n) => io.observe(n));
      }
    },
    openClassic() {
      this.closeModal(true);
      this.classicOpen = true;
      $("#classic").hidden = false; $("#app").hidden = true;
      document.body.classList.add("classic-mode");
      window.scrollTo(0, 0);
      if (location.hash !== "#portfolio") history.replaceState(null, "", "#portfolio");
      $("#classic h1").setAttribute("tabindex", "-1"); $("#classic h1").focus({ preventScroll: true });
      if (!this._classicReposLoaded) { this._classicReposLoaded = true; this.loadRepos($("#classic")); }
      this.sync();
    },
    closeClassic() {
      this.classicOpen = false;
      $("#classic").hidden = true; $("#app").hidden = false;
      document.body.classList.remove("classic-mode");
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      this.sync();
    },
  };

  window.UI = UI;
  window.Content = C;
})();
