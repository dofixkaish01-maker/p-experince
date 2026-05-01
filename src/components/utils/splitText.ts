import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
}

gsap.registerPlugin(ScrollTrigger);

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  if (window.innerWidth < 900) return;

  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  // 🔹 Paragraph animation (manual split)
  paras.forEach((para) => {
    para.classList.add("visible");

    const text = para.textContent || "";
    para.innerHTML = text
      .split(" ")
      .map((word) => `<span class="word">${word}</span>`)
      .join(" ");

    para.anim = gsap.fromTo(
      para.querySelectorAll(".word"),
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.05,
      }
    );
  });

  // 🔹 Title animation (char split replacement)
  titles.forEach((title) => {
    const text = title.textContent || "";
    title.innerHTML = text
      .split("")
      .map((char) => `<span class="char">${char}</span>`)
      .join("");

    title.anim = gsap.fromTo(
      title.querySelectorAll(".char"),
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });

  ScrollTrigger.addEventListener("refresh", () => setSplitText());
}