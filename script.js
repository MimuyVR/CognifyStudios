/* ==== Sounds ==== */
const clickSound   = new Audio("sounds/click.mp3");
const openSound    = new Audio("sounds/open.mp3");
const startupSound = new Audio("sounds/startup.mp3");
[clickSound,openSound,startupSound].forEach(a=>a.load());

let topZ = 2;

/* ==== Click Sound ==== */
document.addEventListener("click",()=>{
  const s = clickSound.cloneNode();
  s.volume = 0.3;
  s.play().catch(()=>{});
});

/* ==== Startup ==== */
window.addEventListener("DOMContentLoaded",()=>{
  setTimeout(()=>{
    startupSound.volume=0.6;
    startupSound.play().catch(()=>{});
  },500);

  document.querySelectorAll(".icon").forEach(icon=>{
    const id=icon.dataset.window;
    icon.addEventListener("click",()=>openWindow(id));
  });

  document.querySelectorAll(".close").forEach(btn=>{
    btn.addEventListener("click",()=>closeWindow(btn.dataset.close));
  });
});

/* ==== Window Functions ==== */
function bringToFront(win){ win.style.zIndex = ++topZ; }

function openWindow(id){
  const win=document.getElementById(id);
  if(!win)return;
  bringToFront(win);
  win.classList.add("visible");
  win.classList.remove("hidden");
  openSound.currentTime=0;
  openSound.volume=0.5;
  openSound.play().catch(()=>{});
}

function closeWindow(id){
  const win=document.getElementById(id);
  if(!win)return;
  win.classList.remove("visible");
  win.classList.add("hidden");
}

/* ==== Dragging ==== */
document.querySelectorAll(".window").forEach(win=>{
  const header=win.querySelector(".window-header");
  let drag=false,ox=0,oy=0;
  header.addEventListener("mousedown",e=>{
    bringToFront(win);
    drag=true;
    ox=e.clientX-win.offsetLeft;
    oy=e.clientY-win.offsetTop;
    e.stopPropagation();
  });
  document.addEventListener("mousemove",e=>{
    if(!drag)return;
    win.style.left=e.clientX-ox+"px";
    win.style.top=e.clientY-oy+"px";
  });
  document.addEventListener("mouseup",()=>drag=false);
});