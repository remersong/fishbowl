// A session's photo, cropped around the point picked in the admin
export default function Photo({ session, className = "", eager = false }) {
  const { photo } = session;
  if (!photo) return <div className={`bg-neutral-200 ${className}`} />;
  return <img src={photo.src} alt="" loading={eager ? "eager" : "lazy"} className={`w-full object-cover ${className}`} style={{ objectPosition: `${photo.x}% ${photo.y}%` }} />;
}
