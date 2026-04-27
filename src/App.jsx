import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BatteryCharging,
  Bluetooth,
  Check,
  ChevronRight,
  Globe2,
  Menu,
  PackageCheck,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
  X,
  Zap,
} from "lucide-react";

/*
  Analytics placeholders
  Replace the IDs below before production:
  - GA_MEASUREMENT_ID: e.g. G-XXXXXXXXXX
  - META_PIXEL_ID: e.g. 123456789012345

  In a real Shopify/headless deployment, place these scripts inside the <head>.
*/
const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";
const META_PIXEL_ID = "META_PIXEL_ID";

const copy = {
  en: {
    badge: "Global shipping · 3C accessories",
    nav: ["Products", "Features", "Reviews", "FAQ"],
    heroTitle: "Premium 3C Accessories Built for Everyday Mobility",
    heroText:
      "Fast-charging cables, magnetic power banks, wireless audio and protective essentials — curated for modern cross-border shoppers.",
    cta: "Shop Best Sellers",
    secondaryCta: "View Bundle Deals",
    heroNote: "Free shipping over $49 · 30-day returns",
    stat1: "4.8/5 rating",
    stat2: "72h dispatch",
    stat3: "30-day returns",
    featured: "Featured Products",
    featuredSub: "High-conversion product cards inspired by clean Shopify storefronts.",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    sale: "Sale",
    featuresTitle: "Made for Cross-Border Conversion",
    featuresSub:
      "Clear benefits, simple pricing, trust signals, and mobile-first structure help shoppers decide faster.",
    reviewsTitle: "Loved by everyday tech users",
    reviewsSub: "Realistic review blocks designed to build confidence before checkout.",
    faqTitle: "Frequently Asked Questions",
    footerCtaTitle: "Upgrade your daily tech setup today",
    footerCtaText:
      "Bundle essentials and save more. Perfect for phones, tablets, laptops, travel and remote work.",
    footerCta: "Start Shopping",
    footerText: "Demo landing page. Replace products, prices, policies and tracking IDs before launch.",
    lang: "中文",
  },
  zh: {
    badge: "全球发货 · 3C配件",
    nav: ["产品", "亮点", "评价", "问答"],
    heroTitle: "为日常出行打造的高质感 3C 配件",
    heroText:
      "快充数据线、磁吸充电宝、无线耳机与防护配件，一站式满足跨境消费者的手机、平板、电脑和旅行需求。",
    cta: "查看热卖产品",
    secondaryCta: "查看组合优惠",
    heroNote: "$49 以上包邮 · 30 天退换",
    stat1: "4.8/5 评分",
    stat2: "72小时发货",
    stat3: "30天退换",
    featured: "精选产品",
    featuredSub: "参考 Shopify 优秀店铺结构设计，简洁、清晰、适合转化。",
    addToCart: "加入购物车",
    buyNow: "立即购买",
    sale: "优惠",
    featuresTitle: "为跨境转化而设计",
    featuresSub:
      "突出卖点、清晰价格、信任背书和移动端优先结构，让用户更快做出购买决策。",
    reviewsTitle: "真实科技用户喜爱的日常配件",
    reviewsSub: "评价区用于增强下单前的信任感，适合广告落地页使用。",
    faqTitle: "常见问题",
    footerCtaTitle: "今天就升级你的日常数码装备",
    footerCtaText:
      "组合购买更划算，适合手机、平板、笔记本、旅行和远程办公场景。",
    footerCta: "开始选购",
    footerText: "演示落地页。上线前请替换产品、价格、政策和追踪 ID。",
    lang: "EN",
  },
};

const productData = {
  en: [
    {
      name: "MagCharge 10K Power Bank",
      desc: "Slim magnetic wireless power bank with USB-C fast charging.",
      price: "$39.99",
      compare: "$59.99",
      icon: BatteryCharging,
      tag: "Best Seller",
    },
    {
      name: "100W Braided USB-C Cable",
      desc: "Durable nylon cable for phones, tablets and laptops.",
      price: "$12.99",
      compare: "$19.99",
      icon: Zap,
      tag: "Fast Charge",
    },
    {
      name: "AirBuds Lite Wireless Earbuds",
      desc: "Low-latency audio, clear calls and pocket-friendly case.",
      price: "$29.99",
      compare: "$49.99",
      icon: Bluetooth,
      tag: "New Arrival",
    },
  ],
  zh: [
    {
      name: "MagCharge 10000mAh 磁吸充电宝",
      desc: "轻薄磁吸无线充电宝，支持 USB-C 快充。",
      price: "$39.99",
      compare: "$59.99",
      icon: BatteryCharging,
      tag: "热卖款",
    },
    {
      name: "100W 编织 USB-C 快充线",
      desc: "耐磨尼龙编织线，适配手机、平板和笔记本。",
      price: "$12.99",
      compare: "$19.99",
      icon: Zap,
      tag: "快充推荐",
    },
    {
      name: "AirBuds Lite 无线蓝牙耳机",
      desc: "低延迟音频、清晰通话，小巧便携充电盒。",
      price: "$29.99",
      compare: "$49.99",
      icon: Bluetooth,
      tag: "新品上架",
    },
  ],
};

const featureData = {
  en: [
    {
      icon: Truck,
      title: "Worldwide delivery",
      text: "Optimized for cross-border shipping with clear delivery expectations.",
    },
    {
      icon: ShieldCheck,
      title: "Safe checkout",
      text: "Designed with payment trust signals and buyer-friendly policies.",
    },
    {
      icon: PackageCheck,
      title: "Bundle ready",
      text: "Use bundles and volume discounts to lift average order value.",
    },
    {
      icon: Sparkles,
      title: "Modern product story",
      text: "Clean visuals and benefit-led sections keep attention on conversion.",
    },
  ],
  zh: [
    {
      icon: Truck,
      title: "全球配送",
      text: "适合跨境发货场景，突出明确的物流与配送预期。",
    },
    {
      icon: ShieldCheck,
      title: "安全结账",
      text: "展示支付信任感和对买家友好的售后政策。",
    },
    {
      icon: PackageCheck,
      title: "适合组合销售",
      text: "通过套装和多件优惠提升客单价。",
    },
    {
      icon: Sparkles,
      title: "现代产品叙事",
      text: "用简洁视觉和利益点模块，让用户注意力集中在下单上。",
    },
  ],
};

const reviews = {
  en: [
    ["The power bank snaps perfectly to my phone and feels premium.", "Mia R."],
    ["Cable quality is much better than cheap marketplace options.", "Daniel K."],
    ["Clean store design, easy checkout, fast shipping updates.", "Sofia L."],
  ],
  zh: [
    ["磁吸很稳，手感也比普通充电宝高级很多。", "Mia R."],
    ["线材质量明显比便宜货好，充电也很快。", "Daniel K."],
    ["页面很清爽，下单简单，物流更新也及时。", "Sofia L."],
  ],
};

const faqs = {
  en: [
    ["Do you ship worldwide?", "Yes. This template is designed for global delivery messaging. Update the shipping regions before launch."],
    ["Can I use this with Shopify?", "Yes. You can convert this page into a Shopify theme section or use it in a headless storefront."],
    ["Where do I add tracking IDs?", "Replace GA_MEASUREMENT_ID and META_PIXEL_ID placeholders in the code."],
  ],
  zh: [
    ["支持全球发货吗？", "支持。这个模板已经按全球配送表达设计，上线前请替换真实可配送地区。"],
    ["可以用于 Shopify 吗？", "可以。你可以把这个页面改成 Shopify 主题 Section，也可以用于 Headless 店铺。"],
    ["追踪代码在哪里替换？", "把代码里的 GA_MEASUREMENT_ID 和 META_PIXEL_ID 替换成你的真实 ID。"],
  ],
};

function TrackingPlaceholders() {
  return (
    <>
      {/* Google Analytics placeholder */}
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `,
        }}
      />

      {/* Meta Pixel placeholder */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `,
        }}
      />
    </>
  );
}

export default function CrossBorderLandingPage() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];

  const products = useMemo(() => productData[lang], [lang]);
  const features = useMemo(() => featureData[lang], [lang]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <main className="min-h-screen bg-stone-50 text-zinc-950">
      <TrackingPlaceholders />

      <div className="sticky top-0 z-50 border-b border-zinc-200/80 bg-stone-50/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <button
            onClick={() => scrollTo("top")}
            className="flex items-center gap-2 text-left"
            aria-label="Go to top"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-white shadow-sm">
              <Zap size={20} />
            </span>
            <span>
              <span className="block text-base font-black tracking-tight">VoltNest</span>
              <span className="block text-xs text-zinc-500">3C Essentials</span>
            </span>
          </button>

          <nav className="hidden items-center gap-8 md:flex">
            {t.nav.map((item, index) => (
              <button
                key={item}
                onClick={() => scrollTo(["products", "features", "reviews", "faq"][index])}
                className="text-sm font-medium text-zinc-600 transition hover:text-zinc-950"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "zh" : "en")}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold shadow-sm transition hover:border-zinc-300"
            >
              <Globe2 size={16} />
              {t.lang}
            </button>
            <button className="hidden rounded-full bg-zinc-950 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-zinc-800 sm:inline-flex">
              {t.buyNow}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-full border border-zinc-200 bg-white p-2 md:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
            <div className="grid gap-2">
              {t.nav.map((item, index) => (
                <button
                  key={item}
                  onClick={() => scrollTo(["products", "features", "reviews", "faq"][index])}
                  className="rounded-xl px-3 py-3 text-left text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <section id="top" className="relative overflow-hidden">
        <div className="absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-200/30 blur-3xl" />
        <div className="absolute right-0 top-32 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="relative z-10"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 shadow-sm">
              <Sparkles size={16} className="text-amber-500" />
              {t.badge}
            </div>
            <h1 className="max-w-2xl text-4xl font-black tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-600">{t.heroText}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => scrollTo("products")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-4 text-base font-bold text-white shadow-lg shadow-zinc-900/15 transition hover:-translate-y-0.5 hover:bg-zinc-800"
              >
                {t.cta}
                <ChevronRight size={18} />
              </button>
              <button
                onClick={() => scrollTo("products")}
                className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-4 text-base font-bold text-zinc-900 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300"
              >
                {t.secondaryCta}
              </button>
            </div>
            <p className="mt-4 text-sm font-medium text-zinc-500">{t.heroNote}</p>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
              {[t.stat1, t.stat2, t.stat3].map((stat) => (
                <div key={stat} className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm">
                  <div className="text-sm font-black text-zinc-950">{stat}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative z-10"
          >
            <div className="relative mx-auto max-w-md rounded-[2rem] border border-zinc-200 bg-white p-4 shadow-2xl shadow-zinc-900/10 sm:p-5">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-zinc-950 via-zinc-800 to-zinc-700 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-zinc-300">VoltNest Bundle</p>
                    <h2 className="mt-1 text-2xl font-black">Power Travel Kit</h2>
                  </div>
                  <div className="rounded-full bg-white/10 p-3">
                    <ShoppingCart size={24} />
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-3xl bg-white/10 p-4 backdrop-blur">
                    <BatteryCharging size={32} />
                    <p className="mt-4 text-sm font-semibold">10K MagSafe Bank</p>
                  </div>
                  <div className="rounded-3xl bg-white/10 p-4 backdrop-blur">
                    <Zap size={32} />
                    <p className="mt-4 text-sm font-semibold">100W USB-C Cable</p>
                  </div>
                </div>

                <div className="mt-6 rounded-3xl bg-white p-4 text-zinc-950">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-zinc-500">Bundle Price</span>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Save 24%</span>
                  </div>
                  <div className="mt-2 flex items-end justify-between">
                    <div>
                      <span className="text-3xl font-black">$49.99</span>
                      <span className="ml-2 text-sm text-zinc-400 line-through">$65.98</span>
                    </div>
                    <div className="flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-4 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-xl sm:-left-8">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-emerald-100 p-2 text-emerald-700">
                    <Check size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-black">Secure checkout</p>
                    <p className="text-xs text-zinc-500">Visa · PayPal · Apple Pay</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{t.featured}</h2>
            <p className="mt-3 max-w-2xl text-zinc-600">{t.featuredSub}</p>
          </div>
          <div className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-bold text-zinc-600 shadow-sm">
            🔥 Bundle & save more
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <motion.article
                key={product.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group overflow-hidden rounded-[2rem] border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-900/10"
              >
                <div className="relative flex h-60 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-zinc-100 to-zinc-200">
                  <div className="absolute left-4 top-4 rounded-full bg-zinc-950 px-3 py-1 text-xs font-bold text-white">
                    {product.tag}
                  </div>
                  <div className="rounded-[2rem] bg-white p-10 shadow-xl shadow-zinc-900/10 transition group-hover:scale-105">
                    <Icon size={72} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="p-2 pt-5">
                  <div className="mb-2 flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                    <span className="ml-1 text-xs font-bold text-zinc-500">4.8</span>
                  </div>
                  <h3 className="text-xl font-black tracking-tight">{product.name}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-600">{product.desc}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-black">{product.price}</span>
                      <span className="ml-2 text-sm text-zinc-400 line-through">{product.compare}</span>
                    </div>
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-600">
                      {t.sale}
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <button className="rounded-full border border-zinc-200 bg-white px-4 py-3 text-sm font-bold transition hover:border-zinc-300">
                      {t.addToCart}
                    </button>
                    <button className="rounded-full bg-zinc-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-zinc-800">
                      {t.buyNow}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="features" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{t.featuresTitle}</h2>
            <p className="mt-4 text-zinc-600">{t.featuresSub}</p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[2rem] border border-zinc-200 bg-stone-50 p-6 shadow-sm">
                  <div className="mb-5 inline-flex rounded-2xl bg-zinc-950 p-3 text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-black">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{t.reviewsTitle}</h2>
          <p className="mt-3 text-zinc-600">{t.reviewsSub}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {reviews[lang].map(([text, name]) => (
            <div key={name} className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-lg font-semibold leading-8 text-zinc-800">“{text}”</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-950 text-sm font-black text-white">
                  {name.slice(0, 1)}
                </div>
                <div>
                  <p className="font-black">{name}</p>
                  <p className="text-sm text-zinc-500">Verified buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-black tracking-tight sm:text-4xl">{t.faqTitle}</h2>
          <div className="mt-10 grid gap-4">
            {faqs[lang].map(([q, a]) => (
              <div key={q} className="rounded-[1.5rem] border border-zinc-200 bg-stone-50 p-6">
                <h3 className="font-black">{q}</h3>
                <p className="mt-2 leading-7 text-zinc-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-zinc-950 p-8 text-white shadow-2xl shadow-zinc-900/20 sm:p-12 lg:p-16">
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <h2 className="text-3xl font-black tracking-tight sm:text-5xl">{t.footerCtaTitle}</h2>
              <p className="mt-4 max-w-2xl text-zinc-300">{t.footerCtaText}</p>
            </div>
            <button
              onClick={() => scrollTo("products")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-base font-black text-zinc-950 transition hover:-translate-y-0.5 hover:bg-zinc-100"
            >
              {t.footerCta}
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 px-4 py-8 text-center text-sm text-zinc-500 sm:px-6 lg:px-8">
        <p>{t.footerText}</p>
        <p className="mt-2">© 2026 VoltNest. All rights reserved.</p>
      </footer>
    </main>
  );
}
