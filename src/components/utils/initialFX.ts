import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// simple text splitter (SplitText replacement)
function split(selector: string) {
  const el = document.querySelector(selector);
  if (!el) return null;

  const text = el.textContent || "";

  el.innerHTML = text
    .split("")
    .map((c) => `<span class="char">${c}</span>`)
    .join("");

  return el.querySelectorAll(".char");
}

export function initialFX() {
  document.body.style.overflowY = "auto";

  document.querySelector("main")?.classList.add("main-active");

  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  const text1 = split(".landing-info h3, .landing-intro h2, .landing-intro h1");

  if (text1) {
    gsap.fromTo(
      text1,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.02,
        ease: "power3.out",
        delay: 0.3,
      }
    );
  }

  const text2 = split(".landing-h2-info");

  if (text2) {
    gsap.fromTo(
      text2,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.02,
        ease: "power3.out",
        delay: 0.3,
      }
    );
  }

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 1.2,
      delay: 0.8,
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      delay: 0.1,
    }
  );
}