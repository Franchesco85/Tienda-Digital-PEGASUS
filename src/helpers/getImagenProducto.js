// src/helpers/getImagenProducto.js

const imagenes = import.meta.glob(['../assets/*.jpeg', '../assets/*.jpg'], { eager: true });

export function getImagenProducto(id) {
  const rutaJPEG = `../assets/producto${id}.jpeg`;
  const rutaJPG = `../assets/producto${id}.jpg`;

  return imagenes[rutaJPEG]?.default || imagenes[rutaJPG]?.default || imagenes['../assets/producto1.jpeg']?.default;
}