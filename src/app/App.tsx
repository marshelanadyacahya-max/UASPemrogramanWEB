import { useState } from "react";
import {
  Star, MapPin, Clock, ChevronLeft, X, Check, User,
  Mail, Lock, Eye, EyeOff, Menu, Heart, Instagram, Phone,
  Calendar, FileText, CreditCard, CheckCircle,
} from "lucide-react";

type View = "home" | "service-detail" | "booking" | "checkout" | "order-status";
type ServiceId = "wisuda" | "nikahan" | "cosplay";
type OrderStatus = "pending" | "confirmed" | "processing" | "done";
type PortfolioFilter = ServiceId | "all";

interface Service {
  id: ServiceId;
  name: string;
  tagline: string;
  price: number;
  duration: string;
  description: string;
  photo: string;
}

interface MUA {
  id: number;
  name: string;
  photo: string;
  rating: number;
  reviews: number;
  specialty: ServiceId[];
  experience: string;
}

interface PortfolioItem {
  id: number;
  service: ServiceId;
  photo: string;
  style: string;
  mua: string;
}

interface BookingForm {
  name: string;
  date: string;
  time: string;
  address: string;
  notes: string;
  muaId: number | null;
}

interface Order {
  id: string;
  service: Service;
  booking: BookingForm;
  mua: MUA | null;
  status: OrderStatus;
  total: number;
  payment: string;
}

interface TestimonialData {
  id: number;
  name: string;
  service: string;
  rating: number;
  comment: string;
  date: string;
  photo: string;
}

// ── DATA ──────────────────────────────────────────────────────────────────────

const SERVICES: Service[] = [
  {
    id: "wisuda",
    name: "Makeup Wisuda",
    tagline: "Tampil memukau di hari kebanggaanmu",
    price: 350000,
    duration: "2–3 jam",
    description:
      "Makeup wisuda yang elegan dan tahan lama. Cocok untuk sesi foto indoor maupun outdoor. Menggunakan produk premium yang tahan hingga 12 jam, dengan sentuhan natural atau glamour sesuai keinginanmu.",
    photo: "photo-1487412947147-5cebf100d293",
  },
  {
    id: "nikahan",
    name: "Makeup Pernikahan",
    tagline: "Sempurna di hari istimewa hidupmu",
    price: 850000,
    duration: "3–4 jam",
    description:
      "Makeup bridal lengkap dengan touch-up sepanjang acara. Tersedia riasan pengantin modern maupun adat Jawa, Sunda, dan Minang. Termasuk konsultasi pra-nikah untuk memastikan riasan sempurna.",
    photo: "photo-1519415943484-9fa1873496d4",
  },
  {
    id: "cosplay",
    name: "Makeup Cosplay",
    tagline: "Wujudkan karakter impianmu",
    price: 450000,
    duration: "3–5 jam",
    description:
      "Makeup karakter lengkap untuk cosplay, pemotretan, film pendek, dan festival. Termasuk body painting, prosthetic sederhana, dan special effects makeup untuk tampilan yang memukau.",
    photo: "photo-1531746020798-e6953c6e8e04",
  },
];

const MUAS: MUA[] = [
  {
    id: 1,
    name: "Sari Dewi Rahayu",
    photo: "photo-1494790108377-be9c29b29330",
    rating: 4.9,
    reviews: 128,
    specialty: ["wisuda", "nikahan"],
    experience: "7 tahun",
  },
  {
    id: 2,
    name: "Maya Putri Anjani",
    photo: "photo-1438761681033-6461ffad8d80",
    rating: 4.8,
    reviews: 95,
    specialty: ["nikahan", "cosplay"],
    experience: "5 tahun",
  },
  {
    id: 3,
    name: "Rima Kartika Sari",
    photo: "photo-1534528741775-53994a69daeb",
    rating: 4.7,
    reviews: 74,
    specialty: ["wisuda", "cosplay"],
    experience: "4 tahun",
  },
  {
    id: 4,
    name: "Dinda Ayu Lestari",
    photo: "photo-1517841905240-472988babdf9",
    rating: 4.9,
    reviews: 152,
    specialty: ["wisuda", "nikahan", "cosplay"],
    experience: "9 tahun",
  },
];

const PORTFOLIO: PortfolioItem[] = [
  { id: 1, service: "wisuda", photo: "photo-1522337360788-8b13dee7a37e", style: "Natural Glow", mua: "Sari Dewi" },
  { id: 2, service: "nikahan", photo: "photo-1595476108010-b4d1f102b1b1", style: "Classic Bridal", mua: "Maya Putri" },
  { id: 3, service: "cosplay", photo: "photo-1578632767115-351597cf2477", style: "Fantasy Enchantress", mua: "Rima Kartika" },
  { id: 4, service: "wisuda", photo: "photo-1516975080664-ed2fc6a32937", style: "Elegant Modern", mua: "Dinda Ayu" },
  { id: 5, service: "nikahan", photo: "photo-1606293926075-69a0e18b3fea", style: "Adat Jawa", mua: "Sari Dewi" },
  { id: 6, service: "cosplay", photo: "photo-1607779097040-26e80aa78e66", style: "Anime Character", mua: "Maya Putri" },
];

const TESTIMONIALS: TestimonialData[] = [
  {
    id: 1,
    name: "Anisa Rahma",
    service: "Makeup Wisuda",
    rating: 5,
    comment:
      "MUA-nya sangat profesional dan hasilnya luar biasa! Natural tapi tetap glowing. Tahan sampai acara selesai. Pasti akan booking lagi!",
    date: "20 Juni 2026",
    photo: "photo-1580489944761-15a19d654956",
  },
  {
    id: 2,
    name: "Bella Septiana",
    service: "Makeup Pernikahan",
    rating: 5,
    comment:
      "Kak Sari sangat sabar dan teliti. Riasannya sesuai dengan yang saya mau, bahkan lebih cantik! Sangat worth it untuk hari pernikahan.",
    date: "15 Juni 2026",
    photo: "photo-1598550874175-4d0ef436c909",
  },
  {
    id: 3,
    name: "Cindy Maharani",
    service: "Makeup Cosplay",
    rating: 5,
    comment:
      "Amazinggg! Hasilnya persis seperti karakter yang saya minta. Banyak yang foto sama saya di festival. Definitely will come back!",
    date: "10 Juni 2026",
    photo: "photo-1567532939604-b6b5b0db2604",
  },
];

// ── HELPERS ───────────────────────────────────────────────────────────────────

const idr = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

const unsplash = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format`;

const generateOrderId = () => "NB" + Date.now().toString().slice(-8);

const SERVICE_BADGE: Record<ServiceId, string> = {
  wisuda: "Wisuda",
  nikahan: "Pernikahan",
  cosplay: "Cosplay",
};

// ── STAR ROW ──────────────────────────────────────────────────────────────────

function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={size}
          className={s <= value ? "text-amber-400 fill-amber-400" : "text-muted"}
        />
      ))}
    </div>
  );
}

// ── SECTION HEADER ────────────────────────────────────────────────────────────

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center mb-12">
      <p className="text-primary text-xs font-mono uppercase tracking-[0.2em] mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight text-foreground">{title}</h2>
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState<View>("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>("all");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    name: "",
    date: "",
    time: "",
    address: "",
    notes: "",
    muaId: null,
  });
  const [paymentMethod, setPaymentMethod] = useState("transfer");
  const [order, setOrder] = useState<Order | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewHover, setReviewHover] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewDone, setReviewDone] = useState(false);

  const availableMUAs = selectedService
    ? MUAS.filter((m) => m.specialty.includes(selectedService.id))
    : MUAS;

  const selectedMUA = MUAS.find((m) => m.id === bookingForm.muaId) ?? null;

  const filteredPortfolio =
    portfolioFilter === "all"
      ? PORTFOLIO
      : PORTFOLIO.filter((p) => p.service === portfolioFilter);

  const goTo = (v: View) => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectService = (s: Service) => {
    setSelectedService(s);
    goTo("service-detail");
  };

  const handleBookingNow = () => {
    if (!isLoggedIn) { setShowLogin(true); return; }
    goTo("booking");
  };

  const handleCheckout = () => {
    if (!bookingForm.name || !bookingForm.date || !bookingForm.time || !bookingForm.address) {
      alert("Mohon lengkapi semua field yang wajib diisi (*) terlebih dahulu.");
      return;
    }
    goTo("checkout");
  };

  const handlePay = () => {
    const newOrder: Order = {
      id: generateOrderId(),
      service: selectedService!,
      booking: bookingForm,
      mua: selectedMUA,
      status: "pending",
      total: selectedService!.price + 10000,
      payment: paymentMethod,
    };
    setOrder(newOrder);
    goTo("order-status");
    // Simulate confirmation after 2 s
    setTimeout(() => setOrder((o) => o ? { ...o, status: "confirmed" } : o), 2000);
    setTimeout(() => setOrder((o) => o ? { ...o, status: "processing" } : o), 5000);
  };

  const handleLogin = () => {
    if (loginEmail && loginPass) {
      setIsLoggedIn(true);
      setShowLogin(false);
    }
  };

  const scrollToSection = (id: string) => {
    setView("home");
    setMobileOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  // ── NAV ───────────────────────────────────────────────────────────────────

  const Navbar = () => (
    <nav className="fixed top-0 inset-x-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={() => goTo("home")}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-sm">
            <span className="text-primary-foreground text-[11px] font-display font-bold tracking-wider">NB</span>
          </div>
          <span className="font-display font-semibold text-lg">Natural Beauty</span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {[
            { label: "Beranda", fn: () => goTo("home") },
            { label: "Layanan", fn: () => scrollToSection("layanan") },
            { label: "Portofolio", fn: () => scrollToSection("portofolio") },
            { label: "MUA Kami", fn: () => scrollToSection("mua") },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.fn}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              {order && (
                <button
                  onClick={() => goTo("order-status")}
                  className="hidden md:block text-sm text-primary hover:underline underline-offset-4"
                >
                  Pesanan Saya
                </button>
              )}
              <button
                onClick={() => setIsLoggedIn(false)}
                className="flex items-center gap-2 py-1.5 px-3 rounded-full border border-border hover:bg-secondary transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <User size={12} className="text-primary" />
                </div>
                <span className="text-sm hidden md:block">Sari</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="bg-primary text-primary-foreground text-sm px-5 py-2 rounded-full hover:opacity-90 transition-opacity shadow-sm"
            >
              Masuk
            </button>
          )}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-1"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-t border-border px-5 py-4 space-y-3">
          {[
            { label: "Beranda", fn: () => goTo("home") },
            { label: "Layanan", fn: () => scrollToSection("layanan") },
            { label: "Portofolio", fn: () => scrollToSection("portofolio") },
            { label: "MUA Kami", fn: () => scrollToSection("mua") },
          ].map((item) => (
            <button key={item.label} onClick={item.fn} className="block w-full text-left text-sm py-1.5">
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );

  // ── HOME ──────────────────────────────────────────────────────────────────

  const HomeView = () => (
    <>
      {/* HERO */}
      <section className="pt-16 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-background to-amber-50/40 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-24 grid md:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-secondary border border-border text-muted-foreground text-[11px] font-mono px-3.5 py-1.5 rounded-full mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Tersedia untuk booking sekarang
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold leading-[1.1] text-foreground mb-6">
              Kecantikan yang<br />
              <em className="text-primary not-italic">Memancarkan</em><br />
              Kepercayaan Diri
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-9 max-w-md text-[15px]">
              Temukan MUA profesional untuk hari istimewamu. Dari wisuda hingga pernikahan, kami hadir membuatmu tampil sempurna di setiap momen.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollToSection("layanan")}
                className="bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-semibold hover:opacity-90 transition-opacity shadow-sm"
              >
                Lihat Layanan
              </button>
              <button
                onClick={() => scrollToSection("portofolio")}
                className="text-foreground text-sm underline underline-offset-4 hover:text-primary transition-colors"
              >
                Lihat Portofolio →
              </button>
            </div>
            <div className="flex items-center gap-8 mt-12">
              {[
                { num: "500+", label: "Klien Puas" },
                { num: "4.9", label: "Rating Rata-rata" },
                { num: "4", label: "MUA Expert" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl font-bold text-foreground">{s.num}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — photo mosaic */}
          <div className="relative hidden md:grid grid-cols-2 gap-3">
            <div className="space-y-3">
              <div className="h-52 rounded-3xl overflow-hidden bg-secondary">
                <img
                  src={unsplash("photo-1487412947147-5cebf100d293", 320, 220)}
                  alt="Makeup wisuda natural"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-36 rounded-3xl overflow-hidden bg-secondary">
                <img
                  src={unsplash("photo-1522337360788-8b13dee7a37e", 320, 160)}
                  alt="Natural beauty look"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-3 mt-10">
              <div className="h-36 rounded-3xl overflow-hidden bg-secondary">
                <img
                  src={unsplash("photo-1519415943484-9fa1873496d4", 320, 160)}
                  alt="Bridal makeup"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-52 rounded-3xl overflow-hidden bg-secondary">
                <img
                  src={unsplash("photo-1516975080664-ed2fc6a32937", 320, 220)}
                  alt="Makeup artist at work"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3">
              <div className="flex -space-x-2">
                {["photo-1580489944761-15a19d654956", "photo-1598550874175-4d0ef436c909", "photo-1567532939604-b6b5b0db2604"].map((id, i) => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-card bg-secondary overflow-hidden">
                    <img src={unsplash(id, 40, 40)} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <div className="text-xs font-semibold">128 ulasan bulan ini</div>
                <Stars value={5} size={10} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="layanan" className="py-24 max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow="Layanan Kami" title="Pilih Layanan Sesuai Kebutuhanmu" />
        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.id}
              className="group bg-card rounded-3xl overflow-hidden border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-56 overflow-hidden bg-secondary">
                <img
                  src={unsplash(s.photo, 520, 300)}
                  alt={s.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold text-xl mb-1">{s.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{s.tagline}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">{s.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-5">
                  <span className="flex items-center gap-1.5"><Clock size={12} /> {s.duration}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={12} /> Home Service</span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-[11px] text-muted-foreground">Mulai dari</div>
                    <div className="font-display font-bold text-lg text-primary">{idr(s.price)}</div>
                  </div>
                  <button
                    onClick={() => handleSelectService(s)}
                    className="bg-primary text-primary-foreground text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
                  >
                    Selengkapnya
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portofolio" className="py-24 bg-secondary/40">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <SectionHeader eyebrow="Galeri Karya" title="Portofolio Terbaik Kami" />
          <div className="flex justify-center flex-wrap gap-2 mb-10">
            {(["all", "wisuda", "nikahan", "cosplay"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setPortfolioFilter(f)}
                className={`text-sm px-5 py-2 rounded-full border transition-all ${
                  portfolioFilter === f
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                {f === "all" ? "Semua" : SERVICE_BADGE[f]}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filteredPortfolio.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-square rounded-3xl overflow-hidden bg-secondary"
              >
                <img
                  src={unsplash(item.photo, 420, 420)}
                  alt={item.style}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <div className="text-white font-semibold text-sm">{item.style}</div>
                  <div className="text-white/70 text-xs mt-0.5">by {item.mua}</div>
                </div>
                <div className="absolute top-3 left-3 bg-black/30 backdrop-blur-sm text-white text-[10px] px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  {SERVICE_BADGE[item.service]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MUA TEAM */}
      <section id="mua" className="py-24 max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow="Tim Profesional" title="MUA Terbaik Kami" />
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {MUAS.map((m) => (
            <div
              key={m.id}
              className="bg-card rounded-3xl p-6 border border-border text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden bg-secondary mx-auto mb-4 ring-4 ring-primary/10">
                <img src={unsplash(m.photo, 100, 100)} alt={m.name} className="w-full h-full object-cover" />
              </div>
              <h4 className="font-display font-semibold text-base">{m.name}</h4>
              <p className="text-xs text-muted-foreground mt-1 mb-2">{m.experience} pengalaman</p>
              <div className="flex items-center justify-center gap-1 mb-3">
                <Star size={13} className="text-amber-400 fill-amber-400" />
                <span className="text-sm font-semibold">{m.rating}</span>
                <span className="text-xs text-muted-foreground">({m.reviews} ulasan)</span>
              </div>
              <div className="flex flex-wrap gap-1 justify-center">
                {m.specialty.map((sp) => (
                  <span key={sp} className="text-[10px] bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full">
                    {SERVICE_BADGE[sp]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-gradient-to-br from-rose-50/60 to-amber-50/30">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <SectionHeader eyebrow="Testimoni" title="Kata Mereka Tentang Kami" />
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-card rounded-3xl p-7 border border-border hover:shadow-md transition-shadow"
              >
                <Stars value={t.rating} />
                <p className="text-sm text-muted-foreground leading-relaxed my-5 italic">
                  &ldquo;{t.comment}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-11 h-11 rounded-full bg-secondary overflow-hidden flex-shrink-0">
                    <img src={unsplash(t.photo, 60, 60)} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.service} · {t.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background py-14">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white text-[11px] font-display font-bold">NB</span>
              </div>
              <span className="font-display font-semibold">Natural Beauty</span>
            </div>
            <p className="text-sm opacity-50 leading-relaxed max-w-xs">
              Platform pemesanan MUA profesional untuk setiap momen istimewa hidupmu.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-5 opacity-80">Layanan</h4>
            <div className="space-y-2">
              {SERVICES.map((s) => (
                <div key={s.id} className="text-sm opacity-50 hover:opacity-80 cursor-pointer transition-opacity">
                  {s.name}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-5 opacity-80">Hubungi Kami</h4>
            <div className="space-y-2.5">
              {[
                { Icon: Mail, text: "info@naturalbeauty.id" },
                { Icon: Phone, text: "+62 812-3456-7890" },
                { Icon: Instagram, text: "@naturalbeauty.id" },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-sm opacity-50">
                  <Icon size={13} />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-10 pt-6 border-t border-white/10 text-center text-xs opacity-30">
          © 2026 Natural Beauty. All rights reserved.
        </div>
      </footer>
    </>
  );

  // ── SERVICE DETAIL ────────────────────────────────────────────────────────

  const ServiceDetailView = () => {
    if (!selectedService) return null;
    const svcMUAs = MUAS.filter((m) => m.specialty.includes(selectedService.id));
    const svcPortfolio = PORTFOLIO.filter((p) => p.service === selectedService.id);

    return (
      <div className="pt-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
          <button
            onClick={() => goTo("home")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors"
          >
            <ChevronLeft size={16} /> Kembali ke Beranda
          </button>

          <div className="grid md:grid-cols-2 gap-14 mb-16">
            <div className="h-80 md:h-full min-h-64 rounded-3xl overflow-hidden bg-secondary">
              <img
                src={unsplash(selectedService.photo, 640, 480)}
                alt={selectedService.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-[11px] font-mono text-primary uppercase tracking-[0.2em] mb-3">Layanan</span>
              <h1 className="font-display text-4xl font-bold mb-4">{selectedService.name}</h1>
              <p className="text-muted-foreground leading-relaxed mb-7">{selectedService.description}</p>
              <div className="grid grid-cols-2 gap-3 mb-7">
                {[
                  { label: "Durasi", value: selectedService.duration },
                  { label: "Lokasi", value: "Home Service" },
                  { label: "Produk", value: "Premium Brand" },
                  { label: "Garansi", value: "Tahan 12 jam" },
                ].map((d) => (
                  <div key={d.label} className="bg-secondary rounded-2xl p-4">
                    <div className="text-[11px] text-muted-foreground mb-1">{d.label}</div>
                    <div className="font-semibold text-sm">{d.value}</div>
                  </div>
                ))}
              </div>
              <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">Harga mulai dari</div>
                  <div className="font-display text-2xl font-bold text-primary">{idr(selectedService.price)}</div>
                </div>
                <button
                  onClick={handleBookingNow}
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
                >
                  Booking Sekarang
                </button>
              </div>
            </div>
          </div>

          {/* Portfolio */}
          {svcPortfolio.length > 0 && (
            <div className="mb-16">
              <h2 className="font-display text-2xl font-bold mb-6">
                Portofolio {selectedService.name}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {svcPortfolio.map((item) => (
                  <div key={item.id} className="aspect-square rounded-3xl overflow-hidden bg-secondary group">
                    <img
                      src={unsplash(item.photo, 420, 420)}
                      alt={item.style}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MUAs */}
          <div>
            <h2 className="font-display text-2xl font-bold mb-6">MUA Tersedia</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {svcMUAs.map((m) => (
                <div
                  key={m.id}
                  className="bg-card border border-border rounded-3xl p-5 text-center hover:border-primary/40 transition-colors"
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-secondary mx-auto mb-3">
                    <img src={unsplash(m.photo, 80, 80)} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="font-semibold text-sm">{m.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 mb-2">{m.experience}</div>
                  <div className="flex items-center justify-center gap-1">
                    <Star size={11} className="text-amber-400 fill-amber-400" />
                    <span className="text-xs font-medium">{m.rating}</span>
                    <span className="text-[10px] text-muted-foreground">({m.reviews})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ── BOOKING ───────────────────────────────────────────────────────────────

  const BookingView = () => {
    if (!selectedService) return null;

    return (
      <div className="pt-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12">
          <button
            onClick={() => goTo("service-detail")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors"
          >
            <ChevronLeft size={16} /> Kembali
          </button>
          <h1 className="font-display text-3xl font-bold mb-10">Formulir Booking</h1>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Form */}
            <div className="md:col-span-2 space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Nama Lengkap <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Masukkan nama lengkapmu"
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Tanggal Acara <span className="text-primary">*</span>
                  </label>
                  <input
                    type="date"
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm((f) => ({ ...f, date: e.target.value }))}
                    className="w-full border border-border rounded-xl px-4 py-3 text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Jam Mulai <span className="text-primary">*</span>
                  </label>
                  <input
                    type="time"
                    value={bookingForm.time}
                    onChange={(e) => setBookingForm((f) => ({ ...f, time: e.target.value }))}
                    className="w-full border border-border rounded-xl px-4 py-3 text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Alamat Lengkap <span className="text-primary">*</span>
                </label>
                <textarea
                  value={bookingForm.address}
                  onChange={(e) => setBookingForm((f) => ({ ...f, address: e.target.value }))}
                  placeholder="Jl. Contoh No. 123, Kecamatan, Kota, Provinsi"
                  rows={3}
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold mb-2">Catatan Tambahan</label>
                <textarea
                  value={bookingForm.notes}
                  onChange={(e) => setBookingForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="Contoh: ingin tampilan natural, kulit sensitif, referensi look dari Instagram @..."
                  rows={3}
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                />
              </div>

              {/* MUA selection */}
              <div>
                <label className="block text-sm font-semibold mb-3">Pilih MUA (Opsional)</label>
                <div className="grid grid-cols-2 gap-3">
                  {availableMUAs.map((m) => (
                    <button
                      key={m.id}
                      onClick={() =>
                        setBookingForm((f) => ({
                          ...f,
                          muaId: f.muaId === m.id ? null : m.id,
                        }))
                      }
                      className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all ${
                        bookingForm.muaId === m.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-secondary flex-shrink-0">
                        <img src={unsplash(m.photo, 48, 48)} alt={m.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold truncate">{m.name}</div>
                        <div className="flex items-center gap-0.5 mt-0.5">
                          <Star size={9} className="text-amber-400 fill-amber-400" />
                          <span className="text-[10px] text-muted-foreground">{m.rating}</span>
                        </div>
                      </div>
                      {bookingForm.muaId === m.id && (
                        <Check size={14} className="text-primary flex-shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold hover:opacity-90 transition-opacity mt-2"
              >
                Lanjut ke Checkout
              </button>
            </div>

            {/* Summary sidebar */}
            <div>
              <div className="bg-card border border-border rounded-3xl p-6 sticky top-20">
                <h3 className="font-display font-bold text-lg mb-4">Ringkasan</h3>
                <div className="h-36 rounded-2xl overflow-hidden bg-secondary mb-4">
                  <img
                    src={unsplash(selectedService.photo, 320, 160)}
                    alt={selectedService.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="font-semibold mb-1">{selectedService.name}</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1.5 mb-4">
                  <Clock size={11} /> {selectedService.duration}
                </div>

                {selectedMUA && (
                  <div className="flex items-center gap-3 mb-4 p-3 bg-secondary rounded-xl">
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-muted flex-shrink-0">
                      <img src={unsplash(selectedMUA.photo, 40, 40)} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold">{selectedMUA.name}</div>
                      <div className="text-[10px] text-muted-foreground">MUA terpilih</div>
                    </div>
                  </div>
                )}

                <div className="border-t border-border pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Layanan</span>
                    <span>{idr(selectedService.price)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Biaya layanan</span>
                    <span>{idr(10000)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base border-t border-border pt-3 mt-1">
                    <span>Total</span>
                    <span className="text-primary">{idr(selectedService.price + 10000)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ── CHECKOUT ──────────────────────────────────────────────────────────────

  const CheckoutView = () => {
    if (!selectedService) return null;

    const fmtDate = (d: string) =>
      d
        ? new Date(d).toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "-";

    return (
      <div className="pt-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12">
          <button
            onClick={() => goTo("booking")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors"
          >
            <ChevronLeft size={16} /> Kembali ke Formulir
          </button>
          <h1 className="font-display text-3xl font-bold mb-10">Checkout</h1>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              {/* Order details */}
              <div className="bg-card border border-border rounded-3xl p-7">
                <div className="flex items-center gap-2 mb-5">
                  <FileText size={16} className="text-primary" />
                  <h3 className="font-semibold">Detail Pesanan</h3>
                </div>
                <div className="space-y-3 text-sm">
                  {[
                    { label: "Layanan", value: selectedService.name },
                    { label: "Nama", value: bookingForm.name },
                    { label: "Tanggal", value: fmtDate(bookingForm.date) },
                    { label: "Jam", value: bookingForm.time || "-" },
                    { label: "Alamat", value: bookingForm.address },
                    ...(bookingForm.notes ? [{ label: "Catatan", value: bookingForm.notes }] : []),
                    ...(selectedMUA ? [{ label: "MUA", value: selectedMUA.name }] : []),
                  ].map((d) => (
                    <div key={d.label} className="flex gap-4">
                      <span className="text-muted-foreground w-20 flex-shrink-0">{d.label}</span>
                      <span className="font-medium">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment method */}
              <div className="bg-card border border-border rounded-3xl p-7">
                <div className="flex items-center gap-2 mb-5">
                  <CreditCard size={16} className="text-primary" />
                  <h3 className="font-semibold">Metode Pembayaran</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { id: "transfer", label: "Transfer Bank", desc: "BCA · BRI · Mandiri · BNI" },
                    { id: "qris", label: "QRIS", desc: "Semua e-wallet & mobile banking" },
                    { id: "cod", label: "Bayar di Tempat (COD)", desc: "Cash saat MUA datang ke lokasi" },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                        paymentMethod === method.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          paymentMethod === method.id ? "border-primary" : "border-muted-foreground"
                        }`}
                      >
                        {paymentMethod === method.id && (
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        )}
                      </div>
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                        className="sr-only"
                      />
                      <div>
                        <div className="text-sm font-semibold">{method.label}</div>
                        <div className="text-xs text-muted-foreground">{method.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handlePay}
                className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold hover:opacity-90 transition-opacity text-base"
              >
                Bayar Sekarang — {idr(selectedService.price + 10000)}
              </button>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-card border border-border rounded-3xl p-6 sticky top-20">
                <h3 className="font-display font-bold text-lg mb-5">Ringkasan Pembayaran</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{selectedService.name}</span>
                    <span>{idr(selectedService.price)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Biaya layanan</span>
                    <span>{idr(10000)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base border-t border-border pt-4 mt-2">
                    <span>Total</span>
                    <span className="text-primary">{idr(selectedService.price + 10000)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ── ORDER STATUS ──────────────────────────────────────────────────────────

  const OrderStatusView = () => {
    if (!order) return null;

    const statuses: OrderStatus[] = ["pending", "confirmed", "processing", "done"];
    const currentIdx = statuses.indexOf(order.status);

    const steps = [
      {
        key: "pending" as OrderStatus,
        label: "Menunggu Konfirmasi",
        desc: "Pesanan sedang menunggu konfirmasi dari admin atau MUA.",
        Icon: Clock,
      },
      {
        key: "confirmed" as OrderStatus,
        label: "Pembayaran Dikonfirmasi",
        desc: "Pembayaran telah diverifikasi dan diterima.",
        Icon: CheckCircle,
      },
      {
        key: "processing" as OrderStatus,
        label: "Sedang Diproses",
        desc: "MUA sedang dipersiapkan untuk datang ke lokasimu.",
        Icon: User,
      },
      {
        key: "done" as OrderStatus,
        label: "Layanan Selesai",
        desc: "Layanan telah selesai. Terima kasih telah menggunakan Natural Beauty!",
        Icon: Heart,
      },
    ];

    const fmtDate = (d: string) =>
      d
        ? new Date(d).toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "-";

    const paymentLabel: Record<string, string> = {
      transfer: "Transfer Bank",
      qris: "QRIS",
      cod: "Bayar di Tempat (COD)",
    };

    return (
      <div className="pt-16">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 py-12">
          {/* Success header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <Check size={32} className="text-primary" />
            </div>
            <h1 className="font-display text-3xl font-bold mb-2">Pesanan Berhasil!</h1>
            <p className="text-muted-foreground text-sm">
              ID Pesanan:{" "}
              <span className="font-mono font-semibold text-foreground">#{order.id}</span>
            </p>
          </div>

          {/* Status timeline */}
          <div className="bg-card border border-border rounded-3xl p-8 mb-6">
            <h3 className="font-semibold mb-8">Status Pesanan</h3>
            <div className="space-y-0">
              {steps.map((step, i) => {
                const idx = statuses.indexOf(step.key);
                const isActive = idx <= currentIdx;
                const isCurrent = step.key === order.status;
                const { Icon } = step;
                return (
                  <div key={step.key} className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                          isActive ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Icon size={17} />
                      </div>
                      {i < steps.length - 1 && (
                        <div
                          className={`w-0.5 h-10 transition-all duration-700 ${
                            isActive && idx < currentIdx ? "bg-primary" : "bg-border"
                          }`}
                        />
                      )}
                    </div>
                    <div className="pb-10">
                      <div
                        className={`text-sm font-semibold transition-colors ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {step.label}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">{step.desc}</div>
                      {isCurrent && order.status !== "done" && (
                        <div className="flex items-center gap-2 mt-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                          <span className="text-xs text-primary font-semibold">Status saat ini</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order details */}
          <div className="bg-card border border-border rounded-3xl p-7 mb-6">
            <h3 className="font-semibold mb-5">Detail Pesanan</h3>
            <div className="space-y-3 text-sm">
              {[
                { label: "Layanan", value: order.service.name },
                { label: "Tanggal", value: fmtDate(order.booking.date) },
                { label: "Jam", value: order.booking.time || "-" },
                { label: "Alamat", value: order.booking.address },
                ...(order.mua ? [{ label: "MUA", value: order.mua.name }] : []),
                { label: "Pembayaran", value: paymentLabel[order.payment] ?? order.payment },
                { label: "Total", value: idr(order.total) },
              ].map((d) => (
                <div key={d.label} className="flex gap-4">
                  <span className="text-muted-foreground w-24 flex-shrink-0">{d.label}</span>
                  <span className="font-medium">{d.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => goTo("home")}
              className="flex-1 border border-border py-3.5 rounded-2xl text-sm font-semibold hover:bg-secondary transition-colors"
            >
              Kembali ke Beranda
            </button>
            {order.status === "done" && !reviewDone && (
              <button
                onClick={() => setShowReview(true)}
                className="flex-1 bg-primary text-primary-foreground py-3.5 rounded-2xl text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Beri Ulasan
              </button>
            )}
            {reviewDone && (
              <div className="flex-1 bg-green-50 border border-green-200 text-green-700 py-3.5 rounded-2xl text-sm font-semibold text-center">
                ✓ Ulasan terkirim
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ── MAIN RENDER ───────────────────────────────────────────────────────────

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      <style>{`
        .font-display { font-family: 'Playfair Display', serif; }
        .font-mono { font-family: 'DM Mono', monospace; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <Navbar />

      {view === "home" && <HomeView />}
      {view === "service-detail" && <ServiceDetailView />}
      {view === "booking" && <BookingView />}
      {view === "checkout" && <CheckoutView />}
      {view === "order-status" && <OrderStatusView />}

      {/* ── LOGIN MODAL ── */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-card rounded-3xl p-8 w-full max-w-sm shadow-2xl border border-border">
            <div className="flex items-center justify-between mb-7">
              <h2 className="font-display text-2xl font-bold">Masuk</h2>
              <button
                onClick={() => setShowLogin(false)}
                className="text-muted-foreground hover:text-foreground p-1 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="email@contoh.com"
                    className="w-full border border-border rounded-xl pl-9 pr-4 py-3 text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Password</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-border rounded-xl pl-9 pr-10 py-3 text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogin}
              className="w-full mt-6 bg-primary text-primary-foreground py-3.5 rounded-2xl font-semibold hover:opacity-90 transition-opacity"
            >
              Masuk
            </button>
            <p className="text-center text-xs text-muted-foreground mt-5">
              Belum punya akun?{" "}
              <button className="text-primary underline underline-offset-4 font-semibold">
                Daftar sekarang
              </button>
            </p>
          </div>
        </div>
      )}

      {/* ── REVIEW MODAL ── */}
      {showReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-card rounded-3xl p-8 w-full max-w-sm shadow-2xl border border-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-bold">Beri Ulasan</h2>
              <button
                onClick={() => setShowReview(false)}
                className="text-muted-foreground hover:text-foreground p-1 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-muted-foreground mb-6">Bagaimana pengalamanmu dengan layanan Natural Beauty?</p>
            <div className="flex gap-2 justify-center mb-6">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  onMouseEnter={() => setReviewHover(s)}
                  onMouseLeave={() => setReviewHover(0)}
                  onClick={() => setReviewRating(s)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    size={36}
                    className={`transition-colors ${
                      s <= (reviewHover || reviewRating)
                        ? "text-amber-400 fill-amber-400"
                        : "text-muted"
                    }`}
                  />
                </button>
              ))}
            </div>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Ceritakan pengalamanmu (opsional)..."
              rows={4}
              className="w-full border border-border rounded-xl px-4 py-3 text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
            />
            <button
              onClick={() => {
                setReviewDone(true);
                setShowReview(false);
              }}
              className="w-full mt-5 bg-primary text-primary-foreground py-3.5 rounded-2xl font-semibold hover:opacity-90 transition-opacity"
            >
              Kirim Ulasan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
