// Cursor Glow

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// Scroll Reveal

const reveals = document.querySelectorAll(
  ".section, .project-card, .stat-card"
);

const revealOnScroll = () => {
  reveals.forEach((item) => {
    const top = item.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      item.classList.add("active");
      item.classList.add("reveal");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Tilt Effect

document.querySelectorAll(".project-card")
.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y - rect.height/2) / 15;
    const rotateY = (x - rect.width/2) / 15;

    card.style.transform =
      `perspective(1000px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0)";
  });
});

// Neural Particle Background

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

for(let i=0;i<80;i++) {

  particles.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    dx:(Math.random()-0.5)*0.5,
    dy:(Math.random()-0.5)*0.5
  });

}

function animate() {

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  particles.forEach(p => {

    p.x += p.dx;
    p.y += p.dy;

    if(p.x<0 || p.x>canvas.width)
      p.dx *= -1;

    if(p.y<0 || p.y>canvas.height)
      p.dy *= -1;

    ctx.beginPath();
    ctx.arc(p.x,p.y,2,0,Math.PI*2);

    ctx.fillStyle="#00e5ff";
    ctx.fill();

  });

  for(let a=0;a<particles.length;a++){

    for(let b=a+1;b<particles.length;b++){

      let dx =
        particles[a].x-particles[b].x;

      let dy =
        particles[a].y-particles[b].y;

      let dist =
        Math.sqrt(dx*dx+dy*dy);

      if(dist<120){

        ctx.beginPath();

        ctx.moveTo(
          particles[a].x,
          particles[a].y
        );

        ctx.lineTo(
          particles[b].x,
          particles[b].y
        );

        ctx.strokeStyle =
          `rgba(0,229,255,${
            1-dist/120
          })`;

        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

});