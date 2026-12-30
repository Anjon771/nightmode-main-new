// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Creep in, open the fridge, the cake goes, the family arrives
  function scene(p) {
    const w = part(p, 0.03, 0.2), o = part(p, 0.22, 0.3), e = part(p, 0.48, 0.72), L = p > 0.78; $("wl").setAttribute("fill", L ? "#ff9d8a" : "#2a357c"); $("fo").setAttribute("fill", L ? "#ffe0b8" : "#1d2558");
    $("gu").setAttribute("transform", `translate(${-70 + w * 284 + (L ? 34 : 0)} ${560 - (w < 1 ? Math.abs(Math.sin(w * 22)) * 16 : 0)}) scale(${L ? -0.98 : 0.98} .98)`); $("ga").setAttribute("transform", `translate(0 ${Math.sin(p * 90) * (e > 0 && e < 1 ? 14 : 0)})`); $("cr").style.opacity = e > 0.1 ? 1 : 0;
    $("fd").setAttribute("d", o > 0 ? `M200 -14L${214 + o * 60} ${-14 - o * 22}V${422 + o * 30}L200 422Z` : "M-14 -14H214V422H-14Z"); $("be").setAttribute("d", `M350 80L0 ${330 - o * 130}V600H350Z`); $("be").style.opacity = L ? 0 : o * 0.5; const s = 1 - Math.floor(e * 4.2) * 0.25; $("ck").setAttribute("transform", `translate(${(1 - Math.max(0, s)) * 28} 0)`); $("ck").style.clipPath = `inset(0 ${(1 - Math.max(0, s)) * 100}% 0 0)`;
    $("dk").style.opacity = L ? 0 : 0.42 - o * 0.4; const f = part(p, 0.78, 0.86); $("fa").setAttribute("transform", `translate(${(f - 1) * 280} 0)`); $("ti").style.opacity = L ? 0.6 : 0.2;
  }
  const AT = [0, 0.26, 0.5, 0.77]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
