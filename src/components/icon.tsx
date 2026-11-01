import type { IconName } from "@/components/icons";

import { icons } from "@/components/icons";

interface Props {
  name: IconName;
  className?: string;
}

export function Icon({ name, className }: Props) {
  const icon = icons[name];

  return (
    <svg
      viewBox={icon.viewBox}
      fill={icon.fill ? "currentColor" : "none"}
      stroke={icon.fill ? undefined : "currentColor"}
      strokeWidth={icon.fill ? undefined : 2}
      strokeLinecap={icon.fill ? undefined : "round"}
      strokeLinejoin={icon.fill ? undefined : "round"}
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icon.path }}
    />
  );
}
