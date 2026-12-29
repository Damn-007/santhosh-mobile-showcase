import { siDart, siFirebase, siFlutter } from "simple-icons";
import { Braces, Cable, Network, Zap } from "lucide-react";

function Brand({ path, label }: { path: string; label: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-current" role="img" aria-label={label}>
      <title>{label}</title>
      <path d={path} />
    </svg>
  );
}

export function HeroIcons() {
  const line = "size-5";
  return (
    <ul className="flex flex-wrap items-center gap-6 text-muted-foreground">
      <li>
        <Brand path={siFlutter.path} label="Flutter" />
      </li>
      <li>
        <Brand path={siDart.path} label="Dart" />
      </li>
      <li>
        <Brand path={siFirebase.path} label="Firebase" />
      </li>
      <li title="REST APIs">
        <Braces className={line} strokeWidth={1.5} role="img" aria-label="REST APIs" />
      </li>
      <li title="gRPC">
        <Network className={line} strokeWidth={1.5} role="img" aria-label="gRPC" />
      </li>
      <li title="WebSockets">
        <Cable className={line} strokeWidth={1.5} role="img" aria-label="WebSockets" />
      </li>
      <li title="GetX">
        <Zap className={line} strokeWidth={1.5} role="img" aria-label="GetX" />
      </li>
    </ul>
  );
}
