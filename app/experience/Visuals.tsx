import { memo } from "react";
import s from "./journey.module.css";

export const Environment = memo(function Environment() {
  return (
    <svg
      className={s.environment}
      aria-hidden="true"
      viewBox="0 0 1580 990"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="glint">
          <stop stopColor="#8fd928" stopOpacity="0" />
          <stop offset=".4" stopColor="#ddff9b" />
          <stop offset=".92" stopColor="#9fee48" stopOpacity="0" />
        </linearGradient>
        <pattern
          id="facets"
          width="90"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0L90 0L75 35L90 64L20 64L0 32L20 0L25 33L75 35L20 0M25 33L20 64L75 35M0 32L25 33L90 0"
            fill="none"
            stroke="#addfb6"
            strokeWidth=".55"
          />
          <circle cx="25" cy="33" r="1.6" fill="white" />
        </pattern>
        <radialGradient id="veil">
          <stop stopColor="white" stopOpacity=".24" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="haze">
          <ellipse cx="910" cy="5" rx="790" ry="135" fill="url(#veil)" />
          <ellipse cx="105" cy="978" rx="490" ry="163" fill="url(#veil)" />
        </mask>
      </defs>
      <rect width="1580" height="990" fill="url(#facets)" mask="url(#haze)" />
      {[
        "M140 -12 C360 -8 396 100 568 123",
        "M440 12 C713 34 738 115 925 164",
        "M-100 790 C94 765 146 1072 630 948",
        "M1280 854 Q1500 721 1660 695",
      ].map((d, i) => (
        <g key={d}>
          <path
            d={d}
            fill="none"
            stroke="url(#glint)"
            strokeWidth="32"
            opacity=".23"
            style={{ filter: "blur(23px)" }}
          />
          <path
            d={d}
            fill="none"
            stroke="url(#glint)"
            strokeWidth="1.35"
            style={{ filter: "drop-shadow(0 0 5px #beff64)" }}
          />
          {Array.from({ length: 10 }, (_, j) => (
            <path
              key={j}
              d={d}
              fill="none"
              stroke="url(#glint)"
              opacity=".075"
              transform={`translate(${j * 4} ${(i === 2 ? 1 : -1) * j * 2})`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
});

export function Platform({ index }: { index: number }) {
  const id = "platform-" + index;
  const surface =
    "M9 61L61 39Q70 35 79 39L131 61Q139 66 131 71L79 93Q70 97 61 93L9 71Q1 66 9 61Z";
  const symbol = [
    <g key="target" fill="none" strokeWidth="5.5">
      <circle cx="70" cy="34" r="24" />
      <circle cx="70" cy="34" r="11" />
      <path d="M70 34L97 7M89 8L88 16L96 15" strokeWidth="2.4" />
    </g>,
    <g key="design" strokeWidth="1.2">
      <path d="M65 41C72 30 94 6 100 5Q105 4 102 10L74 49Z" />
      <path d="M62 44L70 51Q65 63 45 61C57 58 48 47 62 44Z" />
    </g>,
    <path
      key="code"
      d="M60 29L46 38L60 47M80 29L94 38L80 47M75 21L65 55"
      fill="none"
      strokeWidth="4.5"
    />,
    <path
      key="growth"
      d="M48 54V41H56V54ZM61 54V32H69V54ZM74 54V24H82V54ZM87 54V14H95V54Z"
      strokeWidth=".8"
    />,
  ][index];
  return (
    <svg className={s.platform} aria-hidden="true" viewBox="0 0 140 108">
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#9eb990" />
          <stop offset=".09" stopColor="#1e351c" />
          <stop offset=".39" stopColor="#506942" />
          <stop offset=".5" stopColor="#cafa57" />
          <stop offset=".66" stopColor="#314624" />
          <stop offset=".97" stopColor="#19271d" />
          <stop offset="1" stopColor="#bdcda4" />
        </linearGradient>
        <linearGradient id={id + "-top"} x2=".2" y2="1">
          <stop stopColor="#152715" />
          <stop offset=".6" stopColor="#34482b" />
          <stop offset="1" stopColor="#879f55" />
        </linearGradient>
        <linearGradient id={id + "-light"} x2=".35" y2="1">
          <stop stopColor="#ffffcc" />
          <stop offset=".45" stopColor="#d4ff55" />
          <stop offset="1" stopColor="#90d923" />
        </linearGradient>
      </defs>
      <path
        d="M5 66V75Q5 79 10 81L62 102Q70 106 78 102L130 81Q135 79 135 75V66Z"
        fill={`url(#${id})`}
        stroke="#dffbad"
        strokeWidth=".75"
      />
      <path
        d={surface}
        fill={`url(#${id}-top)`}
        stroke="#f5ffe7"
        strokeWidth="1.4"
      />
      <path
        d="M41 84L62 93Q70 97 78 93L99 84"
        stroke="#faffad"
        strokeWidth="2"
        fill="none"
        style={{ filter: "drop-shadow(0 0 3px #cfff16)" }}
      />
      <ellipse
        cx="70"
        cy="70"
        rx="32"
        ry="6"
        fill="#b6ff36"
        opacity=".52"
        style={{ filter: "blur(5px)" }}
      />
      <g className={s.floating}>
        {index > 1 && (
          <path
            d="M32 23L67 6Q70 4 74 6L109 23V62Q109 68 102 68H38Q32 68 32 62Z"
            stroke="#d3f4ac"
            fill="#152817"
            fillOpacity=".78"
          />
        )}
        <g
          fill={`url(#${id}-light)`}
          stroke={`url(#${id}-light)`}
          style={{
            filter:
              "drop-shadow(1px 2px 0 #607b10) drop-shadow(0 0 5px #adff333f)",
          }}
        >
          {symbol}
        </g>
      </g>
    </svg>
  );
}
