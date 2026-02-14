function sayYes() {
  document.body.innerHTML = `
        <div style="text-align:center; margin-top:100px;">
            <h1>Yayyyy!!! ❤️</h1>
            <h2>Happy Valentine's day Kannamaaa 😌💘</h2>
            <h2>You mean the world to me, my forever Valentine🌍. I really want you beside me for the rest of my life, help each other fullfil our dreams and stay happy, secluded and lead a peaceful and life together </h2>
            <h2>Will meet you soon my love ❤️</h2>
        </div>
    `;
}

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", function () {
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});
