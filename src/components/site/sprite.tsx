import { spriteInner } from "@/data/svg";

export function Sprite() {
  return (
    <svg
      className="sprite"
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: spriteInner }}
    />
  );
}
