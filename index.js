/* ===== Dados do site (demonstração · conteúdo fictício) ===== */
const PHONE = "(11) 90000-0000", WA = "5511900000000";
const doors = [
  ["Meu ar-condicionado parou ou não gela", ["Não gela ou gela pouco", "Pinga água dentro de casa", "Liga e desliga sozinho", "Barulho ou vibração estranha", "Mau cheiro no ar", "Placa ou controle com defeito"]],
  ["Quero instalar ou trocar de aparelho", ["Instalação de split", "Cassete e piso-teto", "Mudança de local", "Tubulação e infraestrutura", "Troca por modelo inverter"]],
  ["Preciso de manutenção para minha empresa", ["Contratos preventivos", "Laudos técnicos e PMOC", "Limpeza e higienização", "Carga de gás e vazamentos", "Atendimento prioritário", "Condomínios e clínicas"]],
];
const results = [
  ["+4.800", "Aparelhos consertados", "Mais de quatro mil e oitocentos aparelhos de todas as marcas recuperados em residências, lojas e clínicas da Grande São Paulo."],
  ["92%", "Resolvido na 1ª visita", "Nove em cada dez chamados terminam na primeira visita, porque o técnico já chega com as peças mais comuns."],
  ["2 horas", "Tempo médio de chegada", "Chamados feitos até as 15h costumam ser atendidos no mesmo dia, de segunda a sábado."],
  ["90 dias", "Garantia por escrito", "Peças e mão de obra cobertas em todo serviço, com termo entregue ao final da visita."],
  ["4,9 / 5", "Nota média dos clientes", "Média de 1.200 avaliações de clientes residenciais e empresariais."],
  ["12 anos", "De experiência", "Equipe própria, sem terceirizar o atendimento, desde 2012."],
];
const team = [["Rogério Martins", "Técnico sênior"], ["André Lima", "Refrigeração", "Gás e vazamentos"], ["Thiago Pires", "Instalações"], ["Carlos Nogueira", "Contratos comerciais"], ["Eduardo Ramos", "Técnico"], ["Felipe Andrade", "Elétrica e placas"], ["Marcos Teixeira", "Técnico"], ["Juliana Freitas", "Atendimento"]]
  .map(([name, role, extra]) => ({ name, role: extra || role }));
const reviews = [
  ["Mariana", "Meu split parou numa onda de calor e eu estava com um bebê em casa. Chegaram em duas horas, explicaram o defeito com calma e deixaram tudo funcionando. Preço exatamente como combinado."],
  ["Dr. Ricardo", "Contratamos a manutenção preventiva da clínica e nunca mais tivemos sala quente com paciente. Pontuais, organizados e com laudo em dia."],
  ["Carla Tavares", "Chamei vários lugares e foram os únicos que explicaram o problema antes de falar de preço. Serviço limpo, sem sujeira, e o ar ficou gelando como novo."],
  ["Seu Antônio", "Instalaram dois aparelhos no meu comércio num sábado, sem atrapalhar o movimento. Acabamento muito caprichado."],
  ["Paula", "Tinha vazamento de gás que outra empresa não achou. Eles localizaram, consertaram e deram garantia por escrito. Recomendo."],
];
const faqs = [
  ["Quanto custa a visita técnica?", "A visita tem valor fixo informado no primeiro contato. Se você aprovar o conserto, o valor é abatido do total."],
  ["Vocês atendem no mesmo dia?", "Na maior parte da região atendida, sim. Chamados feitos até as 15h costumam ser atendidos no mesmo dia."],
  ["Meu ar não gela. O que pode ser?", "As causas mais comuns são filtro sujo, falta de gás, capacitor queimado ou placa com defeito. Só o diagnóstico no local confirma."],
  ["Com que frequência devo limpar o aparelho?", "Em residências, a cada 6 a 12 meses. Em comércios e ambientes de muito movimento, a cada 3 a 6 meses."],
  ["Vale mais a pena consertar ou trocar?", "Depende da idade, do defeito e do custo da peça. Se trocar for melhor para você, nós dizemos."],
  ["Quais formas de pagamento?", "PIX, cartão em até 6x e boleto para empresas."],
  ["Trabalham com todas as marcas?", "Sim: Samsung, LG, Daikin, Midea, Elgin, Carrier, Gree, Consul e outras."],
  ["Tem garantia no serviço?", "Sim, 90 dias por escrito, cobrindo peças e mão de obra."],
];
const videos = ["Conheça a Nórdica", "Como funciona a visita técnica", "Limpeza completa em 40 minutos", "Instalação passo a passo"];
const offices = [["Zona Sul · Base principal", "Rua Exemplo, 000, São Paulo, SP", "(11) 90000-0000"], ["Zona Oeste", "Atendimento com agendamento", "(11) 90000-0001"], ["Zona Leste", "Atendimento com agendamento", "(11) 90000-0002"], ["Zona Norte", "Atendimento com agendamento", "(11) 90000-0003"], ["Osasco e Barueri", "Atendimento com agendamento", "(11) 90000-0004"], ["ABC Paulista", "Atendimento com agendamento", "(11) 90000-0005"]];

/* ===== Utilities ===== */
const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tel = (p) => "+55" + p.replace(/\D/g, "");
const reduced = false; // animations are always on

/* ===== Render ===== */
function render() {
  const links = (l) => l.map((t) => `<a href="#contact">${t}</a>`).join("");
  $("#doors").innerHTML = doors.map(([t, l], i) => `<article class="door reveal"><b>0${i + 1}</b><h3>${t}</h3>${links(l)}</article>`).join("");
  $("#mega").innerHTML = doors.map(([t, l]) => `<div><h4>${t.replace(/^(Meu |Quero |Preciso de )/, "")}</h4>${links(l)}</div>`).join("");
  $("#marq").innerHTML = [...results, ...results].map((r) => `<span>${r[0]} ${r[1]}<i>◆</i></span>`).join("");
  const rc = results.map(([v, c, d]) => `<a class="rc" href="#contact" tabindex="-1"><div></div><b>${v}</b><small>${c}</small><p>${esc(d)}</p></a>`).join("");
  $("#resTrack").innerHTML = rc + rc;
  const nm = team.map((a) => `<a href="#contact">${esc(a.name)}<small>${a.role}</small></a>`).join("");
  $("#namesA").innerHTML = nm + nm; $("#namesB").innerHTML = nm + nm;
  $("#revNav").innerHTML = reviews.map(([n], i) => `<li><button role="tab" data-i="${i}">${esc(n)}</button></li>`).join("");
  $("#vids").innerHTML = videos.map((t) => `<button class="vid" type="button" aria-label="Vídeo: ${esc(t)}"><small>Vídeo aqui</small><span>${esc(t)}</span></button>`).join("");
  $("#acc").innerHTML = faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  $("#locList").innerHTML = offices.map(([n, a, p]) => `<li><h3>${n}</h3><p>${a}</p><a href="tel:${tel(p)}">${p}</a>${a.includes(",") ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a)}" target="_blank" rel="noopener">Mapa ↗</a>` : ""}</li>`).join("");
}

/* ===== Interactions ===== */
function initNav() {
  const nav = $("#nav"), menu = $("#menu"), b = $("#burger");
  const on = () => nav.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", on, { passive: true }); on();
  const set = (o) => { menu.classList.toggle("open", o); b.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; };
  b.addEventListener("click", () => set(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => e.target.closest("a") && set(false));
  addEventListener("keydown", (e) => e.key === "Escape" && set(false));
}
function initReviews() {
  const nav = $("#revNav"), body = $("#revBody");
  const show = (i) => { const [n, q] = reviews[i]; body.style.animation = "none"; body.offsetWidth; body.style.animation = "";
    body.innerHTML = `“${esc(q)}”<cite>${esc(n)}</cite>`; nav.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-selected", k === i)); };
  nav.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); }); show(0);
}
function initFX() {
  if (!reduced) { const prog = $("#prog"); addEventListener("scroll", () => (prog.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`), { passive: true }); }
  document.querySelectorAll(".door").forEach((d) => d.addEventListener("mousemove", (e) => { const r = d.getBoundingClientRect(); d.style.setProperty("--mx", e.clientX - r.left + "px"); d.style.setProperty("--my", e.clientY - r.top + "px"); }));
  if (!matchMedia("(pointer:fine)").matches || reduced) return;
  const c = $("#cur"); let x = 0, y = 0, tx = 0, ty = 0;
  addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; c.classList.add("on"); });
  (function loop() { x += (tx - x) * .2; y += (ty - y) * .2; c.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover", (e) => c.classList.toggle("hov", !!e.target.closest("a,button,summary")));
  document.querySelectorAll(".btn").forEach((b) => { b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .16}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; }); b.addEventListener("mouseleave", () => (b.style.transform = "")); });
  const hero = $(".hero"), st = $(".stamp"); hero.addEventListener("mousemove", (e) => { st.style.transform = `translate(${(e.clientX / innerWidth - .5) * -30}px,${(e.clientY / innerHeight - .5) * -30}px)`; });
}
function initVideos() {
  $("#vidNote").textContent = "Espaço reservado para os vídeos institucionais do cliente.";
}

function initMotion() {
  const els = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) els.forEach((e) => e.classList.add("in"));
  else { const io = new IntersectionObserver((en) => en.forEach((x) => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { threshold: .12 }); els.forEach((e) => io.observe(e)); }
  const bg = $("[data-parallax]"); if (bg && !reduced) addEventListener("scroll", () => { if (scrollY < innerHeight) bg.style.transform = `translate3d(0,${scrollY * .22}px,0)`; }, { passive: true });
}
function initForm() {
  const f = $("#form"), st = $("#status");
  f.addEventListener("submit", (e) => {
    e.preventDefault(); st.textContent = ""; let ok = true;
    f.querySelectorAll("[required]").forEach((el) => { const bad = !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value)); el.setAttribute("aria-invalid", bad); if (bad) ok = false; });
    if (!ok) return void (st.textContent = "Preencha os campos destacados.");
    const d = Object.fromEntries(new FormData(f));
    const msg = `Olá! Sou ${d.first} ${d.last}.\nServiço: ${d.type}\nTelefone: ${d.phone}\nE-mail: ${d.email}\nPrefiro contato por: ${d.pref}\n\n${d.msg}`;
    st.textContent = "Abrindo o WhatsApp com a sua mensagem…";
    open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
}

render(); initNav(); initReviews(); initVideos(); initMotion(); initFX(); initForm();
