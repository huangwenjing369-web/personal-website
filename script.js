const toast = document.querySelector("[data-toast]");
let toastTimer;

function showToast(message) {
  if (!toast) return;

  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("已复制到剪贴板");
  } catch {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    document.execCommand("copy");
    input.remove();
    showToast("已复制到剪贴板");
  }
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    copyText(button.dataset.copy || "");
  });
});

document.querySelectorAll("[data-info]").forEach((button) => {
  button.addEventListener("click", () => {
    showToast(button.dataset.info || "");
  });
});

if (document.body.dataset.page === "works") {
  const workCards = [...document.querySelectorAll(".hotspot--work")];
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  const resetCardMotion = (card) => {
    card.style.setProperty("--work-follow-x", "0px");
    card.style.setProperty("--work-follow-y", "0px");
    card.style.setProperty("--work-rotate-x", "0deg");
    card.style.setProperty("--work-rotate-y", "0deg");
  };

  workCards.forEach((card) => {
    card.addEventListener(
      "pointermove",
      (event) => {
        if (!finePointer.matches || reduceMotion.matches) return;

        const rect = card.getBoundingClientRect();
        const x = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
        const y = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));

        card.style.setProperty("--work-follow-x", `${(x * 8).toFixed(2)}px`);
        card.style.setProperty("--work-follow-y", `${(y * 4).toFixed(2)}px`);
        card.style.setProperty("--work-rotate-x", `${(-y * 1.8).toFixed(2)}deg`);
        card.style.setProperty("--work-rotate-y", `${(x * 2.2).toFixed(2)}deg`);
      },
      { passive: true },
    );

    card.addEventListener("pointerleave", () => {
      resetCardMotion(card);
    });

    card.addEventListener("focus", () => {
      resetCardMotion(card);
    });

    card.addEventListener("blur", () => {
      resetCardMotion(card);
    });
  });

  const warmHoverImage = () => {
    const image = new Image();
    image.src = "assets/optimized/page-works-full.webp";
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(warmHoverImage, { timeout: 1800 });
  } else {
    window.setTimeout(warmHoverImage, 1200);
  }
}

if (document.body.dataset.page === "project") {
  const backToTop = document.createElement("a");
  backToTop.className = "back-to-top";
  backToTop.href = "#top";
  backToTop.setAttribute("aria-label", "返回页面顶部");
  backToTop.innerHTML =
    '<img src="assets/back-to-top.png" width="137" height="137" alt="" />';
  document.body.append(backToTop);

  const setBackToTopState = () => {
    const threshold = Math.max(260, window.innerHeight * 0.35);
    backToTop.classList.toggle("is-visible", window.scrollY > threshold);
  };

  window.addEventListener("scroll", setBackToTopState, { passive: true });
  window.addEventListener("resize", setBackToTopState);
  setBackToTopState();
}

