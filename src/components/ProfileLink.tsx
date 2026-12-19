import { Arrow } from "./Arrow";

type Props = {
  href: string;
  children: string;
  className?: string;
};

export function ProfileLink({ href, children, className }: Props) {
  const external = href.startsWith("http");
  const classes = className ? `text-link ${className}` : "text-link";

  return (
    <a
      className={classes}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer me" } : {})}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      {external ? <Arrow /> : null}
    </a>
  );
}
