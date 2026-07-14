export default function VideoEmbed({ videoId = 'HplAN30liWQ', title = 'Demo de Crealia' }) {
  return (
    <div className="relative w-full pt-[56.25%] rounded-xl overflow-hidden shadow-card border border-neutral-border-soft bg-dark-base">
      <iframe
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  )
}
