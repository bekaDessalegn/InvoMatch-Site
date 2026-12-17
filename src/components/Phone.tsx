/** A phone outline cut off at the bottom, showing one app screen. */
export function Phone({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return (
    <div className="phone">
      <img src={src} alt={alt} width={624} height={1350} loading={eager ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}
