import type { AnchorHTMLAttributes } from "react";

export function SiteLink({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isExternal = href?.startsWith("https://") ?? false;
  return <a href={href} rel={isExternal ? "noopener noreferrer" : undefined} {...props} />;
}
