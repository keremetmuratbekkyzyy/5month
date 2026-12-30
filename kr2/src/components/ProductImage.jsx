import { useState } from "react";

export function getImage(images) {
  let image = images?.[0] || "";
  
  if (typeof image !== "string") return "";
  try {
    if (image.startsWith("[")) image = JSON.parse(image)[0];
  } catch {
    return "";
  }
  return /^https?:\/\//i.test(image) ? image : "";
}

export default function ProductImage({ product }) {
  const image = getImage(product.images);
  const [brokenImage, setBrokenImage] = useState("");
  return (
    <div className="image-box">
      {image && brokenImage !== image ? (
        <img src={image} alt={product.title} onError={() => setBrokenImage(image)} />
      ) : (
        <span>Нет изображения</span>
      )}
    </div>
  );
}
