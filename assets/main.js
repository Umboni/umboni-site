/* The evidence run in the hero: cases finish one by one, then a reviewer confirms the defects.
   It starts when the panel scrolls into view and shows the finished state if motion is reduced. */
(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var rows = Array.prototype.slice.call(document.querySelectorAll("#ledger li"));
  var count = document.getElementById("run-count");
  var bar = document.getElementById("run-progress");
  var review = document.getElementById("review");
  if (!rows.length) return;
  var total = rows.length;

  function show(done) {
    rows.forEach(function (li, i) {
      li.classList.toggle("done", i < done);
      li.classList.toggle("now", i === done && done < total);
    });
    count.textContent = done + " of " + total;
    bar.style.width = (done / total) * 100 + "%";
    review.classList.toggle("show", done >= total);
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { show(total); return; }

  var step = 0, timer = null;
  function tick() {
    step += 1;
    if (step > total + 3) step = 0;            // pause on the finished run, then replay
    show(Math.min(step, total));
  }
  function start() { if (!timer) { show(0); timer = setInterval(tick, 1500); } }
  function stop() { clearInterval(timer); timer = null; }

  var panel = document.querySelector(".run");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }, { threshold: 0.3 }).observe(panel);
  } else { start(); }
})();
