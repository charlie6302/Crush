const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const cards = [
  {
    tag:"THE FIRST THOUGHT",
    title:"Somehow, you became a thought I liked keeping.",
    text:"It was never one big moment. It was the little things—the way you talk, the way you laugh, the tiny details I started noticing without even trying."
  },
  {
    tag:"YOUR SMILE",
    title:"You have no idea what your smile does.",
    text:"There are ordinary days that suddenly feel a little lighter just because I saw you smile. I don't know if you notice it, but I do."
  },
  {
    tag:"THE LITTLE THINGS",
    title:"It's the small things I remember.",
    text:"A random message. A short conversation. A look that lasted a second longer than usual. Somehow those tiny moments stay with me."
  },
  {
    tag:"A FAVORITE FEELING",
    title:"Talking to you feels easy.",
    text:"No perfect words, no special reason. I just like the feeling of being around you, even when we're talking about absolutely nothing."
  },
  {
    tag:"ONE LITTLE SECRET",
    title:"Okay… I'll say it.",
    text:"I think I've started liking you a little more than I planned to. And honestly, I'm not sure I want that feeling to go away."
  },
  {
    tag:"FOR YOU",
    title:"So this is my not-so-subtle hint.",
    text:"I didn't make this because I had the perfect words. I made it because I wanted you to know that somewhere in my ordinary days, you became something special."
  }
];

const intro = $("#intro");
const app = $("#app");
const modal = $("#modal");
const ending = $("#ending");
const letterTitle = $("#letterTitle");
const letterText = $("#letterText");
const letterTag = $("#letterTag");
const letterArt = $("#letterArt");
let current = 0;

$("#enterBtn").addEventListener("click", () => {
  intro.classList.add("hidden");
  app.classList.remove("hidden");
  startSpace();
});

function openCard(index){
  current = index;
  const c = cards[index];
  letterTag.textContent = c.tag;
  letterTitle.textContent = c.title;
  letterText.textContent = c.text;
  letterArt.style.background = [
    "linear-gradient(145deg,#a98e91,#ead9ca)",
    "linear-gradient(145deg,#d9b9a0,#f0e4d4)",
    "linear-gradient(145deg,#b9a9a3,#e8ddd0)",
    "linear-gradient(145deg,#c6b49b,#f1dfc7)",
    "linear-gradient(145deg,#b9939e,#efd9dc)",
    "linear-gradient(145deg,#9d8a9e,#ded3df)"
  ][index];
  modal.classList.remove("hidden");
  $$(".orbit").forEach((n,i)=>n.classList.toggle("active",i===index));
  $("#hint").textContent = "There are still a few things to discover…";
}

$$(".orbit").forEach(node => {
  node.addEventListener("click", () => openCard(Number(node.dataset.card)));
});

$("#closeModal").addEventListener("click", () => modal.classList.add("hidden"));
$(".modal-backdrop").addEventListener("click", () => modal.classList.add("hidden"));

$("#nextCard").addEventListener("click", () => {
  current = (current + 1) % cards.length;
  openCard(current);
});

$("#beamBtn").addEventListener("click", () => {
  modal.classList.add("hidden");
  ending.classList.remove("hidden");
  startEnding();
});

$("#againBtn").addEventListener("click", () => {
  ending.classList.add("hidden");
  app.classList.remove("hidden");
  $$(".orbit").forEach(n=>n.classList.remove("active"));
});

function particles(canvas, count, speed, colorMode){
  const ctx=canvas.getContext("2d");
  let w=canvas.width=innerWidth*devicePixelRatio;
  let h=canvas.height=innerHeight*devicePixelRatio;
  canvas.style.width=innerWidth+"px";
  canvas.style.height=innerHeight+"px";
  const cx=w/2, cy=h/2;
  const pts=[];
  for(let i=0;i<count;i++){
    const a=Math.random()*Math.PI*2;
    const r=Math.random()*Math.min(w,h)*.5;
    pts.push({a,r,z:Math.random()*1+0.2,s:Math.random()*2+0.4});
  }
  let raf;
  function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio}
  addEventListener("resize",resize);
  function frame(){
    ctx.clearRect(0,0,w,h);
    for(const p of pts){
      p.r += speed*p.z;
      p.a += .001*p.z;
      if(p.r>Math.max(w,h)*.7){p.r=0}
      const x=cx+Math.cos(p.a)*p.r;
      const y=cy+Math.sin(p.a)*p.r*.62;
      const alpha=Math.max(0,1-p.r/(Math.max(w,h)*.7));
      ctx.beginPath();
      ctx.arc(x,y,p.s*devicePixelRatio,0,Math.PI*2);
      ctx.fillStyle=colorMode==="pink"
        ? `rgba(255,205,221,${alpha*.9})`
        : `rgba(241,231,200,${alpha*.85})`;
      ctx.fill();
    }
    raf=requestAnimationFrame(frame);
  }
  frame();
  return ()=>cancelAnimationFrame(raf);
}

let stopSpace;
function startSpace(){
  stopSpace?.();
  stopSpace=particles($("#spaceCanvas"),260,.8,"gold");
}

let stopIntro=particles($("#introCanvas"),430,1.35,"pink");

let stopEnd;
function startEnding(){
  stopEnd?.();
  const canvas=$("#endCanvas");
  const ctx=canvas.getContext("2d");
  let w=canvas.width=innerWidth*devicePixelRatio;
  let h=canvas.height=innerHeight*devicePixelRatio;
  const cx=w/2,cy=h/2;
  const dots=[];
  for(let i=0;i<520;i++){
    const a=Math.random()*Math.PI*2;
    dots.push({a,r:Math.random()*35,z:Math.random()*.9+.2,size:Math.random()*2+0.5});
  }
  function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio}
  addEventListener("resize",resize);
  let t=0;
  function draw(){
    t+=.018;
    ctx.fillStyle="rgba(3,2,7,.23)";
    ctx.fillRect(0,0,w,h);

    // glowing beam
    const grad=ctx.createLinearGradient(0,cy,w,cy);
    grad.addColorStop(0,"rgba(240,230,195,0)");
    grad.addColorStop(.5,"rgba(240,230,195,.20)");
    grad.addColorStop(1,"rgba(240,230,195,0)");
    ctx.fillStyle=grad;
    ctx.fillRect(0,cy-2,w,4);

    for(const p of dots){
      p.r += 2.2*p.z;
      p.a += .002;
      if(p.r>Math.max(w,h)*.58)p.r=5;
      const x=cx+Math.cos(p.a)*p.r;
      const y=cy+Math.sin(p.a)*p.r;
      const alpha=Math.max(0,1-p.r/(Math.max(w,h)*.58));
      ctx.beginPath();
      ctx.arc(x,y,p.size*devicePixelRatio,0,Math.PI*2);
      ctx.fillStyle=`rgba(245,226,174,${alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}
