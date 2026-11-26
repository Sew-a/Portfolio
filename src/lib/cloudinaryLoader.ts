export default function cloudinaryLoader(
  src: string,
  width?: number,
  height?: number,
): string {
  // Files served from public/ (e.g. "/projects/rusty-tour-sheet.png") aren't on Cloudinary.
  if (src.startsWith("/")) return src;

  const base = "https://res.cloudinary.com/dlggumsot/image/upload";
  const params = ["f_auto", "q_auto"];
  if (width) params.push(`w_${width}`);
  if (height) params.push(`h_${height}`);
  // Without a crop mode Cloudinary scales to exactly w×h and distorts images with
  // another aspect ratio. c_limit keeps the ratio and only shrinks; CSS does the framing.
  if (width || height) params.push("c_limit");

  const publicId = src.startsWith(base) ? src.replace(`${base}/`, "") : src;

  return `${base}/${params.join(",")}/${publicId}`;
}
