"use client";

import { useRef, useEffect } from "react";

const FOOTER_PATH =
  "M -1.369 436.67 L -1.369 2.068 L 155.497 2.068 L 198.812 267.025 L 241.836 2.068 L 400.164 2.068 L 400.164 436.67 L 305.927 436.67 L 305.927 123.559 L 246.809 436.67 C 251.709 247.89 161.186 172.483 154.328 436.67 L 91.698 123.559 L 91.698 436.67 L -1.369 436.67 Z";

export default function Footer() {
  const svgRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (svgRef.current) svgRef.current.classList.add("animate");
  }, []);

  return (
    <footer className="flex flex-col items-center py-4">
      <p className="text-s text-[#e9d5ff] px-4 py-4">Made with ❤️ MS © {new Date().getFullYear()}</p>
      <div className="black-logo">
        <svg width="50" height="50" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            ref={svgRef}
            d={FOOTER_PATH}
            id="footer-svg"
            className="svg-draw"
            style={{
              fillRule: "nonzero",
              paintOrder: "fill",
              strokeLinecap: "square",
              strokeMiterlimit: 1,
              fill: "rgb(255, 255, 255)",
              strokeWidth: "20px",
              stroke: "url(#footer-gradient)",
              fillOpacity: 0,
            }}
          />
          <defs>
            <radialGradient
              id="footer-gradient"
              gradientUnits="userSpaceOnUse"
              cx="249.544"
              cy="250.567"
              r="250.913"
              gradientTransform="matrix(0.800143, 0, 0, 0.874453, -0.273605, 0.259632)"
            >
              <stop offset="0" stopColor="#a855f7" />
              <stop offset="1" stopColor="#ec4899" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </footer>
  );
}
