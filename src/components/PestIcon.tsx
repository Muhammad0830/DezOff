import type { SVGProps } from "react";

export type PestIconId =
  | "flies"
  | "mosquitoes"
  | "mice"
  | "scorpions"
  | "cockroaches"
  | "bedbugs"
  | "ants"
  | "termites";

interface PestIconProps extends SVGProps<SVGSVGElement> {
  id: string;
}

export function PestIcon({ id, className = "w-5 h-5", ...props }: PestIconProps) {
  const commonProps: SVGProps<SVGSVGElement> = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className,
    ...props,
  };

  switch (id as PestIconId) {
    case "flies":
      // Recognisable housefly: compact round head, oval thorax/abdomen, two wide angled oval wings
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="7.5" r="2.2" />
          <ellipse cx="12" cy="14.5" rx="2.6" ry="4.5" />
          <path d="M9.8 10.5C6.2 8.2 3.2 9.4 3.5 12.2c.3 2.5 3.6 3.1 6.1 1.6" />
          <path d="M14.2 10.5c3.6-2.3 6.6-1.1 6.3 1.7-.3 2.5-3.6 3.1-6.1 1.6" />
          <path d="M9.5 17.5 7 20" />
          <path d="M14.5 17.5 17 20" />
          <path d="M10.8 5.5 9.6 3.8" />
          <path d="M13.2 5.5 14.4 3.8" />
        </svg>
      );

    case "mosquitoes":
      // Recognisable mosquito: long sharp proboscis, slender body, swept narrow wings, long bent legs
      return (
        <svg {...commonProps}>
          <path d="M12 2.5V6" />
          <circle cx="12" cy="7.3" r="1.4" />
          <path d="M12 8.8v9.5" />
          <path d="M10.8 10.5c-3.8-2.2-6.8-1.4-7.3.6-.4 1.6 2.5 2.4 7.3 1.4" />
          <path d="M13.2 10.5c3.8-2.2 6.8-1.4 7.3.6.4 1.6-2.5 2.4-7.3 1.4" />
          <path d="M11 13.5 6.8 16l-1.8 4" />
          <path d="M13 13.5 17.2 16l1.8 4" />
          <path d="M11.2 16.5 8.5 20.5" />
          <path d="M12.8 16.5 15.5 20.5" />
        </svg>
      );

    case "mice":
      // Recognisable friendly mouse side silhouette: round ear, pointed snout, rounded body, curved tail
      return (
        <svg {...commonProps}>
          <path d="M4 15.5c0-3.5 3-6 7.5-6 3.2 0 5.5 1.8 7 3.8.5.7.2 1.7-.7 1.9l-2.3.3H5.5C4.6 15.5 4 15.5 4 15.5Z" />
          <circle cx="13.2" cy="8.5" r="2.3" />
          <circle cx="16.2" cy="12.5" r="0.6" fill="currentColor" stroke="none" />
          <path d="M4.5 15.2C2.5 15.2 2 13.2 3.5 12c1.2-1 2.2-2.2 1.2-3.8" />
          <path d="M7.5 15.5v2" />
          <path d="M13.5 15.5v2" />
        </svg>
      );

    case "scorpions":
      // Recognisable scorpion: two front pincers, segmented body, curled overhead tail with stinger
      return (
        <svg {...commonProps}>
          <ellipse cx="11" cy="15" rx="3.2" ry="4" />
          <path d="M8.5 11.8 6 9.5C5 8.5 5 6.8 6.5 6.2c.8-.3 1.7.2 1.7 1.1" />
          <path d="M13.5 11.8 16 9.5c1-1 1-2.7-.5-3.3-.8-.3-1.7.2-1.7 1.1" />
          <path d="M11 19c2.5 1.5 7 1.2 8-2.2.8-2.8-1-5.8-3.8-6.3" />
          <path d="M15.2 10.5 13.8 11.4" />
          <path d="M7.8 14.5 4.8 14" />
          <path d="M8 16.8 5.2 18" />
        </svg>
      );

    case "cockroaches":
      // Recognisable cockroach: long sweeping antennae, shield pronotum, elongated oval body, 6 legs
      return (
        <svg {...commonProps}>
          <path d="M10.5 6.5C8.5 3.8 6 2.8 4 2.8" />
          <path d="M13.5 6.5c2-2.7 4.5-3.7 6.5-3.7" />
          <path d="M9.2 8.8c0-1.5 1.2-2.6 2.8-2.6s2.8 1.1 2.8 2.6" />
          <ellipse cx="12" cy="14" rx="3.4" ry="5.5" />
          <path d="M12 8.8v10.5" />
          <path d="M8.6 11 5.2 9.5" />
          <path d="M15.4 11 18.8 9.5" />
          <path d="M8.5 14 4.8 14.5" />
          <path d="M15.5 14 19.2 14.5" />
          <path d="M9 17.2 5.8 19.5" />
          <path d="M15 17.2 18.2 19.5" />
        </svg>
      );

    case "bedbugs":
      // Recognisable bedbug: wide flat round-oval segmented abdomen, small head, short antennae, 6 short legs
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="6.5" r="1.8" />
          <path d="M10.6 5.3 9.2 3.8" />
          <path d="M13.4 5.3 14.8 3.8" />
          <ellipse cx="12" cy="14.2" rx="5.2" ry="5.5" />
          <path d="M7.2 12.8h9.6" />
          <path d="M7 15.5h10" />
          <path d="M8.8 18h6.4" />
          <path d="M8.5 10.5 5.5 8.8" />
          <path d="M15.5 10.5 18.5 8.8" />
          <path d="M6.8 14.2 4.2 14.2" />
          <path d="M17.2 14.2 19.8 14.2" />
          <path d="M8 17.8 5.5 19.8" />
          <path d="M16 17.8 18.5 19.8" />
        </svg>
      );

    case "ants":
      // Recognisable ant: 3 distinct segmented circles (head, narrow thorax, larger abdomen) + elbowed antennae + 6 legs
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="6.2" r="2" />
          <circle cx="12" cy="11.2" r="1.6" />
          <ellipse cx="12" cy="17.2" rx="2.7" ry="3.2" />
          <path d="M10.5 4.7 9 3 7.5 3.8" />
          <path d="M13.5 4.7 15 3l1.5.8" />
          <path d="M10.4 10.5 6.5 8.8" />
          <path d="M13.6 10.5 17.5 8.8" />
          <path d="M10.4 12 6 13.5" />
          <path d="M13.6 12 18 13.5" />
          <path d="M10.2 14.5 6.5 18.5" />
          <path d="M13.8 14.5 17.5 18.5" />
        </svg>
      );

    case "termites":
      // Recognisable termite: broad head with small mandibles, thick straight segmented body, 6 legs
      return (
        <svg {...commonProps}>
          <path d="M10.5 4.5 9.8 2.8" />
          <path d="M13.5 4.5 14.2 2.8" />
          <rect x="9.3" y="4.8" width="5.4" height="4.2" rx="2" />
          <rect x="8.8" y="9" width="6.4" height="10.8" rx="3.2" />
          <path d="M9 12.5h6" />
          <path d="M9 15.8h6" />
          <path d="M8.8 10.5 5.5 9.2" />
          <path d="M15.2 10.5 18.5 9.2" />
          <path d="M8.8 13.8 5.2 14" />
          <path d="M15.2 13.8 18.8 14" />
          <path d="M9.2 17 5.8 19" />
          <path d="M14.8 17 18.2 19" />
        </svg>
      );

    default:
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="5" />
        </svg>
      );
  }
}
