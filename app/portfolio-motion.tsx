"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function PortfolioMotion() {
  useGSAP((_, contextSafe) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.to(".ambient-blob-one", {
      x: 50,
      y: 42,
      scale: 1.12,
      opacity: 0.82,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(".ambient-blob-two", {
      x: -48,
      y: -54,
      scale: 1.08,
      opacity: 0.68,
      duration: 22,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(".ambient-blob-three", {
      x: 34,
      y: -38,
      scale: 1.1,
      opacity: 0.74,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    const safe = contextSafe!;
    const removeListeners: Array<() => void> = [];

    gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
      const artwork = card.querySelector<HTMLElement>(".project-art");
      const mark = card.querySelector<HTMLElement>(".project-art > span");

      const onEnter = safe(() => {
        gsap.to(card, { y: -5, duration: 0.28, ease: "power2.out", overwrite: "auto" });
        if (artwork) gsap.to(artwork, { y: -3, scale: 1.025, duration: 0.32, ease: "power2.out", overwrite: "auto" });
        if (mark) gsap.to(mark, { scale: 1.08, rotate: 2, duration: 0.32, ease: "back.out(2)", overwrite: "auto" });
      });
      const onLeave = safe(() => {
        gsap.to(card, { y: 0, duration: 0.38, ease: "power3.out", overwrite: "auto" });
        if (artwork) gsap.to(artwork, { y: 0, scale: 1, duration: 0.42, ease: "power3.out", overwrite: "auto" });
        if (mark) gsap.to(mark, { scale: 1, rotate: 0, duration: 0.38, ease: "power2.out", overwrite: "auto" });
      });

      card.addEventListener("mouseenter", onEnter);
      card.addEventListener("mouseleave", onLeave);
      removeListeners.push(() => {
        card.removeEventListener("mouseenter", onEnter);
        card.removeEventListener("mouseleave", onLeave);
      });
    });

    gsap.utils.toArray<HTMLElement>(".skill-chip").forEach((chip) => {
      const onEnter = safe(() => gsap.to(chip, { y: -3, scale: 1.045, duration: 0.22, ease: "power2.out", overwrite: "auto" }));
      const onLeave = safe(() => gsap.to(chip, { y: 0, scale: 1, duration: 0.3, ease: "power2.out", overwrite: "auto" }));

      chip.addEventListener("mouseenter", onEnter);
      chip.addEventListener("mouseleave", onLeave);
      removeListeners.push(() => {
        chip.removeEventListener("mouseenter", onEnter);
        chip.removeEventListener("mouseleave", onLeave);
      });
    });

    const heroVisual = document.querySelector<HTMLElement>(".hero-visual");
    const photoFrame = heroVisual?.querySelector<HTMLElement>(".photo-frame");

    if (heroVisual && photoFrame) {
      gsap.set(photoFrame, { transformPerspective: 900, transformOrigin: "center center" });
      const rotateY = gsap.quickTo(photoFrame, "rotationY", { duration: 0.45, ease: "power2.out" });
      const rotateX = gsap.quickTo(photoFrame, "rotationX", { duration: 0.45, ease: "power2.out" });
      const onMove = safe((event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const bounds = heroVisual.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        rotateY(x * 5);
        rotateX(y * -5);
      });
      const onLeave = safe(() => {
        rotateY(0);
        rotateX(0);
      });

      heroVisual.addEventListener("pointermove", onMove);
      heroVisual.addEventListener("pointerleave", onLeave);
      removeListeners.push(() => {
        heroVisual.removeEventListener("pointermove", onMove);
        heroVisual.removeEventListener("pointerleave", onLeave);
      });
    }

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

    intro
      .from(".site-header .brand", { autoAlpha: 0, y: -12, duration: 0.5 })
      .from(".desktop-nav .nav-link", { autoAlpha: 0, y: -8, duration: 0.4, stagger: 0.07 }, "-=0.25")
      .from(".site-header .contact-link", { autoAlpha: 0, y: -8, duration: 0.4 }, "-=0.24")
      .from(".availability, .hero-copy > .eyebrow", { autoAlpha: 0, y: 12, duration: 0.45, stagger: 0.1 }, "-=0.1")
      .from(".hero-title-text", { yPercent: 115, duration: 0.8, stagger: 0.14 }, "-=0.12")
      .from(".hero-description, .hero-actions, .hero-meta", { autoAlpha: 0, y: 14, duration: 0.5, stagger: 0.1 }, "-=0.4");

    gsap.from(".gsap-photo", {
      autoAlpha: 0,
      y: 18,
      scale: 0.97,
      duration: 0.95,
      delay: 0.25,
      ease: "power2.out",
    });

    gsap.to(".photo-frame", {
      y: -6,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".visual-orbit-one", {
      x: 8,
      y: -7,
      duration: 4.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(".visual-orbit-two", {
      x: -6,
      y: 8,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.fromTo(
      ".scroll-progress",
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
        },
      },
    );

    gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((element) => {
      gsap.from(element, {
        autoAlpha: 0,
        y: 24,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true,
        },
      });
    });

    gsap.utils.toArray<HTMLElement>(".fact-number").forEach((element) => {
      const counter = { value: 0 };
      const target = Number(element.dataset.count);

      gsap.to(counter, {
        value: target,
        duration: 1.15,
        snap: { value: 1 },
        ease: "power1.out",
        onUpdate: () => {
          element.textContent = String(counter.value).padStart(2, "0");
        },
        scrollTrigger: {
          trigger: ".about-facts",
          start: "top 86%",
          once: true,
        },
      });
    });

    gsap.utils.toArray<HTMLElement>(".skill-group").forEach((group) => {
      const chips = group.querySelectorAll<HTMLElement>(".skill-chip");
      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: group,
          start: "top 88%",
          once: true,
        },
      });

      reveal
        .from(group, {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.55,
          ease: "power3.out",
        })
        .from(chips, {
          autoAlpha: 0,
          y: 10,
          scale: 0.88,
          rotateX: -24,
          transformOrigin: "center bottom",
          duration: 0.42,
          stagger: 0.045,
          ease: "back.out(1.5)",
        }, "-=0.22");
    });

    gsap.from(".project-card", {
      autoAlpha: 0,
      y: 28,
      duration: 0.7,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".project-grid",
        start: "top 82%",
        once: true,
      },
    });

    gsap.from(".project-art > span", {
      autoAlpha: 0,
      scale: 0.75,
      rotate: -8,
      duration: 0.6,
      stagger: 0.12,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: ".project-grid",
        start: "top 80%",
        once: true,
      },
    });

    gsap.from(".contact-button", {
      autoAlpha: 0,
      y: 12,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 75%",
        once: true,
      },
    });

    return () => removeListeners.forEach((remove) => remove());
  });

  return null;
}
