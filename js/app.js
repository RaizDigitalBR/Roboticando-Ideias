function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function montarRedes() {
  const el = document.getElementById("redes");
  if (!el) return;
  const redes = [
    ["Instagram", SITE.instagram], ["TikTok", SITE.tiktok],
    ["YouTube", SITE.youtube], ["Kwai", SITE.kwai],
  ];
  el.innerHTML = redes.filter(r => r[1])
    .map(r => `<a class="pill" href="${esc(r[1])}" target="_blank" rel="noopener">${r[0]}</a>`).join("");
}

function montarInicio() {
  montarRedes();
  const btn = document.getElementById("btnDirect");
  if (btn) btn.href = SITE.direct;
  const kit = document.getElementById("kit");
  if (kit && SITE.kit) { kit.hidden = false; document.getElementById("btnKit").href = SITE.kit; }
  document.getElementById("grade").innerHTML = PROJETOS.map(p => `
    <a class="card" href="projeto.html?p=${encodeURIComponent(p.id)}">
      <span class="tag">${esc(p.nivel)}</span>
      <h3>${esc(p.titulo)}</h3>
      <p>${esc(p.gancho)}</p>
      <span class="ver">Ver peças e código →</span>
    </a>`).join("");
}

async function montarProjeto() {
  const id = new URLSearchParams(location.search).get("p");
  const p = PROJETOS.find(x => x.id === id);
  const el = document.getElementById("conteudo");
  if (!p) {
    el.innerHTML = `<section class="hero"><h1>Projeto não encontrado</h1><p class="sub"><a href="index.html">Voltar pra lista</a></p></section>`;
    return;
  }
  document.title = `${p.titulo} | Roboticando Ideias`;
  let n = 0;
  const titulo = t => `<h2><span class="num">${++n}</span>${t}</h2>`;

  let html = `
    <section class="hero">
      <span class="tag">${esc(p.nivel)}${p.custo ? " · " + esc(p.custo) : ""}</span>
      <h1>${esc(p.titulo)}</h1>
      <p class="sub">${esc(p.gancho)}</p>
    </section>`;

  if (p.youtube || p.instagram) {
    html += `<section class="bloco">${titulo("Vídeo")}
      <div class="acoes yt">
        ${p.youtube ? `<a class="btn-yt" href="https://www.youtube.com/shorts/${esc(p.youtube)}" target="_blank" rel="noopener">▶ Assistir no YouTube</a>` : ""}
        ${p.instagram ? `<a href="${esc(p.instagram)}" target="_blank" rel="noopener">Ver no Instagram</a>` : ""}
      </div>
      <div class="video">
      ${p.youtube ? `<a class="thumb" href="https://www.youtube.com/shorts/${esc(p.youtube)}" target="_blank" rel="noopener" aria-label="Assistir ${esc(p.titulo)} no YouTube">
        <img src="https://i.ytimg.com/vi/${esc(p.youtube)}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">
        <span class="play">▶</span><span class="thumb-txt">Ver o vídeo</span></a>` : ""}
      </div></section>`;
  }

  html += `<section class="bloco">${titulo("Peças")}
    ${SITE.kit ? `<a class="kit-mini" href="${esc(SITE.kit)}" target="_blank" rel="noopener sponsored">Não tem as peças? Ver kit iniciante →</a>` : ""}
    <ul class="pecas">
    ${p.pecas.map(x => `<li><span>${esc(x.nome)}</span>${x.link
      ? `<a class="comprar" href="${esc(x.link)}" target="_blank" rel="noopener sponsored">Ver preço</a>`
      : `<span class="embreve">link em breve</span>`}</li>`).join("")}
    </ul><p class="aviso">Links de afiliado: comprando por eles você ajuda o canal, sem pagar nada a mais.</p></section>`;

  html += `<section class="bloco">${titulo("Ligações")}<table class="lig">
    ${p.ligacoes.map(l => `<tr><td>${esc(l.de)}</td><td>${esc(l.para)}</td></tr>`).join("")}
    </table></section>`;

  html += `<section class="bloco">${titulo("Código")}
    <div class="codigo-topo"><span>Cola na Arduino IDE e envia.</span>
      <div class="acoes">
        <button id="copiar">Copiar</button>
        <a href="codigos/${esc(p.codigo)}" download>Baixar .ino</a>
        ${p.wokwi ? `<a href="${esc(p.wokwi)}" target="_blank" rel="noopener">Testar no simulador</a>` : ""}
      </div></div>
    <pre id="codigo">carregando...</pre></section>`;

  if (p.dicas && p.dicas.length) {
    html += `<section class="bloco">${titulo("Dicas e erros comuns")}<ul class="dicas">
      ${p.dicas.map(d => `<li>${esc(d)}</li>`).join("")}</ul></section>`;
  }

  html += `<section class="encomenda"><h2>Travou em algum passo?</h2>
    <p>Me chama no direct com uma foto da montagem que eu te ajudo.</p>
    <a class="botao" href="${esc(SITE.direct)}">Chamar no direct</a></section>`;

  el.innerHTML = html;

  const pre = document.getElementById("codigo");
  try {
    const r = await fetch("codigos/" + p.codigo);
    if (!r.ok) throw new Error(r.status);
    pre.textContent = await r.text();
  } catch (e) {
    pre.textContent = "Não consegui carregar o código aqui. Use o botão Baixar .ino.";
  }

  document.getElementById("copiar").addEventListener("click", async ev => {
    const b = ev.currentTarget;
    try {
      await navigator.clipboard.writeText(pre.textContent);
    } catch (e) {
      const r = document.createRange(); r.selectNodeContents(pre);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      document.execCommand("copy"); s.removeAllRanges();
    }
    b.textContent = "Copiado!"; b.classList.add("copiado");
    setTimeout(() => { b.textContent = "Copiar"; b.classList.remove("copiado"); }, 1800);
  });
}
