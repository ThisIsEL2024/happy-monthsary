function createFlower() {
    const flower = document.createElement("div");
    flower.classList.add("flower");

    const flowers = ["🌸", "🌸", "🌺", "🌷"];
    flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];

    flower.style.left = Math.random() * 100 + "vw";

    const size = 30 + Math.random() * 50;
    flower.style.fontSize = size + "px";

    flower.style.animationDuration = (4 + Math.random() * 5) + "s";

    flower.style.opacity = 0.6 + Math.random() * 0.4;

    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 9000);
}

setInterval(createFlower, 200);