const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let images = [];

navigator.mediaDevices.getUserMedia({ video: true })
.then(stream => video.srcObject = stream);

function capture() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0);
  images.push(canvas.toDataURL("image/png"));
  alert("Captured!");
}

function upload() {
  fetch("http://localhost:5000/upload", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({images: images})
  })
  .then(res => res.json())
  .then(data => {
    window.location.href = "viewer.html?model=" + data.model;
  });
}
