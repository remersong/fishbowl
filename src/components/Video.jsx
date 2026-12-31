// The YouTube player. Only shown after someone presses play, so nothing loads from YouTube before that.
export default function Video({ session, className = "" }) {
  return (
    <iframe
      className={`block bg-black ${className}`}
      src={`https://www.youtube-nocookie.com/embed/${session.video}?autoplay=1&rel=0&playsinline=1`}
      title={`${session.artist}, live at ${session.place}`}
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
    />
  );
}
