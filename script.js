const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 1000;
canvas.height = 600;

let drawing = false;

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");

ctx.strokeStyle = "#f6ff00";
ctx.lineWidth = 5;
ctx.lineCap = "round";

/* 描画開始 */

canvas.addEventListener("mousedown", () => {
  drawing = true;
});

/* 描画終了 */

canvas.addEventListener("mouseup", () => {
  drawing = false;
  ctx.beginPath();
});

/* 描く */

canvas.addEventListener("mousemove", draw);

function draw(e){

  if(!drawing) return;

  ctx.lineWidth = brushSize.value;
  ctx.strokeStyle = colorPicker.value;

  ctx.lineTo(e.offsetX, e.offsetY);

  ctx.stroke();

  ctx.beginPath();

  ctx.moveTo(e.offsetX, e.offsetY);
}

/* 消しゴム */

document.getElementById("eraser").addEventListener("click", () => {

  ctx.strokeStyle = "#1a1a1a";

});

/* 全消し */

document.getElementById("clear").addEventListener("click", () => {

  ctx.clearRect(0,0,canvas.width,canvas.height);

});

/* 保存 */

document.getElementById("save").addEventListener("click", () => {

  const link = document.createElement("a");

  link.download = "art.png";

  link.href = canvas.toDataURL();

  link.click();

});