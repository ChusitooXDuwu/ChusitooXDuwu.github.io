// Cambia el disfraz: la foto, los colores de la página y el enlace al video.
const buttons = [...document.querySelectorAll("[data-fit][data-video]")];
const link = document.getElementById("fit-link");
const load = (img) => { if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; } };

for (const button of buttons) {
  button.addEventListener("click", async () => {
    const { fit, video } = button.dataset;
    const img = document.getElementById(`f-${fit}`);
    load(img);
    await img.decode().catch(() => {});
    for (const b of buttons) b.setAttribute("aria-pressed", b === button);
    for (const f of document.querySelectorAll(".figure img")) f.classList.remove("on", "hop");
    img.classList.add("on", "hop");
    document.documentElement.dataset.fit = fit;
    link.href = `https://www.tiktok.com/@chusitooxd/video/${video}`;
  });
}
addEventListener("load", () => document.querySelectorAll(".figure img").forEach(load));
