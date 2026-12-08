# Image Card Stack UI Upgrade

Runnable HTML/CSS/JavaScript recreation of the uploaded 14.43-second video.

## Included
- Basic image card stack: 5 cards, overlapping stack depth, image overlays, title/description, `01 / 05` counters, View More CTA, previous/next arrows and dots.
- Premium image card stack: 3D perspective stack, active card transform, layered gradient overlay, category chip, counter, editorial title/description, Explore Journey CTA, location/footer metadata, previous/next arrows and pill indicators.
- Clickable dots, arrow controls, card selection and touch swipe on mobile.
- Five locally included SVG landscape illustrations; no remote image requests or dependencies.

## Code transcribed from the visible video panel

HTML excerpt:
```html
<section class="stack-section premium-section">
  <div class="premium-stack-wrapper">
    <div class="premium-stack">
      <article class="premium-card active">
        <img src="images/mountain.jpg" class="premium-image">
        <div class="premium-overlay"></div>
        <div class="premium-content"></div>
      </article>
      <article class="premium-card"></article>
    </div>
    <div class="premium-controls"></div>
  </div>
</section>
```

Readable CSS excerpt:
```css
.premium-stack {
  isolation: isolate;
  perspective: 1500px;
}

.premium-card.active {
  transform: translate3d(0, 0, 0) scale(1) rotateY(0deg);
  opacity: 1;
  filter: brightness(1) saturate(1);
}

.premium-overlay {
  background:
    linear-gradient(90deg, rgba(7, 16, 36, 0.6) 0%,
      rgba(7, 16, 36, 0.2) 48%,
      rgba(7, 16, 36, 0.05) 100%),
    linear-gradient(0deg, rgba(8, 15, 34, 0.82) 0%,
      rgba(8, 15, 34, 0.12) 55%,
      rgba(8, 15, 34, 0.08) 100%);
  transition: opacity 0.7s ease, background 0.7s ease;
}
```

Readable JavaScript excerpt:
```js
premiumCards.forEach((card, i) => {
  const position = (i - premiumIndex + premiumCards.length) % premiumCards.length;
  card.style.setProperty("--stack-index", position);
  card.classList.toggle("active", i === premiumIndex);
});
```

## Run
No install/build required:
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Extraction accuracy
The visible HTML structure, CSS perspective/active transform/overlay declarations and JavaScript card-position loop are transcribed from the video. The complete unseen source was not legible in the recording; the remaining styles and interaction logic are reconstructed to make a complete working demo. Scenic SVGs are locally created placeholders, not the original video photo assets.
