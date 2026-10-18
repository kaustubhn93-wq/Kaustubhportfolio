import type { ReactNode } from "react";
import type { ProjectArtName } from "@/lib/types";

/*
 * Illustrated covers for projects that don't have a screenshot yet.
 * Each scene is a 640×400 SVG mock-up of the project's UI, drawn on top of
 * the project's gradient. Set `image` on a project to use a real screenshot instead.
 */

const W = 640;
const H = 400;

// ── Primitives ──────────────────────────────────────────────

function Line({
  x,
  y,
  w,
  h = 7,
  fill = "#e2e8f0",
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill?: string;
}) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;
}

function Label({
  x,
  y,
  children,
  size = 11,
  fill = "#475569",
  weight = 500,
  anchor,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  weight?: number;
  anchor?: "middle" | "end";
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor}>
      {children}
    </text>
  );
}

/** A white card with a soft drop shadow. */
function Card({
  x,
  y,
  w,
  h,
  rx = 14,
  fill = "#fff",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
  fill?: string;
}) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} filter="url(#pa-shadow)" />;
}

/** A browser window; children are clipped to its rounded content area. */
function Window({
  id,
  x,
  y,
  w,
  h,
  children,
}: {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  children: ReactNode;
}) {
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x} y={y} width={w} height={h} rx={14} />
        </clipPath>
      </defs>
      <Card x={x} y={y} w={w} h={h} />
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={28} fill="#f8fafc" />
        <circle cx={x + 16} cy={y + 14} r={4} fill="#ff5f57" />
        <circle cx={x + 29} cy={y + 14} r={4} fill="#febc2e" />
        <circle cx={x + 42} cy={y + 14} r={4} fill="#28c840" />
        <rect x={x + w / 2 - 70} y={y + 8} width={140} height={12} rx={6} fill="#eef2f7" />
        {children}
      </g>
    </g>
  );
}

function Check({ cx, cy, color = "#16a34a" }: { cx: number; cy: number; color?: string }) {
  return (
    <path
      d={`M${cx - 5} ${cy} l3.5 3.5 l6.5 -7`}
      fill="none"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Gradient({
  id,
  from,
  to,
  vertical,
}: {
  id: string;
  from: string;
  to: string;
  vertical?: boolean;
}) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={vertical ? 0 : 1} y2={vertical ? 1 : 1}>
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}

// ── Scenes ──────────────────────────────────────────────────

function BankScene() {
  const menu = ["Dashboard", "Accounts", "Savings", "FD / RD", "Loans", "Reports", "Security"];
  const kpis = [
    { label: "Deposits", color: "#7c3aed" },
    { label: "Loans", color: "#ec4899" },
    { label: "Members", color: "#f97316" },
  ];
  const bars = [40, 62, 48, 80, 56, 92, 70, 100, 84];

  return (
    <>
      <defs>
        <Gradient id="pa-bank-grad" from="#7c3aed" to="#ec4899" />
        <Gradient id="pa-bank-bar" from="#ec4899" to="#7c3aed" vertical />
      </defs>
      <Window id="pa-bank" x={70} y={48} w={500} h={304}>
        <rect x={70} y={76} width={116} height={276} fill="#faf5ff" />
        <circle cx={92} cy={98} r={9} fill="url(#pa-bank-grad)" />
        <Label x={108} y={102} weight={700} fill="#1e1b4b">
          Bank MS
        </Label>
        {menu.map((item, i) => {
          const y = 126 + i * 28;
          const active = i === 0;
          return (
            <g key={item}>
              {active && <rect x={80} y={y - 14} width={96} height={22} rx={7} fill="#ede9fe" />}
              <rect
                x={88}
                y={y - 8}
                width={9}
                height={9}
                rx={2.5}
                fill={active ? "#7c3aed" : "#c4b5fd"}
              />
              <Label x={104} y={y} size={10.5} fill={active ? "#6d28d9" : "#64748b"}>
                {item}
              </Label>
            </g>
          );
        })}

        <Label x={200} y={106} size={15} weight={700} fill="#1e1b4b">
          Dashboard
        </Label>
        <Line x={460} y={96} w={72} h={10} fill="#f1f5f9" />
        <circle cx={550} cy={101} r={9} fill="#fbcfe8" />

        {kpis.map((kpi, i) => {
          const x = 200 + i * 120;
          return (
            <g key={kpi.label}>
              <rect x={x} y={120} width={110} height={64} rx={10} fill="#fff" stroke="#f1eafe" />
              <circle cx={x + 16} cy={138} r={7} fill={kpi.color} opacity={0.15} />
              <circle cx={x + 16} cy={138} r={3} fill={kpi.color} />
              <Label x={x + 28} y={142} size={10} fill="#64748b">
                {kpi.label}
              </Label>
              <Line x={x + 12} y={156} w={50} h={10} fill="#1e1b4b" />
              <polyline
                points={`${x + 70},${172} ${x + 78},${166} ${x + 86},${169} ${x + 94},${158} ${x + 100},${161}`}
                fill="none"
                stroke={kpi.color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })}

        <rect x={200} y={196} width={236} height={140} rx={12} fill="#fff" stroke="#f1eafe" />
        <Label x={212} y={216} weight={600} fill="#1e1b4b">
          Daily Transactions
        </Label>
        {[250, 280, 310].map((y) => (
          <line key={y} x1={212} x2={424} y1={y} y2={y} stroke="#f1f5f9" />
        ))}
        {bars.map((h, i) => (
          <rect
            key={i}
            x={216 + i * 23}
            y={324 - h}
            width={14}
            height={h}
            rx={4}
            fill="url(#pa-bank-bar)"
          />
        ))}

        <rect x={446} y={196} width={104} height={140} rx={12} fill="#fff" stroke="#f1eafe" />
        <Label x={458} y={216} weight={600} fill="#1e1b4b">
          Loans
        </Label>
        <g transform="rotate(-90 498 268)">
          <circle cx={498} cy={268} r={30} fill="none" stroke="#f3e8ff" strokeWidth={11} />
          <circle
            cx={498}
            cy={268}
            r={30}
            fill="none"
            stroke="#ec4899"
            strokeWidth={11}
            strokeDasharray="90 98.5"
          />
          <circle
            cx={498}
            cy={268}
            r={30}
            fill="none"
            stroke="#f97316"
            strokeWidth={11}
            strokeDasharray="50 138.5"
            strokeDashoffset={-90}
          />
        </g>
        <circle cx={464} cy={318} r={4} fill="#ec4899" />
        <Line x={472} y={315} w={28} h={6} />
        <circle cx={510} cy={318} r={4} fill="#f97316" />
        <Line x={518} y={315} w={22} h={6} />
      </Window>

      <Card x={452} y={330} w={154} h={48} rx={12} />
      <path
        d="M478 342 l10 4 v8 c0 7 -5 11 -10 13 c-5 -2 -10 -6 -10 -13 v-8 z"
        fill="url(#pa-bank-grad)"
      />
      <Check cx={478} cy={354} color="#fff" />
      <Label x={496} y={352} weight={700} fill="#1e1b4b">
        Role-based
      </Label>
      <Label x={496} y={367} size={10} fill="#64748b">
        access control
      </Label>
    </>
  );
}

function MatrimonyScene() {
  return (
    <>
      <defs>
        <Gradient id="pa-mat-grad" from="#ec4899" to="#f97316" />
        <Gradient id="pa-mat-card" from="#fbcfe8" to="#fed7aa" />
        <clipPath id="pa-mat">
          <rect x={238} y={42} width={164} height={364} rx={24} />
        </clipPath>
      </defs>

      {/* Phone */}
      <Card x={230} y={34} w={180} h={380} rx={30} />
      <g clipPath="url(#pa-mat)">
        <rect x={296} y={48} width={48} height={10} rx={5} fill="#111827" />
        <Label x={252} y={84} size={14} weight={700} fill="#1f2937">
          Matches
        </Label>
        <circle cx={386} cy={80} r={8} fill="#fce7f3" />
        <rect x={250} y={94} width={140} height={22} rx={11} fill="#fdf2f8" />
        <circle cx={263} cy={105} r={4} fill="none" stroke="#ec4899" strokeWidth={1.8} />
        <Line x={274} y={101.5} w={60} h={7} fill="#fbcfe8" />

        <rect x={250} y={126} width={140} height={176} rx={18} fill="url(#pa-mat-card)" />
        <circle cx={320} cy={186} r={36} fill="#fff" opacity={0.85} />
        <circle cx={320} cy={176} r={13} fill="#f472b6" />
        <path d="M296 212 c4 -14 14 -20 24 -20 s20 6 24 20 z" fill="#f472b6" />
        <Line x={284} y={236} w={72} h={9} fill="#fff" />
        <Line x={296} y={252} w={48} h={7} fill="#ffffffaa" />
        <rect x={262} y={270} width={36} height={16} rx={8} fill="#ffffffb3" />
        <rect x={304} y={270} width={36} height={16} rx={8} fill="#ffffffb3" />
        <rect x={346} y={270} width={30} height={16} rx={8} fill="#ffffffb3" />

        <circle cx={286} cy={334} r={20} fill="#f3f4f6" />
        <path
          d="M279 327 l14 14 M293 327 l-14 14"
          stroke="#9ca3af"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <circle cx={354} cy={334} r={22} fill="url(#pa-mat-grad)" />
        <path
          d="M354 344 C346 338 341 334 341 329 C341 325 344 322 348 322 C351 322 353 324 354 326 C355 324 357 322 360 322 C364 322 367 325 367 329 C367 334 362 338 354 344 Z"
          fill="#fff"
        />
        {[270, 306, 342, 378].map((x, i) => (
          <circle key={x} cx={x} cy={384} r={7} fill={i === 0 ? "#f9a8d4" : "#f3f4f6"} />
        ))}
      </g>

      {/* New message */}
      <Card x={52} y={118} w={164} h={78} />
      <circle cx={78} cy={142} r={12} fill="#fbcfe8" />
      <Label x={98} y={140} weight={700} fill="#1f2937">
        New message
      </Label>
      <Line x={98} y={148} w={56} h={6} fill="#e5e7eb" />
      <rect x={68} y={164} width={132} height={22} rx={11} fill="#fdf2f8" />
      <Line x={80} y={172} w={88} h={6} fill="#f9a8d4" />

      {/* WhatsApp contact */}
      <circle cx={474} cy={116} r={24} fill="#22c55e" filter="url(#pa-shadow)" />
      <path
        d="M465 106 c-2 0 -4 2 -3 5 c2 8 8 14 16 16 c3 1 5 -1 5 -3 l0 -3 l-5 -2 l-3 3 c-4 -2 -6 -4 -8 -8 l3 -3 l-2 -5 z"
        fill="#fff"
      />

      {/* Membership */}
      <Card x={426} y={196} w={164} h={86} />
      <circle cx={450} cy={222} r={13} fill="url(#pa-mat-grad)" />
      <polygon
        points="450,214 452.4,219.3 458,219.6 453.7,223.2 455,228.7 450,225.6 445,228.7 446.3,223.2 442,219.6 447.6,219.3"
        fill="#fff"
      />
      <Label x={472} y={220} weight={700} fill="#1f2937">
        Membership
      </Label>
      <Label x={472} y={234} size={9.5} fill="#6b7280">
        Payment received
      </Label>
      <rect x={440} y={250} width={72} height={20} rx={10} fill="url(#pa-mat-grad)" />
      <Label x={476} y={264} size={10} weight={700} fill="#fff" anchor="middle">
        Premium
      </Label>
      <circle cx={566} cy={260} r={10} fill="#dcfce7" />
      <Check cx={566} cy={260} />
    </>
  );
}

function CableScene() {
  const cx = 210;
  const cy = 214;
  // Round trig results: Node and browsers can differ in the last float digit,
  // which would make the server HTML and client render mismatch on hydration.
  const round = (n: number) => Math.round(n * 100) / 100;
  const strands = (x: number, y: number) =>
    [
      [0, 0],
      ...Array.from({ length: 6 }, (_, i) => [
        round(Math.cos((i * Math.PI) / 3) * 13),
        round(Math.sin((i * Math.PI) / 3) * 13),
      ]),
    ].map(([dx, dy], i) => (
      <circle
        key={i}
        cx={x + dx}
        cy={y + dy}
        r={6.5}
        fill="#f59e0b"
        stroke="#b45309"
        strokeWidth={1.2}
      />
    ));
  const callouts = [
    { label: "Outer sheath", from: [265, 135] },
    { label: "Armour", from: [288, 169] },
    { label: "Bedding", from: [286, 207] },
    { label: "Insulation", from: [262, 238] },
    { label: "Conductor", from: [226, 254] },
  ];

  return (
    <>
      <defs>
        <pattern id="pa-grid" width={20} height={20} patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#ffffff14" />
        </pattern>
      </defs>
      <Window id="pa-cable" x={60} y={40} w={520} h={320}>
        <rect x={60} y={68} width={520} height={292} fill="#0b1f3a" />
        <rect x={60} y={68} width={520} height={292} fill="url(#pa-grid)" />

        <circle cx={cx} cy={cy} r={100} fill="#111827" stroke="#475569" strokeWidth={2} />
        <circle
          cx={cx}
          cy={cy}
          r={90}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={8}
          strokeDasharray="4 3"
        />
        <circle cx={cx} cy={cy} r={80} fill="#1f2937" />
        <circle cx={cx} cy={cy} r={72} fill="none" stroke="#ef4444" strokeWidth={4} />
        <circle cx={cx} cy={cy} r={66} fill="#9ca3af" />
        <circle cx={cx} cy={cy} r={60} fill="#e5e7eb" />
        <circle cx={cx} cy={cy - 29} r={27} fill="#fde68a" stroke="#b45309" strokeWidth={3} />
        <circle cx={cx} cy={cy + 29} r={27} fill="#fde68a" stroke="#b45309" strokeWidth={3} />
        {strands(cx, cy - 29)}
        {strands(cx, cy + 29)}

        {callouts.map(({ label, from: [x, y] }, i) => {
          const ly = 128 + i * 42;
          return (
            <g key={label}>
              <polyline
                points={`${x},${y} 345,${ly} 360,${ly}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={1.2}
              />
              <circle cx={x} cy={y} r={3} fill="#38bdf8" />
              <circle cx={372} cy={ly} r={9} fill="none" stroke="#38bdf8" strokeWidth={1.2} />
              <Label x={372} y={ly + 3.5} size={9.5} fill="#7dd3fc" weight={700} anchor="middle">
                {i + 1}
              </Label>
              <Label x={390} y={ly + 4} size={12} fill="#e0f2fe">
                {label}
              </Label>
            </g>
          );
        })}

        <line x1={110} x2={310} y1={338} y2={338} stroke="#7dd3fc" strokeWidth={1} />
        <path
          d="M110 332 v12 M310 332 v12 M110 338 l8 -4 v8 z M310 338 l-8 -4 v8 z"
          stroke="#7dd3fc"
          fill="#7dd3fc"
          strokeWidth={1}
        />
        <Label x={210} y={331} size={10} fill="#7dd3fc" anchor="middle">
          Overall diameter
        </Label>

        <rect
          x={470}
          y={296}
          width={96}
          height={50}
          rx={4}
          fill="none"
          stroke="#38bdf8"
          strokeWidth={1}
        />
        <line x1={470} x2={566} y1={316} y2={316} stroke="#38bdf8" strokeWidth={1} />
        <Line x={478} y={303} w={56} h={6} fill="#38bdf855" />
        <Line x={478} y={324} w={70} h={5} fill="#38bdf833" />
        <Line x={478} y={334} w={44} h={5} fill="#38bdf833" />
      </Window>

      <Card x={392} y={362} w={176} h={32} rx={16} />
      <path
        d="M414 370 l1.8 4.8 l4.8 1.8 l-4.8 1.8 l-1.8 4.8 l-1.8 -4.8 l-4.8 -1.8 l4.8 -1.8 z"
        fill="#0ea5e9"
      />
      <Label x={428} y={382} weight={700} fill="#0c4a6e">
        Auto-generated drawing
      </Label>
    </>
  );
}

function SchoolScene() {
  const tabs = [
    { label: "Students", w: 64 },
    { label: "Attendance", w: 76 },
    { label: "Exams", w: 52 },
    { label: "Admissions", w: 78 },
  ];
  const absent = new Set(["0-2", "2-4", "3-1"]);
  let tabX = 90;

  return (
    <>
      <Window id="pa-school" x={70} y={44} w={500} h={312}>
        {tabs.map((tab, i) => {
          const x = tabX;
          tabX += tab.w + 8;
          const active = i === 1;
          return (
            <g key={tab.label}>
              <rect
                x={x}
                y={84}
                width={tab.w}
                height={20}
                rx={10}
                fill={active ? "#10b981" : "#f0fdfa"}
              />
              <Label
                x={x + tab.w / 2}
                y={97.5}
                size={10}
                weight={600}
                fill={active ? "#fff" : "#0f766e"}
                anchor="middle"
              >
                {tab.label}
              </Label>
            </g>
          );
        })}

        <rect x={90} y={116} width={250} height={226} rx={12} fill="#fff" stroke="#e6f7f1" />
        <Label x={104} y={138} size={12} weight={700} fill="#064e3b">
          Attendance
        </Label>
        {["M", "T", "W", "T", "F", "S", "S"].map((d, c) => (
          <Label key={c} x={108 + c * 32} y={158} size={9} fill="#94a3b8" anchor="middle">
            {d}
          </Label>
        ))}
        {Array.from({ length: 5 }, (_, r) =>
          Array.from({ length: 7 }, (_, c) => {
            const fill =
              c >= 5
                ? "#f1f5f9"
                : absent.has(`${r}-${c}`)
                  ? "#fecaca"
                  : (r + c) % 3 === 0
                    ? "#10b981"
                    : "#a7f3d0";
            return (
              <rect
                key={`${r}-${c}`}
                x={96 + c * 32}
                y={166 + r * 32}
                width={24}
                height={24}
                rx={6}
                fill={fill}
              />
            );
          }),
        )}

        <rect x={352} y={116} width={198} height={104} rx={12} fill="#fff" stroke="#e6f7f1" />
        <Label x={366} y={138} size={12} weight={700} fill="#064e3b">
          Exam Results
        </Label>
        <g transform="rotate(-90 398 182)">
          <circle cx={398} cy={182} r={24} fill="none" stroke="#ecfeff" strokeWidth={10} />
          <circle
            cx={398}
            cy={182}
            r={24}
            fill="none"
            stroke="#14b8a6"
            strokeWidth={10}
            strokeDasharray="80 70.8"
          />
          <circle
            cx={398}
            cy={182}
            r={24}
            fill="none"
            stroke="#22d3ee"
            strokeWidth={10}
            strokeDasharray="40 110.8"
            strokeDashoffset={-80}
          />
          <circle
            cx={398}
            cy={182}
            r={24}
            fill="none"
            stroke="#fbbf24"
            strokeWidth={10}
            strokeDasharray="20 130.8"
            strokeDashoffset={-120}
          />
        </g>
        {["#14b8a6", "#22d3ee", "#fbbf24"].map((color, i) => (
          <g key={color}>
            <circle cx={442} cy={166 + i * 16} r={4} fill={color} />
            <Line x={452} y={163 + i * 16} w={70 - i * 12} h={6} />
          </g>
        ))}

        <rect x={352} y={230} width={198} height={112} rx={12} fill="#fff" stroke="#e6f7f1" />
        <Label x={366} y={250} size={12} weight={700} fill="#064e3b">
          Students
        </Label>
        {["#a7f3d0", "#bae6fd", "#fde68a"].map((color, i) => {
          const y = 270 + i * 24;
          return (
            <g key={color}>
              <circle cx={376} cy={y} r={9} fill={color} />
              <Line x={392} y={y - 7} w={70} h={6} fill="#cbd5e1" />
              <Line x={392} y={y + 2} w={44} h={5} />
              <rect
                x={500}
                y={y - 7}
                width={38}
                height={14}
                rx={7}
                fill={i === 2 ? "#fef3c7" : "#dcfce7"}
              />
            </g>
          );
        })}
      </Window>

      <circle cx={562} cy={50} r={28} fill="#fff" filter="url(#pa-shadow)" />
      <path d="M546 49 l16 -8 l16 8 l-16 8 z" fill="#0d9488" />
      <path
        d="M553 53 v7 c5 4 13 4 18 0 v-7"
        fill="none"
        stroke="#0d9488"
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path d="M576 50 v10" stroke="#0d9488" strokeWidth={2} strokeLinecap="round" />
    </>
  );
}

function HrmsScene() {
  const attendance = [70, 58, 74, 50, 66, 62];
  const avatars = ["#fed7aa", "#fecdd3", "#fde68a"];

  return (
    <>
      <defs>
        <Gradient id="pa-hr-grad" from="#f97316" to="#f43f5e" />
        <clipPath id="pa-slip">
          <rect x={400} y={70} width={180} height={270} rx={16} />
        </clipPath>
      </defs>
      <Window id="pa-hr" x={50} y={50} w={380} h={300}>
        <Label x={70} y={102} size={14} weight={700} fill="#431407">
          Employees
        </Label>
        <rect x={334} y={88} width={78} height={20} rx={10} fill="url(#pa-hr-grad)" />
        <Label x={373} y={101.5} size={9.5} weight={700} fill="#fff" anchor="middle">
          Run payroll
        </Label>

        <rect x={62} y={116} width={356} height={22} rx={6} fill="#fff7ed" />
        {[
          ["Name", 74],
          ["Dept", 196],
          ["Attendance", 262],
          ["Salary", 360],
        ].map(([label, x]) => (
          <Label key={label} x={x as number} y={131} size={9.5} weight={700} fill="#9a3412">
            {label}
          </Label>
        ))}

        {attendance.map((pct, i) => {
          const y = 154 + i * 32;
          return (
            <g key={i}>
              <circle cx={80} cy={y} r={9} fill={avatars[i % avatars.length]} />
              <Line x={96} y={y - 7} w={70} h={6} fill="#cbd5e1" />
              <Line x={96} y={y + 2} w={44} h={5} />
              <rect x={196} y={y - 7} width={46} height={14} rx={7} fill="#ffedd5" />
              <rect x={262} y={y - 3} width={76} height={6} rx={3} fill="#f1f5f9" />
              <rect x={262} y={y - 3} width={pct} height={6} rx={3} fill="url(#pa-hr-grad)" />
              <Line x={360} y={y - 4} w={44} h={8} fill="#cbd5e1" />
              <line x1={62} x2={418} y1={y + 16} y2={y + 16} stroke="#f8fafc" />
            </g>
          );
        })}
      </Window>

      <g transform="rotate(5 490 205)">
        <Card x={400} y={70} w={180} h={270} rx={16} />
        <g clipPath="url(#pa-slip)">
          <rect x={400} y={70} width={180} height={66} fill="url(#pa-hr-grad)" />
        </g>
        <Label x={418} y={100} size={16} weight={700} fill="#fff">
          Payslip
        </Label>
        <Line x={418} y={110} w={64} h={6} fill="#ffffffb3" />
        {["Basic", "Allowances", "Attendance", "Deductions"].map((label, i) => {
          const y = 164 + i * 26;
          return (
            <g key={label}>
              <Label x={418} y={y} size={10.5} fill="#64748b">
                {label}
              </Label>
              <Line x={516} y={y - 7} w={46} h={8} fill={i === 3 ? "#fecaca" : "#e2e8f0"} />
            </g>
          );
        })}
        <line x1={418} x2={562} y1={272} y2={272} stroke="#e2e8f0" strokeDasharray="4 3" />
        <Label x={418} y={298} size={11} weight={700} fill="#431407">
          Net pay
        </Label>
        <rect x={498} y={286} width={64} height={18} rx={9} fill="url(#pa-hr-grad)" />
        <circle cx={548} cy={322} r={9} fill="#dcfce7" />
        <Check cx={548} cy={322} />
      </g>
    </>
  );
}

function AdminScene() {
  const menu = ["Dashboard", "Masters", "Records", "Users", "Reports", "Settings"];

  return (
    <>
      <defs>
        <Gradient id="pa-admin-grad" from="#6366f1" to="#d946ef" />
      </defs>
      <Window id="pa-admin" x={60} y={44} w={520} h={312}>
        <rect x={60} y={72} width={120} height={284} fill="#1e1b4b" />
        <rect x={76} y={88} width={18} height={18} rx={5} fill="url(#pa-admin-grad)" />
        <Label x={102} y={101} size={12} weight={700} fill="#fff">
          Admin
        </Label>
        {menu.map((item, i) => {
          const y = 134 + i * 28;
          const active = i === 1;
          return (
            <g key={item}>
              {active && <rect x={70} y={y - 14} width={100} height={22} rx={7} fill="#ffffff1f" />}
              <rect
                x={80}
                y={y - 8}
                width={9}
                height={9}
                rx={2.5}
                fill={active ? "#e879f9" : "#6366f1"}
              />
              <Label x={96} y={y} size={10.5} fill={active ? "#fff" : "#a5b4fc"}>
                {item}
              </Label>
            </g>
          );
        })}

        <Label x={196} y={102} size={14} weight={700} fill="#1e1b4b">
          Master Records
        </Label>
        <rect x={486} y={86} width={80} height={22} rx={11} fill="url(#pa-admin-grad)" />
        <Label x={526} y={101} size={10} weight={700} fill="#fff" anchor="middle">
          + Add New
        </Label>
        <rect x={196} y={116} width={160} height={22} rx={11} fill="#f5f3ff" />
        <circle cx={210} cy={127} r={4} fill="none" stroke="#8b5cf6" strokeWidth={1.8} />
        <Line x={220} y={124} w={70} h={6} fill="#ddd6fe" />
        <rect x={366} y={116} width={56} height={22} rx={11} fill="#f5f3ff" />

        <rect x={196} y={150} width={370} height={22} rx={6} fill="#f5f3ff" />
        {[
          ["Name", 226],
          ["Category", 330],
          ["Status", 424],
          ["Actions", 516],
        ].map(([label, x]) => (
          <Label key={label} x={x as number} y={165} size={9.5} weight={700} fill="#5b21b6">
            {label}
          </Label>
        ))}

        {Array.from({ length: 5 }, (_, i) => {
          const y = 192 + i * 32;
          const draft = i % 3 === 2;
          const selected = i === 1;
          return (
            <g key={i}>
              <rect
                x={204}
                y={y - 6}
                width={12}
                height={12}
                rx={3}
                fill={selected ? "#8b5cf6" : "none"}
                stroke="#c4b5fd"
              />
              {selected && <Check cx={210} cy={y} color="#fff" />}
              <Line x={226} y={y - 7} w={80} h={6} fill="#cbd5e1" />
              <Line x={226} y={y + 2} w={50} h={5} />
              <Line x={330} y={y - 3} w={56} h={6} />
              <rect
                x={420}
                y={y - 8}
                width={52}
                height={16}
                rx={8}
                fill={draft ? "#fef3c7" : "#dcfce7"}
              />
              <Label
                x={446}
                y={y + 3.5}
                size={8.5}
                weight={700}
                fill={draft ? "#b45309" : "#15803d"}
                anchor="middle"
              >
                {draft ? "Draft" : "Active"}
              </Label>
              <rect x={516} y={y - 9} width={18} height={18} rx={5} fill="#ede9fe" />
              <path
                d={`M521 ${y + 4} L529 ${y - 4}`}
                stroke="#7c3aed"
                strokeWidth={2.2}
                strokeLinecap="round"
              />
              <rect x={540} y={y - 9} width={18} height={18} rx={5} fill="#fee2e2" />
              <path
                d={`M545 ${y - 3} h8 M546.5 ${y - 3} v7 h5 v-7`}
                fill="none"
                stroke="#ef4444"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })}
      </Window>

      <Card x={420} y={334} w={172} h={46} rx={12} />
      <circle cx={443} cy={357} r={11} fill="#dcfce7" />
      <Check cx={443} cy={357} />
      <Label x={462} y={354} weight={700} fill="#1e1b4b">
        Record saved
      </Label>
      <Line x={462} y={361} w={72} h={5} />
    </>
  );
}

const scenes: Record<ProjectArtName, () => React.JSX.Element> = {
  bank: BankScene,
  matrimony: MatrimonyScene,
  cable: CableScene,
  school: SchoolScene,
  hrms: HrmsScene,
  admin: AdminScene,
};

export function ProjectArt({ art, title }: { art: ProjectArtName; title: string }) {
  const Scene = scenes[art];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`Illustration of ${title}`}
      className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
    >
      <defs>
        <filter id="pa-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#1e1b4b" floodOpacity="0.25" />
        </filter>
      </defs>
      <Scene />
    </svg>
  );
}
