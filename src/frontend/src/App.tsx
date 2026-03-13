import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  Award,
  BookOpen,
  Car,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cog,
  Factory,
  Flame,
  FlaskConical,
  Gauge,
  Hammer,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Pill,
  Shield,
  Thermometer,
  TrendingDown,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ---- Types ----
interface ContactForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

interface HeatPumpSpecs {
  compressor: string;
  powerSupply: string;
  noiseLevel: string;
  weightRange: string;
  dimensions: string;
  refrigerantCharge: string;
  warranty: string;
}

interface ProductSpec {
  model: string;
  displayName: string;
  refrigerant: string;
  maxTemp: number;
  minTemp: number;
  cop: number;
  minKW: number;
  maxKW: number;
  applications: string[];
  tag: string;
  image: string;
  specs: HeatPumpSpecs;
}

// ---- Data ----
const PRODUCTS: ProductSpec[] = [
  {
    model: "90°C Industrial Grade Heat Pump",
    image: "/assets/generated/heatpump-90c.dim_800x500.jpg",
    displayName: "90°C Industrial Grade Heat Pump",
    refrigerant: "R134a",
    maxTemp: 90,
    minTemp: 60,
    cop: 4.2,
    minKW: 10,
    maxKW: 500,
    applications: ["Food Processing", "Dairy", "Textiles"],
    tag: "High Efficiency",
    specs: {
      compressor: "Scroll",
      powerSupply: "3-Phase, 415V",
      noiseLevel: "≤75 dB(A)",
      weightRange: "800–2,400 kg",
      dimensions: "Custom Skid",
      refrigerantCharge: "R134a",
      warranty: "5 Years",
    },
  },
  {
    model: "110°C Industrial Grade Heat Pump",
    image: "/assets/generated/heatpump-110c.dim_800x500.jpg",
    displayName: "110°C Industrial Grade Heat Pump",
    refrigerant: "R245fa",
    maxTemp: 110,
    minTemp: 70,
    cop: 3.8,
    minKW: 50,
    maxKW: 1500,
    applications: ["Chemical", "Paper & Pulp", "Pharma"],
    tag: "Most Popular",
    specs: {
      compressor: "Screw",
      powerSupply: "3-Phase, 415V",
      noiseLevel: "≤78 dB(A)",
      weightRange: "2,000–8,000 kg",
      dimensions: "Custom Skid",
      refrigerantCharge: "R245fa",
      warranty: "5 Years",
    },
  },
  {
    model: "130°C Industrial Grade Heat Pump",
    image: "/assets/generated/heatpump-130c.dim_800x500.jpg",
    displayName: "130°C Industrial Grade Heat Pump",
    refrigerant: "R1234ze",
    maxTemp: 130,
    minTemp: 80,
    cop: 3.5,
    minKW: 100,
    maxKW: 2000,
    applications: ["Rubber", "Plastics", "Automotive"],
    tag: "Low GWP",
    specs: {
      compressor: "Screw",
      powerSupply: "3-Phase, 415V",
      noiseLevel: "≤80 dB(A)",
      weightRange: "3,500–12,000 kg",
      dimensions: "Custom Skid",
      refrigerantCharge: "R1234ze",
      warranty: "5 Years",
    },
  },
  {
    model: "150°C Industrial Grade Heat Pump",
    image: "/assets/generated/heatpump-150c.dim_800x500.jpg",
    displayName: "150°C Industrial Grade Heat Pump",
    refrigerant: "R717",
    maxTemp: 150,
    minTemp: 90,
    cop: 3.2,
    minKW: 200,
    maxKW: 3000,
    applications: ["Metal Finishing", "Ceramics", "Textiles"],
    tag: "Natural · Ammonia",
    specs: {
      compressor: "Screw",
      powerSupply: "3-Phase, 415V",
      noiseLevel: "≤82 dB(A)",
      weightRange: "5,000–18,000 kg",
      dimensions: "Custom Skid",
      refrigerantCharge: "R717 (Ammonia)",
      warranty: "5 Years",
    },
  },
  {
    model: "180°C Industrial Grade Heat Pump",
    image: "/assets/generated/heatpump-180c.dim_800x500.jpg",
    displayName: "180°C Industrial Grade Heat Pump",
    refrigerant: "R1233ZD",
    maxTemp: 180,
    minTemp: 100,
    cop: 3.0,
    minKW: 500,
    maxKW: 5000,
    applications: ["Heavy Industry", "Sterilization", "Distillation"],
    tag: "Extreme Temp",
    specs: {
      compressor: "Twin-Screw",
      powerSupply: "3-Phase, 415V / 11kV",
      noiseLevel: "≤85 dB(A)",
      weightRange: "10,000–35,000 kg",
      dimensions: "Custom Skid",
      refrigerantCharge: "R1233ZD",
      warranty: "5 Years",
    },
  },
];

const STATS = [
  { value: 60, unit: "%", label: "Energy Savings", icon: Zap },
  { value: 40, unit: "+", label: "Installations", icon: Factory },
  { value: 180, unit: "°C", label: "Max Temperature", icon: Thermometer },
  { value: 5, unit: "yr", label: "Warranty", icon: Shield },
];

const INDUSTRIES = [
  {
    icon: Factory,
    industry: "Food & Dairy",
    solution:
      "Pasteurization, CIP cleaning, hot water at 70–90°C with zero combustion risk.",
    color: "text-amber-600",
    bg: "bg-amber-50 border-amber-200",
    iconBg: "bg-amber-100",
  },
  {
    icon: Pill,
    industry: "Pharmaceuticals",
    solution:
      "Clean steam, sterilization, WFI heating at 110–130°C with GMP compliance.",
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-200",
    iconBg: "bg-blue-100",
  },
  {
    icon: Layers,
    industry: "Textiles",
    solution:
      "Drying, dyeing, and finishing processes at 90–150°C, replacing steam boilers.",
    color: "text-purple-600",
    bg: "bg-purple-50 border-purple-200",
    iconBg: "bg-purple-100",
  },
  {
    icon: FlaskConical,
    industry: "Chemicals",
    solution:
      "Reactor heating, distillation support, and solvent recovery at 110–130°C.",
    color: "text-green-600",
    bg: "bg-green-50 border-green-200",
    iconBg: "bg-green-100",
  },
  {
    icon: Car,
    industry: "Automotive",
    solution:
      "Paint shop curing, component washing, and surface treatment at 80–130°C.",
    color: "text-slate-600",
    bg: "bg-slate-50 border-slate-200",
    iconBg: "bg-slate-100",
  },
  {
    icon: BookOpen,
    industry: "Paper & Pulp",
    solution:
      "Drying sections, press felts, and condensate recovery at 100–130°C.",
    color: "text-teal-600",
    bg: "bg-teal-50 border-teal-200",
    iconBg: "bg-teal-100",
  },
  {
    icon: Cog,
    industry: "Rubber & Plastics",
    solution: "Vulcanization, moulding, and extrusion heating at 90–130°C.",
    color: "text-orange-600",
    bg: "bg-orange-50 border-orange-200",
    iconBg: "bg-orange-100",
  },
  {
    icon: Hammer,
    industry: "Metal Finishing",
    solution:
      "Electroplating baths, phosphating, and surface pre-treatment at 60–150°C.",
    color: "text-rose-600",
    bg: "bg-rose-50 border-rose-200",
    iconBg: "bg-rose-100",
  },
];

// ---- Animated Counter ----
function AnimatedCounter({ value, unit }: { value: number; unit: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="tabular-nums">
      {count}
      {unit}
    </div>
  );
}

// ---- Product Card with Specs ----
function ProductCard({
  product,
  index,
  onContact,
}: { product: ProductSpec; index: number; onContact: () => void }) {
  const [showSpecs, setShowSpecs] = useState(false);

  const specRows = [
    { label: "Power Supply", value: product.specs.powerSupply },
    { label: "Noise Level", value: product.specs.noiseLevel },
    { label: "Weight Range", value: product.specs.weightRange },
    { label: "Warranty", value: product.specs.warranty },
  ];

  return (
    <motion.div
      key={product.model}
      data-ocid={`products.item.${index + 1}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-background border border-border rounded-2xl overflow-hidden group cursor-default hover:border-primary/30 transition-colors flex flex-col"
    >
      {/* Product Photo */}
      <div className="relative h-52 w-full overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.displayName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        <Badge className="absolute top-3 right-3 bg-primary/90 text-primary-foreground border-0 text-xs font-semibold shadow">
          {product.tag}
        </Badge>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="font-display text-2xl font-700 text-foreground">
              {product.model}
            </div>
            <div className="text-primary/70 text-sm font-medium mt-0.5">
              {product.displayName}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-5 mt-3">
          <div className="bg-card rounded-xl p-3.5 border border-border col-span-2">
            <div className="text-xs text-muted-foreground mb-1">Temp Range</div>
            <div className="font-display text-lg font-700 text-primary">
              {product.minTemp}–{product.maxTemp}°C
            </div>
          </div>
          <div className="bg-card rounded-xl p-3.5 border border-border col-span-2">
            <div className="text-xs text-muted-foreground mb-1">
              Capacity Range
            </div>
            <div className="font-display text-lg font-700 text-foreground">
              {product.minKW.toLocaleString()}–{product.maxKW.toLocaleString()}{" "}
              kW
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-xs text-muted-foreground mb-2 uppercase tracking-wide">
            Applications
          </div>
          <div className="flex flex-wrap gap-1.5">
            {product.applications.map((app) => (
              <span
                key={app}
                className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border"
              >
                {app}
              </span>
            ))}
          </div>
        </div>

        {/* Specs toggle */}
        <button
          type="button"
          data-ocid={`products.specs.toggle.${index + 1}`}
          onClick={() => setShowSpecs(!showSpecs)}
          className="flex items-center justify-between w-full text-xs font-semibold text-primary/70 hover:text-primary transition-colors py-2 border-t border-border mt-auto mb-2"
        >
          <span>{showSpecs ? "Hide Specs" : "View Full Specs"}</span>
          {showSpecs ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        <AnimatePresence>
          {showSpecs && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden mb-3"
            >
              <table className="w-full text-xs">
                <tbody>
                  {specRows.map((row, ri) => (
                    <tr
                      key={row.label}
                      className={
                        ri % 2 === 0 ? "bg-secondary/40" : "bg-background"
                      }
                    >
                      <td className="py-1.5 px-2 text-muted-foreground font-medium rounded-l">
                        {row.label}
                      </td>
                      <td className="py-1.5 px-2 text-foreground font-semibold text-right rounded-r">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          data-ocid={`products.inquiry.button.${index + 1}`}
          variant="outline"
          size="sm"
          onClick={onContact}
          className="w-full border-primary/25 text-primary hover:bg-primary/10 hover:border-primary/50 transition-all mt-auto"
        >
          Request Quote
        </Button>
      </div>
      {/* end p-6 */}
    </motion.div>
  );
}

// ---- Comparison Calculator ----
function ComparisonCalculator() {
  const [requiredKw, setRequiredKw] = useState(500);

  const COP = 2.5;
  const ELEC_COST = 10;
  const DIESEL_COST = 90;
  const DIESEL_CAL = 10;
  const DIESEL_EFF = 0.85;
  const CO2_DIESEL = 2.7;
  const CO2_ELEC = 0.82;
  const HOURS_PER_YEAR = 8000;

  const dieselLitersPerHour = requiredKw / (DIESEL_CAL * DIESEL_EFF);
  const dieselHourlyCost = dieselLitersPerHour * DIESEL_COST;
  const hpHourlyCost = (requiredKw / COP) * ELEC_COST;
  const dieselAnnualCost = dieselHourlyCost * HOURS_PER_YEAR;
  const hpAnnualCost = hpHourlyCost * HOURS_PER_YEAR;
  const annualSavings = dieselAnnualCost - hpAnnualCost;
  const savingsPct = ((annualSavings / dieselAnnualCost) * 100).toFixed(0);
  const costRatio = (dieselAnnualCost / hpAnnualCost).toFixed(1);
  const dieselAnnualCO2 = dieselLitersPerHour * CO2_DIESEL * HOURS_PER_YEAR;
  const hpAnnualCO2 = (requiredKw / COP) * CO2_ELEC * HOURS_PER_YEAR;
  const co2Savings = dieselAnnualCO2 - hpAnnualCO2;

  const fmt = (n: number) =>
    n >= 1e7
      ? `₹${(n / 1e7).toFixed(2)} Cr`
      : n >= 1e5
        ? `₹${(n / 1e5).toFixed(1)} L`
        : `₹${Math.round(n).toLocaleString("en-IN")}`;

  const hpBarPct = Math.round((hpAnnualCost / dieselAnnualCost) * 100);

  return (
    <div className="space-y-10">
      {/* Slider */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <label
            htmlFor="kw-slider"
            className="text-xs font-bold text-slate-500 uppercase tracking-widest"
          >
            Required Thermal Output
          </label>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-display font-black text-slate-800">
              {requiredKw.toLocaleString("en-IN")}
            </span>
            <span className="text-sm font-semibold text-slate-500">kW</span>
          </div>
        </div>
        <div className="relative">
          <input
            data-ocid="comparison.slider.input"
            id="kw-slider"
            type="range"
            min={50}
            max={5000}
            step={50}
            value={requiredKw}
            onChange={(e) => setRequiredKw(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, oklch(0.55 0.15 185) ${(requiredKw / 5000) * 100}%, #e2e8f0 ${(requiredKw / 5000) * 100}%)`,
            }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-slate-400 font-medium">
          <span>50 kW</span>
          <span>5,000 kW</span>
        </div>
      </div>

      {/* Horizontal Bar Chart */}
      <div className="rounded-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-800 px-6 py-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Annual Operating Cost Comparison
          </div>
        </div>
        <div className="p-6 space-y-5 bg-white">
          {/* Diesel Bar */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                <span className="text-sm font-semibold text-slate-700">
                  Diesel Boiler
                </span>
              </div>
              <span className="text-sm font-bold text-orange-700">
                {fmt(dieselAnnualCost)}/yr
              </span>
            </div>
            <div className="h-10 w-full bg-slate-100 rounded-lg overflow-hidden">
              <motion.div
                className="h-full rounded-lg flex items-center justify-end pr-3"
                style={{
                  background: "linear-gradient(90deg, #c2410c, #f97316)",
                }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                key={`diesel-${requiredKw}`}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <span className="text-white text-xs font-bold">
                  {fmt(dieselAnnualCost)}
                </span>
              </motion.div>
            </div>
          </div>

          {/* Heat Pump Bar */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                <span className="text-sm font-semibold text-slate-700">
                  120°C Heat Pump
                </span>
              </div>
              <span className="text-sm font-bold text-teal-700">
                {fmt(hpAnnualCost)}/yr
              </span>
            </div>
            <div className="h-10 w-full bg-slate-100 rounded-lg overflow-hidden">
              <motion.div
                className="h-full rounded-lg flex items-center justify-end pr-3"
                style={{
                  background: "linear-gradient(90deg, #0f766e, #14b8a6)",
                  minWidth: "60px",
                }}
                initial={{ width: "0%" }}
                animate={{ width: `${Math.max(hpBarPct, 8)}%` }}
                key={`hp-${requiredKw}`}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <span className="text-white text-xs font-bold">
                  {fmt(hpAnnualCost)}
                </span>
              </motion.div>
            </div>
          </div>

          {/* Cost Ratio Banner */}
          <div className="mt-2 flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <TrendingDown className="w-4 h-4 text-amber-700" />
            </div>
            <p className="text-sm font-semibold text-amber-800">
              Diesel costs{" "}
              <span className="text-orange-600 font-black text-base">
                {costRatio}×
              </span>{" "}
              more per year than the heat pump
            </p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-teal-600 text-white p-6 text-center shadow-lg">
          <div className="text-xs font-bold uppercase tracking-widest text-teal-200 mb-2">
            Annual Savings
          </div>
          <div className="text-4xl font-display font-black mb-1">
            {fmt(annualSavings)}
          </div>
          <div className="text-teal-200 text-sm font-semibold">
            {savingsPct}% cheaper than diesel
          </div>
        </div>
        <div className="rounded-2xl bg-emerald-600 text-white p-6 text-center shadow-lg">
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-200 mb-2">
            CO₂ Avoided
          </div>
          <div className="text-4xl font-display font-black mb-1">
            {(co2Savings / 1000).toFixed(1)} t
          </div>
          <div className="text-emerald-200 text-sm font-semibold">
            tonnes per year
          </div>
        </div>
        <div className="rounded-2xl bg-slate-800 text-white p-6 text-center shadow-lg">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
            Cost Ratio
          </div>
          <div className="text-4xl font-display font-black mb-1">
            {costRatio}×
          </div>
          <div className="text-slate-400 text-sm font-semibold">
            diesel vs heat pump
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- Main App ----
export default function App() {
  const { actor } = useActor();

  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [calcTemp, setCalcTemp] = useState(120);
  const [calcKW, setCalcKW] = useState(300);
  const [calcSearched, setCalcSearched] = useState(false);

  const handleScroll = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Service temporarily unavailable. Please try again.");
      return;
    }
    setSubmitting(true);
    try {
      const id = `inq-${Date.now()}`;
      const date = new Date().toISOString();
      await actor.submitInquiry(
        id,
        form.name,
        form.email,
        form.phone,
        form.company,
        form.message,
        date,
      );
      setSubmitted(true);
      toast.success("Inquiry submitted! We'll contact you within 24 hours.");
    } catch {
      toast.error("Failed to submit. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const matchedProducts = calcSearched
    ? PRODUCTS.filter(
        (p) =>
          p.maxTemp >= calcTemp &&
          p.minTemp <= calcTemp &&
          p.maxKW >= calcKW &&
          p.minKW <= calcKW,
      )
    : [];

  const navLinks = [
    { id: "about", label: "About" },
    { id: "industries", label: "Industries" },
    { id: "products", label: "Products" },
    { id: "calculator", label: "Calculator" },
    { id: "stats", label: "Impact" },
    { id: "comparison", label: "Comparison" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster />

      {/* ---- NAVBAR ---- */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-xl border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => handleScroll("hero")}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center glow-amber-sm transition-all group-hover:scale-105">
              <Thermometer className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-800 text-lg tracking-tight text-foreground">
              APOSTLES
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={`nav.${link.id}.link`}
                onClick={() => handleScroll(link.id)}
                className="px-3 py-1.5 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium rounded-md hover:bg-secondary"
              >
                {link.label}
              </button>
            ))}
            <Button
              data-ocid="nav.audit.primary_button"
              size="sm"
              onClick={() => handleScroll("contact")}
              className="ml-3 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
            >
              Free Audit
            </Button>
          </div>

          <button
            type="button"
            data-ocid="nav.menu.toggle"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div
              className="w-5 h-0.5 bg-current mb-1.5 transition-all"
              style={{
                transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none",
              }}
            />
            <div
              className="w-5 h-0.5 bg-current mb-1.5 transition-all"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <div
              className="w-5 h-0.5 bg-current transition-all"
              style={{
                transform: menuOpen
                  ? "rotate(-45deg) translateY(-8px)"
                  : "none",
              }}
            />
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-card border-b border-border overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    data-ocid={`nav.mobile.${link.id}.link`}
                    onClick={() => handleScroll(link.id)}
                    className="text-left px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  data-ocid="nav.mobile.audit.primary_button"
                  onClick={() => handleScroll("contact")}
                  className="bg-primary text-primary-foreground w-full mt-2"
                >
                  Get Free Audit
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ---- HERO ---- */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-industrial-premium.dim_1920x1080.jpg')",
          }}
        />
        {/* Lighter gradient — lets image breathe on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/88 via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-2.5 bg-white/15 text-white border border-white/30 rounded-full px-5 py-2 text-xs font-semibold tracking-widest uppercase backdrop-blur-md shadow-[0_0_20px_oklch(0.72_0.18_52/0.18)]">
                <Thermometer className="w-3.5 h-3.5" />
                Industrial Heat Pumps · Jaipur, India
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-6xl sm:text-7xl lg:text-8xl font-extralight leading-[1.05] tracking-wide mb-4 text-white"
            >
              Heat More.
              <br />
              <span className="text-white/90 font-light">Spend Less.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-white/85 font-light text-lg sm:text-xl leading-relaxed mb-8 max-w-xl"
            >
              Industrial-grade heat pumps from 90°C to 180°C — engineered for
              Indian industry.
            </motion.p>

            {/* Stat chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-2.5 mb-10"
            >
              {[
                { icon: TrendingDown, label: "Up to 60% Savings" },
                { icon: Thermometer, label: "90°C–180°C Range" },
                { icon: Zap, label: "COP up to 4.2" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md text-white border border-white/30 rounded-full px-4 py-2 text-sm font-medium shadow-[0_2px_12px_rgba(0,0,0,0.15)]"
                >
                  <Icon className="w-3.5 h-3.5 text-primary" />
                  {label}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                data-ocid="hero.audit.primary_button"
                size="lg"
                onClick={() => handleScroll("contact")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-14 font-semibold shadow-[0_4px_24px_oklch(0.72_0.18_52/0.35)] transition-all hover:scale-[1.02]"
              >
                Get Free Energy Audit
              </Button>
              <Button
                data-ocid="hero.calculator.secondary_button"
                size="lg"
                variant="outline"
                onClick={() => handleScroll("calculator")}
                className="text-base px-8 h-14 border-border bg-background/50 backdrop-blur-sm hover:bg-secondary"
              >
                Find Your Machine
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <motion.button
          type="button"
          onClick={() => handleScroll("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-muted-foreground hover:text-primary transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 2.2,
            ease: "easeInOut",
          }}
          aria-label="Scroll down"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </section>

      {/* ---- ABOUT ---- */}
      <section id="about" className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Badge className="mb-5 bg-primary/10 text-primary border-primary/20">
                About APOSTLES
              </Badge>
              <h2 className="font-display text-4xl sm:text-5xl font-700 leading-tight mb-6">
                India's Premier Industrial
                <br />
                <span className="text-primary">Heat Pump Company</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-5">
                Founded by{" "}
                <strong className="text-foreground font-semibold">
                  Aniruddh Bansal
                </strong>
                , APOSTLES is a Jaipur-based engineering firm specializing in
                industrial heat pump solutions that dramatically reduce energy
                consumption across manufacturing sectors.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We engineer, manufacture, and commission high-performance heat
                pump systems operating at 90°C to 180°C — delivering a clean,
                electric alternative to steam boilers and gas-fired heaters with
                dramatically lower operating costs.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: MapPin, text: "Jaipur, Rajasthan" },
                  { icon: Award, text: "ISO 9001 Certified" },
                  { icon: Gauge, text: "90°C – 180°C Range" },
                  { icon: Factory, text: "Pan-India Service" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-3 text-sm text-muted-foreground p-3 rounded-lg bg-secondary/50 border border-border"
                  >
                    <div className="w-7 h-7 rounded-md bg-primary/15 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-primary" />
                    </div>
                    {text}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="bg-card border border-border rounded-2xl p-8 glow-amber-sm">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      num: "60%",
                      desc: "Average energy savings vs. conventional heating",
                    },
                    {
                      num: "180°C",
                      desc: "Maximum output temperature achieved",
                    },
                    {
                      num: "40+",
                      desc: "Successful installations across India",
                    },
                    { num: "5yr", desc: "Comprehensive product warranty" },
                  ].map(({ num, desc }) => (
                    <div
                      key={num}
                      className="p-5 bg-background rounded-xl border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="font-display text-3xl font-800 text-primary mb-1.5">
                        {num}
                      </div>
                      <div className="text-sm text-muted-foreground leading-snug">
                        {desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---- INDUSTRIES ---- */}
      <section id="industries" className="py-28 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Industries We Serve
            </Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-700 mb-4">
              Powering India's Most Demanding Industries
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our heat pumps are engineered for exact process requirements
              across key industrial sectors.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES.map((item, i) => (
              <motion.div
                key={item.industry}
                data-ocid={`industries.item.${i + 1}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                whileHover={{ y: -5, transition: { duration: 0.18 } }}
                className={`${item.bg} border rounded-2xl p-5 cursor-default transition-shadow hover:shadow-md`}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center mb-3`}
                >
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div
                  className={`font-display text-base font-700 ${item.color} mb-2`}
                >
                  {item.industry}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.solution}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- PRODUCTS ---- */}
      <section id="products" className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Product Catalog
            </Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-700 mb-4">
              Heat Pumps for Every Industrial Need
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our range covers the full industrial temperature spectrum from
              90°C to 180°C with best-in-class COP values.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCTS.map((product, i) => (
              <ProductCard
                key={product.model}
                product={product}
                index={i}
                onContact={() => handleScroll("contact")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---- CALCULATOR ---- */}
      <section
        id="calculator"
        className="py-28 bg-card relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.74_0.19_52_/_0.04),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.55_0.15_200_/_0.04),transparent_60%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Machine Selector
            </Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-700 mb-4">
              Find the Right Heat Pump
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Enter your process requirements and we'll instantly match the
              correct industrial heat pump for your application.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-background border border-border rounded-3xl p-8 sm:p-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-primary" />
                      Required Output Temperature
                    </Label>
                    <div className="flex items-center gap-1">
                      <input
                        data-ocid="calculator.temp.input"
                        type="number"
                        min={60}
                        max={200}
                        value={calcTemp}
                        onChange={(e) =>
                          setCalcTemp(
                            Math.min(200, Math.max(60, Number(e.target.value))),
                          )
                        }
                        className="w-16 text-center bg-secondary border border-border rounded-lg px-2 py-1.5 text-sm font-bold text-primary focus:outline-none focus:border-primary/50"
                      />
                      <span className="text-sm text-muted-foreground">°C</span>
                    </div>
                  </div>
                  <input
                    data-ocid="calculator.temp.slider"
                    type="range"
                    min={60}
                    max={200}
                    value={calcTemp}
                    onChange={(e) => setCalcTemp(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>60°C</span>
                    <span>200°C</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" />
                      Required Thermal Output
                    </Label>
                    <div className="flex items-center gap-1">
                      <input
                        data-ocid="calculator.kw.input"
                        type="number"
                        min={10}
                        max={5000}
                        value={calcKW}
                        onChange={(e) =>
                          setCalcKW(
                            Math.min(
                              5000,
                              Math.max(10, Number(e.target.value)),
                            ),
                          )
                        }
                        className="w-20 text-center bg-secondary border border-border rounded-lg px-2 py-1.5 text-sm font-bold text-primary focus:outline-none focus:border-primary/50"
                      />
                      <span className="text-sm text-muted-foreground">kW</span>
                    </div>
                  </div>
                  <input
                    data-ocid="calculator.kw.slider"
                    type="range"
                    min={10}
                    max={5000}
                    value={calcKW}
                    onChange={(e) => setCalcKW(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>10 kW</span>
                    <span>5,000 kW</span>
                  </div>
                  <p className="text-xs text-muted-foreground/70 mt-2 text-center">
                    Standard models cover 10–5,000 kW · above 5,000 kW requires
                    custom config
                  </p>
                </div>
              </div>

              <Button
                data-ocid="calculator.find.primary_button"
                size="lg"
                onClick={() => setCalcSearched(true)}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-13 font-semibold text-base"
              >
                Find Matching Machine
              </Button>
            </motion.div>

            {/* Results */}
            <AnimatePresence mode="wait">
              {!calcSearched ? (
                <motion.div
                  key="prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  data-ocid="calculator.empty_state"
                  className="mt-8 text-center py-12 border border-dashed border-border rounded-2xl text-muted-foreground"
                >
                  <Thermometer className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-base">
                    Enter your temperature and output requirements above
                  </p>
                  <p className="text-sm mt-1 opacity-60">
                    We'll match you with the perfect industrial heat pump
                  </p>
                </motion.div>
              ) : matchedProducts.length === 0 ? (
                <motion.div
                  key="no-match"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  data-ocid="calculator.error_state"
                  className="mt-8 text-center py-12 border border-dashed border-border rounded-2xl"
                >
                  <p className="text-lg font-semibold text-foreground mb-2">
                    No single machine matches your spec
                  </p>
                  <p className="text-muted-foreground mb-6">
                    Consider using multiple units in parallel, or contact us for
                    a custom-engineered configuration.
                  </p>
                  <Button
                    data-ocid="calculator.contact.secondary_button"
                    variant="outline"
                    onClick={() => handleScroll("contact")}
                    className="border-primary/30 text-primary hover:bg-primary/10"
                  >
                    Contact for Custom Solution
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="mt-8 mb-4 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-foreground">
                      {matchedProducts.length} compatible model
                      {matchedProducts.length > 1 ? "s" : ""} found for{" "}
                      {calcTemp}°C / {calcKW} kW
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchedProducts.map((p, i) => {
                      const electricInput = calcKW / p.cop;
                      return (
                        <motion.div
                          key={p.model}
                          data-ocid={`calculator.result.item.${i + 1}`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="bg-background border border-primary/20 rounded-2xl p-6 hover:border-primary/40 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <div className="font-display text-2xl font-700 text-primary">
                                {p.model}
                              </div>
                              <div className="text-primary/60 text-xs font-medium mt-0.5">
                                {p.displayName}
                              </div>
                            </div>
                            <Badge className="bg-primary/15 text-primary border-primary/25">
                              {p.tag}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 mb-4">
                            <Badge
                              variant="outline"
                              className="text-xs border-primary/20 text-primary/80"
                            >
                              Power range: {p.minKW.toLocaleString()}–
                              {p.maxKW.toLocaleString()} kW
                            </Badge>
                          </div>
                          <div className="bg-card/60 rounded-xl p-4 mb-4 border border-border">
                            <div className="text-xs text-muted-foreground mb-1 font-medium">
                              WHY RECOMMENDED
                            </div>
                            <p className="text-sm text-foreground leading-relaxed">
                              Handles your {calcTemp}°C requirement. Rated up to{" "}
                              {p.maxTemp}°C and {p.maxKW.toLocaleString()} kW
                              thermal output.
                            </p>
                          </div>
                          <div className="grid grid-cols-2 gap-2 mb-5">
                            <div className="text-center">
                              <div className="text-xs text-muted-foreground mb-0.5">
                                Max Temp
                              </div>
                              <div className="font-display text-lg font-700 text-primary">
                                {p.maxTemp}°C
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-xs text-muted-foreground mb-0.5">
                                Electric In
                              </div>
                              <div className="font-display text-lg font-700 text-foreground">
                                {electricInput.toFixed(0)} kW
                              </div>
                            </div>
                          </div>
                          <Button
                            data-ocid={`calculator.quote.button.${i + 1}`}
                            onClick={() => handleScroll("contact")}
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                            size="sm"
                          >
                            Request Quote for {p.model}
                          </Button>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Comparison Table — show when 2+ matches */}
                  {matchedProducts.length >= 2 && (
                    <motion.div
                      data-ocid="calculator.comparison.table"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                      className="mt-8"
                    >
                      <div className="flex items-center gap-2 mb-4">
                        <Gauge className="w-5 h-5 text-primary" />
                        <span className="font-display font-700 text-foreground text-lg">
                          Side-by-Side Comparison
                        </span>
                      </div>
                      <div className="overflow-x-auto rounded-2xl border border-border">
                        <table className="w-full text-sm min-w-[500px]">
                          <thead>
                            <tr className="bg-primary/10">
                              <th className="text-left py-3 px-4 font-semibold text-foreground text-xs uppercase tracking-wide">
                                Specification
                              </th>
                              {matchedProducts.map((p) => (
                                <th
                                  key={p.model}
                                  className="py-3 px-4 font-display font-700 text-primary text-sm text-center"
                                >
                                  {p.model}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              {
                                label: "Display Name",
                                key: (p: ProductSpec) => p.displayName,
                              },
                              {
                                label: "Temp Range",
                                key: (p: ProductSpec) =>
                                  `${p.minTemp}–${p.maxTemp}°C`,
                              },
                              {
                                label: "Capacity (kW)",
                                key: (p: ProductSpec) =>
                                  `${p.minKW.toLocaleString()}–${p.maxKW.toLocaleString()} kW`,
                              },
                              {
                                label: "Power Supply",
                                key: (p: ProductSpec) => p.specs.powerSupply,
                              },
                              {
                                label: "Noise Level",
                                key: (p: ProductSpec) => p.specs.noiseLevel,
                              },
                              {
                                label: "Warranty",
                                key: (p: ProductSpec) => p.specs.warranty,
                              },
                            ].map((row, ri) => (
                              <tr
                                key={row.label}
                                className={
                                  ri % 2 === 0
                                    ? "bg-background"
                                    : "bg-secondary/30"
                                }
                              >
                                <td className="py-2.5 px-4 text-muted-foreground font-medium text-xs uppercase tracking-wide">
                                  {row.label}
                                </td>
                                {matchedProducts.map((p) => (
                                  <td
                                    key={p.model}
                                    className="py-2.5 px-4 text-center text-foreground font-medium"
                                  >
                                    {row.key(p)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
      <section
        id="stats"
        className="py-28 bg-background relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-5 bg-primary/10 text-primary border-primary/20 text-sm font-semibold tracking-widest uppercase px-4 py-1.5">
              Proven Impact
            </Badge>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 tracking-tight mb-4">
              Numbers That{" "}
              <span className="text-primary">Speak for Themselves</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Real results from real installations across Indian industry.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map(({ value, unit, label, icon: Icon }, i) => (
              <motion.div
                key={label}
                data-ocid={`stats.item.${i + 1}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-10 bg-card border-2 border-border rounded-2xl hover:border-primary/50 hover:shadow-[0_8px_32px_oklch(0.72_0.18_52/0.18)] transition-all group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/25 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <div className="font-display text-6xl sm:text-7xl font-800 text-primary mb-3 leading-none tracking-tight">
                  <AnimatedCounter value={value} unit={unit} />
                </div>
                <div className="text-foreground text-base font-semibold tracking-wide uppercase">
                  {label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="comparison"
        data-ocid="comparison.section"
        className="py-28 bg-slate-950 relative overflow-hidden"
      >
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="h-px w-12 bg-teal-500/60" />
              <span className="text-teal-400 text-xs font-bold uppercase tracking-[0.2em]">
                Side-by-Side Analysis
              </span>
              <div className="h-px w-12 bg-teal-500/60" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 tracking-tight mb-4 text-white">
              Diesel Boiler <span className="text-teal-400">vs</span> Heat Pump
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              See exactly how a 120°C industrial heat pump outperforms a
              conventional diesel boiler — on cost, emissions, and safety.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_64px_1fr] gap-0 items-stretch mb-14">
            {/* Diesel Boiler Card */}
            <motion.div
              data-ocid="comparison.diesel.card"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl lg:rounded-r-none bg-slate-800 border border-slate-700 p-8 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-700">
                <div className="w-12 h-12 rounded-2xl bg-orange-900/50 border border-orange-800/50 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <div className="font-display text-xl font-800 text-white">
                    Diesel Boiler
                  </div>
                  <div className="text-orange-400 text-sm font-medium">
                    Conventional Technology
                  </div>
                </div>
              </div>
              <div className="space-y-0">
                {[
                  {
                    label: "Energy Efficiency",
                    value: "~85% thermal efficiency",
                  },
                  { label: "Energy Source", value: "Diesel fuel (₹90/litre)" },
                  {
                    label: "Effective Efficiency",
                    value: "0.85 kWh heat per ₹ of diesel",
                  },
                  {
                    label: "CO₂ Emissions",
                    value: "2.7 kg per litre diesel burned",
                  },
                  {
                    label: "Max Output Temp",
                    value: "Up to 200°C (high pressure)",
                  },
                  {
                    label: "Maintenance",
                    value: "High — burners, flue, descaling",
                  },
                  { label: "Safety", value: "Open flame, fuel storage risk" },
                  {
                    label: "Payback Period",
                    value: "N/A (ongoing fuel costs)",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between py-3.5 border-b border-slate-700/70 last:border-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                      <span className="text-slate-400 text-xs font-semibold uppercase tracking-wide truncate">
                        {row.label}
                      </span>
                    </div>
                    <span className="text-white font-semibold text-sm text-right ml-4 flex-shrink-0">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* VS Divider — desktop vertical */}
            <div className="hidden lg:flex flex-col items-center justify-center relative z-10">
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-teal-500/60 to-transparent" />
              <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-teal-500/60 flex items-center justify-center shadow-xl z-10">
                <span className="text-teal-400 font-display font-black text-sm">
                  VS
                </span>
              </div>
            </div>
            {/* VS Divider — mobile horizontal */}
            <div className="flex lg:hidden items-center justify-center py-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
              <div className="mx-4 w-12 h-12 rounded-full bg-slate-900 border-2 border-teal-500/60 flex items-center justify-center shadow-xl">
                <span className="text-teal-400 font-display font-black text-sm">
                  VS
                </span>
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-teal-500/40 via-transparent to-transparent" />
            </div>

            {/* Heat Pump Card */}
            <motion.div
              data-ocid="comparison.heatpump.card"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl lg:rounded-l-none bg-white border border-teal-100 p-8 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-teal-100">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <div className="font-display text-xl font-800 text-slate-900">
                    120°C Industrial Heat Pump
                  </div>
                  <div className="text-teal-600 text-sm font-medium">
                    Modern Efficient Technology
                  </div>
                </div>
              </div>
              <div className="space-y-0">
                {[
                  {
                    label: "Energy Efficiency",
                    value: "COP 2.5 = 250% effective efficiency",
                  },
                  {
                    label: "Energy Source",
                    value: "Grid electricity (₹10/kWh)",
                  },
                  {
                    label: "Effective Efficiency",
                    value: "2.5x more output per ₹ spent",
                  },
                  {
                    label: "CO₂ Emissions",
                    value: "0.82 kg per kWh electricity",
                  },
                  {
                    label: "Max Output Temp",
                    value: "120°C (industrial grade)",
                  },
                  {
                    label: "Maintenance",
                    value: "Low — sealed refrigerant system",
                  },
                  { label: "Safety", value: "No open flame, no fuel storage" },
                  { label: "Payback Period", value: "Typically 2–4 years" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between py-3.5 border-b border-slate-100 last:border-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-4 h-4 rounded-full bg-teal-100 border border-teal-300 flex items-center justify-center flex-shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                      </div>
                      <span className="text-slate-500 text-xs font-semibold uppercase tracking-wide truncate">
                        {row.label}
                      </span>
                    </div>
                    <span className="text-slate-900 font-semibold text-sm text-right ml-4 flex-shrink-0">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Interactive Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-2xl"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 mb-3">
                <div className="h-px w-8 bg-teal-400" />
                <span className="text-teal-600 text-xs font-bold uppercase tracking-[0.2em]">
                  Live Calculator
                </span>
                <div className="h-px w-8 bg-teal-400" />
              </div>
              <h3 className="font-display text-2xl font-800 text-slate-900">
                Calculate Your Annual Savings
              </h3>
              <p className="text-slate-500 text-sm mt-1">
                Adjust the slider to match your plant&apos;s heat demand
              </p>
            </div>
            <ComparisonCalculator />
            <p className="text-slate-400 text-xs text-center mt-6 border-t border-slate-100 pt-4">
              Based on: COP 2.5 · ₹10/kWh electricity · ₹90/L diesel · 8,000
              operating hours/year
            </p>
          </motion.div>
        </div>
      </section>
      <section id="audit" className="py-28 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 text-primary-foreground rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
              <Award className="w-4 h-4" />
              Limited Time Offer
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-primary-foreground leading-tight mb-6">
              First Order Gets a Free Energy Audit
            </h2>
            <p className="text-primary-foreground/80 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
              We'll analyze your current energy consumption, identify
              inefficiencies, and provide a detailed report showing exactly how
              much you can save with our industrial heat pumps. Valued at
              ₹50,000 — completely free for your first order.
            </p>
            <Button
              data-ocid="audit.claim.primary_button"
              size="lg"
              onClick={() => handleScroll("contact")}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-base px-10 h-14 font-bold shadow-xl"
            >
              Claim Free Audit Now
            </Button>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
              {[
                "No hidden charges",
                "On-site assessment",
                "Detailed savings report",
                "ROI calculation",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-primary-foreground/80 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      <section id="contact" className="py-28 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-5 bg-primary/10 text-primary border-primary/20">
                Get in Touch
              </Badge>
              <h2 className="font-display text-4xl sm:text-5xl font-700 leading-tight mb-6">
                Let's Reduce Your
                <br />
                <span className="text-primary">Energy Costs</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Ready to cut your industrial energy bills by up to 60%? Our
                engineers are ready to discuss your specific requirements and
                design the right heat pump solution.
              </p>
              <div className="space-y-3">
                {[
                  {
                    icon: MapPin,
                    label: "Office",
                    value: "Jaipur, Rajasthan, India",
                  },
                  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "info@apostlesheatpumps.com",
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 p-4 bg-background rounded-xl border border-border hover:border-primary/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground text-sm">
                        {label}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    data-ocid="contact.success_state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-background border border-primary/30 rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[400px]"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 glow-amber-sm">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-display text-2xl font-700 mb-2">
                      Inquiry Submitted!
                    </h3>
                    <p className="text-muted-foreground text-base leading-relaxed max-w-xs">
                      Thank you! Our team will reach out within 24 hours to
                      discuss your requirements and schedule your free energy
                      audit.
                    </p>
                    <Button
                      data-ocid="contact.new_inquiry.button"
                      variant="outline"
                      className="mt-6"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: "",
                          email: "",
                          phone: "",
                          company: "",
                          message: "",
                        });
                      }}
                    >
                      Submit Another Inquiry
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    data-ocid="contact.modal"
                    className="bg-background border border-border rounded-2xl p-8 space-y-4 hover:border-primary/20 transition-colors"
                  >
                    <h3 className="font-display text-xl font-700 mb-2">
                      Send an Inquiry
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="name" className="text-sm font-medium">
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          data-ocid="contact.name.input"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, name: e.target.value }))
                          }
                          placeholder="Aniruddh Bansal"
                          className="bg-card border-border focus:border-primary/50"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-sm font-medium">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          data-ocid="contact.email.input"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          className="bg-card border-border focus:border-primary/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="phone" className="text-sm font-medium">
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          data-ocid="contact.phone.input"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, phone: e.target.value }))
                          }
                          placeholder="+91 98765 43210"
                          className="bg-card border-border"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="company"
                          className="text-sm font-medium"
                        >
                          Company Name
                        </Label>
                        <Input
                          id="company"
                          data-ocid="contact.company.input"
                          value={form.company}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, company: e.target.value }))
                          }
                          placeholder="Your Company Ltd."
                          className="bg-card border-border"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="message" className="text-sm font-medium">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        data-ocid="contact.message.textarea"
                        value={form.message}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, message: e.target.value }))
                        }
                        placeholder="Tell us about your heating requirements, process temperatures, and current energy setup..."
                        rows={4}
                        className="bg-card border-border focus:border-primary/50 resize-none"
                      />
                    </div>

                    <Button
                      data-ocid="contact.submit.primary_button"
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 font-semibold"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                          Submitting...
                        </>
                      ) : (
                        "Send Inquiry"
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
      <footer className="py-10 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-primary rounded-sm flex items-center justify-center">
                <Thermometer className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
              <span className="font-display font-700 text-base text-foreground">
                APOSTLES Heat Pumps
              </span>
            </div>
            <p className="text-muted-foreground text-sm text-center">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>Jaipur, Rajasthan, India</span>
              <span>·</span>
              <span>ISO 9001 Certified</span>
            </div>
          </div>
        </div>
      </footer>
      <a
        href="https://wa.me/91XXXXXXXXXX?text=Hello%2C%20I%20am%20interested%20in%20your%20industrial%20heat%20pumps."
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="whatsapp.button"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm px-4 py-3 rounded-full shadow-2xl transition-all hover:scale-105 hover:shadow-green-400/40 group"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="WhatsApp"
        >
          <title>WhatsApp</title>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span>Chat on WhatsApp</span>
      </a>
    </div>
  );
}
