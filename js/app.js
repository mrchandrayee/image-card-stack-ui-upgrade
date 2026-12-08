(() => {
  function setupStack(stackId, dotsId, cardSelector) {
    const stack = document.getElementById(stackId);
    const cards = [...stack.querySelectorAll(cardSelector)];
    const dotsHost = document.getElementById(dotsId);
    let activeIndex = 0;

    cards.forEach((card, i) => {
      const count = card.querySelector(".count, .premium-count");
      if (count) count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
      const dot = document.createElement("button");
      dot.className = "dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Show card ${i + 1}`);
      dot.addEventListener("click", () => show(i));
      dotsHost.append(dot);
      card.addEventListener("click", event => {
        if (event.target.closest("button")) return;
        if (i !== activeIndex) show(i);
      });
    });
    const dots = [...dotsHost.children];

    function show(nextIndex) {
      activeIndex = (nextIndex + cards.length) % cards.length;
      cards.forEach((card, i) => {
        const offset = (i - activeIndex + cards.length) % cards.length;
        const active = i === activeIndex;
        card.classList.toggle("active", active);
        if (stackId === "premiumStack") {
          const depth = Math.min(offset, 4);
          const positions = [
            "translate3d(0,0,0) scale(1) rotateY(0deg)",
            "translate3d(18px,8px,-55px) scale(.96) rotateY(-5deg)",
            "translate3d(34px,15px,-105px) scale(.92) rotateY(-8deg)",
            "translate3d(48px,21px,-150px) scale(.88) rotateY(-10deg)",
            "translate3d(60px,26px,-190px) scale(.84) rotateY(-12deg)"
          ];
          card.style.transform = positions[depth];
          card.style.opacity = active ? "1" : String(Math.max(.2, .76 - depth * .12));
          card.style.filter = active ? "brightness(1) saturate(1)" : `brightness(${Math.max(.55,.88-depth*.08)}) saturate(.8)`;
          card.style.zIndex = String(cards.length - depth);
        } else {
          const depth = Math.min(offset, 4);
          card.style.transform = active ? "translate3d(0,0,0) scale(1)" : `translate3d(${depth*13}px,${depth*3}px,${-depth*30}px) scale(${1-depth*.035})`;
          card.style.opacity = active ? "1" : String(Math.max(.22,.68-depth*.1));
          card.style.filter = active ? "brightness(1)" : `brightness(${Math.max(.58,.9-depth*.08)})`;
          card.style.zIndex = String(cards.length-depth);
        }
        card.setAttribute("aria-hidden", active ? "false" : "true");
      });
      dots.forEach((dot,i) => {
        dot.classList.toggle("active",i===activeIndex);
        dot.setAttribute("aria-current",i===activeIndex ? "true" : "false");
      });
    }

    stack.parentElement.querySelectorAll(".arrow").forEach(button => {
      button.addEventListener("click", () => show(activeIndex + Number(button.dataset.step)));
    });
    let startX = 0;
    stack.addEventListener("touchstart", e => { startX=e.changedTouches[0].clientX; }, {passive:true});
    stack.addEventListener("touchend", e => {
      const delta=e.changedTouches[0].clientX-startX;
      if(Math.abs(delta)>45) show(activeIndex+(delta<0?1:-1));
    }, {passive:true});
    show(0);
  }
  setupStack("basicStack","basicDots",".basic-card");
  setupStack("premiumStack","premiumDots",".premium-card");
})();