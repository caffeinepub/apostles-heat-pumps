import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  Factory,
  Flame,
  Gauge,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Shield,
  Thermometer,
  TrendingDown,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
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

interface ProductSpec {
  model: string;
  refrigerant: string;
  maxTemp: number;
  minTemp: number;
  cop: number;
  minKW: number;
  maxKW: number;
  applications: string[];
  tag: string;
}

// ---- Data ----
const PRODUCTS: ProductSpec[] = [
  {
    model: "APOS-90",
    refrigerant: "R134a",
    maxTemp: 90,
    minTemp: 60,
    cop: 4.2,
    minKW: 10,
    maxKW: 500,
    applications: ["Food Processing", "Dairy", "Textiles"],
    tag: "High Efficiency",
  },
  {
    model: "APOS-110",
    refrigerant: "R245fa",
    maxTemp: 110,
    minTemp: 70,
    cop: 3.8,
    minKW: 50,
    maxKW: 1500,
    applications: ["Chemical", "Paper & Pulp", "Pharma"],
    tag: "Most Popular",
  },
  {
    model: "APOS-130",
    refrigerant: "R1234ze",
    maxTemp: 130,
    minTemp: 80,
    cop: 3.5,
    minKW: 100,
    maxKW: 2000,
    applications: ["Rubber", "Plastics", "Automotive"],
    tag: "Low GWP",
  },
  {
    model: "APOS-150",
    refrigerant: "R600a",
    maxTemp: 150,
    minTemp: 90,
    cop: 3.2,
    minKW: 200,
    maxKW: 3000,
    applications: ["Metal Finishing", "Ceramics", "Textiles"],
    tag: "Natural Refrigerant",
  },
  {
    model: "APOS-180",
    refrigerant: "R1233ZD",
    maxTemp: 180,
    minTemp: 100,
    cop: 3.0,
    minKW: 500,
    maxKW: 5000,
    applications: ["Heavy Industry", "Sterilization", "Distillation"],
    tag: "Extreme Temp",
  },
];

const STATS = [
  { value: 60, unit: "%", label: "Energy Savings", icon: Zap },
  { value: 40, unit: "+", label: "Installations", icon: Factory },
  { value: 180, unit: "°C", label: "Max Temperature", icon: Thermometer },
  { value: 5, unit: "yr", label: "Warranty", icon: Shield },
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

// ---- Animated Number (for comparison section) ----
function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-10%" });
  const prevValue = useRef(value);

  useEffect(() => {
    if (!isInView) {
      setDisplay(value);
      prevValue.current = value;
      return;
    }
    const start = prevValue.current;
    const end = value;
    prevValue.current = value;
    if (start === end) return;
    const duration = 600;
    const steps = 30;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(start + (end - start) * eased);
      if (step >= steps) {
        setDisplay(end);
        clearInterval(timer);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

// ---- Comparison Bar ----
function ComparisonBar({
  hpValue,
  dieselValue,
  label,
  formatValue,
}: {
  hpValue: number;
  dieselValue: number;
  label: string;
  formatValue: (v: number) => string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-5%" });
  const max = Math.max(hpValue, dieselValue);
  const hpPct = (hpValue / max) * 100;
  const dieselPct = (dieselValue / max) * 100;

  return (
    <div ref={ref} className="space-y-3">
      <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-24 text-xs text-right text-amber-400 font-semibold shrink-0">
            Heat Pump
          </div>
          <div className="flex-1 h-8 bg-secondary rounded overflow-hidden">
            <motion.div
              className="h-full bar-hp rounded flex items-center px-2"
              initial={{ width: 0 }}
              animate={isInView ? { width: `${hpPct}%` } : { width: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            >
              <span className="text-xs font-bold text-background whitespace-nowrap">
                {formatValue(hpValue)}
              </span>
            </motion.div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-24 text-xs text-right text-red-400 font-semibold shrink-0">
            Diesel Boiler
          </div>
          <div className="flex-1 h-8 bg-secondary rounded overflow-hidden">
            <motion.div
              className="h-full bar-diesel rounded flex items-center px-2"
              initial={{ width: 0 }}
              animate={isInView ? { width: `${dieselPct}%` } : { width: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
            >
              <span className="text-xs font-bold text-white whitespace-nowrap">
                {formatValue(dieselValue)}
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- Format helpers ----
function fmtCrore(n: number): string {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)}Cr/yr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)}L/yr`;
  return `₹${n.toFixed(0)}/yr`;
}

// ---- Main App ----
export default function App() {
  const { actor } = useActor();

  // Contact form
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

  // Calculator state
  const [calcTemp, setCalcTemp] = useState(120);
  const [calcKW, setCalcKW] = useState(300);
  const [calcSearched, setCalcSearched] = useState(false);

  // Comparison state
  const [compKW, setCompKW] = useState(500);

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

  // Calculator logic
  const matchedProducts = calcSearched
    ? PRODUCTS.filter(
        (p) =>
          p.maxTemp >= calcTemp &&
          p.minTemp <= calcTemp &&
          p.maxKW >= calcKW &&
          p.minKW <= calcKW,
      )
    : [];

  // Comparison calculations
  const hpElectricInput = compKW / 3.0;
  const hpAnnualCost = hpElectricInput * 8000 * 8;
  const hpCO2 = hpElectricInput * 8000 * 0.82;

  const dieselConsumption = compKW / (0.85 * 10);
  const dieselAnnualCost = dieselConsumption * 8000 * 90;
  const dieselCO2 = dieselConsumption * 8000 * 2.68;

  const annualSavings = dieselAnnualCost - hpAnnualCost;
  const co2Savings = dieselCO2 - hpCO2;
  const hpCost = compKW * 50000;
  const payback = hpCost / annualSavings;
  const tenYearSavings = annualSavings * 10 - hpCost;

  const navLinks = [
    { id: "about", label: "About" },
    { id: "products", label: "Products" },
    { id: "calculator", label: "Calculator" },
    { id: "comparison", label: "HP vs Diesel" },
    { id: "stats", label: "Impact" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster />

      {/* ---- NAVBAR ---- */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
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

          {/* Desktop nav */}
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

          {/* Mobile hamburger */}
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

        {/* Mobile menu */}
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
              "url('/assets/generated/hero-industrial.dim_1600x900.jpg')",
          }}
        />
        {/* Layered gradients for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/98 via-background/75 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
        {/* Ambient glow */}
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Badge className="mb-8 bg-primary/15 text-primary border-primary/25 font-medium px-3 py-1">
                Industrial Heat Pumps · Jaipur, India
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-800 leading-[1.05] tracking-tight mb-6"
            >
              Heat More.
              <br />
              <span className="text-primary">Spend Less.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-muted-foreground text-lg sm:text-xl leading-relaxed mb-10 max-w-lg"
            >
              Industrial heat pumps from 90°C to 180°C — engineered to cut your
              energy costs by up to 60%.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                data-ocid="hero.audit.primary_button"
                size="lg"
                onClick={() => handleScroll("contact")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-13 font-semibold glow-amber transition-all hover:scale-[1.02]"
              >
                Get Free Energy Audit
              </Button>
              <Button
                data-ocid="hero.calculator.secondary_button"
                size="lg"
                variant="outline"
                onClick={() => handleScroll("calculator")}
                className="text-base px-8 h-13 border-border hover:bg-secondary"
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
                We design, manufacture, and commission heat pump systems
                operating at 90°C to 180°C — replacing steam boilers and
                gas-fired heaters with sustainable, electric alternatives.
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

      {/* ---- PRODUCTS ---- */}
      <section id="products" className="py-28 bg-card">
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
              Our APOS series covers the full industrial temperature spectrum
              from 90°C to 180°C with best-in-class COP values.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCTS.map((product, i) => (
              <motion.div
                key={product.model}
                data-ocid={`products.item.${i + 1}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-background border border-border rounded-2xl p-6 group cursor-default hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <div className="font-display text-2xl font-700 text-foreground">
                      {product.model}
                    </div>
                    <div className="text-muted-foreground text-sm mt-0.5">
                      {product.refrigerant}
                    </div>
                  </div>
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                    {product.tag}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-card rounded-xl p-3.5 border border-border">
                    <div className="text-xs text-muted-foreground mb-1">
                      Max Temp
                    </div>
                    <div className="font-display text-xl font-700 text-primary">
                      {product.maxTemp}°C
                    </div>
                  </div>
                  <div className="bg-card rounded-xl p-3.5 border border-border">
                    <div className="text-xs text-muted-foreground mb-1">
                      COP
                    </div>
                    <div className="font-display text-xl font-700 text-foreground">
                      {product.cop}
                    </div>
                  </div>
                </div>

                <div className="mb-5">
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

                <Button
                  data-ocid={`products.inquiry.button.${i + 1}`}
                  variant="outline"
                  size="sm"
                  onClick={() => handleScroll("contact")}
                  className="w-full border-primary/25 text-primary hover:bg-primary/10 hover:border-primary/50 transition-all"
                >
                  Request Quote
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CALCULATOR ---- */}
      <section
        id="calculator"
        className="py-28 bg-background relative overflow-hidden"
      >
        {/* Background decoration */}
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
              correct APOS model for your application.
            </p>
          </motion.div>

          {/* Calculator card */}
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border rounded-3xl p-8 sm:p-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Temperature input */}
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

                {/* Power input */}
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
                    We'll match you with the perfect APOS model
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
                    a custom-engineered configuration. Our engineers handle
                    requirements beyond standard ranges.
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
                          className="bg-card border border-primary/20 rounded-2xl p-6 hover:border-primary/40 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <div className="font-display text-2xl font-700 text-primary">
                                {p.model}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {p.refrigerant}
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

                          <div className="bg-background/60 rounded-xl p-4 mb-4 border border-border">
                            <div className="text-xs text-muted-foreground mb-1 font-medium">
                              WHY RECOMMENDED
                            </div>
                            <p className="text-sm text-foreground leading-relaxed">
                              Handles your {calcTemp}°C requirement with{" "}
                              {p.refrigerant} refrigerant and COP {p.cop}. Rated
                              up to {p.maxTemp}°C and {p.maxKW.toLocaleString()}{" "}
                              kW thermal output.
                            </p>
                          </div>

                          <div className="grid grid-cols-3 gap-2 mb-5">
                            <div className="text-center">
                              <div className="text-xs text-muted-foreground mb-0.5">
                                COP
                              </div>
                              <div className="font-display text-lg font-700 text-foreground">
                                {p.cop}
                              </div>
                            </div>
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ---- COMPARISON ---- */}
      <section
        id="comparison"
        className="py-28 bg-card relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.74_0.19_52_/_0.03),transparent_70%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Cost Comparison
            </Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-700 mb-4">
              R1233ZD Heat Pump
              <br />
              <span className="text-primary">vs Diesel Boiler</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              The real numbers. Same thermal output, wildly different economics.
            </p>
          </motion.div>

          {/* Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto mb-14"
          >
            <div className="bg-background border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Zap className="w-4 h-4 text-primary" />
                  Required Thermal Output
                </Label>
                <div className="flex items-center gap-1">
                  <input
                    data-ocid="comparison.kw.input"
                    type="number"
                    min={50}
                    max={5000}
                    value={compKW}
                    onChange={(e) =>
                      setCompKW(
                        Math.min(5000, Math.max(50, Number(e.target.value))),
                      )
                    }
                    className="w-20 text-center bg-secondary border border-border rounded-lg px-2 py-1.5 text-sm font-bold text-primary focus:outline-none focus:border-primary/50"
                  />
                  <span className="text-sm text-muted-foreground">kW</span>
                </div>
              </div>
              <input
                data-ocid="comparison.kw.slider"
                type="range"
                min={50}
                max={5000}
                value={compKW}
                onChange={(e) => setCompKW(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>50 kW</span>
                <span>5,000 kW</span>
              </div>
            </div>
          </motion.div>

          {/* Two-card comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {/* Heat Pump Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-background border border-primary/30 rounded-2xl p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-display text-xl font-700 text-foreground">
                    APOS-180 Heat Pump
                  </div>
                  <div className="text-sm text-primary">R1233ZD · COP 3.0</div>
                </div>
              </div>

              <div className="space-y-4 relative">
                <div className="flex items-center justify-between py-3 border-b border-primary/20 bg-primary/5 rounded-xl px-3 mb-1">
                  <span className="text-sm font-semibold text-primary">
                    Thermal Output
                  </span>
                  <span className="font-bold text-primary text-lg">
                    <AnimatedNumber value={compKW} decimals={0} suffix=" kW" />
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Electric Input Power
                  </span>
                  <span className="font-bold text-foreground">
                    <AnimatedNumber
                      value={hpElectricInput}
                      decimals={0}
                      suffix=" kW"
                    />
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Annual Energy Cost
                  </span>
                  <span className="font-display text-xl font-700 text-primary">
                    <AnimatedNumber
                      value={hpAnnualCost / 1e7}
                      decimals={2}
                      prefix="₹"
                      suffix=" Cr"
                    />
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    CO₂ Emissions
                  </span>
                  <span className="font-bold text-foreground">
                    <AnimatedNumber
                      value={hpCO2 / 1000}
                      decimals={0}
                      suffix=" T/yr"
                    />
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-muted-foreground">
                    Grid electricity @ ₹8/kWh
                  </span>
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Electric
                  </Badge>
                </div>
              </div>
            </motion.div>

            {/* Diesel Boiler Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-background border border-red-900/30 rounded-2xl p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-red-900/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-red-900/20 flex items-center justify-center">
                  <Flame className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="font-display text-xl font-700 text-foreground">
                    Diesel Boiler
                  </div>
                  <div className="text-sm text-red-400">
                    85% efficiency · ₹90/L diesel
                  </div>
                </div>
              </div>

              <div className="space-y-4 relative">
                <div className="flex items-center justify-between py-3 border-b border-red-900/20 bg-red-900/5 rounded-xl px-3 mb-1">
                  <span className="text-sm font-semibold text-red-400">
                    Thermal Output
                  </span>
                  <span className="font-bold text-red-400 text-lg">
                    <AnimatedNumber value={compKW} decimals={0} suffix=" kW" />
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Diesel Consumption
                  </span>
                  <span className="font-bold text-foreground">
                    <AnimatedNumber
                      value={dieselConsumption}
                      decimals={1}
                      suffix=" L/hr"
                    />
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Annual Fuel Cost
                  </span>
                  <span className="font-display text-xl font-700 text-red-400">
                    <AnimatedNumber
                      value={dieselAnnualCost / 1e7}
                      decimals={2}
                      prefix="₹"
                      suffix=" Cr"
                    />
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    CO₂ Emissions
                  </span>
                  <span className="font-bold text-red-400">
                    <AnimatedNumber
                      value={dieselCO2 / 1000}
                      decimals={0}
                      suffix=" T/yr"
                    />
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-muted-foreground">
                    Diesel @ ₹90/L · 8,000 hrs/yr
                  </span>
                  <Badge className="bg-red-900/20 text-red-400 border-red-900/30">
                    Fossil Fuel
                  </Badge>
                </div>
              </div>
            </motion.div>
          </div>

          {/* You Save callout */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-primary/10 border border-primary/25 rounded-3xl p-8 sm:p-10 mb-10 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.74_0.19_52_/_0.08),transparent_70%)]" />
            <div className="relative">
              <div className="flex items-center justify-center gap-2 mb-4">
                <TrendingDown className="w-6 h-6 text-primary" />
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                  Annual Savings with Heat Pump
                </span>
              </div>
              <div className="font-display text-5xl sm:text-6xl lg:text-7xl font-800 text-primary mb-3">
                <AnimatedNumber
                  value={annualSavings / 1e7}
                  decimals={2}
                  prefix="₹"
                  suffix=" Cr"
                />
              </div>
              <p className="text-muted-foreground text-base mb-6">
                saved per year vs diesel boiler for {compKW.toLocaleString()} kW
                thermal output
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-background/60 rounded-xl p-4 border border-border">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                    CO₂ Reduction
                  </div>
                  <div className="font-display text-2xl font-700 text-primary">
                    <AnimatedNumber
                      value={co2Savings / 1000}
                      decimals={0}
                      suffix=" T/yr"
                    />
                  </div>
                </div>
                <div className="bg-background/60 rounded-xl p-4 border border-border">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                    Simple Payback
                  </div>
                  <div className="font-display text-2xl font-700 text-foreground">
                    <AnimatedNumber
                      value={payback}
                      decimals={1}
                      suffix=" yrs"
                    />
                  </div>
                </div>
                <div className="bg-background/60 rounded-xl p-4 border border-border">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                    10-Year Net Savings
                  </div>
                  <div className="font-display text-2xl font-700 text-primary">
                    <AnimatedNumber
                      value={tenYearSavings > 0 ? tenYearSavings / 1e7 : 0}
                      decimals={2}
                      prefix="₹"
                      suffix=" Cr"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bar chart comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background border border-border rounded-2xl p-8 space-y-8"
          >
            <h3 className="font-display text-xl font-700 text-foreground">
              Visual Comparison
            </h3>
            <ComparisonBar
              hpValue={hpAnnualCost}
              dieselValue={dieselAnnualCost}
              label="Annual Energy Cost"
              formatValue={fmtCrore}
            />
            <ComparisonBar
              hpValue={hpCO2}
              dieselValue={dieselCO2}
              label="Annual CO₂ Emissions (kg)"
              formatValue={(v) => `${(v / 1000).toFixed(0)}T`}
            />
            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Assumptions: 8,000 operating hours/year · Grid: ₹8/kWh · 0.82 kg
                CO₂/kWh · Diesel: ₹90/L · 2.68 kg CO₂/L · Boiler efficiency 85%
                · Heat pump capital cost ₹50,000/kW thermal
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---- STATS ---- */}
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
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Our Impact
            </Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-700">
              Numbers That Speak for Themselves
            </h2>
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
                className="text-center p-8 bg-card border border-border rounded-2xl hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="font-display text-5xl font-800 text-primary mb-2">
                  <AnimatedCounter value={value} unit={unit} />
                </div>
                <div className="text-muted-foreground text-sm font-medium">
                  {label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- FREE AUDIT ---- */}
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
              much you can save with APOSTLES heat pumps. Valued at ₹50,000 —
              completely free for your first order.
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

      {/* ---- CONTACT ---- */}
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
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        data-ocid="contact.message.textarea"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, message: e.target.value }))
                        }
                        placeholder="Tell us about your heating requirements, current energy consumption, and industry..."
                        className="bg-card border-border resize-none"
                      />
                    </div>

                    <Button
                      data-ocid="contact.submit.submit_button"
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-13 font-semibold"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Submit Inquiry & Claim Free Audit"
                      )}
                    </Button>

                    {submitting && (
                      <div
                        data-ocid="contact.loading_state"
                        className="sr-only"
                      >
                        Submitting your inquiry...
                      </div>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---- FOOTER ---- */}
      <footer className="bg-background border-t border-border py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                  <Thermometer className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-display font-800 text-lg">APOSTLES</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Industrial heat pump specialists delivering energy-efficient
                heating solutions across India. 90°C to 180°C range.
              </p>
            </div>

            <div>
              <h4 className="font-display font-600 text-sm uppercase tracking-wider text-muted-foreground mb-4">
                Products
              </h4>
              <ul className="space-y-2">
                {PRODUCTS.map((p) => (
                  <li key={p.model}>
                    <button
                      type="button"
                      data-ocid={`footer.${p.model.toLowerCase()}.link`}
                      onClick={() => handleScroll("products")}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    >
                      {p.model} — Up to {p.maxTemp}°C
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-600 text-sm uppercase tracking-wider text-muted-foreground mb-4">
                Contact
              </h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  Jaipur, Rajasthan, India
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  +91 98765 43210
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  info@apostlesheatpumps.com
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>
              © {new Date().getFullYear()} APOSTLES Heat Pumps. All rights
              reserved.
            </span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
