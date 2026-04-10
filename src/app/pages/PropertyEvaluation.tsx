import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  TrendingDown,
  Search,
  MapPin,
  Home,
  Calendar,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import dwlloLogo from "../../assets/dwllo-logo.png";

/* ─── Fonts (matches LandingPage) ─── */
const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Numans&family=Lexend+Deca:wght@100;200;300;400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');
`;

/* ─── Color palette (matches LandingPage) ─── */
// #1a2e3f  — dark navy (primary text / dark bg)
// #5a8fbb  — medium blue (accent)
// #3a6490  — deeper blue
// #7a9ab8  — muted blue-grey
// #c8dff0  — pale sky blue
// #dce9f5  — lighter blue-white

const REPLIERS_API_KEY = "dCWQPb5XWvO0W5rcv9jLDdEdCq48Li";

/* ─── Time range options ─── */
const TIME_RANGES = [
  { label: "6 mo", months: 6 },
  { label: "1 yr", months: 12 },
  { label: "18 mo", months: 18 },
  { label: "2 yrs", months: 24 },
];

/* ─── Types ─── */
interface Listing {
  mlsNumber: string;
  address: {
    streetNumber: string;
    streetName: string;
    streetSuffix?: string;
    city: string;
    state?: string;
    zip?: string;
  };
  map?: { latitude: number; longitude: number };
  details?: {
    numBedrooms?: string | number;
    numBathrooms?: string | number;
    sqft?: string | number;
    propertyType?: string;
  };
  listPrice?: number;
}

interface EstimateHistory {
  [monthKey: string]: { value: number };
}

interface EstimateData {
  estimate: number;
  estimateHigh: number;
  estimateLow: number;
  confidence: number;
  history?: { mth: EstimateHistory };
}

/* ─── HamburgerNav (matches LandingPage) ─── */
function HamburgerNav() {
  const [open, setOpen] = useState(false);
  const navLinks = [
    { label: "Properties", to: "/properties" },
    { label: "Risk Analysis", to: "/risk" },
    { label: "Savings Tracker", to: "/savings" },
    { label: "Property Value", to: "/property-evaluation" },
    { label: "Log In", to: "/login" },
    { label: "Get Started", to: "/fpq" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 py-4"
        style={{
          background: "rgba(200,223,240,0.72)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.35)",
        }}
      >
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col justify-center gap-[5px] p-1 mr-5 focus:outline-none"
          aria-label="Toggle menu"
        >
          {[
            open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 },
            open ? { opacity: 0 } : { opacity: 1 },
            open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 },
          ].map((anim, i) => (
            <motion.span
              key={i}
              className="block h-[2px] w-6 rounded-full"
              style={{ background: "#1a2e3f" }}
              animate={anim}
              transition={{ duration: 0.25 }}
            />
          ))}
        </button>
      </nav>

      <motion.div
        className="fixed top-0 left-0 z-40 h-full w-72 shadow-2xl flex flex-col pt-24 pb-10 px-8"
        style={{ background: "rgba(240,247,253,0.97)", backdropFilter: "blur(24px)" }}
        initial={{ x: "-100%" }}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
      >
        <p className="text-xs tracking-[0.28em] uppercase mb-8" style={{ color: "#7a9ab8" }}>Menu</p>
        <ul className="space-y-1 flex-1">
          {navLinks.map(({ label, to }, i) => (
            <motion.li key={label}
              initial={{ opacity: 0, x: -16 }}
              animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
              transition={{ delay: open ? 0.06 * i + 0.1 : 0, duration: 0.3 }}
            >
              <Link to={to} onClick={() => setOpen(false)}
                className="block py-3 text-base font-light transition-all hover:translate-x-1"
                style={{ color: "#1a2e3f", borderBottom: "1px solid rgba(90,143,187,0.10)" }}
              >
                {label}
              </Link>
            </motion.li>
          ))}
        </ul>
        <p className="text-xs font-light" style={{ color: "#7a9ab8" }}>© 2026 dwllo</p>
      </motion.div>

      {open && (
        <motion.div
          className="fixed inset-0 z-30"
          style={{ background: "rgba(26,46,63,0.25)" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}

/* ─── Bar Chart Component ─── */
function BarChart({
  data,
  currentEstimate,
  estimateHigh,
  estimateLow,
}: {
  data: { label: string; value: number; isFuture: boolean }[];
  currentEstimate: number;
  estimateHigh: number;
  estimateLow: number;
}) {
  const allValues = data.map((d) => d.value);
  const min = Math.min(...allValues) * 0.97;
  const max = Math.max(...allValues) * 1.02;
  const range = max - min;

  const getHeight = (val: number) => ((val - min) / range) * 100;

  const formatK = (v: number) =>
    v >= 1_000_000
      ? `$${(v / 1_000_000).toFixed(2)}M`
      : `$${(v / 1000).toFixed(0)}K`;

  return (
    <div className="w-full">
      {/* Y-axis labels + bars */}
      <div className="flex gap-3 items-end" style={{ height: 220 }}>
        {/* Y labels */}
        <div className="flex flex-col justify-between h-full text-right pr-2" style={{ minWidth: 52 }}>
          {[max, (max + min) / 2, min].map((v, i) => (
            <span key={i} className="text-xs" style={{ color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>
              {formatK(v)}
            </span>
          ))}
        </div>

        {/* Bars */}
        <div className="flex-1 flex items-end gap-1.5 h-full relative">
          {/* Grid lines */}
          {[0, 50, 100].map((pct) => (
            <div
              key={pct}
              className="absolute left-0 right-0 border-t"
              style={{ bottom: `${pct}%`, borderColor: "rgba(90,143,187,0.12)" }}
            />
          ))}

          {data.map((d, i) => (
            <motion.div
              key={`${d.label}-${i}`}
              className="flex-1 flex flex-col items-center justify-end group relative"
              style={{ height: "100%" }}
            >
              {/* Tooltip */}
              <div
                className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10"
                style={{
                  background: "#1a2e3f",
                  color: "white",
                  borderRadius: 8,
                  padding: "6px 10px",
                  whiteSpace: "nowrap",
                  fontSize: 11,
                  fontFamily: "'Lexend Deca', sans-serif",
                  boxShadow: "0 4px 16px rgba(26,46,63,0.25)",
                }}
              >
                {formatK(d.value)}
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2"
                  style={{ borderTop: "5px solid #1a2e3f", borderLeft: "5px solid transparent", borderRight: "5px solid transparent" }}
                />
              </div>

              {/* Bar */}
              <motion.div
                className="w-full rounded-t-md relative overflow-hidden"
                style={{
                  height: `${getHeight(d.value)}%`,
                  background: d.isFuture
                    ? "linear-gradient(180deg, #7ec8e3 0%, #5a8fbb 100%)"
                    : "linear-gradient(180deg, #5a8fbb 0%, #3a6490 100%)",
                  opacity: d.isFuture ? 0.75 : 1,
                  minHeight: 4,
                }}
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: "easeOut" }}
              >
                {/* Shimmer on future bars */}
                {d.isFuture && (
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)",
                    }}
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
                  />
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* X-axis labels */}
      <div className="flex gap-3 mt-2" style={{ paddingLeft: 60 }}>
        <div className="flex-1 flex gap-1.5">
          {data.map((d, i) => (
            <div key={i} className="flex-1 text-center" style={{ fontSize: 9, color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>
              {d.label}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-5 mt-4 justify-end">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm" style={{ background: "linear-gradient(180deg, #5a8fbb, #3a6490)" }} />
          <span className="text-xs" style={{ color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>Historical</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm" style={{ background: "linear-gradient(180deg, #7ec8e3, #5a8fbb)", opacity: 0.75 }} />
          <span className="text-xs" style={{ color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>Projected</span>
        </div>
      </div>

      {/* Range band */}
      <div className="mt-5 rounded-2xl p-4 flex items-center justify-between" style={{ background: "rgba(90,143,187,0.07)", border: "1px solid rgba(90,143,187,0.12)" }}>
        <div className="text-center">
          <p className="text-xs mb-1" style={{ color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>Low Estimate</p>
          <p className="text-base font-medium" style={{ color: "#3a6490", fontFamily: "'Cormorant Garamond', serif" }}>
            {estimateLow >= 1_000_000 ? `$${(estimateLow / 1_000_000).toFixed(3)}M` : `$${estimateLow.toLocaleString("en-US", { maximumFractionDigits: 0 })}`}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs mb-1" style={{ color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>Current Estimate</p>
          <p className="text-xl font-medium" style={{ color: "#1a2e3f", fontFamily: "'Cormorant Garamond', serif" }}>
            {currentEstimate >= 1_000_000 ? `$${(currentEstimate / 1_000_000).toFixed(3)}M` : `$${currentEstimate.toLocaleString("en-US", { maximumFractionDigits: 0 })}`}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs mb-1" style={{ color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>High Estimate</p>
          <p className="text-base font-medium" style={{ color: "#5a8fbb", fontFamily: "'Cormorant Garamond', serif" }}>
            {estimateHigh >= 1_000_000 ? `$${(estimateHigh / 1_000_000).toFixed(3)}M` : `$${estimateHigh.toLocaleString("en-US", { maximumFractionDigits: 0 })}`}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Build chart data from history + projections ─── */
function buildChartData(
  history: EstimateHistory,
  currentEstimate: number,
  months: number
): { label: string; value: number; isFuture: boolean }[] {
  // Parse and sort available history months
  const sortedHistory = Object.entries(history)
    .map(([key, val]) => ({ key, value: val.value }))
    .sort((a, b) => a.key.localeCompare(b.key));

  // We have up to 24 months of history. Use the last N months as historical baseline
  const historicalMonths = Math.min(months, sortedHistory.length);
  const historical = sortedHistory.slice(-historicalMonths);

  // Project forward by extrapolating trend from last 3 data points
  const recentValues = sortedHistory.slice(-3).map((d) => d.value);
  const avgMonthlyChange =
    recentValues.length > 1
      ? (recentValues[recentValues.length - 1] - recentValues[0]) / (recentValues.length - 1)
      : 0;

  // Build future months beyond the history
  const futureMonths = Math.max(0, months - sortedHistory.length);
  const lastHistoryDate = sortedHistory.length > 0
    ? new Date(sortedHistory[sortedHistory.length - 1].key + "-01")
    : new Date();

  const future: { label: string; value: number; isFuture: boolean }[] = [];
  let lastVal = currentEstimate;
  for (let i = 1; i <= futureMonths; i++) {
    const d = new Date(lastHistoryDate);
    d.setMonth(d.getMonth() + i);
    const label = d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    lastVal = lastVal + avgMonthlyChange * (1 + (Math.random() * 0.1 - 0.05));
    future.push({ label, value: lastVal, isFuture: true });
  }

  const result: { label: string; value: number; isFuture: boolean }[] = [
    ...historical.map((h) => ({
      label: new Date(h.key + "-01").toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
      value: h.value,
      isFuture: false,
    })),
    ...future,
  ];

  return result;
}

/* ─── Trend badge ─── */
function TrendBadge({ data }: { data: { value: number }[] }) {
  if (data.length < 2) return null;
  const first = data[0].value;
  const last = data[data.length - 1].value;
  const pct = ((last - first) / first) * 100;
  const isUp = pct >= 0;

  return (
    <div
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
      style={{
        background: isUp ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
        color: isUp ? "#16a34a" : "#dc2626",
        fontFamily: "'Lexend Deca', sans-serif",
      }}
    >
      {isUp ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
      {Math.abs(pct).toFixed(1)}% over period
    </div>
  );
}

/* ─── Main Page ─── */
export function PropertyEvaluation() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Listing[]>([]);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Listing | null>(null);
  const [estimateData, setEstimateData] = useState<EstimateData | null>(null);
  const [activeRange, setActiveRange] = useState(TIME_RANGES[0]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [loadingEstimate, setLoadingEstimate] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [propertyForm, setPropertyForm] = useState({
    numBedrooms: "",
    numBathrooms: "",
    sqft: "",
    style: "Detached",
    annualTaxes: "",
  });
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  /* ── Close dropdown on outside click ── */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSuggestionsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  /* ── Fetch autocomplete suggestions ── */
  const fetchSuggestions = useCallback(async (q: string) => {
    if (q.trim().length < 3) { setSuggestions([]); return; }
    setLoadingSuggestions(true);
    try {
      const res = await fetch(
        `https://api.repliers.io/listings?search=${encodeURIComponent(q)}&resultsPerPage=8`,
        { headers: { "REPLIERS-API-KEY": REPLIERS_API_KEY } }
      );
      const data = await res.json();
      setSuggestions(data.listings ?? []);
      setSuggestionsOpen(true);
    } catch {
      setSuggestions([]);
    } finally {
      setLoadingSuggestions(false);
    }
  }, []);

  /* ── Debounce search input ── */
  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(val), 350);
  };

  /* ── Format listing address ── */
  const formatAddress = (l: Listing) =>
    `${l.address.streetNumber} ${l.address.streetName}${l.address.streetSuffix ? " " + l.address.streetSuffix : ""}, ${l.address.city}`;

  /* ── Submit estimate with full payload ── */
  const submitEstimate = async (listing: Listing, form: typeof propertyForm) => {
    setEstimateData(null);
    setError(null);
    setLoadingEstimate(true);
    setShowDetailsForm(false);

    try {
      const body: Record<string, any> = {
        address: {
          streetName: listing.address.streetName,
          streetNumber: listing.address.streetNumber,
          city: listing.address.city,
          ...(listing.address.zip ? { zip: listing.address.zip } : {}),
        },
        details: {
          style: form.style,
          numBedrooms: form.numBedrooms,
          numBathrooms: form.numBathrooms,
          sqft: form.sqft,
          ...(listing.details?.propertyType ? { propertyType: listing.details.propertyType } : {}),
        },
        taxes: {
          annualAmount: form.annualTaxes ? parseFloat(form.annualTaxes) : 3000,
        },
        ...(listing.map?.latitude && listing.map?.longitude
          ? { map: { latitude: listing.map.latitude, longitude: listing.map.longitude } }
          : {}),
        sendEmailNow: false,
        sendEmailMonthly: false,
      };

      const res = await fetch("https://api.repliers.io/estimates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "REPLIERS-API-KEY": REPLIERS_API_KEY,
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        console.error("Estimate API error:", res.status, JSON.stringify(errBody, null, 2));
        throw new Error(`API error ${res.status}`);
      }
      const data: EstimateData = await res.json();
      setEstimateData(data);
    } catch {
      setError("Could not retrieve estimate for this property. Try another address.");
    } finally {
      setLoadingEstimate(false);
    }
  };

  /* ── Select property — pre-fill form from listing data, then show form ── */
  const selectProperty = (listing: Listing) => {
    setSelectedProperty(listing);
    setQuery(formatAddress(listing));
    setSuggestionsOpen(false);
    setSuggestions([]);
    setEstimateData(null);
    setError(null);

    // Pre-fill whatever we already know from the listing
    const prefilled = {
      numBedrooms: listing.details?.numBedrooms ? String(listing.details.numBedrooms) : "",
      numBathrooms: listing.details?.numBathrooms ? String(listing.details.numBathrooms) : "",
      sqft: listing.details?.sqft ? String(listing.details.sqft) : "",
      style: (listing.details as any)?.style ?? "Detached",
      annualTaxes: (listing as any)?.taxes?.annualAmount ? String((listing as any).taxes.annualAmount) : "",
    };
    setPropertyForm(prefilled);
    setShowDetailsForm(true);
  };

  /* ── Chart data for the selected range ── */
  const chartData =
    estimateData && estimateData.history?.mth
      ? buildChartData(estimateData.history.mth, estimateData.estimate, activeRange.months)
      : [];

  const formatPrice = (v: number) =>
    v >= 1_000_000
      ? `$${(v / 1_000_000).toFixed(3)}M`
      : `$${v.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #c8dff0 0%, #dce9f5 30%, #e8f4fb 60%, #f0f6fc 100%)",
        fontFamily: "'Lexend Deca', sans-serif",
      }}
    >
      <style>{fontStyle}</style>
      <HamburgerNav />

      {/* ── Hero / Header ── */}
      <section className="relative pt-32 pb-16 px-4 text-center" style={{ zIndex: 10 }}>
        {/* Grain overlay */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]" style={{ zIndex: 1 }}>
          <filter id="grain-eval">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain-eval)" />
        </svg>

        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 text-xs tracking-widest uppercase"
            style={{
              background: "rgba(90,143,187,0.12)",
              color: "#3a6490",
              border: "1px solid rgba(90,143,187,0.2)",
            }}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            AI-Powered Estimates
          </div>

          <h1
            className="mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
              fontWeight: 300,
              lineHeight: 1.15,
              color: "#1a2e3f",
            }}
          >
            Track Property Value
            <br />
            <em>Over Time</em>
          </h1>

          <p
            className="mx-auto mb-10 max-w-md text-sm font-light leading-relaxed"
            style={{ color: "#5a7a96" }}
          >
            Enter any address to see AI-generated property value estimates and projected trends for up to two years.
          </p>

          {/* ── Search Bar ── */}
          <div ref={searchRef} className="relative mx-auto" style={{ maxWidth: 580 }}>
            <div
              className="flex items-center gap-3 rounded-2xl px-5 py-4 shadow-lg"
              style={{
                background: "rgba(255,255,255,0.88)",
                backdropFilter: "blur(16px)",
                border: "1.5px solid rgba(90,143,187,0.18)",
                boxShadow: "0 8px 32px rgba(90,143,187,0.12)",
              }}
            >
              <Search className="h-4.5 w-4.5 shrink-0" style={{ color: "#5a8fbb" }} />
              <input
                type="text"
                value={query}
                onChange={handleQueryChange}
                onFocus={() => suggestions.length > 0 && setSuggestionsOpen(true)}
                placeholder="Search an address, city, or MLS number…"
                className="flex-1 bg-transparent outline-none text-sm font-light placeholder:text-slate-400"
                style={{ color: "#1a2e3f", fontFamily: "'Lexend Deca', sans-serif" }}
              />
              {loadingSuggestions && (
                <motion.div
                  className="h-4 w-4 rounded-full border-2 border-t-transparent shrink-0"
                  style={{ borderColor: "#5a8fbb", borderTopColor: "transparent" }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                />
              )}
            </div>

            {/* ── Suggestions Dropdown ── */}
            <AnimatePresence>
              {suggestionsOpen && suggestions.length > 0 && (
                <motion.div
                  className="absolute left-0 right-0 top-full mt-2 rounded-2xl overflow-hidden z-50"
                  style={{
                    background: "rgba(255,255,255,0.97)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(90,143,187,0.15)",
                    boxShadow: "0 16px 48px rgba(26,46,63,0.14)",
                  }}
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                >
                  {suggestions.map((listing, i) => (
                    <motion.button
                      key={listing.mlsNumber}
                      className="w-full flex items-start gap-3 px-5 py-3.5 text-left transition-colors hover:bg-blue-50/60"
                      style={{ borderBottom: i < suggestions.length - 1 ? "1px solid rgba(90,143,187,0.08)" : "none" }}
                      onClick={() => selectProperty(listing)}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <MapPin className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "#5a8fbb" }} />
                      <div className="min-w-0">
                        <p className="text-sm font-light truncate" style={{ color: "#1a2e3f" }}>
                          {formatAddress(listing)}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: "#7a9ab8" }}>
                          {listing.details?.propertyType ?? "Property"} · MLS {listing.mlsNumber}
                          {listing.listPrice
                            ? ` · ${formatPrice(listing.listPrice)}`
                            : ""}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 ml-auto mt-0.5 shrink-0" style={{ color: "#b8d4ea" }} />
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      {/* ── Main Content ── */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-4xl">
          {/* Empty state */}
          {!selectedProperty && !loadingEstimate && (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div
                className="inline-flex rounded-3xl p-6 mb-6"
                style={{ background: "rgba(90,143,187,0.08)" }}
              >
                <Home className="h-10 w-10" style={{ color: "#5a8fbb" }} />
              </div>
              <p className="text-base font-light" style={{ color: "#7a9ab8" }}>
                Search for a property above to see its estimated value trends.
              </p>
            </motion.div>
          )}

          {/* ── Property Details Form ── */}
          <AnimatePresence>
            {showDetailsForm && selectedProperty && !loadingEstimate && !estimateData && (
              <motion.div
                key="details-form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl p-7 mb-6"
                style={{
                  background: "rgba(255,255,255,0.85)",
                  backdropFilter: "blur(18px)",
                  border: "1px solid rgba(90,143,187,0.15)",
                  boxShadow: "0 8px 32px rgba(90,143,187,0.10)",
                }}
              >
                <div className="flex items-center gap-3 mb-1">
                  <MapPin className="h-4 w-4" style={{ color: "#5a8fbb" }} />
                  <h2 className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                    {formatAddress(selectedProperty)}
                  </h2>
                </div>
                <p className="text-xs mb-6" style={{ color: "#7a9ab8" }}>
                  Confirm or fill in the property details below to generate an accurate estimate.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  {/* Bedrooms */}
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>
                      Bedrooms <span style={{ color: "#dc2626" }}>*</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={propertyForm.numBedrooms}
                      onChange={e => setPropertyForm(f => ({ ...f, numBedrooms: e.target.value }))}
                      placeholder="e.g. 3"
                      className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                      style={{
                        background: "rgba(90,143,187,0.06)",
                        border: "1px solid rgba(90,143,187,0.18)",
                        color: "#1a2e3f",
                        fontFamily: "'Lexend Deca', sans-serif",
                      }}
                    />
                  </div>
                  {/* Bathrooms */}
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>
                      Bathrooms <span style={{ color: "#dc2626" }}>*</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={propertyForm.numBathrooms}
                      onChange={e => setPropertyForm(f => ({ ...f, numBathrooms: e.target.value }))}
                      placeholder="e.g. 2"
                      className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                      style={{
                        background: "rgba(90,143,187,0.06)",
                        border: "1px solid rgba(90,143,187,0.18)",
                        color: "#1a2e3f",
                        fontFamily: "'Lexend Deca', sans-serif",
                      }}
                    />
                  </div>
                  {/* Sqft */}
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>
                      Square Footage <span style={{ color: "#dc2626" }}>*</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={propertyForm.sqft}
                      onChange={e => setPropertyForm(f => ({ ...f, sqft: e.target.value }))}
                      placeholder="e.g. 2000"
                      className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                      style={{
                        background: "rgba(90,143,187,0.06)",
                        border: "1px solid rgba(90,143,187,0.18)",
                        color: "#1a2e3f",
                        fontFamily: "'Lexend Deca', sans-serif",
                      }}
                    />
                  </div>
                  {/* Annual Taxes */}
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>
                      Annual Taxes ($) <span style={{ color: "#dc2626" }}>*</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={propertyForm.annualTaxes}
                      onChange={e => setPropertyForm(f => ({ ...f, annualTaxes: e.target.value }))}
                      placeholder="e.g. 4500"
                      className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                      style={{
                        background: "rgba(90,143,187,0.06)",
                        border: "1px solid rgba(90,143,187,0.18)",
                        color: "#1a2e3f",
                        fontFamily: "'Lexend Deca', sans-serif",
                      }}
                    />
                  </div>
                </div>

                {/* Style dropdown */}
                <div className="mb-6">
                  <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>
                    Property Style <span style={{ color: "#dc2626" }}>*</span>
                  </label>
                  <select
                    value={propertyForm.style}
                    onChange={e => setPropertyForm(f => ({ ...f, style: e.target.value }))}
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                    style={{
                      background: "rgba(90,143,187,0.06)",
                      border: "1px solid rgba(90,143,187,0.18)",
                      color: "#1a2e3f",
                      fontFamily: "'Lexend Deca', sans-serif",
                    }}
                  >
                    {["Detached", "Semi-Detached", "Attached", "Condo", "Townhouse", "Bungalow", "2 Storey", "3 Storey", "Single Family Residence", "Ranch"].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => {
                    if (!propertyForm.numBedrooms || !propertyForm.numBathrooms || !propertyForm.sqft) {
                      setError("Please fill in all required fields (bedrooms, bathrooms, sqft).");
                      return;
                    }
                    setError(null);
                    submitEstimate(selectedProperty, propertyForm);
                  }}
                  className="w-full rounded-2xl py-3.5 text-sm font-medium tracking-wide transition-all hover:brightness-110 hover:-translate-y-0.5"
                  style={{
                    background: "#1a2e3f",
                    color: "white",
                    fontFamily: "'Lexend Deca', sans-serif",
                    boxShadow: "0 6px 20px rgba(26,46,63,0.2)",
                  }}
                >
                  Generate Estimate
                </button>

                {error && (
                  <p className="text-xs text-center mt-3" style={{ color: "#dc2626" }}>{error}</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loading estimate */}
          {loadingEstimate && (
            <motion.div
              className="flex flex-col items-center py-24 gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="h-10 w-10 rounded-full border-3 border-t-transparent"
                style={{ border: "3px solid #5a8fbb", borderTopColor: "transparent" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
              />
              <p className="text-sm font-light" style={{ color: "#7a9ab8" }}>
                Generating AI property estimate…
              </p>
            </motion.div>
          )}

          {/* Error state (shown when no form is visible) */}
          {error && !loadingEstimate && !showDetailsForm && (
            <motion.div
              className="rounded-2xl p-6 text-center"
              style={{ background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.15)" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-sm font-light" style={{ color: "#dc2626" }}>{error}</p>
            </motion.div>
          )}

          {/* Results */}
          <AnimatePresence>
            {selectedProperty && estimateData && !loadingEstimate && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.5 }}
              >
                {/* Property Header Card */}
                <div
                  className="rounded-3xl p-7 mb-6 flex flex-col sm:flex-row sm:items-center gap-5"
                  style={{
                    background: "rgba(255,255,255,0.82)",
                    backdropFilter: "blur(18px)",
                    border: "1px solid rgba(90,143,187,0.15)",
                    boxShadow: "0 8px 32px rgba(90,143,187,0.10)",
                  }}
                >
                  <div
                    className="flex-shrink-0 flex items-center justify-center rounded-2xl"
                    style={{ width: 56, height: 56, background: "linear-gradient(135deg, #5a8fbb, #3a6490)" }}
                  >
                    <Home className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2
                      className="text-xl font-light truncate"
                      style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}
                    >
                      {formatAddress(selectedProperty)}
                    </h2>
                    <div className="flex flex-wrap gap-3 mt-2">
                      {selectedProperty.details?.propertyType && (
                        <span className="text-xs" style={{ color: "#7a9ab8" }}>
                          {selectedProperty.details.propertyType}
                        </span>
                      )}
                      {selectedProperty.details?.numBedrooms && (
                        <span className="text-xs" style={{ color: "#7a9ab8" }}>
                          {selectedProperty.details.numBedrooms} bd
                        </span>
                      )}
                      {selectedProperty.details?.numBathrooms && (
                        <span className="text-xs" style={{ color: "#7a9ab8" }}>
                          {selectedProperty.details.numBathrooms} ba
                        </span>
                      )}
                      {selectedProperty.details?.sqft && (
                        <span className="text-xs" style={{ color: "#7a9ab8" }}>
                          {Number(selectedProperty.details.sqft).toLocaleString()} sqft
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs mb-1" style={{ color: "#7a9ab8" }}>AI Estimate</p>
                    <p
                      className="text-2xl font-light"
                      style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}
                    >
                      {formatPrice(estimateData.estimate)}
                    </p>
                    <p className="text-xs mt-1" style={{ color: estimateData.confidence < 0.15 ? "#16a34a" : estimateData.confidence < 0.3 ? "#d97706" : "#dc2626" }}>
                      {estimateData.confidence < 0.15 ? "High" : estimateData.confidence < 0.3 ? "Medium" : "Low"} confidence
                    </p>
                  </div>
                </div>

                {/* Chart Card */}
                <div
                  className="rounded-3xl p-7"
                  style={{
                    background: "rgba(255,255,255,0.82)",
                    backdropFilter: "blur(18px)",
                    border: "1px solid rgba(90,143,187,0.15)",
                    boxShadow: "0 8px 32px rgba(90,143,187,0.10)",
                  }}
                >
                  {/* Chart header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="h-4 w-4" style={{ color: "#5a8fbb" }} />
                        <h3
                          className="text-lg font-light"
                          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}
                        >
                          Market-Adjusted Property Estimate
                        </h3>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="text-xs" style={{ color: "#7a9ab8" }}>
                          Historical data + AI projection
                        </p>
                        {chartData.length > 1 && <TrendBadge data={chartData} />}
                      </div>
                    </div>

                    {/* Time range buttons */}
                    <div
                      className="flex items-center rounded-xl p-1 gap-1"
                      style={{ background: "rgba(90,143,187,0.08)" }}
                    >
                      {TIME_RANGES.map((range) => (
                        <button
                          key={range.label}
                          onClick={() => setActiveRange(range)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
                          style={{
                            fontFamily: "'Lexend Deca', sans-serif",
                            background: activeRange.label === range.label ? "#1a2e3f" : "transparent",
                            color: activeRange.label === range.label ? "white" : "#5a7a96",
                            boxShadow: activeRange.label === range.label ? "0 2px 8px rgba(26,46,63,0.18)" : "none",
                          }}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bar Chart */}
                  {chartData.length > 0 ? (
                    <BarChart
                      key={`${activeRange.label}-${selectedProperty.mlsNumber}`}
                      data={chartData}
                      currentEstimate={estimateData.estimate}
                      estimateHigh={estimateData.estimateHigh}
                      estimateLow={estimateData.estimateLow}
                    />
                  ) : (
                    <div className="py-12 text-center">
                      <p className="text-sm font-light" style={{ color: "#7a9ab8" }}>
                        No historical data available for this property.
                      </p>
                    </div>
                  )}
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4 mt-4">
                  {[
                    {
                      icon: <TrendingUp className="h-4 w-4" />,
                      label: "High Estimate",
                      value: formatPrice(estimateData.estimateHigh),
                      color: "#16a34a",
                      bg: "rgba(34,197,94,0.07)",
                    },
                    {
                      icon: <Minus className="h-4 w-4" />,
                      label: "Current Estimate",
                      value: formatPrice(estimateData.estimate),
                      color: "#3a6490",
                      bg: "rgba(90,143,187,0.07)",
                    },
                    {
                      icon: <TrendingDown className="h-4 w-4" />,
                      label: "Low Estimate",
                      value: formatPrice(estimateData.estimateLow),
                      color: "#d97706",
                      bg: "rgba(217,119,6,0.07)",
                    },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl p-4 text-center"
                      style={{ background: s.bg, border: `1px solid ${s.bg.replace("0.07", "0.2")}` }}
                    >
                      <div className="flex justify-center mb-1" style={{ color: s.color }}>{s.icon}</div>
                      <p className="text-xs mb-1" style={{ color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>{s.label}</p>
                      <p className="text-sm font-medium" style={{ color: s.color, fontFamily: "'Cormorant Garamond', serif" }}>{s.value}</p>
                    </div>
                  ))}
                </div>

                {/* Disclaimer */}
                <p className="text-center text-xs mt-6 font-light" style={{ color: "#aac0d8" }}>
                  AI-generated estimates are for informational purposes only and may not reflect current market conditions.
                  Future projections are extrapolated from historical trends.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Footer (matches LandingPage) ── */}
      <footer className="px-8 pt-16 pb-8" style={{ background: "#0f1e2b", color: "#7a9ab8" }}>
        <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-5">
            <img src={dwlloLogo} alt="dwllo" className="h-7 select-none" style={{ filter: "brightness(0) invert(0.7)" }} />
            <p className="text-xs font-light leading-relaxed" style={{ color: "#3a5878" }}>
              Your thoughtful companion for smarter property decisions.
            </p>
            <div className="flex gap-4" style={{ color: "#3a5878" }}>
              <Facebook className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              <Twitter className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              <Instagram className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              <Linkedin className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
            </div>
          </div>
          {[
            { title: "Company", links: ["Contact Us", "About Us", "Blog", "FAQs"] },
            { title: "Help", links: ["Help Center", "How dwllo Works", "Security Practices", "Editorial Guidelines"] },
            { title: "Legal", links: ["Privacy Policy", "TX Privacy Policy", "Terms of Service", "Data Preferences"] },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="mb-5 text-xs font-medium uppercase tracking-widest" style={{ color: "#5a7a96" }}>{title}</h4>
              <ul className="space-y-3 text-xs font-light" style={{ color: "#3a5878" }}>
                {links.map((l) => (
                  <li key={l}><a href="#" className="transition-colors hover:text-slate-300">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto max-w-7xl border-t pt-8 text-center text-xs" style={{ borderColor: "#1a3048", color: "#2a4060" }}>
          © 2026 dwllo. All rights reserved.
        </div>
      </footer>
    </div>
  );
}