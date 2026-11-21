/* Logo-ul echipei (PNG transparent, decupat din fișierul primit). */
export default function Logo({ height = 30, invert = false }: { height?: number; invert?: boolean }) {
  return (
    <img src="/brand/logo.png" alt="CăminUP" height={height} style={{ height, width: "auto", filter: invert ? "brightness(0) invert(0.94) sepia(0.2)" : undefined }} className="block select-none" draggable={false} />
  );
}
