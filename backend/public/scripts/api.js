function base64UrlToImageSrc({ image }, mimeType = "image/jpeg") {
  let base64 = image.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4 !== 0) {
    base64 += "=";
  }
  return `data:${mimeType};base64,${base64}`;
}

export async function fetchImg() {
  const raw = await fetch("/pet");
  const data = await raw.json();
  const toImageSrc = base64UrlToImageSrc(data);
  return {
    ...data,
    image: toImageSrc,
  };
}
