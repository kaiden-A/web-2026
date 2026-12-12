interface IconProps {
  name: string;
  className?: string;
}

export function Icon({ name, className = "icon" }: IconProps) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={`#${name}`} />
    </svg>
  );
}
