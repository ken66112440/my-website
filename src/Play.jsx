export default function Play({ movie, onClose }) {
  if (!movie) return null;

  const src = movie.video || "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

  const handleClose = () => {
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-black rounded-lg overflow-hidden relative">
        <button type="button" onClick={handleClose} className="absolute top-3 right-3 text-white bg-black/50 px-3 py-1 rounded">ปิด</button>
        <video className="w-full h-[70vh] bg-black" controls autoPlay onEnded={handleClose}>
          <source src={src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="p-4 text-white">
          <h3 className="text-xl font-bold">{movie.title}</h3>
          <p className="text-sm text-gray-300">{movie.year} • {movie.duration}</p>
        </div>
      </div>
    </div>
  );
}
