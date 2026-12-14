import { z } from "zod";
import { siteConfig } from "@/config/site.config";

const navLinkSchema = z.object({
  id: z.string().min(1).max(60),
  label: z.string().trim().min(1).max(80),
  href: z.string().trim().min(1).max(300),
  newTab: z.boolean().default(false),
});

const heroSlideSchema = z.object({
  id: z.string().min(1).max(60),
  eyebrow: z.string().trim().max(80).default(""),
  title: z.string().trim().min(1).max(160),
  subtitle: z.string().trim().max(320).default(""),
  imageUrl: z.string().trim().max(500).default(""),
  imageAlt: z.string().trim().max(160).default(""),
  primaryCtaLabel: z.string().trim().max(60).default("Mulai belanja"),
  primaryCtaHref: z.string().trim().max(300).default("/shop"),
  secondaryCtaLabel: z.string().trim().max(60).default(""),
  secondaryCtaHref: z.string().trim().max(300).default(""),
  textAlign: z.enum(["left", "center"]).default("left"),
  overlayOpacity: z.number().min(0).max(90).default(55),
});

const productCarouselConfigSchema = z.object({
  enabled: z.boolean().default(true),
  title: z.string().trim().min(1).max(100),
  subtitle: z.string().trim().max(200).default(""),
  itemCount: z.number().int().min(4).max(20).default(12),
  visibleDesktop: z.enum(["3", "4", "5", "6"]).default("6"),
  orderby: z.enum(["date", "popularity", "rating", "price"]).default("date"),
  order: z.enum(["desc", "asc"]).default("desc"),
  categoryId: z.number().int().positive().nullable().default(null),
  featuredOnly: z.boolean().default(false),
  onSaleOnly: z.boolean().default(false),
  autoplay: z.boolean().default(false),
  intervalMs: z.number().int().min(3000).max(15000).default(5500),
  loop: z.boolean().default(true),
  showArrows: z.boolean().default(true),
  showDots: z.boolean().default(true),
  showViewAll: z.boolean().default(true),
  viewAllLabel: z.string().trim().max(60).default("Lihat semua"),
  viewAllHref: z.string().trim().max(200).default("/shop"),
});

const colorValueSchema = z
  .string()
  .trim()
  .min(3)
  .max(60)
  .regex(/^(#[0-9a-fA-F]{3,8}|oklch\([^;{}]+\)|rgb\([^;{}]+\)|hsl\([^;{}]+\))$/, "Format warna tidak valid");

export const storefrontSettingsSchema = z.object({
  general: z.object({
    header: z.object({
      logoType: z.enum(["text", "image"]).default("text"),
      logoText: z.string().trim().min(1).max(80).default(siteConfig.name),
      logoImageUrl: z.string().trim().max(500).default(""),
      logoHeightPx: z.number().int().min(20).max(80).default(32),
      showAccentDot: z.boolean().default(true),
      sticky: z.boolean().default(true),
      announcementEnabled: z.boolean().default(false),
      announcementText: z.string().trim().max(180).default(""),
      announcementLink: z.string().trim().max(300).default(""),
      showSearchLink: z.boolean().default(true),
      showAccountButton: z.boolean().default(true),
      showCartButton: z.boolean().default(true),
      navLinks: z.array(navLinkSchema).max(12),
    }),
    footer: z.object({
      logoType: z.enum(["text", "image"]).default("text"),
      logoText: z.string().trim().min(1).max(80).default(siteConfig.name),
      logoImageUrl: z.string().trim().max(500).default(""),
      description: z.string().trim().max(320).default(siteConfig.tagline),
      address: z
        .string()
        .trim()
        .max(240)
        .default(
          `${siteConfig.origin.address}, ${siteConfig.origin.city}, ${siteConfig.origin.state} ${siteConfig.origin.postalCode}`,
        ),
      email: z.string().trim().max(120).default(""),
      whatsapp: z.string().trim().max(30).default(siteConfig.whatsapp),
      copyrightText: z.string().trim().max(1000).default(`© ${new Date().getFullYear()} ${siteConfig.name}`),
      links: z.array(navLinkSchema).max(16),
      socialLinks: z.object({
        instagram: z.string().trim().max(300).default(""),
        tiktok: z.string().trim().max(300).default(""),
        facebook: z.string().trim().max(300).default(""),
        youtube: z.string().trim().max(300).default(""),
      }),
    }),
    seo: z.object({
      metaTitle: z.string().trim().min(1).max(120).default(`${siteConfig.name} | ${siteConfig.tagline}`),
      metaDescription: z.string().trim().max(300).default(siteConfig.description),
      ogImageUrl: z.string().trim().max(500).default(""),
      gtmId: z
        .string()
        .trim()
        .max(30)
        .refine((v) => v === "" || /^GTM-[A-Z0-9]+$/i.test(v), "Format GTM ID harus seperti GTM-XXXXXXX")
        .default(""),
      gaMeasurementId: z
        .string()
        .trim()
        .max(30)
        .refine((v) => v === "" || /^(G|UA)-[A-Z0-9-]+$/i.test(v), "Format Google Analytics ID harus seperti G-XXXXXXXXXX")
        .default(""),
      googleSiteVerification: z.string().trim().max(160).default(""),
      bingSiteVerification: z.string().trim().max(160).default(""),
      robotsIndex: z.boolean().default(true),
    }),
  }),
  appearance: z.object({
    general: z.object({
      colors: z.object({
        primary: colorValueSchema.default("#0d0e0c"),
        primaryForeground: colorValueSchema.default("#f9faf8"),
        accent: colorValueSchema.default("#c5e58b"),
        accentForeground: colorValueSchema.default("#0d0e0c"),
        background: colorValueSchema.default("#f1f2ee"),
        foreground: colorValueSchema.default("#0d0e0c"),
        card: colorValueSchema.default("#f9faf8"),
        border: colorValueSchema.default("#dfe2da"),
        sale: colorValueSchema.default("#d95338"),
        success: colorValueSchema.default("#2f7d4b"),
      }),
      typography: z.object({
        displayFont: z
          .enum(["Sora", "Plus Jakarta Sans", "Outfit", "DM Sans", "Bricolage Grotesque"])
          .default("Plus Jakarta Sans"),
        bodyFont: z.enum(["Manrope", "Plus Jakarta Sans", "DM Sans", "Instrument Sans", "Nunito Sans"]).default("Manrope"),
        baseFontSizePx: z.number().int().min(14).max(18).default(16),
      }),
      buttons: z.object({
        shape: z.enum(["pill", "rounded", "square"]).default("pill"),
        size: z.enum(["compact", "standard", "large"]).default("standard"),
        uppercase: z.boolean().default(false),
      }),
      borderRadiusRem: z.number().min(0).max(1.5).default(1),
    }),
    productSingle: z.object({
      galleryLayout: z.enum(["bottom", "side"]).default("bottom"),
      showCategories: z.boolean().default(true),
      showStockStatus: z.boolean().default(true),
      showWishlistButton: z.boolean().default(true),
      showShortDescription: z.boolean().default(true),
      showFullDescription: z.boolean().default(true),
      addToCartLabel: z.string().trim().min(1).max(60).default("Add to cart"),
      outOfStockLabel: z.string().trim().min(1).max(60).default("Stok habis"),
      showWhatsAppOrderButton: z.boolean().default(true),
      whatsAppButtonLabel: z.string().trim().min(1).max(60).default("Tanya via WhatsApp"),
    }),
    checkout: z.object({
      pageTitle: z.string().trim().min(1).max(80).default("Keranjang & Checkout"),
      showOriginBadge: z.boolean().default(true),
      showShippingCalculator: z.boolean().default(true),
      showOrderNotes: z.boolean().default(true),
      requirePhone: z.boolean().default(true),
      requirePostcode: z.boolean().default(true),
      submitButtonLabel: z.string().trim().min(1).max(60).default("Lanjut ke pembayaran"),
      securityNote: z
        .string()
        .trim()
        .max(200)
        .default(`Anda akan diarahkan ke halaman pembayaran aman ${siteConfig.name}.`),
    }),
    payment: z.object({
      mode: z.enum(["woocommerce_redirect", "custom_payment_page"]).default("woocommerce_redirect"),
      pageTitle: z.string().trim().min(1).max(80).default("Instruksi Pembayaran"),
      subtitle: z
        .string()
        .trim()
        .max(200)
        .default("Selesaikan pembayaran agar pesanan segera kami proses dari gudang Semarang."),
      instructions: z
        .string()
        .trim()
        .max(1000)
        .default(
          "Klik tombol Bayar via Gateway di bawah ini untuk memilih metode pembayaran resmi (Virtual Account, QRIS, Transfer Bank, atau Kartu), lalu simpan bukti transaksi Anda.",
        ),
      bankAccountsNote: z.string().trim().max(500).default(""),
      payButtonLabel: z.string().trim().min(1).max(60).default("Bayar Sekarang"),
      showWhatsAppConfirm: z.boolean().default(true),
      whatsAppConfirmLabel: z.string().trim().min(1).max(60).default("Konfirmasi Pembayaran via WhatsApp"),
    }),
    success: z.object({
      pageTitle: z.string().trim().min(1).max(80).default("Pesanan Berhasil Dibuat"),
      subtitle: z
        .string()
        .trim()
        .max(200)
        .default("Terima kasih telah berbelanja di JavaGadget. Detail pesanan telah dikirim ke email Anda."),
      message: z
        .string()
        .trim()
        .max(800)
        .default("Tim kami akan segera memverifikasi pembayaran dan menyiapkan pengiriman dari Semarang."),
      showOrderSummary: z.boolean().default(true),
      showWhatsAppButton: z.boolean().default(true),
      primaryCtaLabel: z.string().trim().min(1).max(60).default("Lacak Pesanan Saya"),
      primaryCtaHref: z.string().trim().min(1).max(200).default("/account"),
      secondaryCtaLabel: z.string().trim().max(60).default("Kembali Belanja"),
      secondaryCtaHref: z.string().trim().max(200).default("/shop"),
    }),
  }),
  heroSlider: z.object({
    enabled: z.boolean().default(true),
    autoplay: z.boolean().default(true),
    intervalMs: z.number().int().min(3000).max(15000).default(6000),
    showArrows: z.boolean().default(true),
    showDots: z.boolean().default(true),
    height: z.enum(["compact", "standard", "tall"]).default("standard"),
    slides: z.array(heroSlideSchema).min(1).max(8),
  }),
  carousels: z.object({
    latest: productCarouselConfigSchema,
    trending: productCarouselConfigSchema,
    bestSeller: productCarouselConfigSchema,
  }),
  updatedAt: z.string().optional(),
  updatedBy: z.string().optional(),
});

export type StorefrontSettings = z.infer<typeof storefrontSettingsSchema>;
export type NavLinkItem = z.infer<typeof navLinkSchema>;
export type HeroSlideItem = z.infer<typeof heroSlideSchema>;
export type ProductCarouselConfig = z.infer<typeof productCarouselConfigSchema>;
export type CarouselSlotKey = "latest" | "trending" | "bestSeller";

export function getDefaultStorefrontSettings(): StorefrontSettings {
  return storefrontSettingsSchema.parse({
    general: {
      header: {
        logoType: "text",
        logoText: siteConfig.name,
        logoImageUrl: "",
        logoHeightPx: 32,
        showAccentDot: true,
        sticky: true,
        announcementEnabled: false,
        announcementText: "",
        announcementLink: "",
        showSearchLink: true,
        showAccountButton: true,
        showCartButton: true,
        navLinks: siteConfig.nav.map((n, idx) => ({
          id: `nav-${idx + 1}`,
          label: n.label,
          href: n.to,
          newTab: false,
        })),
      },
      footer: {
        logoType: "text",
        logoText: siteConfig.name,
        logoImageUrl: "",
        description: siteConfig.tagline,
        address: `${siteConfig.origin.address}, ${siteConfig.origin.city}, ${siteConfig.origin.state} ${siteConfig.origin.postalCode}`,
        email: "",
        whatsapp: siteConfig.whatsapp,
        copyrightText: `© ${new Date().getFullYear()} ${siteConfig.name}`,
        links: siteConfig.nav.map((n, idx) => ({
          id: `footer-${idx + 1}`,
          label: n.label,
          href: n.to,
          newTab: false,
        })),
        socialLinks: {
          instagram: "",
          tiktok: "",
          facebook: "",
          youtube: "",
        },
      },
      seo: {
        metaTitle: `${siteConfig.name} | ${siteConfig.tagline}`,
        metaDescription: siteConfig.description,
        ogImageUrl: "",
        gtmId: "",
        gaMeasurementId: "",
        googleSiteVerification: "",
        bingSiteVerification: "",
        robotsIndex: true,
      },
    },
    appearance: {
      general: {
        colors: {
          primary: "#0d0e0c",
          primaryForeground: "#f9faf8",
          accent: "#c5e58b",
          accentForeground: "#0d0e0c",
          background: "#f1f2ee",
          foreground: "#0d0e0c",
          card: "#f9faf8",
          border: "#dfe2da",
          sale: "#d95338",
          success: "#2f7d4b",
        },
        typography: {
          displayFont: "Plus Jakarta Sans",
          bodyFont: "Manrope",
          baseFontSizePx: 16,
        },
        buttons: {
          shape: "pill",
          size: "standard",
          uppercase: false,
        },
        borderRadiusRem: 1,
      },
      productSingle: {
        galleryLayout: "bottom",
        showCategories: true,
        showStockStatus: true,
        showWishlistButton: true,
        showShortDescription: true,
        showFullDescription: true,
        addToCartLabel: "Add to cart",
        outOfStockLabel: "Stok habis",
        showWhatsAppOrderButton: true,
        whatsAppButtonLabel: "Tanya via WhatsApp",
      },
      checkout: {
        pageTitle: "Keranjang & Checkout",
        showOriginBadge: true,
        showShippingCalculator: true,
        showOrderNotes: true,
        requirePhone: true,
        requirePostcode: true,
        submitButtonLabel: "Lanjut ke pembayaran",
        securityNote: `Anda akan diarahkan ke halaman pembayaran aman ${siteConfig.name}.`,
      },
      payment: {
        mode: "woocommerce_redirect",
        pageTitle: "Instruksi Pembayaran",
        subtitle: "Selesaikan pembayaran agar pesanan segera kami proses dari gudang Semarang.",
        instructions:
          "Klik tombol Bayar Sekarang untuk melanjutkan ke gateway pembayaran resmi, lalu simpan bukti transaksi Anda.",
        bankAccountsNote: "",
        payButtonLabel: "Bayar Sekarang",
        showWhatsAppConfirm: true,
        whatsAppConfirmLabel: "Konfirmasi Pembayaran via WhatsApp",
      },
      success: {
        pageTitle: "Pesanan Berhasil Dibuat",
        subtitle: `Terima kasih telah berbelanja di ${siteConfig.name}. Detail pesanan telah dikirim ke email Anda.`,
        message: "Tim kami akan segera memverifikasi pembayaran dan menyiapkan pengiriman dari Semarang.",
        showOrderSummary: true,
        showWhatsAppButton: true,
        primaryCtaLabel: "Lacak Pesanan Saya",
        primaryCtaHref: "/account",
        secondaryCtaLabel: "Kembali Belanja",
        secondaryCtaHref: "/shop",
      },
    },
    heroSlider: {
      enabled: true,
      autoplay: true,
      intervalMs: 6000,
      showArrows: true,
      showDots: true,
      height: "standard",
      slides: [
        {
          id: "slide-1",
          eyebrow: siteConfig.name,
          title: siteConfig.tagline,
          subtitle: siteConfig.description,
          imageUrl: "",
          imageAlt: siteConfig.name,
          primaryCtaLabel: "Mulai belanja",
          primaryCtaHref: "/shop",
          secondaryCtaLabel: "Baca artikel",
          secondaryCtaHref: "/blog",
          textAlign: "left",
          overlayOpacity: 55,
        },
      ],
    },
    carousels: {
      latest: {
        enabled: true,
        title: "Latest Products",
        subtitle: "Produk dan perangkat teknologi terbaru di katalog kami.",
        itemCount: 12,
        visibleDesktop: "6",
        orderby: "date",
        order: "desc",
        categoryId: null,
        featuredOnly: false,
        onSaleOnly: false,
        autoplay: false,
        intervalMs: 5500,
        loop: true,
        showArrows: true,
        showDots: true,
        showViewAll: true,
        viewAllLabel: "Lihat semua",
        viewAllHref: "/shop?sort=new",
      },
      trending: {
        enabled: true,
        title: "Trending Products",
        subtitle: "Perangkat dan aksesori unggulan yang sedang banyak diminati.",
        itemCount: 12,
        visibleDesktop: "6",
        orderby: "rating",
        order: "desc",
        categoryId: null,
        featuredOnly: false,
        onSaleOnly: false,
        autoplay: true,
        intervalMs: 5500,
        loop: true,
        showArrows: true,
        showDots: true,
        showViewAll: true,
        viewAllLabel: "Lihat trending",
        viewAllHref: "/shop?sort=popular",
      },
      bestSeller: {
        enabled: true,
        title: "Best Seller Products",
        subtitle: "Pilihan favorit yang paling sering dipesan pelanggan.",
        itemCount: 12,
        visibleDesktop: "6",
        orderby: "popularity",
        order: "desc",
        categoryId: null,
        featuredOnly: false,
        onSaleOnly: false,
        autoplay: false,
        intervalMs: 6000,
        loop: true,
        showArrows: true,
        showDots: true,
        showViewAll: true,
        viewAllLabel: "Lihat terlaris",
        viewAllHref: "/shop?sort=popular",
      },
    },
  });
}

export function buildThemeStyleCss(settings: StorefrontSettings): string {
  const { colors, typography, buttons, borderRadiusRem } = settings.appearance.general;
  const btnRadius =
    buttons.shape === "pill" ? "9999px" : buttons.shape === "rounded" ? "0.625rem" : "0.1875rem";
  const btnHeight =
    buttons.size === "compact" ? "2.5rem" : buttons.size === "large" ? "3.25rem" : "2.875rem";

  return `:root {
  --radius: ${borderRadiusRem}rem;
  --background: ${colors.background};
  --foreground: ${colors.foreground};
  --card: ${colors.card};
  --card-foreground: ${colors.foreground};
  --popover: ${colors.card};
  --popover-foreground: ${colors.foreground};
  --primary: ${colors.primary};
  --primary-foreground: ${colors.primaryForeground};
  --accent: ${colors.accent};
  --accent-foreground: ${colors.accentForeground};
  --border: ${colors.border};
  --input: ${colors.border};
  --ring: ${colors.primary};
  --sale: ${colors.sale};
  --success: ${colors.success};
  --font-display: "${typography.displayFont}", ui-sans-serif, system-ui, sans-serif;
  --font-body: "${typography.bodyFont}", ui-sans-serif, system-ui, sans-serif;
  --btn-radius: ${btnRadius};
  --btn-height: ${btnHeight};
  --btn-transform: ${buttons.uppercase ? "uppercase" : "none"};
  --base-font-size: ${typography.baseFontSizePx}px;
}`;
}

export function buildGoogleFontsHref(settings: StorefrontSettings): string {
  const { displayFont, bodyFont } = settings.appearance.general.typography;
  const families = Array.from(new Set([displayFont, bodyFont])).map(
    (f) => `family=${encodeURIComponent(f)}:wght@400;500;600;700`,
  );
  return `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`;
}

const ALLOWED_FOOTER_TAGS = new Set([
  "a",
  "b",
  "br",
  "code",
  "div",
  "em",
  "i",
  "mark",
  "p",
  "small",
  "span",
  "strong",
  "sub",
  "sup",
  "u",
]);

function isSafeFooterHref(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;
  return /^(?:https?:|mailto:|tel:)/i.test(trimmed);
}

function escapeAttrValue(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Sanitizes footer copyright HTML in an SSR-safe way (no DOM dependency):
 * keeps safe inline/footer tags and vetted attributes while removing scripts,
 * event handlers, and unsafe URLs.
 */
export function sanitizeFooterHtml(input: string): string {
  if (!input) return "";

  const withoutDangerousBlocks = input.replace(
    /<\s*(script|style|iframe|object|embed|svg|form|textarea|noscript)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,
    "",
  );

  return withoutDangerousBlocks.replace(/<\s*(\/?)\s*([a-z0-9-]+)([^>]*)>/gi, (_match, slash: string, rawTag: string, rawAttrs: string) => {
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_FOOTER_TAGS.has(tag)) return "";

    if (slash) {
      return tag === "br" ? "" : `</${tag}>`;
    }
    if (tag === "br") return "<br />";

    const safeAttrs: string[] = [];
    let hasBlankTarget = false;
    let hasRel = false;

    const attrPattern = /([a-z][a-z0-9-]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/gi;
    let attrMatch: RegExpExecArray | null;
    while ((attrMatch = attrPattern.exec(rawAttrs)) !== null) {
      const name = (attrMatch[1] ?? "").toLowerCase();
      const value = (attrMatch[2] ?? attrMatch[3] ?? attrMatch[4] ?? "").trim();
      if (!name || name.startsWith("on")) continue;

      if (tag === "a" && name === "href") {
        if (isSafeFooterHref(value)) {
          safeAttrs.push(`href="${escapeAttrValue(value)}"`);
        }
      } else if (tag === "a" && name === "target") {
        if (value === "_blank" || value === "_self") {
          safeAttrs.push(`target="${value}"`);
          if (value === "_blank") hasBlankTarget = true;
        }
      } else if (tag === "a" && name === "rel") {
        if (value) {
          safeAttrs.push(`rel="${escapeAttrValue(value)}"`);
          hasRel = true;
        }
      } else if (name === "title" || name === "aria-label" || name === "class") {
        if (value) {
          safeAttrs.push(`${name}="${escapeAttrValue(value)}"`);
        }
      }
    }

    if (hasBlankTarget && !hasRel) {
      safeAttrs.push('rel="noopener noreferrer"');
    }

    return safeAttrs.length > 0 ? `<${tag} ${safeAttrs.join(" ")}>` : `<${tag}>`;
  });
}
