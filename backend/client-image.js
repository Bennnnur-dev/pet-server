const image = document.getElementById("image-box");
const button = document.getElementById("button-image");

button.addEventListener("click", fetchImg);

function base64UrlToImageSrc({ imgData }, mimeType = "image/jpeg") {
  let base64 = imgData.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4 !== 0) {
    base64 += "=";
  }
  return `data:${mimeType};base64,${base64}`;
}

async function fetchImg() {
  const raw = await fetch("/pet");
  const data = await raw.json();
  const toImageSrc = base64UrlToImageSrc(data);
  image.setAttribute("src", toImageSrc);
}
