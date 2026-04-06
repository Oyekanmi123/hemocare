import { useState, useEffect, useRef, useCallback } from "react";

/* ─── RESPONSIVE HOOK ─────────────────────────────────────────────────────── */
function useBreakpoint() {
  const [bp, setBp] = useState({
    isMobile: true,
    isTablet: false,
    isDesktop: false,
    width: 375,
  });
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setBp({
        isMobile: w < 640,
        isTablet: w >= 640 && w < 1024,
        isDesktop: w >= 1024,
        width: w,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return bp;
}

/* ─── DESIGN TOKENS ───────────────────────────────────────────────────────── */
const C = {
  sage: "#6B9E7A",
  sageDark: "#3D6B52",
  sageLight: "#C8DFD0",
  sagePale: "#EAF4EE",
  cream: "#FDF8F2",
  warmWhite: "#FEFCF9",
  sand: "#E8DDD0",
  sandDark: "#C4B5A5",
  terra: "#C17B5C",
  terraLight: "#EDD5C5",
  terraPale: "#FDF0E8",
  charcoal: "#2D3A35",
  muted: "#7A8A84",
  water: "#6BA3BE",
  waterLight: "#D4EAF5",
  gold: "#C49A3C",
  goldLight: "#F5EDD4",
};

const STAGES = [
  {
    id: "1",
    label: "Stage 1",
    color: "#6BA3BE",
    bg: "#D4EAF5",
    desc: "Internal, no prolapse",
    icon: "🔵",
    short: "S1",
  },
  {
    id: "2",
    label: "Stage 2",
    color: C.sage,
    bg: C.sageLight,
    desc: "Prolapse, self-retracting",
    icon: "🟢",
    short: "S2",
  },
  {
    id: "3",
    label: "Stage 3",
    color: C.gold,
    bg: C.goldLight,
    desc: "Prolapse, manual reduction",
    icon: "🟡",
    short: "S3",
  },
  {
    id: "4",
    label: "Stage 4",
    color: C.terra,
    bg: C.terraLight,
    desc: "Permanent prolapse",
    icon: "🟠",
    short: "S4",
  },
  {
    id: "chronic",
    label: "Chronic",
    color: "#8B6BAE",
    bg: "#E8E0F0",
    desc: "Recurring long-term",
    icon: "🔴",
    short: "Chr",
  },
];

const STAGE_PLANS = {
  1: {
    meals: [
      {
        time: "7:00 AM",
        label: "Breakfast",
        emoji: "🌅",
        items: [
          "Oat porridge with flaxseeds",
          "Warm lemon water (300ml)",
          "Fresh papaya slices",
        ],
        fiber: "7g",
        note: "Early-stage focus is prevention. Flaxseeds establish healthy bowel rhythm.",
      },
      {
        time: "10:30 AM",
        label: "Morning Snack",
        emoji: "🍐",
        items: ["1 medium pear (with skin)", "Small handful of walnuts"],
        fiber: "4g",
        note: "Pear skin contains pectin — a powerful prebiotic soluble fiber.",
      },
      {
        time: "1:00 PM",
        label: "Lunch",
        emoji: "🥗",
        items: [
          "Chickpea & spinach stew",
          "Wholegrain pita bread",
          "Sliced cucumber & mint",
        ],
        fiber: "13g",
        note: "Chickpeas deliver both protein and substantial digestive fiber.",
      },
      {
        time: "4:00 PM",
        label: "Afternoon Snack",
        emoji: "🫐",
        items: ["Mixed berries (1 cup)", "Fennel or chamomile tea"],
        fiber: "3g",
        note: "Bioflavonoids in berries support vein wall integrity.",
      },
      {
        time: "7:00 PM",
        label: "Dinner",
        emoji: "🍗",
        items: [
          "Grilled chicken with roasted veg",
          "Quinoa (½ cup)",
          "Olive oil dressing",
        ],
        fiber: "8g",
        note: "Quinoa is a complete protein and gentle fiber source — ideal for Stage 1.",
      },
    ],
    exercises: [
      {
        name: "Brisk Walking",
        duration: "30 min",
        icon: "🚶",
        intensity: "Low-moderate",
        steps: [
          "Comfortable footwear on flat ground",
          "Aim for 7,000–10,000 steps daily",
          "Swing arms naturally",
          "Breathe steadily throughout",
        ],
        when: "Morning or post-meal",
        avoid: "Avoid running or high-impact cardio",
      },
      {
        name: "Gentle Yoga",
        duration: "20 min",
        icon: "🧘",
        intensity: "Low",
        steps: [
          "Child's pose, cat-cow, legs up the wall",
          "Hold each pose 30–60 seconds",
          "Focus on slow breath",
          "No inversions if symptomatic",
        ],
        when: "Morning or evening",
        avoid: "Avoid poses that strain the abdomen",
      },
    ],
    tip: "Stage 1 is the ideal time for habit formation. Consistent fiber and hydration now can prevent progression entirely.",
  },
  2: {
    meals: [
      {
        time: "7:00 AM",
        label: "Breakfast",
        emoji: "🌅",
        items: [
          "Oat porridge with flaxseeds & berries",
          "Warm lemon water (300ml)",
          "Probiotic yogurt (plain)",
        ],
        fiber: "8g",
        note: "Flaxseeds add omega-3s and soluble fiber — gentle on digestion.",
      },
      {
        time: "10:00 AM",
        label: "Morning Snack",
        emoji: "🍎",
        items: ["1 medium apple (with skin)", "Handful of almonds (12–15)"],
        fiber: "4g",
        note: "Apple skin is rich in pectin — feeds beneficial gut bacteria.",
      },
      {
        time: "1:00 PM",
        label: "Lunch",
        emoji: "🥗",
        items: [
          "Lentil soup with spinach",
          "Wholegrain bread (1 slice)",
          "Cucumber & tomato salad",
        ],
        fiber: "14g",
        note: "Lentils are among the best foods for hemorrhoid recovery.",
      },
      {
        time: "4:00 PM",
        label: "Afternoon Snack",
        emoji: "🫐",
        items: ["Mixed berries (1 cup)", "Chamomile or peppermint tea"],
        fiber: "3g",
        note: "Bioflavonoids in berries strengthen vein walls.",
      },
      {
        time: "7:00 PM",
        label: "Dinner",
        emoji: "🐟",
        items: [
          "Baked salmon with steamed broccoli",
          "Brown rice (½ cup)",
          "Olive oil drizzle",
        ],
        fiber: "7g",
        note: "Anti-inflammatory omega-3s help reduce swelling.",
      },
    ],
    exercises: [
      {
        name: "Pelvic Floor Relaxation",
        duration: "5 min",
        icon: "🧘",
        intensity: "Very gentle",
        steps: [
          "Lie on back, knees bent",
          "Breathe in for 4 counts",
          "Gently relax pelvic floor on exhale",
          "10 reps — never strain",
        ],
        when: "Morning & evening",
        avoid: "Never squeeze during flare-up",
      },
      {
        name: "Walking",
        duration: "20–30 min",
        icon: "🚶",
        intensity: "Low",
        steps: [
          "Flat, comfortable surface",
          "Supportive shoes",
          "Gentle pace — no rushing",
          "Stop if discomfort increases",
        ],
        when: "After meals helps digestion",
        avoid: "Avoid hills during flare-ups",
      },
    ],
    tip: "Stage 2 requires consistent daily habit work. Straining is your #1 enemy — fiber and water prevent it.",
  },
  3: {
    meals: [
      {
        time: "7:30 AM",
        label: "Breakfast",
        emoji: "🌅",
        items: [
          "Smooth oat porridge (no seeds)",
          "Warm water with honey (300ml)",
          "Ripe banana (mashed)",
        ],
        fiber: "6g",
        note: "Stage 3 requires softer textures. Banana is gentle and provides potassium.",
      },
      {
        time: "10:30 AM",
        label: "Morning Snack",
        emoji: "🍑",
        items: ["Ripe peach or melon (peeled)", "Small tub of plain yogurt"],
        fiber: "2g",
        note: "Soft, low-seed fruits reduce any additional irritation.",
      },
      {
        time: "1:00 PM",
        label: "Lunch",
        emoji: "🍲",
        items: [
          "Smooth lentil dal with soft rice",
          "Steamed courgette",
          "No spices, no chilli",
        ],
        fiber: "10g",
        note: "Avoid all irritants — spice, caffeine, and alcohol worsen Stage 3.",
      },
      {
        time: "4:00 PM",
        label: "Afternoon Snack",
        emoji: "🫖",
        items: ["Chamomile tea", "Rice cakes with avocado"],
        fiber: "3g",
        note: "Avocado provides healthy fat and gentle fiber without roughage.",
      },
      {
        time: "7:00 PM",
        label: "Dinner",
        emoji: "🐠",
        items: [
          "Steamed white fish (tilapia/cod)",
          "Mashed sweet potato",
          "Steamed green beans",
        ],
        fiber: "6g",
        note: "Soft, anti-inflammatory, easily digested. Avoid heavy seasoning.",
      },
    ],
    exercises: [
      {
        name: "Lying Leg Raises",
        duration: "10 min",
        icon: "🦵",
        intensity: "Very gentle",
        steps: [
          "Lie completely flat on back",
          "Raise one leg slowly to 30–45°",
          "Hold 2 seconds, lower gently",
          "5 reps per side only",
        ],
        when: "Once daily, midday",
        avoid: "Stop immediately if pain occurs",
      },
      {
        name: "Short Gentle Walks",
        duration: "10–15 min",
        icon: "🚶",
        intensity: "Very low",
        steps: [
          "Flat ground only",
          "Use cushioned footwear",
          "Walk slowly, stop if needed",
          "Do not push through discomfort",
        ],
        when: "Once daily",
        avoid: "No extended walking, no stairs",
      },
    ],
    tip: "Stage 3 requires conservative management. Never strain. Speak to your doctor about options if prolapse is not reducing.",
  },
  4: {
    meals: [
      {
        time: "8:00 AM",
        label: "Breakfast",
        emoji: "🌅",
        items: [
          "Smooth cream of wheat porridge",
          "Warm water with lemon",
          "Soft stewed prunes (2–3)",
        ],
        fiber: "5g",
        note: "Prunes are one of the most effective natural stool softeners available.",
      },
      {
        time: "11:00 AM",
        label: "Morning Snack",
        emoji: "🍌",
        items: [
          "Very ripe banana",
          "Small cup of aloe vera juice (unsweetened)",
        ],
        fiber: "2g",
        note: "Aloe vera juice can reduce internal inflammation and soothe irritated tissue.",
      },
      {
        time: "1:00 PM",
        label: "Lunch",
        emoji: "🍲",
        items: [
          "Blended vegetable soup (no chunks)",
          "Soft white bread (1 slice)",
          "Warm herbal tea",
        ],
        fiber: "7g",
        note: "Blended foods minimize digestive effort and reduce straining risk.",
      },
      {
        time: "4:00 PM",
        label: "Afternoon Snack",
        emoji: "🫖",
        items: ["Slippery elm or peppermint tea", "Plain rice crackers"],
        fiber: "1g",
        note: "Slippery elm soothes the intestinal lining.",
      },
      {
        time: "7:00 PM",
        label: "Dinner",
        emoji: "🥚",
        items: [
          "Soft-boiled eggs with mashed potato",
          "Steamed carrots (very soft)",
          "Small portion — avoid overeating",
        ],
        fiber: "4g",
        note: "Smaller meals reduce bowel pressure. Eat slowly and chew thoroughly.",
      },
    ],
    exercises: [
      {
        name: "Seated Deep Breathing",
        duration: "10 min",
        icon: "🧘",
        intensity: "Minimal",
        steps: [
          "Sit on a soft cushion or donut pillow",
          "Breathe in slowly for 5 counts",
          "Hold for 2 counts",
          "Exhale slowly for 7 counts — repeat",
        ],
        when: "Morning and evening",
        avoid: "No physical exertion during active flare-up",
      },
      {
        name: "Gentle Ankle Rotations",
        duration: "5 min",
        icon: "🦶",
        intensity: "Minimal",
        steps: [
          "While seated or lying down",
          "Rotate each ankle 10× clockwise",
          "Then 10× counter-clockwise",
          "Improves circulation without pressure",
        ],
        when: "Throughout the day",
        avoid: "Do not stand for extended periods",
      },
    ],
    tip: "Stage 4 often requires surgical consultation. Use HemoCare to optimise your pre- and post-operative recovery.",
  },
  chronic: {
    meals: [
      {
        time: "7:00 AM",
        label: "Breakfast",
        emoji: "🌅",
        items: [
          "Rotating basis: oats, eggs, or yogurt parfait",
          "Always: warm water first (300ml)",
          "Probiotic supplement or food",
        ],
        fiber: "7g",
        note: "Chronic management requires dietary variety to prevent gut adaptation. Rotate your staples weekly.",
      },
      {
        time: "10:00 AM",
        label: "Morning Snack",
        emoji: "🍎",
        items: [
          "Seasonal fruit (whatever is available)",
          "Mixed nuts or seeds (small handful)",
        ],
        fiber: "3g",
        note: "Consistency over perfection. Even imperfect high-fiber days beat low-fiber ones.",
      },
      {
        time: "1:00 PM",
        label: "Lunch",
        emoji: "🥗",
        items: [
          "Legume-based dish (rotating: lentils, beans, chickpeas)",
          "Wholegrain carbohydrate",
          "Green salad or cooked veg",
        ],
        fiber: "12g",
        note: "Legumes are your most powerful chronic management food. Aim for 5+ servings per week.",
      },
      {
        time: "4:00 PM",
        label: "Afternoon Snack",
        emoji: "🫐",
        items: [
          "Anti-inflammatory snack (berries, turmeric tea)",
          "Herbal tea",
        ],
        fiber: "3g",
        note: "Long-term inflammation management requires daily anti-inflammatory inputs.",
      },
      {
        time: "7:00 PM",
        label: "Dinner",
        emoji: "🐟",
        items: [
          "Omega-3 rich protein (salmon, mackerel, sardines)",
          "Diverse vegetables (aim for 5 colors/week)",
          "Small whole grain portion",
        ],
        fiber: "8g",
        note: "Omega-3s have long-term vein-strengthening and anti-inflammatory effects.",
      },
    ],
    exercises: [
      {
        name: "Daily Walking Habit",
        duration: "30 min",
        icon: "🚶",
        intensity: "Low",
        steps: [
          "Make this non-negotiable — even 20 min counts",
          "Use it as your mental reset too",
          "Track steps toward 8,000/day target",
          "Alternate with swimming if available",
        ],
        when: "Same time every day — habit anchoring",
        avoid: "Do not substitute sitting with standing for long periods",
      },
      {
        name: "Pelvic Floor Routine",
        duration: "10 min",
        icon: "🧘",
        intensity: "Gentle",
        steps: [
          "Relaxation focus — not strengthening",
          "Diaphragmatic (belly) breathing",
          "Progressive muscle relaxation",
          "Do not do Kegel squeezes during flare",
        ],
        when: "Morning routine, every single day",
        avoid: "Inconsistency is the enemy of chronic management",
      },
    ],
    tip: "Chronic hemorrhoids since 2016 — like our founder — require long-term commitment, not just episodic treatment. Your habits are your medicine.",
  },
};

const TABS = ["Home", "Meals", "Move", "Water", "Log", "Stage"];
const TAB_ICONS = ["🏠", "🥗", "🏃", "💧", "📊", "⚙️"];
const SYMS = [
  { id: "pain", label: "Discomfort / Pain", icon: "🔴" },
  { id: "bleeding", label: "Bleeding", icon: "🟠" },
  { id: "itching", label: "Itching / Irritation", icon: "🟡" },
  { id: "swelling", label: "Swelling", icon: "🟤" },
  { id: "prolapse", label: "Prolapse", icon: "🔵" },
  { id: "bowel", label: "Difficult Bowel Movement", icon: "🟢" },
];

/* ─── PROGRESS RING ───────────────────────────────────────────────────────── */
function ProgressRing({ value, max, size = 80, stroke = 7, color }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.min(value, max) / max) * circ;
  return (
    <svg
      width={size}
      height={size}
      style={{ transform: "rotate(-90deg)", flexShrink: 0 }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={C.sand}
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.8s ease" }}
      />
    </svg>
  );
}

/* ─── MAIN APP ────────────────────────────────────────────────────────────── */
export default function App() {
  const { isMobile, isTablet, isDesktop, width } = useBreakpoint();
  const [tab, setTab] = useState(0);
  const [stage, setStage] = useState("2");
  const [glasses, setGlasses] = useState(Array(10).fill(false));
  const [mealDone, setMealDone] = useState({});
  const [expandMeal, setExpandMeal] = useState(null);
  const [expandEx, setExpandEx] = useState(null);
  const [symptoms, setSymptoms] = useState({});
  const [severity, setSeverity] = useState({});
  const [logs, setLogs] = useState([]);
  const [notif, setNotif] = useState(null);
  const [showFounder, setShowFounder] = useState(false);
  const notifRef = useRef(null);

  const si = STAGES.find((s) => s.id === stage);
  const plan = STAGE_PLANS[stage];
  const waterCount = glasses.filter(Boolean).length;
  const waterMl = waterCount * 250;
  const doneMeals = Object.values(mealDone).filter(Boolean).length;
  const totalFiber = plan.meals.reduce((a, m) => a + parseInt(m.fiber), 0);
  const earnedFiber =
    doneMeals > 0
      ? Math.round((doneMeals / plan.meals.length) * totalFiber)
      : 0;

  // Responsive sizing helpers
  const ringSize = isDesktop ? 96 : isTablet ? 88 : 76;
  const cardPad = isDesktop
    ? "24px 28px"
    : isTablet
      ? "20px 24px"
      : "16px 18px";
  const fontSize = {
    xs: isDesktop ? 12 : 11,
    sm: isDesktop ? 14 : 13,
    base: isDesktop ? 16 : 14,
    lg: isDesktop ? 20 : 17,
    xl: isDesktop ? 26 : 22,
  };

  function toast(msg, type = "success") {
    setNotif({ msg, type });
    if (notifRef.current) clearTimeout(notifRef.current);
    notifRef.current = setTimeout(() => setNotif(null), 3200);
  }

  function toggleGlass(i) {
    const next = [...glasses];
    next[i] = !next[i];
    setGlasses(next);
    if (next[i]) toast("💧 Hydration logged!", "water");
    if (next.filter(Boolean).length === 10)
      toast("🎉 Hydration goal complete!", "success");
  }

  function logSymptoms() {
    const active = Object.entries(symptoms).filter(([, v]) => v);
    if (!active.length) {
      toast("Select at least one symptom", "warn");
      return;
    }
    setLogs((p) =>
      [
        {
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          items: active.map(([k]) => ({ id: k, sev: severity[k] || 3 })),
        },
        ...p,
      ].slice(0, 20),
    );
    setSymptoms({});
    setSeverity({});
    toast("✅ Symptom log saved");
  }

  /* ── SHARED COMPONENTS ── */
  const Card = ({ children, style = {}, onClick }) => (
    <div
      onClick={onClick}
      style={{
        background: C.warmWhite,
        borderRadius: isDesktop ? 20 : 16,
        padding: cardPad,
        boxShadow: "0 2px 14px rgba(45,58,53,0.07)",
        border: `1px solid ${C.sand}`,
        cursor: onClick ? "pointer" : "default",
        transition: "transform 0.15s, box-shadow 0.15s",
        ...style,
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 8px 24px rgba(45,58,53,0.13)";
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.currentTarget.style.transform = "";
          e.currentTarget.style.boxShadow = "0 2px 14px rgba(45,58,53,0.07)";
        }
      }}
    >
      {children}
    </div>
  );

  const Chip = ({
    label,
    color = C.sageLight,
    text = C.sageDark,
    size = 11,
  }) => (
    <span
      style={{
        background: color,
        color: text,
        fontSize: size,
        fontWeight: 700,
        padding: "3px 10px",
        borderRadius: 20,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );

  /* ── FOUNDER MODAL ── */
  const FounderModal = () => (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(45,58,53,0.75)",
        zIndex: 1000,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        padding: isDesktop ? "40px" : "0",
      }}
    >
      <div
        style={{
          background: C.warmWhite,
          borderRadius: isDesktop ? 24 : "24px 24px 0 0",
          padding: isDesktop ? "36px" : "28px 24px 40px",
          maxWidth: 600,
          width: "100%",
          maxHeight: "80vh",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: fontSize.lg,
              fontWeight: 800,
              color: C.charcoal,
              fontFamily: "Georgia, serif",
            }}
          >
            Why HemoCare Exists
          </div>
          <button
            onClick={() => setShowFounder(false)}
            style={{
              background: C.sand,
              border: "none",
              borderRadius: "50%",
              width: 34,
              height: 34,
              cursor: "pointer",
              fontSize: 16,
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>
        <p
          style={{
            margin: "0 0 14px",
            fontStyle: "italic",
            color: C.muted,
            fontSize: fontSize.sm,
          }}
        >
          "I built this because no one built it for me."
        </p>
        {[
          "HemoCare was created by someone who has lived with hemorrhoids since 2016 — nearly a decade of managing pain, adjusting routines, navigating embarrassment, and trying to piece together advice from scattered sources that were never designed for people like us.",
          "The frustration wasn't just physical. It was the absence of a tool that understood the daily reality — the way you have to think about every meal, every sitting surface, every journey. The way you quietly manage something most people never talk about.",
          "What I needed wasn't just a diet tip or an exercise guide. I needed a companion — something that understood my stage, adapted to my patterns, and was there every single day.",
          "That's HemoCare. Built from 9 years of lived experience, evidence-based research, and a genuine desire to help every person — regardless of their stage, age, or background — live more comfortably and confidently.",
        ].map((t, i) => (
          <p
            key={i}
            style={{
              margin: "0 0 14px",
              fontSize: fontSize.sm,
              color: C.charcoal,
              lineHeight: 1.8,
            }}
          >
            {t}
          </p>
        ))}
        <p
          style={{
            margin: 0,
            color: C.sageDark,
            fontWeight: 700,
            fontSize: fontSize.sm,
          }}
        >
          You are not alone in this. HemoCare was built for you. 🌿
        </p>
      </div>
    </div>
  );

  /* ── DESKTOP SIDEBAR ── */
  const Sidebar = () => (
    <div
      style={{
        width: 240,
        background: C.warmWhite,
        borderRight: `1px solid ${C.sand}`,
        display: "flex",
        flexDirection: "column",
        padding: "28px 0",
        position: "fixed",
        top: 0,
        bottom: 0,
        left: 0,
        zIndex: 50,
        overflowY: "auto",
      }}
    >
      <div
        style={{ padding: "0 24px 28px", borderBottom: `1px solid ${C.sand}` }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: C.sageDark,
            fontFamily: "Georgia, serif",
            letterSpacing: -0.5,
          }}
        >
          HemoCare
        </div>
        <div
          style={{
            marginTop: 8,
            background: si.bg,
            borderRadius: 20,
            padding: "4px 12px",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 13 }}>{si.icon}</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: si.color }}>
            {si.label}
          </span>
        </div>
      </div>
      <nav style={{ padding: "16px 12px", flex: 1 }}>
        {TABS.map((t, i) => (
          <div
            key={i}
            onClick={() => setTab(i)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "11px 14px",
              borderRadius: 12,
              cursor: "pointer",
              marginBottom: 4,
              background: tab === i ? si.bg : "transparent",
              transition: "background 0.15s",
            }}
          >
            <span
              style={{
                fontSize: 18,
                filter: tab === i ? "none" : "grayscale(0.4) opacity(0.6)",
              }}
            >
              {TAB_ICONS[i]}
            </span>
            <span
              style={{
                fontSize: 14,
                fontWeight: tab === i ? 700 : 500,
                color: tab === i ? si.color : C.muted,
              }}
            >
              {t === "Meals"
                ? "Meal Plan"
                : t === "Move"
                  ? "Movement"
                  : t === "Water"
                    ? "Hydration"
                    : t === "Log"
                      ? "Symptom Log"
                      : t === "Stage"
                        ? "My Stage"
                        : t}
            </span>
          </div>
        ))}
      </nav>
      <div
        onClick={() => setShowFounder(true)}
        style={{
          margin: "12px",
          background: `linear-gradient(135deg, ${C.sageDark}, ${C.sage})`,
          borderRadius: 14,
          padding: "14px 16px",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.75)",
            marginBottom: 4,
          }}
        >
          🌿 Founder's Story
        </div>
        <div style={{ fontSize: 12, color: "#fff", lineHeight: 1.5 }}>
          "Built from 9 years of lived experience."
        </div>
      </div>
    </div>
  );

  /* ── TABLET TOP NAV ── */
  const TabletNav = () => (
    <div
      style={{
        background: C.warmWhite,
        borderBottom: `1px solid ${C.sand}`,
        padding: "12px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          fontSize: 18,
          fontWeight: 800,
          color: C.sageDark,
          fontFamily: "Georgia, serif",
        }}
      >
        HemoCare
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        {TABS.map((t, i) => (
          <button
            key={i}
            onClick={() => setTab(i)}
            style={{
              background: tab === i ? si.bg : "transparent",
              border: "none",
              borderRadius: 10,
              padding: "7px 12px",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: tab === i ? 700 : 500,
              color: tab === i ? si.color : C.muted,
              display: "flex",
              alignItems: "center",
              gap: 5,
              transition: "all 0.15s",
            }}
          >
            <span>{TAB_ICONS[i]}</span>
            <span style={{ display: width > 768 ? "inline" : "none" }}>
              {t}
            </span>
          </button>
        ))}
      </div>
      <div
        style={{
          background: si.bg,
          borderRadius: 20,
          padding: "4px 12px",
          fontSize: 12,
          fontWeight: 700,
          color: si.color,
        }}
      >
        {si.icon} {si.label}
      </div>
    </div>
  );

  /* ── MOBILE TOP BAR ── */
  const MobileBar = () => (
    <div
      style={{
        background: C.warmWhite,
        borderBottom: `1px solid ${C.sand}`,
        padding: "12px 16px 10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div>
        <div
          style={{
            fontSize: 10,
            color: C.muted,
            textTransform: "uppercase",
            letterSpacing: 1,
            fontWeight: 700,
          }}
        >
          HemoCare
        </div>
        <div style={{ fontSize: 15, fontWeight: 800, color: C.charcoal }}>
          {TABS[tab] === "Meals"
            ? "Meal Plan"
            : TABS[tab] === "Move"
              ? "Movement"
              : TABS[tab] === "Water"
                ? "Hydration"
                : TABS[tab] === "Log"
                  ? "Symptom Log"
                  : TABS[tab] === "Stage"
                    ? "My Stage"
                    : TABS[tab]}
        </div>
      </div>
      <div
        style={{
          background: si.bg,
          borderRadius: 20,
          padding: "4px 10px",
          fontSize: 11,
          fontWeight: 700,
          color: si.color,
        }}
      >
        {si.icon} {si.label}
      </div>
    </div>
  );

  /* ── MOBILE BOTTOM NAV ── */
  const BottomNav = () => (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: C.warmWhite,
        borderTop: `1px solid ${C.sand}`,
        display: "flex",
        padding: "8px 0 max(10px, env(safe-area-inset-bottom))",
        zIndex: 100,
      }}
    >
      {TABS.map((t, i) => (
        <div
          key={i}
          onClick={() => setTab(i)}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            cursor: "pointer",
          }}
        >
          <div
            style={{
              fontSize: 20,
              filter: tab === i ? "none" : "grayscale(0.5) opacity(0.45)",
              transition: "all 0.2s",
            }}
          >
            {TAB_ICONS[i]}
          </div>
          <div
            style={{
              fontSize: 9,
              fontWeight: tab === i ? 700 : 500,
              color: tab === i ? si.color : C.muted,
              textTransform: "uppercase",
              letterSpacing: 0.3,
            }}
          >
            {t}
          </div>
          {tab === i && (
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: si.color,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );

  /* ── DASHBOARD ── */
  const Dashboard = () => {
    const gridCols = isDesktop
      ? "1fr 1fr 1fr"
      : isTablet
        ? "1fr 1fr"
        : "1fr 1fr";
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Hero */}
        <div
          style={{
            background: `linear-gradient(135deg, ${si.color} 0%, ${C.sageDark} 100%)`,
            borderRadius: isDesktop ? 24 : 20,
            padding: isDesktop ? "32px 28px" : "24px 20px",
            color: "#fff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -30,
              right: -30,
              width: 160,
              height: 160,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.07)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -40,
              right: 40,
              width: 100,
              height: 100,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.05)",
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  margin: "0 0 4px",
                  fontSize: fontSize.xs,
                  opacity: 0.8,
                }}
              >
                Your Daily Companion · HemoCare
              </p>
              <h2
                style={{
                  margin: "0 0 8px",
                  fontSize: fontSize.xl,
                  fontWeight: 800,
                  letterSpacing: -0.5,
                  lineHeight: 1.2,
                }}
              >
                Good morning 🌿
              </h2>
              <p
                style={{
                  margin: "0 0 16px",
                  fontSize: fontSize.sm,
                  opacity: 0.82,
                  lineHeight: 1.6,
                  maxWidth: 320,
                }}
              >
                Supporting your healing, one habit at a time.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Chip
                  label={`${si.icon} ${si.label}`}
                  color="rgba(255,255,255,0.22)"
                  text="#fff"
                />
                <Chip
                  label="🔥 9-day streak"
                  color="rgba(255,255,255,0.18)"
                  text="#fff"
                />
              </div>
            </div>
            <div
              onClick={() => setShowFounder(true)}
              style={{
                background: "rgba(255,255,255,0.18)",
                borderRadius: 14,
                padding: "10px 14px",
                cursor: "pointer",
                textAlign: "center",
                flexShrink: 0,
                marginLeft: 12,
              }}
            >
              <div style={{ fontSize: 20 }}>🌿</div>
              <div style={{ fontSize: 10, marginTop: 3, opacity: 0.9 }}>
                Our story
              </div>
            </div>
          </div>
        </div>

        {/* Stage tip */}
        <div
          style={{
            background: si.bg,
            borderRadius: 14,
            padding: "12px 16px",
            border: `1.5px solid ${si.color}30`,
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
          }}
        >
          <span style={{ fontSize: 20, flexShrink: 0 }}>{si.icon}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: fontSize.sm,
                fontWeight: 700,
                color: si.color,
              }}
            >
              {si.label} · {si.desc}
            </div>
            <div
              style={{
                fontSize: fontSize.xs,
                color: C.muted,
                lineHeight: 1.6,
                marginTop: 3,
              }}
            >
              {plan.tip}
            </div>
          </div>
          <button
            onClick={() => setTab(5)}
            style={{
              background: si.color,
              color: "#fff",
              border: "none",
              borderRadius: 20,
              padding: "5px 12px",
              fontSize: 11,
              fontWeight: 700,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            Change
          </button>
        </div>

        {/* Stats grid */}
        <div
          style={{ display: "grid", gridTemplateColumns: gridCols, gap: 12 }}
        >
          {[
            {
              label: "Hydration",
              value: `${waterMl}ml`,
              max: 2500,
              current: waterMl,
              color: C.water,
              icon: "💧",
              sub: "of 2,500ml",
            },
            {
              label: "Fiber",
              value: `${earnedFiber}g`,
              max: totalFiber,
              current: earnedFiber,
              color: C.sage,
              icon: "🌾",
              sub: `of ${totalFiber}g`,
            },
            ...(isDesktop
              ? [
                  {
                    label: "Meals Done",
                    value: `${doneMeals}/${plan.meals.length}`,
                    max: plan.meals.length,
                    current: doneMeals,
                    color: C.terra,
                    icon: "🍽️",
                    sub: "today's plan",
                  },
                ]
              : []),
          ].map((s) => (
            <Card
              key={s.label}
              style={{ display: "flex", alignItems: "center", gap: 14 }}
            >
              <div style={{ position: "relative", flexShrink: 0 }}>
                <ProgressRing
                  value={s.current}
                  max={s.max}
                  size={ringSize}
                  color={s.color}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: isDesktop ? 22 : 18,
                  }}
                >
                  {s.icon}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: fontSize.xs,
                    color: C.muted,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: 0.6,
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    fontSize: fontSize.lg,
                    fontWeight: 800,
                    color: C.charcoal,
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: fontSize.xs, color: C.muted }}>
                  {s.sub}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Priorities + Alert side by side on desktop */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
            gap: 16,
          }}
        >
          <Card>
            <h3
              style={{
                margin: "0 0 14px",
                fontSize: fontSize.base,
                fontWeight: 700,
                color: C.charcoal,
              }}
            >
              🎯 Today's Priorities
            </h3>
            {[
              { done: waterCount >= 6, label: "Drink 2,500ml water", go: 3 },
              {
                done: doneMeals >= 3,
                label: `Complete ${plan.meals.length} fiber-rich meals`,
                go: 1,
              },
              {
                done: false,
                label: plan.exercises[0]?.name || "Do today's exercise",
                go: 2,
              },
              { done: logs.length > 0, label: "Log today's symptoms", go: 4 },
            ].map((p, i) => (
              <div
                key={i}
                onClick={() => setTab(p.go)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: i < 3 ? `1px solid ${C.sand}` : "none",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    border: `2px solid ${p.done ? C.sage : C.sandDark}`,
                    background: p.done ? C.sage : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "all 0.3s",
                  }}
                >
                  {p.done && (
                    <span
                      style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}
                    >
                      ✓
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: fontSize.sm,
                    color: p.done ? C.muted : C.charcoal,
                    textDecoration: p.done ? "line-through" : "none",
                  }}
                >
                  {p.label}
                </span>
                {!p.done && (
                  <span
                    style={{
                      marginLeft: "auto",
                      color: C.sage,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </Card>

          <div
            style={{
              background: C.terraPale,
              border: `1px solid ${C.terraLight}`,
              borderRadius: 16,
              padding: cardPad,
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
            }}
          >
            <span style={{ fontSize: 22, flexShrink: 0 }}>⚠️</span>
            <div>
              <div
                style={{
                  fontSize: fontSize.sm,
                  fontWeight: 700,
                  color: C.terra,
                  marginBottom: 6,
                }}
              >
                Sitting too long?
              </div>
              <div
                style={{
                  fontSize: fontSize.sm,
                  color: "#7A5540",
                  lineHeight: 1.7,
                }}
              >
                Prolonged sitting increases rectal pressure. Stand, stretch, and
                take a short walk every 45 minutes — even just 5 minutes makes a
                real difference.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* ── MEAL PLAN ── */
  const MealPlan = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card
        style={{ background: `linear-gradient(135deg, ${si.bg}, ${C.cream})` }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: fontSize.base,
                fontWeight: 800,
                color: C.charcoal,
              }}
            >
              {si.icon} {si.label} Meal Plan
            </h3>
            <p
              style={{
                margin: "4px 0 0",
                fontSize: fontSize.xs,
                color: C.muted,
              }}
            >
              Evidence-based · Tailored for your stage
            </p>
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: fontSize.lg,
                fontWeight: 800,
                color: si.color,
              }}
            >
              {totalFiber}g
            </div>
            <div style={{ fontSize: fontSize.xs, color: C.muted }}>
              Total fiber
            </div>
          </div>
        </div>
      </Card>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
          gap: 12,
        }}
      >
        {plan.meals.map((meal, i) => (
          <Card
            key={i}
            onClick={() => setExpandMeal(expandMeal === i ? null : i)}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: si.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  flexShrink: 0,
                }}
              >
                {meal.emoji}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: "flex",
                    gap: 7,
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontSize: fontSize.sm,
                      fontWeight: 700,
                      color: C.charcoal,
                    }}
                  >
                    {meal.label}
                  </span>
                  <Chip
                    label={meal.fiber + " fiber"}
                    color={si.bg}
                    text={si.color}
                  />
                </div>
                <div
                  style={{
                    fontSize: fontSize.xs,
                    color: C.muted,
                    marginTop: 2,
                  }}
                >
                  {meal.time}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setMealDone((p) => ({ ...p, [i]: !p[i] }));
                    if (!mealDone[i]) toast(`✅ ${meal.label} done!`);
                  }}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    border: `2px solid ${mealDone[i] ? C.sage : C.sandDark}`,
                    background: mealDone[i] ? C.sage : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    flexShrink: 0,
                  }}
                >
                  {mealDone[i] && (
                    <span style={{ color: "#fff", fontSize: 13 }}>✓</span>
                  )}
                </div>
                <span
                  style={{
                    color: C.muted,
                    fontSize: 11,
                    display: "block",
                    transition: "transform 0.2s",
                    transform: expandMeal === i ? "rotate(180deg)" : "none",
                  }}
                >
                  ▼
                </span>
              </div>
            </div>
            {expandMeal === i && (
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: `1px solid ${C.sand}`,
                }}
              >
                <ul
                  style={{
                    margin: 0,
                    padding: 0,
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 7,
                  }}
                >
                  {meal.items.map((item, j) => (
                    <li
                      key={j}
                      style={{
                        display: "flex",
                        gap: 9,
                        fontSize: fontSize.sm,
                        color: C.charcoal,
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: si.color,
                          flexShrink: 0,
                          marginTop: 6,
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div
                  style={{
                    marginTop: 12,
                    background: si.bg,
                    borderRadius: 10,
                    padding: "10px 14px",
                    fontSize: fontSize.sm,
                    color: si.color,
                    lineHeight: 1.6,
                  }}
                >
                  💡 {meal.note}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
      <Card
        style={{ background: C.waterLight, border: `1px solid ${C.water}40` }}
      >
        <h4
          style={{
            margin: "0 0 10px",
            fontSize: fontSize.sm,
            color: C.water,
            fontWeight: 700,
          }}
        >
          🚫 Always Avoid
        </h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {[
            "Spicy foods",
            "Alcohol",
            "Excess caffeine",
            "Refined flour",
            "Processed meats",
            "Fried foods",
          ].map((f) => (
            <span
              key={f}
              style={{
                background: "rgba(107,163,190,0.15)",
                color: C.water,
                fontSize: fontSize.xs,
                padding: "4px 12px",
                borderRadius: 20,
                border: `1px solid ${C.water}30`,
              }}
            >
              {f}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );

  /* ── MOVEMENT ── */
  const Movement = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card
        style={{
          background: `linear-gradient(135deg, ${C.terraLight}, ${C.cream})`,
        }}
      >
        <h3
          style={{
            margin: "0 0 4px",
            fontSize: fontSize.base,
            fontWeight: 800,
            color: C.charcoal,
          }}
        >
          Movement & Ergonomics
        </h3>
        <p style={{ margin: 0, fontSize: fontSize.xs, color: C.muted }}>
          {si.icon} {si.label} — safe routines for your stage
        </p>
      </Card>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
          gap: 12,
        }}
      >
        {plan.exercises.map((ex, i) => (
          <Card key={i} onClick={() => setExpandEx(expandEx === i ? null : i)}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: C.terraLight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  flexShrink: 0,
                }}
              >
                {ex.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: fontSize.sm,
                    fontWeight: 700,
                    color: C.charcoal,
                  }}
                >
                  {ex.name}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 6,
                    marginTop: 4,
                    flexWrap: "wrap",
                  }}
                >
                  <Chip
                    label={ex.duration}
                    color={C.terraLight}
                    text={C.terra}
                  />
                  <Chip label={ex.intensity} />
                </div>
              </div>
              <span
                style={{
                  color: C.muted,
                  fontSize: 11,
                  flexShrink: 0,
                  transition: "transform 0.2s",
                  transform: expandEx === i ? "rotate(180deg)" : "none",
                  display: "block",
                }}
              >
                ▼
              </span>
            </div>
            {expandEx === i && (
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: `1px solid ${C.sand}`,
                }}
              >
                <ol style={{ margin: "0 0 12px 18px", padding: 0 }}>
                  {ex.steps.map((s, j) => (
                    <li
                      key={j}
                      style={{
                        fontSize: fontSize.sm,
                        color: C.charcoal,
                        lineHeight: 1.6,
                        marginBottom: 4,
                      }}
                    >
                      {s}
                    </li>
                  ))}
                </ol>
                <div
                  style={{
                    background: C.sageLight,
                    borderRadius: 10,
                    padding: "8px 12px",
                    fontSize: fontSize.sm,
                    color: C.sageDark,
                    marginBottom: 8,
                  }}
                >
                  🕐 When: {ex.when}
                </div>
                <div
                  style={{
                    background: C.terraPale,
                    borderRadius: 10,
                    padding: "8px 12px",
                    fontSize: fontSize.sm,
                    color: C.terra,
                  }}
                >
                  ⚠️ {ex.avoid}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
      <Card>
        <h4
          style={{
            margin: "0 0 12px",
            fontSize: fontSize.sm,
            fontWeight: 700,
            color: C.charcoal,
          }}
        >
          🪑 Universal Posture Rules
        </h4>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop
              ? "1fr 1fr 1fr"
              : isTablet
                ? "1fr 1fr"
                : "1fr",
            gap: 10,
          }}
        >
          {[
            {
              icon: "💺",
              label: "Sitting",
              tip: "Use a donut cushion. Limit sessions to 45 min max. Avoid hard surfaces.",
            },
            {
              icon: "🛌",
              label: "Sleeping",
              tip: "Sleep on your left side. Pillow between knees. Slightly elevate feet.",
            },
            {
              icon: "📦",
              label: "Lifting",
              tip: "Always exhale when lifting. Bend knees not back. Avoid holding your breath.",
            },
          ].map((p, i) => (
            <div
              key={i}
              style={{
                background: C.sagePale,
                borderRadius: 12,
                padding: "12px 14px",
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 6 }}>{p.icon}</div>
              <div
                style={{
                  fontSize: fontSize.sm,
                  fontWeight: 700,
                  color: C.charcoal,
                  marginBottom: 4,
                }}
              >
                {p.label}
              </div>
              <div
                style={{
                  fontSize: fontSize.xs,
                  color: C.muted,
                  lineHeight: 1.6,
                }}
              >
                {p.tip}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  /* ── HYDRATION ── */
  const Hydration = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card
        style={{
          background: `linear-gradient(135deg, ${C.waterLight}, ${C.cream})`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: fontSize.base,
                fontWeight: 800,
                color: C.charcoal,
              }}
            >
              Hydration Tracker
            </h3>
            <p
              style={{
                margin: "4px 0 0",
                fontSize: fontSize.xs,
                color: C.muted,
              }}
            >
              Water softens stools & reduces straining
            </p>
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{ fontSize: fontSize.lg, fontWeight: 800, color: C.water }}
            >
              {waterMl}
              <span style={{ fontSize: 13 }}>ml</span>
            </div>
            <div style={{ fontSize: fontSize.xs, color: C.muted }}>
              of 2,500ml
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: 12,
            background: C.sand,
            borderRadius: 8,
            height: 8,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.min(100, (waterMl / 2500) * 100)}%`,
              background: `linear-gradient(90deg, ${C.water}, ${C.waterLight})`,
              borderRadius: 8,
              transition: "width 0.5s",
            }}
          />
        </div>
      </Card>
      <Card>
        <h4
          style={{
            margin: "0 0 16px",
            fontSize: fontSize.sm,
            fontWeight: 700,
            color: C.charcoal,
          }}
        >
          Tap each glass to log (250ml each)
        </h4>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: isDesktop ? 16 : 12,
            justifyContent: "center",
          }}
        >
          {glasses.map((filled, i) => (
            <div
              key={i}
              onClick={() => toggleGlass(i)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: isDesktop ? 34 : 28,
                  height: isDesktop ? 44 : 36,
                  border: `2px solid ${filled ? C.water : C.sandDark}`,
                  borderTop: "none",
                  borderRadius: "0 0 7px 7px",
                  background: filled ? C.waterLight : "transparent",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.3s",
                }}
              >
                {filled && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "70%",
                      background: `linear-gradient(180deg, ${C.water}99, ${C.water})`,
                      borderRadius: "0 0 5px 5px",
                    }}
                  />
                )}
              </div>
              <span style={{ fontSize: 9, color: C.muted }}>250ml</span>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: 14,
            textAlign: "center",
            fontSize: fontSize.sm,
            color: C.water,
            fontWeight: 600,
          }}
        >
          {waterCount === 0
            ? "Tap to track your intake"
            : waterCount < 10
              ? `${waterCount}/10 glasses — keep going!`
              : "✅ Hydration goal complete!"}
        </div>
      </Card>
      <Card style={{ background: C.sageLight, border: "none" }}>
        <h4
          style={{
            margin: "0 0 8px",
            fontSize: fontSize.sm,
            fontWeight: 700,
            color: C.sageDark,
          }}
        >
          💡 Why Hydration Matters
        </h4>
        <p
          style={{
            margin: 0,
            fontSize: fontSize.sm,
            color: C.sageDark,
            lineHeight: 1.7,
          }}
        >
          Insufficient water hardens stools, forcing straining — the #1
          hemorrhoid trigger at every stage. 2,500ml daily keeps transit smooth
          and reduces rectal pressure significantly.
        </p>
      </Card>
    </div>
  );

  /* ── SYMPTOM LOG ── */
  const SymptomLog = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card
        style={{ background: `linear-gradient(135deg, ${C.sand}, ${C.cream})` }}
      >
        <h3
          style={{
            margin: "0 0 4px",
            fontSize: fontSize.base,
            fontWeight: 800,
            color: C.charcoal,
          }}
        >
          Symptom Log
        </h3>
        <p style={{ margin: 0, fontSize: fontSize.xs, color: C.muted }}>
          Track patterns to identify your personal triggers
        </p>
      </Card>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
          gap: 14,
          alignItems: "start",
        }}
      >
        <Card>
          <h4
            style={{
              margin: "0 0 14px",
              fontSize: fontSize.sm,
              fontWeight: 700,
              color: C.charcoal,
            }}
          >
            How are you feeling right now?
          </h4>
          {SYMS.map((sym) => (
            <div key={sym.id} style={{ marginBottom: 8 }}>
              <div
                onClick={() =>
                  setSymptoms((p) => ({ ...p, [sym.id]: !p[sym.id] }))
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 12px",
                  borderRadius: 10,
                  border: `1.5px solid ${symptoms[sym.id] ? C.sage : C.sand}`,
                  background: symptoms[sym.id] ? C.sagePale : "transparent",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <span style={{ fontSize: 17, flexShrink: 0 }}>{sym.icon}</span>
                <span
                  style={{
                    fontSize: fontSize.sm,
                    fontWeight: symptoms[sym.id] ? 700 : 500,
                    color: C.charcoal,
                    flex: 1,
                  }}
                >
                  {sym.label}
                </span>
                {symptoms[sym.id] && (
                  <span style={{ color: C.sage, fontSize: 16, flexShrink: 0 }}>
                    ✓
                  </span>
                )}
              </div>
              {symptoms[sym.id] && (
                <div style={{ padding: "8px 12px 4px" }}>
                  <div
                    style={{
                      fontSize: fontSize.xs,
                      color: C.muted,
                      marginBottom: 4,
                    }}
                  >
                    Severity: {severity[sym.id] || 3}/5
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={severity[sym.id] || 3}
                    onChange={(e) =>
                      setSeverity((p) => ({
                        ...p,
                        [sym.id]: parseInt(e.target.value),
                      }))
                    }
                    style={{ width: "100%", accentColor: C.sage }}
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 10,
                      color: C.muted,
                    }}
                  >
                    <span>Mild</span>
                    <span>Moderate</span>
                    <span>Severe</span>
                  </div>
                </div>
              )}
            </div>
          ))}
          <button
            onClick={logSymptoms}
            style={{
              width: "100%",
              marginTop: 8,
              padding: "14px",
              borderRadius: 12,
              border: "none",
              background: `linear-gradient(135deg, ${C.sageDark}, ${C.sage})`,
              color: "#fff",
              fontSize: fontSize.sm,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Save Log
          </button>
        </Card>
        <Card>
          <h4
            style={{
              margin: "0 0 12px",
              fontSize: fontSize.sm,
              fontWeight: 700,
              color: C.charcoal,
            }}
          >
            📋 Recent Logs
          </h4>
          {logs.length === 0 ? (
            <div
              style={{ textAlign: "center", padding: "30px 0", color: C.muted }}
            >
              <div style={{ fontSize: 36, marginBottom: 10 }}>📊</div>
              <div style={{ fontSize: fontSize.sm }}>
                No logs yet. Regular tracking helps identify your personal
                triggers.
              </div>
            </div>
          ) : (
            logs.slice(0, 8).map((log, i) => (
              <div
                key={i}
                style={{
                  padding: "9px 0",
                  borderBottom:
                    i < Math.min(logs.length, 8) - 1
                      ? `1px solid ${C.sand}`
                      : "none",
                }}
              >
                <div
                  style={{
                    fontSize: fontSize.xs,
                    color: C.muted,
                    marginBottom: 5,
                  }}
                >
                  Logged at {log.time}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {log.items.map((item, j) => {
                    const s = SYMS.find((x) => x.id === item.id);
                    return (
                      <Chip
                        key={j}
                        label={`${s?.icon} ${s?.label} (${item.sev}/5)`}
                        size={10}
                      />
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );

  /* ── MY STAGE ── */
  const MyStage = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card>
        <h3
          style={{
            margin: "0 0 6px",
            fontSize: fontSize.base,
            fontWeight: 800,
            color: C.charcoal,
          }}
        >
          ⚙️ Select Your Stage
        </h3>
        <p
          style={{
            margin: "0 0 16px",
            fontSize: fontSize.sm,
            color: C.muted,
            lineHeight: 1.6,
          }}
        >
          Your entire plan adapts instantly. Change anytime as your condition
          evolves.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop
              ? "1fr 1fr"
              : isTablet
                ? "1fr 1fr"
                : "1fr",
            gap: 10,
          }}
        >
          {STAGES.map((s) => (
            <div
              key={s.id}
              onClick={() => {
                setStage(s.id);
                setMealDone({});
                setExpandMeal(null);
                setExpandEx(null);
                toast(`✅ Plan updated for ${s.label}`);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 16px",
                borderRadius: 14,
                border: `2px solid ${stage === s.id ? s.color : C.sand}`,
                background: stage === s.id ? s.bg : "transparent",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <span style={{ fontSize: 22, flexShrink: 0 }}>{s.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: fontSize.sm,
                    fontWeight: 700,
                    color: stage === s.id ? s.color : C.charcoal,
                  }}
                >
                  {s.label}
                </div>
                <div style={{ fontSize: fontSize.xs, color: C.muted }}>
                  {s.desc}
                </div>
              </div>
              {stage === s.id && (
                <span style={{ fontSize: 18, color: s.color, flexShrink: 0 }}>
                  ✓
                </span>
              )}
            </div>
          ))}
        </div>
      </Card>
      <div
        onClick={() => setShowFounder(true)}
        style={{
          background: `linear-gradient(135deg, ${C.sageDark}, ${C.sage})`,
          borderRadius: 18,
          padding: "22px 22px",
          color: "#fff",
          cursor: "pointer",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -20,
            right: -20,
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <div style={{ fontSize: fontSize.xs, opacity: 0.8, marginBottom: 6 }}>
          🌿 Our Founder's Story
        </div>
        <div
          style={{
            fontSize: fontSize.base,
            fontWeight: 700,
            marginBottom: 8,
            lineHeight: 1.4,
          }}
        >
          "I built this because no one built it for me."
        </div>
        <div style={{ fontSize: fontSize.xs, opacity: 0.8, lineHeight: 1.6 }}>
          HemoCare was born from 9 years of living with hemorrhoids since 2016.
          Tap to read the full story.
        </div>
      </div>
      <Card style={{ background: C.sagePale, border: "none" }}>
        <h4
          style={{
            margin: "0 0 8px",
            fontSize: fontSize.sm,
            fontWeight: 700,
            color: C.sageDark,
          }}
        >
          📌 Medical Disclaimer
        </h4>
        <p
          style={{
            margin: 0,
            fontSize: fontSize.xs,
            color: C.sageDark,
            lineHeight: 1.7,
          }}
        >
          HemoCare provides lifestyle support — not medical advice. Always
          consult your healthcare provider before making changes to your diet,
          exercise, or treatment plan. If you experience severe pain or
          significant bleeding, seek medical attention promptly.
        </p>
      </Card>
    </div>
  );

  const VIEWS = [Dashboard, MealPlan, Movement, Hydration, SymptomLog, MyStage];
  const ActiveView = VIEWS[tab];

  /* ── LAYOUT ── */
  const contentStyle = {
    flex: 1,
    padding: isDesktop
      ? "28px 36px 40px"
      : isTablet
        ? "24px 24px 40px"
        : "16px 16px 90px",
    overflowY: "auto",
    maxWidth: isDesktop ? 1100 : "100%",
    margin: "0 auto",
    width: "100%",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        fontFamily: "'Nunito', 'Segoe UI', system-ui, sans-serif",
        background: C.cream,
        minHeight: "100vh",
        display: "flex",
        flexDirection: isDesktop ? "row" : "column",
      }}
    >
      {showFounder && <FounderModal />}

      {/* Desktop: sidebar layout */}
      {isDesktop && <Sidebar />}

      {/* Content area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          marginLeft: isDesktop ? 240 : 0,
          minHeight: "100vh",
        }}
      >
        {/* Top navigation (tablet & mobile) */}
        {isTablet && <TabletNav />}
        {isMobile && <MobileBar />}

        {/* Toast */}
        {notif && (
          <div
            style={{
              position: "fixed",
              top: isMobile ? 68 : 20,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 999,
              background:
                notif.type === "water"
                  ? C.water
                  : notif.type === "warn"
                    ? C.terra
                    : C.sageDark,
              color: "#fff",
              padding: "11px 22px",
              borderRadius: 30,
              fontSize: 13,
              fontWeight: 600,
              boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              whiteSpace: "nowrap",
              maxWidth: "90vw",
              textAlign: "center",
              animation: "fadeIn 0.3s ease",
            }}
          >
            {notif.msg}
          </div>
        )}

        {/* Desktop page title */}
        {isDesktop && (
          <div
            style={{
              padding: "24px 36px 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h1
                style={{
                  margin: 0,
                  fontSize: 26,
                  fontWeight: 800,
                  color: C.charcoal,
                  fontFamily: "Georgia, serif",
                }}
              >
                {
                  [
                    "Home",
                    "Meal Plan",
                    "Movement",
                    "Hydration",
                    "Symptom Log",
                    "My Stage",
                  ][tab]
                }
              </h1>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: C.muted }}>
                {new Date().toLocaleDateString("en-GB", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <button
              onClick={() => setShowFounder(true)}
              style={{
                background: C.sageLight,
                border: "none",
                borderRadius: 20,
                padding: "8px 18px",
                fontSize: 13,
                fontWeight: 700,
                color: C.sageDark,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              🌿 Our Story
            </button>
          </div>
        )}

        {/* Main content */}
        <div style={contentStyle}>
          <ActiveView />
        </div>
      </div>

      {/* Mobile bottom nav */}
      {isMobile && <BottomNav />}

      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateX(-50%) translateY(-8px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }
        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; }
        input[type=range] { -webkit-appearance: none; height: 6px; border-radius: 4px; background: ${C.sageLight}; outline: none; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: ${C.sageDark}; cursor: pointer; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-thumb { background: ${C.sand}; border-radius: 4px; }
      `}</style>
    </div>
  );
}
