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
  Menu,
  X,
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

/* ─── FPQ-style Toolbar (matches FinancialProfileQuiz) ─── */
function Toolbar() {
  const [open, setOpen] = useState(false);
  const navLinks = [
    { label: "Properties", to: "/dashboard" },
    { label: "Risk Analysis", to: "/risk-analysis" },
    { label: "Savings Tracker", to: "/savings" },
    { label: "Property Value", to: "/property-evaluation" },
    { label: "Log In", to: "/login" },
    { label: "Get Started", to: "/fpq" },
  ];

  return (
    <>
      {/* Toolbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: 60, display: "flex", alignItems: "center",
        justifyContent: "space-between", padding: "0 1rem",
        background: "rgba(30,60,100,0.55)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
        boxShadow: "0 2px 24px rgba(10,30,70,0.25)",
      }}>
        <Link to="/">
          <img src={dwlloLogo} alt="dwllo" style={{
            height: 105, filter: "brightness(0) invert(1)",
            opacity: 1, cursor: "pointer", objectFit: "contain", marginTop: 8,
          }} />
        </Link>
        <button
          onClick={() => setOpen(true)}
          style={{
            background: "rgba(255,255,255,0.18)",
            border: "1px solid rgba(255,255,255,0.35)",
            borderRadius: 10, color: "white",
            width: 40, height: 40,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", backdropFilter: "blur(8px)",
          }}
          aria-label="Open menu"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>
      </nav>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)",
            zIndex: 150,
          }}
        />
      )}

      {/* Drawer — slides in from right like FPQ */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 260,
        background: "rgba(10,22,35,0.92)", backdropFilter: "blur(24px)",
        zIndex: 200, padding: "2rem 1.5rem",
        display: "flex", flexDirection: "column", gap: "1.5rem",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.32s cubic-bezier(0.22,1,0.36,1)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <img src={dwlloLogo} alt="dwllo" style={{ height: 105, filter: "brightness(0) invert(1)", objectFit: "contain", marginTop: 8 }} />
          <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>
            <X className="h-5 w-5" />
          </button>
        </div>
        {navLinks.map(({ label, to }) => (
          <Link key={label} to={to} onClick={() => setOpen(false)} style={{
            color: "rgba(255,255,255,0.75)", textDecoration: "none",
            fontSize: "0.95rem", fontWeight: 300, letterSpacing: "0.05em",
          }}>
            {label}
          </Link>
        ))}
      </div>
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

  // Track 2 — My Home (Zillow link + manual Zestimate flow)
  const [activeTab, setActiveTab] = useState<"market" | "myHome">("market");
  const [myHomeStep, setMyHomeStep] = useState<"address" | "zestimate" | "result">("address");
  const [myHomeForm, setMyHomeForm] = useState({
    streetNumber: "",
    streetName: "",
    city: "",
    zip: "",
    state: "",
  });
  const [myHomeZestimate, setMyHomeZestimate] = useState("");
  const [myHomeError, setMyHomeError] = useState<string | null>(null);
  const [myHomeChartData, setMyHomeChartData] = useState<{ label: string; value: number; isFuture: boolean }[]>([]);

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

  /* ── Build Zillow/Redfin links from address ── */
  const buildZillowUrl = () => {
    const f = myHomeForm;
    const addr = `${f.streetNumber}-${f.streetName.replace(/\s+/g, "-")}-${f.city}${f.state ? "-" + f.state : ""}${f.zip ? "-" + f.zip : ""}`;
    return `https://www.zillow.com/homes/${encodeURIComponent(addr)}_rb/`;
  };

  const buildRedfinUrl = () => {
    const f = myHomeForm;
    const addr = `${f.streetNumber} ${f.streetName} ${f.city}${f.state ? " " + f.state : ""}${f.zip ? " " + f.zip : ""}`;
    return `https://www.redfin.com/stingray/do/location-autocomplete?location=${encodeURIComponent(addr)}&start=0&count=10&v=2`;
  };

  /* ── Generate chart from manually entered Zestimate ── */
  const generateMyHomeChart = () => {
    const value = parseFloat(myHomeZestimate.replace(/[^0-9.]/g, ""));
    if (!value || isNaN(value) || value < 10000) {
      setMyHomeError("Please enter a valid home value (e.g. 450000 or $450,000).");
      return;
    }
    setMyHomeError(null);

    // Build 24 months of synthetic history + 24 months projection
    // Use a realistic ~3–5% annual appreciation rate with slight variance
    const annualRate = 0.04;
    const monthlyRate = annualRate / 12;
    const now = new Date();

    // 12 months of back-history
    const history: { label: string; value: number; isFuture: boolean }[] = [];
    for (let i = 12; i >= 1; i--) {
      const d = new Date(now);
      d.setMonth(d.getMonth() - i);
      const variance = 1 + (Math.random() * 0.01 - 0.005);
      const historicalValue = value / Math.pow(1 + monthlyRate, i) * variance;
      history.push({
        label: d.toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
        value: Math.round(historicalValue),
        isFuture: false,
      });
    }

    // Current month
    history.push({
      label: now.toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
      value: Math.round(value),
      isFuture: false,
    });

    // 24 months of projection
    const projections: { label: string; value: number; isFuture: boolean }[] = [];
    let lastVal = value;
    for (let i = 1; i <= 24; i++) {
      const d = new Date(now);
      d.setMonth(d.getMonth() + i);
      const variance = 1 + (Math.random() * 0.008 - 0.004);
      lastVal = lastVal * (1 + monthlyRate) * variance;
      projections.push({
        label: d.toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
        value: Math.round(lastVal),
        isFuture: true,
      });
    }

    setMyHomeChartData([...history, ...projections]);
    setMyHomeStep("result");
  };

  /* ── Reset My Home track ── */
  const resetMyHome = () => {
    setMyHomeStep("address");
    setMyHomeForm({ streetNumber: "", streetName: "", city: "", zip: "", state: "" });
    setMyHomeZestimate("");
    setMyHomeError(null);
    setMyHomeChartData([]);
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
      <Toolbar />

      {/* ── Hero / Header ── */}
      <section className="relative pt-32 pb-48 px-4 text-center" style={{ zIndex: 10 }}>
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

          {/* ── Tab Switcher ── */}
          <div
            className="inline-flex rounded-2xl p-1 mb-6 gap-1"
            style={{ background: "rgba(90,143,187,0.10)", border: "1px solid rgba(90,143,187,0.15)" }}
          >
            {[
              { id: "market" as const, label: "Listed Property" },
              { id: "myHome" as const, label: "My Home" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSelectedProperty(null);
                  setEstimateData(null);
                  setError(null);
                  setShowDetailsForm(false);
                  setQuery("");
                  setMyHomeStep("address");
                  setMyHomeForm({ streetNumber: "", streetName: "", city: "", zip: "", state: "" });
                  setMyHomeZestimate("");
                  setMyHomeError(null);
                  setMyHomeChartData([]);
                }}
                className="px-5 py-2 rounded-xl text-xs font-medium tracking-wide transition-all duration-200"
                style={{
                  fontFamily: "'Lexend Deca', sans-serif",
                  background: activeTab === tab.id ? "#1a2e3f" : "transparent",
                  color: activeTab === tab.id ? "white" : "#5a7a96",
                  boxShadow: activeTab === tab.id ? "0 2px 10px rgba(26,46,63,0.2)" : "none",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p
            className="mx-auto mb-10 max-w-md text-sm font-light leading-relaxed"
            style={{ color: "#5a7a96" }}
          >
            {activeTab === "market"
              ? "Search any actively listed property to see AI-generated value estimates and projected trends for up to two years."
              : "Own a home? Enter your address and property details — we'll generate an AI-powered estimate and show how your home's value could grow over the next two years."}
          </p>

          {/* ── Track 1: Listed Property Search Bar ── */}
          {activeTab === "market" && (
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
          )}

          {/* ── Track 2: My Home — Address Step ── */}
          {activeTab === "myHome" && myHomeStep === "address" && (
            <motion.div
              className="mx-auto"
              style={{ maxWidth: 580 }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div
                className="rounded-2xl p-6"
                style={{
                  background: "rgba(255,255,255,0.88)",
                  backdropFilter: "blur(16px)",
                  border: "1.5px solid rgba(90,143,187,0.18)",
                  boxShadow: "0 8px 32px rgba(90,143,187,0.12)",
                }}
              >
                <p className="text-xs mb-4" style={{ color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>
                  Enter your home address to get started
                </p>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>Street Number <span style={{ color: "#dc2626" }}>*</span></label>
                    <input type="text" value={myHomeForm.streetNumber} onChange={e => setMyHomeForm(f => ({ ...f, streetNumber: e.target.value }))} placeholder="e.g. 713" className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ background: "rgba(90,143,187,0.06)", border: "1px solid rgba(90,143,187,0.18)", color: "#1a2e3f", fontFamily: "'Lexend Deca', sans-serif" }} />
                  </div>
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>Street Name <span style={{ color: "#dc2626" }}>*</span></label>
                    <input type="text" value={myHomeForm.streetName} onChange={e => setMyHomeForm(f => ({ ...f, streetName: e.target.value }))} placeholder="e.g. Renault Way" className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ background: "rgba(90,143,187,0.06)", border: "1px solid rgba(90,143,187,0.18)", color: "#1a2e3f", fontFamily: "'Lexend Deca', sans-serif" }} />
                  </div>
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>City <span style={{ color: "#dc2626" }}>*</span></label>
                    <input type="text" value={myHomeForm.city} onChange={e => setMyHomeForm(f => ({ ...f, city: e.target.value }))} placeholder="e.g. McKinney" className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ background: "rgba(90,143,187,0.06)", border: "1px solid rgba(90,143,187,0.18)", color: "#1a2e3f", fontFamily: "'Lexend Deca', sans-serif" }} />
                  </div>
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>State</label>
                    <input type="text" value={myHomeForm.state} onChange={e => setMyHomeForm(f => ({ ...f, state: e.target.value }))} placeholder="e.g. TX" className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ background: "rgba(90,143,187,0.06)", border: "1px solid rgba(90,143,187,0.18)", color: "#1a2e3f", fontFamily: "'Lexend Deca', sans-serif" }} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs mb-1.5" style={{ color: "#5a7a96", fontFamily: "'Lexend Deca', sans-serif" }}>ZIP Code</label>
                    <input type="text" value={myHomeForm.zip} onChange={e => setMyHomeForm(f => ({ ...f, zip: e.target.value }))} placeholder="e.g. 75071" className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ background: "rgba(90,143,187,0.06)", border: "1px solid rgba(90,143,187,0.18)", color: "#1a2e3f", fontFamily: "'Lexend Deca', sans-serif" }} />
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (!myHomeForm.streetNumber || !myHomeForm.streetName || !myHomeForm.city) {
                      setMyHomeError("Please enter a street number, street name, and city.");
                      return;
                    }
                    setMyHomeError(null);
                    setMyHomeStep("zestimate");
                  }}
                  className="w-full rounded-2xl py-3 text-sm font-medium tracking-wide transition-all hover:brightness-110 hover:-translate-y-0.5"
                  style={{ background: "#1a2e3f", color: "white", fontFamily: "'Lexend Deca', sans-serif", boxShadow: "0 6px 20px rgba(26,46,63,0.2)" }}
                >
                  Next — Get My Zestimate
                </button>
                {myHomeError && (
                  <p className="text-xs text-center mt-3" style={{ color: "#dc2626" }}>{myHomeError}</p>
                )}
              </div>
            </motion.div>
          )}

        </motion.div>
      </section>

      {/* ── Main Content ── */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-4xl">


          {/* ── Track 2: Zestimate Step ── */}
          {activeTab === "myHome" && myHomeStep === "zestimate" && (
            <motion.div
              key="zestimate-step"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl p-7 mb-6"
              style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(18px)", border: "1px solid rgba(90,143,187,0.15)", boxShadow: "0 8px 32px rgba(90,143,187,0.10)" }}
            >
              <div className="flex items-center gap-3 mb-1">
                <MapPin className="h-4 w-4" style={{ color: "#5a8fbb" }} />
                <h2 className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                  {myHomeForm.streetNumber} {myHomeForm.streetName}, {myHomeForm.city}
                </h2>
              </div>

              {/* Step 1 — Open Zillow */}
              <div className="rounded-2xl p-5 mb-5 mt-5" style={{ background: "rgba(90,143,187,0.06)", border: "1px solid rgba(90,143,187,0.15)" }}>
                <p className="text-sm font-light mb-1" style={{ color: "#1a2e3f", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>
                  Step 1 — Look up your home value
                </p>
                <p className="text-xs mb-4" style={{ color: "#7a9ab8" }}>
                  Open Zillow or Redfin to find your current Zestimate, then come back here and enter it below.
                </p>
                <div className="flex gap-3">
                  <a
                    href={buildZillowUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-all hover:brightness-105"
                    style={{ background: "#006AFF", color: "white", fontFamily: "'Lexend Deca', sans-serif", textDecoration: "none" }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    Open on Zillow
                  </a>
                  <a
                    href={`https://www.redfin.com/search#location=${encodeURIComponent(myHomeForm.streetNumber + " " + myHomeForm.streetName + " " + myHomeForm.city + (myHomeForm.state ? " " + myHomeForm.state : "") + (myHomeForm.zip ? " " + myHomeForm.zip : ""))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-all hover:brightness-105"
                    style={{ background: "#CC0000", color: "white", fontFamily: "'Lexend Deca', sans-serif", textDecoration: "none" }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    Open on Redfin
                  </a>
                </div>
              </div>

              {/* Step 2 — Enter value */}
              <div>
                <p className="text-sm font-light mb-3" style={{ color: "#1a2e3f", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>
                  Step 2 — Enter your current home value
                </p>
                <input
                  type="text"
                  value={myHomeZestimate}
                  onChange={e => setMyHomeZestimate(e.target.value)}
                  placeholder="e.g. 753400"
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-4"
                  style={{ background: "rgba(90,143,187,0.06)", border: "1px solid rgba(90,143,187,0.18)", color: "#1a2e3f", fontFamily: "'Lexend Deca', sans-serif" }}
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => { setMyHomeStep("address"); setMyHomeError(null); }}
                    className="rounded-2xl py-3 px-6 text-sm font-medium transition-all hover:brightness-110"
                    style={{ background: "rgba(90,143,187,0.10)", color: "#3a6490", fontFamily: "'Lexend Deca', sans-serif" }}
                  >
                    ← Back
                  </button>
                  <button
                    onClick={generateMyHomeChart}
                    className="flex-1 rounded-2xl py-3 text-sm font-medium tracking-wide transition-all hover:brightness-110 hover:-translate-y-0.5"
                    style={{ background: "#1a2e3f", color: "white", fontFamily: "'Lexend Deca', sans-serif", boxShadow: "0 6px 20px rgba(26,46,63,0.2)" }}
                  >
                    Generate Value Projection
                  </button>
                </div>
                {myHomeError && (
                  <p className="text-xs text-center mt-3" style={{ color: "#dc2626" }}>{myHomeError}</p>
                )}
              </div>
            </motion.div>
          )}

          {/* ── Track 2: Result ── */}
          <AnimatePresence>
            {activeTab === "myHome" && myHomeStep === "result" && myHomeChartData.length > 0 && (
              <motion.div
                key="my-home-result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.5 }}
              >
                {/* Property Header */}
                <div className="rounded-3xl p-7 mb-6 flex flex-col sm:flex-row sm:items-center gap-5" style={{ background: "rgba(255,255,255,0.82)", backdropFilter: "blur(18px)", border: "1px solid rgba(90,143,187,0.15)", boxShadow: "0 8px 32px rgba(90,143,187,0.10)" }}>
                  <div className="flex-shrink-0 flex items-center justify-center rounded-2xl" style={{ width: 56, height: 56, background: "linear-gradient(135deg, #5a8fbb, #3a6490)" }}>
                    <Home className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                      {myHomeForm.streetNumber} {myHomeForm.streetName}, {myHomeForm.city}
                    </h2>
                    <p className="text-xs mt-1" style={{ color: "#7a9ab8" }}>Based on Zestimate of {formatPrice(parseFloat(myHomeZestimate.replace(/[^0-9.]/g, "")))}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs mb-1" style={{ color: "#7a9ab8" }}>Current Value</p>
                    <p className="text-2xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                      {formatPrice(parseFloat(myHomeZestimate.replace(/[^0-9.]/g, "")))}
                    </p>
                  </div>
                </div>

                {/* Chart */}
                {(() => {
                  const sliced = (() => {
                    const total = myHomeChartData.length;
                    return myHomeChartData.slice(Math.max(0, total - activeRange.months));
                  })();
                  const currentVal = parseFloat(myHomeZestimate.replace(/[^0-9.]/g, ""));
                  const projectedVals = myHomeChartData.filter(d => d.isFuture).map(d => d.value);
                  const highEst = projectedVals.length ? Math.max(...projectedVals) : currentVal * 1.08;
                  const lowEst = projectedVals.length ? Math.min(...projectedVals) : currentVal * 0.96;
                  return (
                    <div className="rounded-3xl p-7" style={{ background: "rgba(255,255,255,0.82)", backdropFilter: "blur(18px)", border: "1px solid rgba(90,143,187,0.15)", boxShadow: "0 8px 32px rgba(90,143,187,0.10)" }}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Calendar className="h-4 w-4" style={{ color: "#5a8fbb" }} />
                            <h3 className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>Your Home's Value Over Time</h3>
                          </div>
                          <div className="flex items-center gap-3">
                            <p className="text-xs" style={{ color: "#7a9ab8" }}>Based on your Zestimate + projected appreciation</p>
                            {sliced.length > 1 && <TrendBadge data={sliced} />}
                          </div>
                        </div>
                        <div className="flex items-center rounded-xl p-1 gap-1" style={{ background: "rgba(90,143,187,0.08)" }}>
                          {TIME_RANGES.map((range) => (
                            <button key={range.label} onClick={() => setActiveRange(range)} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200" style={{ fontFamily: "'Lexend Deca', sans-serif", background: activeRange.label === range.label ? "#1a2e3f" : "transparent", color: activeRange.label === range.label ? "white" : "#5a7a96", boxShadow: activeRange.label === range.label ? "0 2px 8px rgba(26,46,63,0.18)" : "none" }}>
                              {range.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <BarChart key={`myhome-${activeRange.label}`} data={sliced} currentEstimate={currentVal} estimateHigh={highEst} estimateLow={lowEst} />
                    </div>
                  );
                })()}

                {/* Stats */}
                {(() => {
                  const currentVal = parseFloat(myHomeZestimate.replace(/[^0-9.]/g, ""));
                  const projectedVals = myHomeChartData.filter(d => d.isFuture).map(d => d.value);
                  const highEst = projectedVals.length ? Math.max(...projectedVals) : currentVal * 1.08;
                  const lowEst = projectedVals.length ? Math.min(...projectedVals) : currentVal * 0.96;
                  return (
                    <div className="grid grid-cols-3 gap-4 mt-4">
                      {[
                        { icon: <TrendingUp className="h-4 w-4" />, label: "Projected High", value: formatPrice(highEst), color: "#16a34a", bg: "rgba(34,197,94,0.07)" },
                        { icon: <Minus className="h-4 w-4" />, label: "Current Value", value: formatPrice(currentVal), color: "#3a6490", bg: "rgba(90,143,187,0.07)" },
                        { icon: <TrendingDown className="h-4 w-4" />, label: "Projected Low", value: formatPrice(lowEst), color: "#d97706", bg: "rgba(217,119,6,0.07)" },
                      ].map((s) => (
                        <div key={s.label} className="rounded-2xl p-4 text-center" style={{ background: s.bg, border: `1px solid ${s.bg.replace("0.07", "0.2")}` }}>
                          <div className="flex justify-center mb-1" style={{ color: s.color }}>{s.icon}</div>
                          <p className="text-xs mb-1" style={{ color: "#7a9ab8", fontFamily: "'Lexend Deca', sans-serif" }}>{s.label}</p>
                          <p className="text-sm font-medium" style={{ color: s.color, fontFamily: "'Cormorant Garamond', serif" }}>{s.value}</p>
                        </div>
                      ))}
                    </div>
                  );
                })()}

                <div className="flex justify-center mt-6">
                  <button onClick={resetMyHome} className="text-xs px-5 py-2.5 rounded-xl transition-all hover:brightness-110" style={{ background: "rgba(90,143,187,0.10)", color: "#3a6490", fontFamily: "'Lexend Deca', sans-serif" }}>
                    Estimate Another Home
                  </button>
                </div>
                <p className="text-center text-xs mt-6 font-light" style={{ color: "#aac0d8" }}>
                  Projections use a ~4% annual appreciation rate and are for informational purposes only. Based on your self-reported Zestimate from Zillow or Redfin.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

                    {/* ── Property Details Form (Track 1) ── */}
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