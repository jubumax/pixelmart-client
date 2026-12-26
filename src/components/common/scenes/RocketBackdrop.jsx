import { cn } from "@/lib/utils";

// one twisting "rope" with loops; two ash coloured rockets fly along it
const ROPE =
    "M -60 520 C 120 520 220 470 300 390 C 380 310 360 200 270 210 C 180 220 190 340 300 360 C 410 380 480 300 560 250 C 660 188 740 230 820 180 C 900 130 1010 90 1120 130 C 1180 150 1230 130 1270 100";

// Each lap = the flight (18s) + a short rest off screen, 27.2s in total.
// The second rocket is 13.6s behind the first, so it enters from the bottom-left
// exactly when the first one reaches the top-right spot (76% of the path).
const FLIGHT = 18;
const DELAY = 12.6;
const CYCLE = DELAY * 2;
const FLIGHTS = [
    { begin: "0s", scale: 1.5 },
    { begin: `-${DELAY}s`, scale: 1.05 },
];

export default function RocketBackdrop({ className }) {
    return (
        <div
            aria-hidden="true"
            className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
        >
            <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="size-full">
                {/* the flight path: a line of dashes that slowly moves along the rope */}
                <path
                    id="pm-rope"
                    d={ROPE}
                    fill="none"
                    className="pm-rope stroke-foreground/25"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="6 7"
                />

                {/* ash coloured rockets flying along the rope */}
                {FLIGHTS.map((f) => (
                    <g key={f.begin} className="pm-fly">
                        <animateMotion
                            dur={`${CYCLE}s`}
                            begin={f.begin}
                            repeatCount="indefinite"
                            rotate="auto"
                            calcMode="linear"
                            keyPoints="0;1;1"
                            keyTimes={`0;${(FLIGHT / CYCLE).toFixed(4)};1`}
                        >
                            <mpath href="#pm-rope" />
                        </animateMotion>
                        <g transform={`scale(${f.scale})`}>
                            {/* flame */}
                            <path d="M-15 -3.5 L-31 0 L-15 3.5 Z" className="fill-foreground/15" />
                            {/* fins */}
                            <path d="M-8 -5 L-17 -12 L-12 -12 L-3 -6 Z" className="fill-foreground/30" />
                            <path d="M-8 5 L-17 12 L-12 12 L-3 6 Z" className="fill-foreground/30" />
                            {/* body */}
                            <path d="M22 0 C14 -8 -2 -8 -14 -6 L-14 6 C-2 8 14 8 22 0 Z" className="fill-foreground/25" />
                            <path d="M22 0 C18 -4.5 14 -6.5 9 -7 L9 7 C14 6.5 18 4.5 22 0 Z" className="fill-foreground/40" />
                            <circle cx="2" cy="0" r="3.4" className="fill-background" />
                        </g>
                    </g>
                ))}
            </svg>
        </div>
    );
}