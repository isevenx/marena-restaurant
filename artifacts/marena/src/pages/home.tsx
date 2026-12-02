import { useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Menu as MenuIcon, X, Check, Info } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const img = (n: string) => `${import.meta.env.BASE_URL}images/${n}.jpg`;

const NAV = [
  { id: "story", label: "The Room" },
  { id: "evening", label: "An Evening" },
  { id: "menu", label: "Menu" },
  { id: "kitchen", label: "Kitchen" },
  { id: "reserve", label: "Reserve" },
];

type Dish = { name: string; note: string; price: string };
const MENU: { id: string; label: string; blurb: string; dishes: Dish[] }[] = [
  {
    id: "raw", label: "Raw Bar", blurb: "Caught at dawn off Point Loma, served within the day.",
    dishes: [
      { name: "Baja Scallop Crudo", note: "blood orange, shiso, smoked chili oil", price: "26" },
      { name: "Carlsbad Oysters", note: "half dozen, cucumber mignonette, finger lime", price: "28" },
      { name: "Yellowtail Aguachile", note: "tomatillo, charred serrano, purslane", price: "24" },
      { name: "Red Sea Urchin", note: "on grilled levain, cultured butter, sea salt", price: "31" },
    ],
  },
  {
    id: "fire", label: "From the Fire", blurb: "Almond wood, a little patience, and nothing to hide behind.",
    dishes: [
      { name: "Local Halibut", note: "uni butter, charred Meyer lemon, sea herbs", price: "54" },
      { name: "Spot Prawns a la Plancha", note: "garlic confit, guajillo, lime leaf", price: "47" },
      { name: "Whole Grilled Branzino", note: "salsa verde, fennel pollen, for two", price: "96" },
      { name: "Dry-Aged Duck", note: "Valencia orange, black garlic, chicories", price: "58" },
    ],
  },
  {
    id: "garden", label: "Garden", blurb: "From three farms between Escondido and the sea.",
    dishes: [
      { name: "Ember-Roasted Carrots", note: "sesame labneh, dukkah, carrot-top zhoug", price: "18" },
      { name: "Little Gem & Avocado", note: "buttermilk, pickled shallot, toasted pepitas", price: "17" },
      { name: "Heirloom Tomatoes", note: "stone fruit, sheep's ricotta, basil oil", price: "21" },
      { name: "Hand-Cut Tagliatelle", note: "sweet corn, chanterelle, brown butter", price: "32" },
    ],
  },
  {
    id: "sweet", label: "Sweet", blurb: "The last light, in a spoon.",
    dishes: [
      { name: "Burnt Honey Panna Cotta", note: "roasted stone fruit, flake salt", price: "15" },
      { name: "Olive Oil Cake", note: "candied kumquat, creme fraiche", price: "14" },
      { name: "Date Shake Sorbet", note: "Borrego dates, toasted milk crumble", price: "13" },
      { name: "Cheese from Point Reyes", note: "fig mostarda, seeded crisps", price: "19" },
    ],
  },
];

const EVENING = [
  { t: "5:47 pm", title: "The windows open", body: "The marine layer lifts. Salt and almond smoke drift through the room as the first oysters are shucked.", src: "terrace" },
  { t: "6:30 pm", title: "Something raw", body: "Crudo dressed at the counter. A glass of Santa Barbara chenin. Nobody is in a hurry.", src: "crudo" },
  { t: "7:52 pm", title: "The sun goes under", body: "The whole room turns persimmon for nine minutes. We dim the lights to let it.", src: "hero" },
  { t: "8:40 pm", title: "Fire, then quiet", body: "Halibut off the grill, candles relit, a second bottle considered and agreed upon.", src: "halibut" },
  { t: "10:15 pm", title: "Last spoonful", body: "Panna cotta, burnt honey, the sound of the tide coming back in below the deck.", src: "dessert" },
];

const TIMES = ["5:30", "6:00", "6:45", "7:15", "7:45", "8:30", "9:15"];

function SplitLines({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className={`line-mask ${className}`}>
          <span data-line>{l}</span>
        </span>
      ))}
    </>
  );
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useLayoutEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-hero-img]", { clipPath: "inset(18% 22% 18% 22% round 999px)", scale: 1.25, duration: 2.2 })
          .from("[data-hero-letter]", { yPercent: 110, rotate: 6, stagger: 0.06, duration: 1.4 }, "-=1.6")
          .from("[data-hero-fade]", { y: 24, opacity: 0, stagger: 0.1, duration: 1.1 }, "-=1")
          .from("[data-nav]", { y: -30, opacity: 0, duration: 1 }, "-=1");

        gsap.to("[data-hero-img] img", {
          yPercent: 18, scale: 1.08, ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-title]", {
          yPercent: -40, opacity: 0.2, ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
        });

        // Line reveals
        gsap.utils.toArray<HTMLElement>("[data-reveal-lines]").forEach((el) => {
          gsap.from(el.querySelectorAll("[data-line]"), {
            yPercent: 115, duration: 1.3, ease: "expo.out", stagger: 0.09,
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
          gsap.from(el, { y: 40, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
        });

        // Manifesto word scrub
        gsap.fromTo("[data-word]", { opacity: 0.14 }, {
          opacity: 1, stagger: 0.1, ease: "none",
          scrollTrigger: { trigger: "[data-manifesto]", start: "top 75%", end: "bottom 45%", scrub: true },
        });

        // Image clip reveals + inner parallax
        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
          gsap.from(el, {
            clipPath: "inset(100% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
          const inner = el.querySelector("img");
          if (inner) gsap.fromTo(inner, { yPercent: -10, scale: 1.18 }, {
            yPercent: 10, scale: 1.18, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        // Horizontal evening (desktop only)
        mm.add("(min-width: 900px)", () => {
          const track = document.querySelector<HTMLElement>("[data-track]");
          const wrap = document.querySelector<HTMLElement>("[data-evening]");
          if (!track || !wrap) return;
          const dist = () => track.scrollWidth - window.innerWidth;
          const h = gsap.to(track, {
            x: () => -dist(), ease: "none",
            scrollTrigger: { trigger: wrap, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true },
          });
          gsap.to("[data-sun]", {
            backgroundColor: "hsl(14 72% 52%)", scale: 0.55, yPercent: 180, ease: "none",
            scrollTrigger: { trigger: wrap, start: "top top", end: () => "+=" + dist(), scrub: true },
          });
          gsap.utils.toArray<HTMLElement>("[data-panel-img]").forEach((p) => {
            gsap.fromTo(p, { scale: 1.3 }, {
              scale: 1, ease: "none",
              scrollTrigger: { trigger: p, containerAnimation: h, start: "left right", end: "right left", scrub: true },
            });
          });
        });

        // Marquee
        gsap.to("[data-marquee]", { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
      });
    }, root);

    return () => {
      window.removeEventListener("scroll", onScroll);
      ctx.revert();
    };
  }, []);

  const go = (id: string) => {
    setNavOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div ref={root} className="relative overflow-x-clip bg-background text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>

      {/* NAV */}
      <header data-nav className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled ? "bg-background/85 text-foreground backdrop-blur-md border-b border-border/60" : "text-[hsl(36_50%_96%)]"}`}>
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10" aria-label="Primary">
          <button onClick={() => go("top")} className="display text-2xl font-medium tracking-[0.18em]" data-testid="link-logo">MARENA</button>
          <ul className="hidden items-center gap-8 md:flex">
            {NAV.slice(0, 4).map((n) => (
              <li key={n.id}><button onClick={() => go(n.id)} className="link-u text-sm" data-testid={`link-nav-${n.id}`}>{n.label}</button></li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <button onClick={() => go("reserve")} className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.04] active:scale-95 md:inline-flex" data-testid="button-nav-reserve">Reserve a table</button>
            <button onClick={() => setNavOpen(true)} className="p-2 md:hidden" aria-label="Open menu" aria-expanded={navOpen} aria-controls="mobile-nav" data-testid="button-open-nav"><MenuIcon className="h-6 w-6" /></button>
          </div>
        </nav>
      </header>

      {navOpen && (
        <div id="mobile-nav" role="dialog" aria-modal="true" aria-label="Site navigation" className="fixed inset-0 z-[60] flex flex-col bg-secondary px-6 py-5 text-secondary-foreground md:hidden"
          onKeyDown={(e) => e.key === "Escape" && setNavOpen(false)}>
          <div className="flex items-center justify-between">
            <span className="display text-2xl tracking-[0.18em]">MARENA</span>
            <button autoFocus onClick={() => setNavOpen(false)} aria-label="Close menu" className="p-2" data-testid="button-close-nav"><X className="h-6 w-6" /></button>
          </div>
          <ul className="mt-14 space-y-4">
            {NAV.map((n, i) => (
              <li key={n.id}><button onClick={() => go(n.id)} className="display flex w-full items-baseline gap-4 text-5xl" data-testid={`link-mobile-${n.id}`}>
                <span className="eyebrow text-accent">0{i + 1}</span>{n.label}</button></li>
            ))}
          </ul>
          <p className="eyebrow mt-auto opacity-60">7854 Prospect Row, La Jolla &middot; Fictional</p>
        </div>
      )}

      <main id="main">
        {/* HERO */}
        <section id="top" data-hero className="relative h-[100dvh] min-h-[620px] overflow-hidden bg-secondary">
          <div data-hero-img className="absolute inset-0" style={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}>
            <img src={img("hero")} alt="The MARENA dining room at golden hour, windows open to the Pacific" className="h-full w-full object-cover" data-testid="img-hero" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(192_45%_8%/0.85)] via-[hsl(192_45%_10%/0.15)] to-[hsl(192_45%_10%/0.45)]" />
          </div>
          <div data-hero-title className="relative z-10 flex h-full flex-col justify-end px-5 pb-10 text-[hsl(36_50%_96%)] md:px-10 md:pb-14">
            <p data-hero-fade className="eyebrow mb-4 text-accent">La Jolla, California &middot; Dinner from 5:30</p>
            <h1 className="display flex overflow-hidden text-[23vw] leading-[0.82] font-light md:text-[19vw]" aria-label="Marena">
              {"MARENA".split("").map((c, i) => (
                <span key={i} data-hero-letter className="inline-block" aria-hidden="true">{c}</span>
              ))}
            </h1>
            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p data-hero-fade className="display max-w-md text-xl italic font-light md:text-2xl">Seasonal California cooking, a wood fire, and the long last light over the Pacific.</p>
              <div data-hero-fade className="flex gap-3">
                <button onClick={() => go("reserve")} className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.04]" data-testid="button-hero-reserve">
                  Hold a table <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button onClick={() => go("menu")} className="rounded-full border border-[hsl(36_50%_96%/0.5)] px-6 py-3.5 text-sm backdrop-blur-sm transition-colors hover:bg-[hsl(36_50%_96%/0.15)]" data-testid="button-hero-menu">See the menu</button>
              </div>
            </div>
          </div>
        </section>

        {/* MANIFESTO */}
        <section id="story" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
          <div className="grid gap-10 md:grid-cols-12">
            <p className="eyebrow text-primary md:col-span-3">01 &mdash; The Room</p>
            <p data-manifesto className="display text-3xl leading-[1.15] md:col-span-9 md:text-6xl">
              {"Forty-two seats on the bluff above Windansea. A menu that changes when the swell does. Fish that slept in the ocean last night, vegetables pulled this morning, and an evening that lasts exactly as long as you want it to."
                .split(" ").map((w, i) => <span key={i} data-word>{w} </span>)}
            </p>
          </div>
          <div className="mt-24 grid gap-6 md:grid-cols-12 md:gap-10">
            <figure data-clip className="overflow-hidden rounded-[2px] md:col-span-7 aspect-[4/5] md:aspect-[5/4]">
              <img src={img("terrace")} alt="Rose on the terrace rail at sunset" className="h-full w-full object-cover" loading="lazy" />
            </figure>
            <div className="flex flex-col justify-end gap-8 md:col-span-4 md:col-start-9">
              <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6">
                {[["42", "seats, never more"], ["19", "growers & fishers"], ["7:52", "median sunset, July"], ["11", "years on the bluff"]].map(([n, l]) => (
                  <div key={l} data-fade><dt className="display text-5xl text-primary">{n}</dt><dd className="mt-1 text-sm text-muted-foreground">{l}</dd></div>
                ))}
              </dl>
              <p data-fade className="text-muted-foreground leading-relaxed">We built MARENA for the hour between work and sleep that Southern California does better than anywhere. No dress code, no rush, no second seating on the terrace.</p>
            </div>
          </div>
        </section>

        {/* EVENING horizontal */}
        <section id="evening" data-evening className="relative overflow-hidden bg-secondary text-secondary-foreground">
          <div data-sun aria-hidden className="pointer-events-none absolute left-1/2 top-[8%] h-[38vmin] w-[38vmin] -translate-x-1/2 rounded-full bg-accent opacity-80 blur-[2px]" />
          <div data-track className="relative flex flex-col gap-16 px-5 py-24 md:h-[100dvh] md:w-max md:flex-row md:items-center md:gap-[6vw] md:px-[8vw] md:py-0">
            <div className="md:w-[34vw] md:shrink-0">
              <p className="eyebrow text-accent">02 &mdash; An Evening</p>
              <h2 data-reveal-lines className="display mt-6 text-5xl leading-[0.95] md:text-7xl">
                <SplitLines lines={["Five hours,", "one tide,"]} /><SplitLines lines={["no clock."]} className="italic text-accent" />
              </h2>
              <p className="mt-6 max-w-sm opacity-75">Scroll through a Tuesday in late August. Most guests arrive for the sunset. Most stay for the dark.</p>
            </div>
            {EVENING.map((e, i) => (
              <article key={e.t} className={`group md:w-[30vw] md:shrink-0 ${i % 2 ? "md:translate-y-[8vh]" : "md:-translate-y-[6vh]"}`} data-testid={`card-evening-${i}`}>
                <div className="overflow-hidden aspect-[4/5]">
                  <img data-panel-img src={img(e.src)} alt={e.title} loading="lazy" className="h-full w-full object-cover transition-[filter] duration-700 group-hover:saturate-[1.25]" />
                </div>
                <p className="eyebrow mt-5 text-accent">{e.t}</p>
                <h3 className="display mt-2 text-3xl">{e.title}</h3>
                <p className="mt-2 max-w-xs text-sm opacity-70">{e.body}</p>
              </article>
            ))}
          </div>
        </section>

        <MenuSection />

        {/* KITCHEN */}
        <section id="kitchen" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
          <div className="grid items-center gap-12 md:grid-cols-12">
            <figure data-clip className="relative aspect-[3/4] overflow-hidden md:col-span-5">
              <img src={img("kitchen")} alt="Chef Inés Valdivia plating beside the wood hearth" loading="lazy" className="h-full w-full object-cover" />
            </figure>
            <div className="md:col-span-6 md:col-start-7">
              <p className="eyebrow text-primary">04 &mdash; The Kitchen</p>
              <h2 data-reveal-lines className="display mt-6 text-5xl leading-[0.95] md:text-7xl">
                <SplitLines lines={["Cooked over", "almond wood"]} /><SplitLines lines={["& good instinct."]} className="italic text-primary" />
              </h2>
              <blockquote data-fade className="display mt-10 border-l-2 border-primary pl-6 text-2xl italic font-light leading-snug">
                "I grew up eating grilled fish on the beach in Ensenada. Everything here is trying to get back to that afternoon, just with better plates."
              </blockquote>
              <p data-fade className="mt-5 eyebrow text-muted-foreground">Ines Valdivia, Chef &amp; Owner</p>
              <div data-fade className="mt-12 grid grid-cols-2 gap-6 text-sm">
                <div><p className="display text-xl">Bar Pacifica</p><p className="text-muted-foreground mt-1">Walk-ins only. Natural wine, mezcal, and the full raw bar from 4:30.</p></div>
                <div><p className="display text-xl">The Long Table</p><p className="text-muted-foreground mt-1">Sunday family-style for up to 14, built around the week's catch.</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* PRESS MARQUEE */}
        <section aria-label="Press" className="overflow-hidden border-y border-border py-8">
          <div data-marquee className="flex w-max gap-16 whitespace-nowrap">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-16" aria-hidden={k === 1}>
                {["\"The best sunset in San Diego comes with a side of uni.\" Coastline Quarterly", "\"Unhurried, generous, quietly brilliant.\" The Pacific Table", "\"Book the 7:15. Trust us.\" Westward Eats", "\"Halibut worth crossing the county for.\" Hillcrest Review"].map((q) => (
                  <span key={q} className="display text-2xl italic font-light md:text-3xl">{q} <span className="mx-6 text-primary not-italic">&#10022;</span></span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <Reservation />

        {/* VISIT */}
        <section className="bg-secondary text-secondary-foreground">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10">
            <div className="md:col-span-6">
              <h2 data-reveal-lines className="display text-6xl leading-[0.9] md:text-8xl"><SplitLines lines={["Come for", "the light."]} /></h2>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm md:col-span-6">
              <div><p className="eyebrow text-accent">Find us</p><p className="mt-3 leading-relaxed opacity-80">7854 Prospect Row<br />La Jolla, CA 92037<br />Valet after 5 pm</p></div>
              <div><p className="eyebrow text-accent">Hours</p><p className="mt-3 leading-relaxed opacity-80">Tue to Thu, 5:30 to 10<br />Fri &amp; Sat, 5 to 11<br />Sun, 4 to 9 &middot; Mon closed</p></div>
              <div><p className="eyebrow text-accent">Write</p><p className="mt-3 opacity-80">hello@marena.example</p></div>
              <div><p className="eyebrow text-accent">Follow</p><p className="mt-3 opacity-80">@marena.lajolla (fictional)</p></div>
            </div>
          </div>
          <footer className="border-t border-[hsl(36_45%_93%/0.15)]">
            <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-xs opacity-60 md:flex-row md:justify-between md:px-10">
              <p>MARENA is a fictional restaurant created as a design demo. No reservations are taken and no data leaves your browser.</p>
              <button onClick={() => go("top")} className="link-u self-start inline-flex items-center gap-1" data-testid="button-back-top">Back to the top <ArrowUpRight className="h-3 w-3" /></button>
            </div>
          </footer>
        </section>
      </main>

      <div className="fixed bottom-4 left-4 z-40 hidden items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur md:flex" data-testid="text-demo-notice">
        <Info className="h-3 w-3" /> Fictional restaurant &middot; demo site
      </div>
    </div>
  );
}

function MenuSection() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setActive(i);
    const el = list.current;
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(() => {
        gsap.fromTo(el.querySelectorAll("[data-dish]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.7, ease: "power3.out", overwrite: true });
      });
    }
  };
  const onKey = (e: KeyboardEvent) => {
    let n = active;
    if (e.key === "ArrowRight") n = (active + 1) % MENU.length;
    else if (e.key === "ArrowLeft") n = (active - 1 + MENU.length) % MENU.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = MENU.length - 1;
    else return;
    e.preventDefault();
    select(n);
    tabs.current[n]?.focus();
  };
  const cur = MENU[active];
  const pics = ["crudo", "halibut", "terrace", "dessert"];

  return (
    <section id="menu" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="eyebrow text-primary">03 &mdash; Tonight's Menu</p>
          <h2 data-reveal-lines className="display mt-6 text-6xl leading-[0.9] md:text-8xl"><SplitLines lines={["What the"]} /><SplitLines lines={["sea sent."]} className="italic text-primary" /></h2>
        </div>
        <p className="max-w-xs text-sm text-muted-foreground">Printed daily at 3 pm. Prices in USD. The kitchen happily cooks around allergies; just tell us.</p>
      </div>

      <div role="tablist" aria-label="Menu sections" className="mt-14 flex gap-2 overflow-x-auto border-b border-border pb-px" onKeyDown={onKey}>
        {MENU.map((m, i) => (
          <button key={m.id} ref={(el) => { tabs.current[i] = el; }} role="tab" id={`tab-${m.id}`} aria-selected={i === active} aria-controls={`panel-${m.id}`} tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)} data-testid={`tab-menu-${m.id}`}
            className={`relative shrink-0 px-4 py-3 text-sm transition-colors ${i === active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {m.label}
            <span className={`absolute inset-x-0 -bottom-px h-[2px] origin-left bg-primary transition-transform duration-500 ${i === active ? "scale-x-100" : "scale-x-0"}`} />
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <div ref={list} role="tabpanel" id={`panel-${cur.id}`} aria-labelledby={`tab-${cur.id}`} className="md:col-span-7">
          <p className="display text-xl italic text-muted-foreground">{cur.blurb}</p>
          <ul className="mt-8">
            {cur.dishes.map((d, i) => (
              <li key={d.name} data-dish className="group flex items-baseline gap-4 border-b border-border py-6" data-testid={`row-dish-${cur.id}-${i}`}>
                <div className="flex-1">
                  <p className="display text-2xl transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">{d.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{d.note}</p>
                </div>
                <span className="font-mono text-sm text-primary">{d.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative hidden aspect-[4/5] overflow-hidden md:col-span-5 md:block">
          {pics.map((p, i) => (
            <img key={p} src={img(p)} alt="" aria-hidden loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out ${i === active ? "opacity-100 scale-100" : "opacity-0 scale-110"}`} />
          ))}
          <figcaption className="eyebrow absolute bottom-4 left-4 rounded-full bg-background/85 px-3 py-1.5 backdrop-blur">{cur.label}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Reservation() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [party, setParty] = useState(2);
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10));
  const [time, setTime] = useState("7:15");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [seat, setSeat] = useState("Terrace");
  const [err, setErr] = useState("");
  const [code, setCode] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Please add a name for the demo hold.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("That email doesn't look quite right.");
    setErr("");
    setCode("DEMO-" + Math.random().toString(36).slice(2, 6).toUpperCase());
    setStep(3);
  };
  const reset = () => { setStep(1); setName(""); setEmail(""); setErr(""); };
  const pretty = new Date(date + "T12:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const field = "w-full border-b border-input bg-transparent py-3 text-lg outline-none transition-colors focus:border-primary";

  return (
    <section id="reserve" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="eyebrow text-primary">05 &mdash; Reserve</p>
          <h2 data-reveal-lines className="display mt-6 text-6xl leading-[0.9] md:text-7xl"><SplitLines lines={["Save us", "a sunset."]} /></h2>
          <p data-fade className="mt-6 max-w-sm text-muted-foreground">Tables open 30 days ahead. Terrace seating is held for parties of up to four and released at 5 pm on the day.</p>
          <div data-fade className="mt-8 flex items-start gap-3 rounded-md border border-accent/60 bg-accent/15 p-4 text-sm" role="note" data-testid="text-reservation-demo-notice">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p><strong className="font-medium">Demo only.</strong> MARENA is fictional. This form does not book a real table and nothing you enter is sent anywhere; it stays in this browser tab.</p>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="rounded-sm border border-border bg-card p-6 shadow-[0_30px_80px_-40px_hsl(192_45%_13%/0.45)] md:p-10" aria-live="polite">
            <ol className="eyebrow mb-8 flex gap-6 text-muted-foreground" aria-label="Progress">
              {["Table", "Details", "Held"].map((s, i) => (
                <li key={s} className={i + 1 <= step ? "text-primary" : ""} aria-current={i + 1 === step ? "step" : undefined}>0{i + 1} {s}</li>
              ))}
            </ol>

            {step === 1 && (
              <div className="space-y-8">
                <fieldset>
                  <legend className="eyebrow mb-3 text-muted-foreground">Guests</legend>
                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <button key={n} type="button" aria-pressed={party === n} onClick={() => setParty(n)} data-testid={`button-party-${n}`}
                        className={`h-12 w-12 rounded-full border text-sm transition-all ${party === n ? "border-primary bg-primary text-primary-foreground scale-105" : "border-border hover:border-primary"}`}>{n}</button>
                    ))}
                  </div>
                </fieldset>
                <label className="block">
                  <span className="eyebrow text-muted-foreground">Date</span>
                  <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={field} data-testid="input-date" />
                </label>
                <fieldset>
                  <legend className="eyebrow mb-3 text-muted-foreground">Time</legend>
                  <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {TIMES.map((t) => (
                      <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)} data-testid={`button-time-${t}`}
                        className={`rounded-full border py-2 font-mono text-xs transition-colors ${time === t ? "border-secondary bg-secondary text-secondary-foreground" : "border-border hover:border-secondary"}`}>{t}</button>
                    ))}
                  </div>
                </fieldset>
                <button type="button" onClick={() => setStep(2)} disabled={!date} className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-50" data-testid="button-continue">
                  Continue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={submit} className="space-y-7" noValidate>
                <p className="display text-2xl">{party} {party === 1 ? "guest" : "guests"}, {pretty} at {time} pm</p>
                <label className="block"><span className="eyebrow text-muted-foreground">Name</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" data-testid="input-name" /></label>
                <label className="block"><span className="eyebrow text-muted-foreground">Email</span>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} autoComplete="email" data-testid="input-email" /></label>
                <fieldset>
                  <legend className="eyebrow mb-3 text-muted-foreground">Seating preference</legend>
                  <div className="flex flex-wrap gap-2">
                    {["Terrace", "Dining room", "Chef's counter"].map((s) => (
                      <button key={s} type="button" aria-pressed={seat === s} onClick={() => setSeat(s)} data-testid={`button-seat-${s}`}
                        className={`rounded-full border px-4 py-2 text-sm transition-colors ${seat === s ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary"}`}>{s}</button>
                    ))}
                  </div>
                </fieldset>
                {err && <p role="alert" className="text-sm text-destructive" data-testid="text-form-error">{err}</p>}
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="rounded-full border border-border px-6 py-4 text-sm hover:border-foreground" data-testid="button-back">Back</button>
                  <button type="submit" className="flex-1 rounded-full bg-primary py-4 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]" data-testid="button-submit-demo">Place demo hold</button>
                </div>
                <p className="text-xs text-muted-foreground">Demo: no reservation is made and no data is transmitted.</p>
              </form>
            )}

            {step === 3 && (
              <div className="text-center" data-testid="status-demo-confirmed">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="h-7 w-7" /></div>
                <p className="eyebrow mt-6 text-primary">Demo hold {code}</p>
                <p className="display mt-3 text-3xl">See you at {time}, {name.split(" ")[0]}.</p>
                <p className="mt-3 text-muted-foreground">{pretty} &middot; {party} {party === 1 ? "guest" : "guests"} &middot; {seat}</p>
                <p className="mx-auto mt-6 max-w-sm rounded-md bg-muted p-3 text-xs text-muted-foreground">This is a demonstration. No real reservation exists and no email will be sent, because MARENA is not a real restaurant.</p>
                <button onClick={reset} className="link-u mt-8 text-sm" data-testid="button-reset">Start another demo hold</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
