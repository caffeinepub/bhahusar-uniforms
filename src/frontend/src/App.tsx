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
import { useSubmitInquiry } from "@/hooks/useQueries";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Dumbbell,
  GraduationCap,
  HardHat,
  HeartPulse,
  MapPin,
  Menu,
  Package,
  Phone,
  Star,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const CATEGORIES = [
  {
    icon: GraduationCap,
    name: "School",
    desc: "Durable, comfortable uniforms for K-12 students",
    color: "from-blue-900/20 to-blue-900/5",
  },
  {
    icon: BookOpen,
    name: "College",
    desc: "Smart, professional attire for higher education",
    color: "from-indigo-900/20 to-indigo-900/5",
  },
  {
    icon: Dumbbell,
    name: "Sports",
    desc: "Performance gear for every sport and team",
    color: "from-red-900/20 to-red-900/5",
  },
  {
    icon: Briefcase,
    name: "Corporate",
    desc: "Tailored professional uniforms for your brand",
    color: "from-slate-900/20 to-slate-900/5",
  },
  {
    icon: HardHat,
    name: "Industrial",
    desc: "Safety-compliant workwear for every industry",
    color: "from-orange-900/20 to-orange-900/5",
  },
  {
    icon: HeartPulse,
    name: "Hospital",
    desc: "Hygienic, comfortable medical uniforms",
    color: "from-teal-900/20 to-teal-900/5",
  },
];

const STATS = [
  { icon: Star, value: "38+", label: "Years of Excellence" },
  { icon: Users, value: "5000+", label: "Happy Clients" },
  { icon: Package, value: "50,000+", label: "Uniforms Delivered" },
  { icon: Award, value: "6", label: "Uniform Categories" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary shadow-navy-lg py-2"
          : "bg-primary/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          className="flex items-center gap-3 text-primary-foreground no-underline bg-transparent border-0 p-0 cursor-pointer"
          onClick={() => handleNav("#home")}
          data-ocid="nav.link"
        >
          <img
            src="/assets/generated/bhahusar-logo-transparent.dim_120x120.png"
            alt="Bhahusar Uniforms Logo"
            width={40}
            height={40}
            className="object-contain"
          />
          <div className="leading-none">
            <div className="font-display font-bold text-xl tracking-widest text-primary-foreground">
              BHAHUSAR
            </div>
            <div className="text-[10px] tracking-[0.35em] text-accent font-body font-semibold uppercase">
              UNIFORMS
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              className="text-primary-foreground/80 hover:text-accent text-sm font-body font-semibold tracking-wide transition-colors duration-200 no-underline uppercase"
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-body font-bold tracking-wide uppercase px-5"
            onClick={() => handleNav("#contact")}
            data-ocid="nav.primary_button"
          >
            Get a Quote
          </Button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden text-primary-foreground p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary border-t border-primary-foreground/10"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.href);
                  }}
                  className="text-primary-foreground/80 hover:text-accent py-2 text-sm font-body font-semibold tracking-wide uppercase transition-colors no-underline"
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-body font-bold uppercase mt-2"
                onClick={() => handleNav("#contact")}
                data-ocid="nav.primary_button"
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  const handleScroll = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      data-ocid="hero.section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/uploads/2f5804d2-f58b-4610-b440-2394aa0839f6-2.jpeg')`,
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-primary/90" />

      {/* Decorative diagonal stripe */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] opacity-10"
          style={{
            background:
              "repeating-linear-gradient(45deg, oklch(0.45 0.20 22) 0px, oklch(0.45 0.20 22) 2px, transparent 2px, transparent 20px)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Est badge */}
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 text-accent px-4 py-1.5 rounded-full text-xs font-body font-bold tracking-[0.2em] uppercase mb-6">
            <Star size={12} className="fill-current" />
            Established Since 1986
            <Star size={12} className="fill-current" />
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-none mb-4">
            Think Uniform..
            <br />
            <span className="text-accent italic">Think Bhahusar</span>
          </h1>

          <p className="font-body text-primary-foreground/80 text-lg md:text-xl tracking-widest uppercase mb-10">
            First Choice For Uniforms · Since 1986
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-body font-bold text-base tracking-wide uppercase px-10 py-6 shadow-lg"
              onClick={handleScroll}
              data-ocid="hero.primary_button"
            >
              Get a Quote
              <ArrowRight className="ml-2" size={18} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-body font-semibold text-base tracking-wide uppercase px-8 py-6"
              onClick={() =>
                document
                  .querySelector("#categories")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="hero.secondary_button"
            >
              Our Uniforms
            </Button>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-primary-foreground/15 pt-10"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="mx-auto mb-2 text-accent" size={22} />
              <div className="font-display text-3xl font-bold text-primary-foreground">
                {stat.value}
              </div>
              <div className="font-body text-xs text-primary-foreground/60 tracking-wide uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section
      id="categories"
      data-ocid="categories.section"
      className="py-24 bg-background"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent font-bold tracking-[0.3em] uppercase text-sm mb-3">
            What We Make
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Uniform Categories
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-accent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-ocid={`categories.item.${i + 1}`}
              className="group relative bg-card border border-border rounded-xl p-8 hover:shadow-navy-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-default"
            >
              {/* Gradient bg on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl`}
              />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center mb-5 transition-colors duration-300">
                  <cat.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {cat.name} Uniforms
                </h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  {cat.desc}
                </p>
                <div className="mt-4 flex items-center gap-1 text-accent font-body font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Get a Quote <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-24 bg-secondary"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-navy-lg">
              <img
                src="/assets/uploads/IMG_8665-3.jpeg"
                alt="Bhahusar Uniforms store front"
                className="w-full h-[420px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 md:-right-6 bg-primary text-primary-foreground rounded-xl px-6 py-4 shadow-navy-lg">
              <div className="font-display text-3xl font-bold text-accent">
                1986
              </div>
              <div className="font-body text-xs text-primary-foreground/80 tracking-widest uppercase">
                Est. Since
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:pl-6"
          >
            <p className="font-body text-accent font-bold tracking-[0.3em] uppercase text-sm mb-3">
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Manufactures of All Type of Uniforms
            </h2>
            <p className="font-body text-muted-foreground text-base leading-relaxed mb-4">
              Since 1986, Bhahusar Uniforms has been the most trusted name in
              uniform manufacturing in Sagar, Karnataka. For nearly four
              decades, we have equipped schools, colleges, sports teams,
              corporations, industries, and hospitals with high-quality,
              perfectly crafted uniforms.
            </p>
            <p className="font-body text-muted-foreground text-base leading-relaxed mb-8">
              We specialize in{" "}
              <strong className="text-foreground">bulk orders</strong>,
              delivering perfectly personalized uniforms for your entire team —
              on time, every time. From embroidery and printing to custom fabric
              selection, every detail is handled in-house.
            </p>

            {/* Key points */}
            {[
              "Custom embroidery & logo printing",
              "Bulk orders with fast turnaround",
              "All sizes, all fabrics, all categories",
              "GST registered & verified business",
            ].map((point) => (
              <div key={point} className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="text-accent flex-shrink-0" size={18} />
                <span className="font-body text-foreground text-sm">
                  {point}
                </span>
              </div>
            ))}

            <div className="mt-8">
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-body font-bold uppercase tracking-wide px-8 py-5"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                data-ocid="about.primary_button"
              >
                Order Now
                <ArrowRight className="ml-2" size={16} />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const images = [
    {
      src: "/assets/uploads/IMG_8470-4.jpeg",
      alt: "School uniforms showcase",
      caption: "School Uniforms",
    },
    {
      src: "/assets/uploads/a91e8719-0879-42c9-be3f-6d44129eed20-1.jpeg",
      alt: "Bhahusar Uniforms branding",
      caption: "Our Brand",
    },
    {
      src: "/assets/uploads/IMG_8665-3.jpeg",
      alt: "Bhahusar store",
      caption: "Our Store — Sagar, Karnataka",
    },
    {
      src: "/assets/uploads/2f5804d2-f58b-4610-b440-2394aa0839f6-2.jpeg",
      alt: "Bhahusar brand poster",
      caption: "Think Uniform.. Think Bhahusar",
    },
  ];

  return (
    <section
      id="gallery"
      data-ocid="gallery.section"
      className="py-24 bg-background"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent font-bold tracking-[0.3em] uppercase text-sm mb-3">
            Visual Showcase
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Gallery
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-accent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative group rounded-xl overflow-hidden shadow-md hover:shadow-navy-lg transition-shadow duration-300 ${
                i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  i === 0 ? "h-72 sm:h-full min-h-[320px]" : "h-48"
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-body text-primary-foreground text-sm font-semibold">
                  {img.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    uniformType: "",
    quantity: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutateAsync, isPending } = useSubmitInquiry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.uniformType) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await mutateAsync(formData);
      setSubmitted(true);
    } catch {
      toast.error(
        "Something went wrong. Please try again or call us directly.",
      );
    }
  };

  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="py-24 bg-primary"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent font-bold tracking-[0.3em] uppercase text-sm mb-3">
            Bulk Orders Welcome
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
            Get a Free Quote
          </h2>
          <p className="font-body text-primary-foreground/70 mt-4 max-w-xl mx-auto">
            Tell us about your requirement and we'll get back to you with the
            best pricing for your order.
          </p>
          <div className="mt-4 w-16 h-0.5 bg-accent mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-bold text-primary-foreground mb-8">
              Visit or Call Us
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-accent" size={20} />
                </div>
                <div>
                  <div className="font-body font-bold text-primary-foreground mb-1">
                    Our Address
                  </div>
                  <div className="font-body text-primary-foreground/70 text-sm leading-relaxed">
                    1st Floor, S.P.M. Road,
                    <br />
                    SAGAR - 577401,
                    <br />
                    Karnataka, India
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-accent" size={20} />
                </div>
                <div>
                  <div className="font-body font-bold text-primary-foreground mb-1">
                    Phone Numbers
                  </div>
                  <a
                    href="tel:+919739607588"
                    className="font-body text-primary-foreground/70 hover:text-accent text-sm block transition-colors no-underline"
                    data-ocid="contact.link"
                  >
                    +91 97396 07588
                  </a>
                  <a
                    href="tel:+918722537925"
                    className="font-body text-primary-foreground/70 hover:text-accent text-sm block transition-colors no-underline"
                    data-ocid="contact.link"
                  >
                    +91 87225 37925
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <SiWhatsapp className="text-accent" size={20} />
                </div>
                <div>
                  <div className="font-body font-bold text-primary-foreground mb-1">
                    WhatsApp
                  </div>
                  <a
                    href="https://wa.me/919739607588"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-primary-foreground/70 hover:text-accent text-sm block transition-colors no-underline"
                    data-ocid="contact.link"
                  >
                    Message us on WhatsApp
                  </a>
                </div>
              </div>

              <div className="mt-8 p-5 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5">
                <div className="font-body text-xs text-primary-foreground/50 tracking-widest uppercase mb-1">
                  GSTIN
                </div>
                <div className="font-body text-primary-foreground/80 font-mono text-sm">
                  29CETPK1346G1Z5
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center py-16"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle2 className="text-green-400 mb-4" size={56} />
                  <h3 className="font-display text-2xl font-bold text-primary-foreground mb-3">
                    Inquiry Submitted!
                  </h3>
                  <p className="font-body text-primary-foreground/70 mb-6">
                    Thank you! We'll contact you within 24 hours with a custom
                    quote for your uniform requirement.
                  </p>
                  <Button
                    variant="outline"
                    className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        phone: "",
                        uniformType: "",
                        quantity: "",
                        message: "",
                      });
                    }}
                    data-ocid="contact.secondary_button"
                  >
                    Submit Another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="font-body text-primary-foreground/80 text-xs uppercase tracking-wide"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, name: e.target.value }))
                        }
                        className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus-visible:ring-accent"
                        data-ocid="contact.name.input"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="font-body text-primary-foreground/80 text-xs uppercase tracking-wide"
                      >
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Your phone"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, phone: e.target.value }))
                        }
                        className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus-visible:ring-accent"
                        data-ocid="contact.phone.input"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="font-body text-primary-foreground/80 text-xs uppercase tracking-wide">
                        Uniform Type *
                      </Label>
                      <Select
                        value={formData.uniformType}
                        onValueChange={(v) =>
                          setFormData((p) => ({ ...p, uniformType: v }))
                        }
                      >
                        <SelectTrigger
                          className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground focus:ring-accent"
                          data-ocid="contact.uniformtype.select"
                        >
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            "School",
                            "College",
                            "Sports",
                            "Corporate",
                            "Industrial",
                            "Hospital",
                            "Other",
                          ].map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="quantity"
                        className="font-body text-primary-foreground/80 text-xs uppercase tracking-wide"
                      >
                        Quantity
                      </Label>
                      <Input
                        id="quantity"
                        placeholder="e.g. 100 pieces"
                        value={formData.quantity}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            quantity: e.target.value,
                          }))
                        }
                        className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus-visible:ring-accent"
                        data-ocid="contact.quantity.input"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="font-body text-primary-foreground/80 text-xs uppercase tracking-wide"
                    >
                      Additional Details
                    </Label>
                    <Textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us about your requirement — fabric, color, logo, delivery timeline..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, message: e.target.value }))
                      }
                      className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus-visible:ring-accent resize-none"
                      data-ocid="contact.message.textarea"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-body font-bold tracking-wide uppercase py-5 text-base"
                    data-ocid="contact.submit_button"
                  >
                    {isPending ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-accent-foreground/40 border-t-accent-foreground rounded-full animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Inquiry
                        <ArrowRight size={16} />
                      </span>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/bhahusar-logo-transparent.dim_120x120.png"
                alt="Bhahusar Uniforms Logo"
                width={36}
                height={36}
                className="object-contain"
              />
              <div className="leading-none">
                <div className="font-display font-bold text-xl tracking-widest text-primary-foreground">
                  BHAHUSAR
                </div>
                <div className="text-[10px] tracking-[0.35em] text-accent font-body font-semibold uppercase">
                  UNIFORMS
                </div>
              </div>
            </div>
            <p className="font-body text-primary-foreground/60 text-sm leading-relaxed">
              First Choice For Uniforms. Manufacturers of all type of uniforms
              since 1986.
            </p>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-body font-bold text-primary-foreground/80 uppercase tracking-widest text-xs mb-4">
              Find Us
            </h4>
            <p className="font-body text-primary-foreground/60 text-sm leading-relaxed mb-2">
              1st Floor, S.P.M. Road,
              <br />
              SAGAR - 577401, Karnataka, India
            </p>
            <p className="font-body text-xs text-primary-foreground/40">
              GSTIN: 29CETPK1346G1Z5
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-bold text-primary-foreground/80 uppercase tracking-widest text-xs mb-4">
              Contact
            </h4>
            <a
              href="tel:+919739607588"
              className="font-body text-primary-foreground/60 hover:text-accent text-sm block mb-1 transition-colors no-underline"
            >
              +91 97396 07588
            </a>
            <a
              href="tel:+918722537925"
              className="font-body text-primary-foreground/60 hover:text-accent text-sm block mb-1 transition-colors no-underline"
            >
              +91 87225 37925
            </a>
            <a
              href="https://wa.me/919739607588"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-primary-foreground/60 hover:text-accent text-sm block transition-colors no-underline mt-3 flex items-center gap-2"
            >
              <SiWhatsapp size={14} /> WhatsApp Us
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-primary-foreground/40 text-xs">
            © {year} Bhahusar Uniforms. All rights reserved.
          </p>
          <p className="font-body text-primary-foreground/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors no-underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFAB() {
  return (
    <motion.a
      href="https://wa.me/919739607588"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-colors no-underline"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat on WhatsApp"
      data-ocid="contact.button"
    >
      <SiWhatsapp className="text-white" size={28} />
    </motion.a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <CategoriesSection />
        <AboutSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
