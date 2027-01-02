"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  FolderKanban,
  Globe,
  KeyRound,
  Layers,
  LayoutGrid,
  Loader2,
  Mail,
  MessageCircle,
  Monitor,
  Palette,
  PanelTop,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SubpageHero } from "@/components/SubpageHero";
import { getProPageCopy, type ProPageUiCopy } from "@/components/proPageCopy";
import { UI_COPY } from "@/data/translations/uiCopy";
import { WIZZLY_META } from "@/data/wizzlyData";
import { KOFI_CHECKOUT_ENABLED } from "@/lib/paymentChannels";
import { useSiteLang } from "@/lib/sitePreferences";

declare global {
  interface Window {
    snap?: {
      pay: (
        snapToken: string,
        callbacks?: {
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

type OrderStatus = "pending" | "paid" | "failed" | "expired" | "refunded";

interface CheckoutConfig {
  configured: boolean;
  isSandbox: boolean;
  amountIdr: number;
  basePriceIdr: number;
  promoActive: boolean;
  effectiveDiscountPercent: number;
  savingsIdr: number;
  promoLabel: string | null;
  promoEndsAt: number | null;
  currency: string;
  maxDevices: number;
  clientKey: string | null;
  snapJsUrl: string;
  emailConfigured: boolean;
  kofiConfigured: boolean;
  kofiUrl: string;
  kofiPriceUsd: number;
  kofiBasePriceUsd: number;
  kofiPromoActive: boolean;
  kofiPromoLabel: string | null;
  kofiPromoEndsAt: number | null;
  kofiEffectiveDiscountPercent: number;
  kofiSavingsUsd: number;
}

interface StoredOrderSession {
  orderId: string;
  orderToken: string;
  email: string;
  amountIdr: number;
  snapToken?: string | null;
  redirectUrl?: string | null;
  createdAt: number;
}

interface OrderStatusData {
  orderId: string;
  status: OrderStatus;
  amountIdr: number;
  currency: string;
  email: string;
  paymentType: string | null;
  paidAt: number | null;
  licenseKey: string | null;
  emailConfigured: boolean;
  emailSent: boolean;
  emailError: string | null;
  redirectUrl: string | null;
  snapToken: string | null;
  isSandbox: boolean;
}

interface RecoveredLicenseData {
  orderId: string;
  provider?: string;
  email: string;
  status: OrderStatus;
  amountIdr: number;
  currency: string;
  paymentType: string | null;
  paidAt: number | null;
  licenseKey: string | null;
  licenseStatus: string | null;
  devicesUsed: number;
  maxDevices: number;
  redirectUrl: string | null;
}

function formatOrderAmount(amount: number, currency?: string | null): string {
  const cur = (currency ?? "IDR").trim().toUpperCase();
  if (cur === "USD") {
    return `$${(amount / 100).toFixed(2)} USD`;
  }
  if (cur !== "IDR") {
    return `${(amount / 100).toFixed(2)} ${cur}`;
  }
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function downloadLicenseBackupFile(params: {
  licenseKey: string;
  orderId: string;
  email: string;
  amountIdr: number;
  currency?: string;
}) {
  const lines = [
    "========================================",
    "       WIZZLY PRO LIFETIME LICENSE      ",
    "========================================",
    "",
    `License Key : ${params.licenseKey}`,
    `Order ID    : ${params.orderId}`,
    `Email       : ${params.email}`,
    `Amount Paid : ${formatOrderAmount(params.amountIdr, params.currency)}`,
    `Quota       : Up to 2 Windows PCs (Lifetime)`,
    "",
    "How to Activate / Cara Aktivasi:",
    "1. Open Wizzly on Windows.",
    "2. Go to Settings -> Wizzly Pro.",
    "3. Paste the License Key into 'Redeem License Key' and click Redeem Key.",
    "",
    "Having trouble redeeming directly in the app?",
    "Update Wizzly and activate via browser:",
    "https://wizzly.web.id/pro/activate/",
    "",
    "Need to look up your key again later?",
    "Visit https://wizzly.web.id/pro/ -> Find My License (Email + Order / Transaction ID).",
    "",
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `wizzly-pro-license-${params.orderId}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

import { DEFAULT_PRO_PRICE } from "@/lib/proPrice";

const DEFAULT_PRICE_IDR = DEFAULT_PRO_PRICE.idr;
const DEFAULT_KOFI_URL = "https://ko-fi.com/s/06637f73c1";
const DEFAULT_KOFI_USD = DEFAULT_PRO_PRICE.usd;
const LAST_ORDER_STORAGE_KEY = "wizzly_pro_last_order_v1";

function orderStorageKey(orderId: string): string {
  return `wizzly_pro_order_v1_${orderId}`;
}

function saveOrderSession(session: StoredOrderSession) {
  try {
    const raw = JSON.stringify(session);
    localStorage.setItem(orderStorageKey(session.orderId), raw);
    localStorage.setItem(LAST_ORDER_STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function readOrderSession(orderId?: string | null): StoredOrderSession | null {
  try {
    const raw = orderId
      ? localStorage.getItem(orderStorageKey(orderId))
      : localStorage.getItem(LAST_ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredOrderSession>;
    if (typeof parsed.orderId === "string" && typeof parsed.orderToken === "string") {
      return {
        orderId: parsed.orderId,
        orderToken: parsed.orderToken,
        email: typeof parsed.email === "string" ? parsed.email : "",
        amountIdr: typeof parsed.amountIdr === "number" ? parsed.amountIdr : DEFAULT_PRICE_IDR,
        snapToken: parsed.snapToken ?? null,
        redirectUrl: parsed.redirectUrl ?? null,
        createdAt: typeof parsed.createdAt === "number" ? parsed.createdAt : Date.now(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function formatIdr(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

let cachedSnapLoadPromise: Promise<boolean> | null = null;
let cachedSnapScriptSrc: string | null = null;

function loadSnapScript(snapJsUrl: string, clientKey: string): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.snap?.pay) return Promise.resolve(true);

  if (cachedSnapLoadPromise && cachedSnapScriptSrc === snapJsUrl) {
    return cachedSnapLoadPromise;
  }

  cachedSnapScriptSrc = snapJsUrl;
  cachedSnapLoadPromise = new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      if (!ok) {
        cachedSnapLoadPromise = null;
      }
      resolve(ok);
    };

    const timer = window.setTimeout(() => finish(Boolean(window.snap?.pay)), 6000);

    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-wizzly-midtrans-snap="true"]`
    );
    if (existing) {
      if (existing.dataset.loaded === "true") {
        finish(Boolean(window.snap?.pay));
        return;
      }
      if (existing.dataset.loaded === "error") {
        existing.remove();
      } else {
        existing.addEventListener("load", () => finish(Boolean(window.snap?.pay)), { once: true });
        existing.addEventListener("error", () => finish(false), { once: true });
        return;
      }
    }

    const script = document.createElement("script");
    script.src = snapJsUrl;
    script.async = true;
    script.dataset.clientKey = clientKey;
    script.dataset.wizzlyMidtransSnap = "true";
    script.onload = () => {
      script.dataset.loaded = "true";
      finish(Boolean(window.snap?.pay));
    };
    script.onerror = () => {
      script.dataset.loaded = "error";
      finish(false);
    };
    document.head.appendChild(script);
  });

  return cachedSnapLoadPromise;
}

function formatPaymentType(raw: string | null, p: ProPageUiCopy): string {
  if (!raw) return p.awaitingMethod;
  const map: Record<string, string> = {
    qris: "QRIS",
    gopay: "GoPay",
    shopeepay: "ShopeePay",
    bank_transfer: "Virtual Account",
    echannel: "Mandiri Bill (VA)",
    permata: "Permata VA",
    credit_card: p.creditCard,
    cstore: "Alfamart / Indomaret",
    kofi_shop: "Ko-fi Shop (PayPal / Card)",
  };
  return map[raw.toLowerCase()] ?? raw.replace(/_/g, " ").toUpperCase();
}

export function ProCheckoutPage() {
  const { lang, setLang } = useSiteLang("en");
  const isId = lang === "id";
  const p = getProPageCopy(lang);
  const dateLocale = isId ? "id-ID" : lang === "zh-cn" ? "zh-CN" : lang === "zh-hant" ? "zh-TW" : lang === "pt-br" ? "pt-BR" : lang;
  const nav = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;

  const [config, setConfig] = useState<CheckoutConfig>({
    configured: true,
    isSandbox: false,
    amountIdr: DEFAULT_PRICE_IDR,
    basePriceIdr: 49_000,
    promoActive: false,
    effectiveDiscountPercent: 0,
    savingsIdr: 0,
    promoLabel: null,
    promoEndsAt: null,
    currency: "IDR",
    maxDevices: 2,
    clientKey: null,
    snapJsUrl: "https://app.sandbox.midtrans.com/snap/snap.js",
    emailConfigured: false,
    kofiConfigured: KOFI_CHECKOUT_ENABLED,
    kofiUrl: DEFAULT_KOFI_URL,
    kofiPriceUsd: DEFAULT_KOFI_USD,
    kofiBasePriceUsd: DEFAULT_KOFI_USD,
    kofiPromoActive: false,
    kofiPromoLabel: null,
    kofiPromoEndsAt: null,
    kofiEffectiveDiscountPercent: 0,
    kofiSavingsUsd: 0,
  });
  const [configLoaded, setConfigLoaded] = useState(false);
  const [payRegion, setPayRegion] = useState<"midtrans" | "kofi">(isId ? "midtrans" : "kofi");

  // Sync currency/region automatically with selected site language (id -> IDR, others -> USD)
  useEffect(() => {
    setPayRegion(isId ? "midtrans" : "kofi");
  }, [isId]);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [termsWarning, setTermsWarning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [activeSession, setActiveSession] = useState<StoredOrderSession | null>(null);
  const [savedLastOrder, setSavedLastOrder] = useState<StoredOrderSession | null>(null);
  const [orderStatus, setOrderStatus] = useState<OrderStatusData | null>(null);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [openingSnap, setOpeningSnap] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  const [resendingEmail, setResendingEmail] = useState(false);
  const [resendNotice, setResendNotice] = useState<string | null>(null);

  const [cardMode, setCardMode] = useState<"buy" | "recover">("buy");
  const [recoverEmail, setRecoverEmail] = useState("");
  const [recoverOrderId, setRecoverOrderId] = useState("");
  const [recovering, setRecovering] = useState(false);
  const [recoverError, setRecoverError] = useState<string | null>(null);
  const [recoveredData, setRecoveredData] = useState<RecoveredLicenseData | null>(null);
  const [copiedRecoveredKey, setCopiedRecoveredKey] = useState(false);

  const pollTimerRef = useRef<number | null>(null);
  const pollCountRef = useRef(0);

  const stopPolling = useCallback(() => {
    if (pollTimerRef.current !== null) {
      window.clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }, []);

  const fetchOrderStatus = useCallback(
    async (session: StoredOrderSession, opts?: { silent?: boolean }): Promise<OrderStatusData | null> => {
      if (!opts?.silent) setCheckingStatus(true);
      try {
        const res = await fetch("/api/checkout/status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: session.orderId,
            orderToken: session.orderToken,
          }),
        });
        const data = (await res.json().catch(() => null)) as
          | (OrderStatusData & { ok?: boolean; message?: string })
          | null;

        if (!res.ok || !data?.ok) {
          if (!opts?.silent) {
            setErrorMsg(data?.message || p.errStatusCheck);
          }
          return null;
        }

        setErrorMsg(null);
        setOrderStatus(data);
        return data;
      } catch {
        if (!opts?.silent) {
          setErrorMsg(p.errNetwork);
        }
        return null;
      } finally {
        if (!opts?.silent) setCheckingStatus(false);
      }
    },
    [p]
  );

  const startPollingOrder = useCallback(
    (session: StoredOrderSession) => {
      stopPolling();
      pollCountRef.current = 0;

      const tick = async () => {
        const result = await fetchOrderStatus(session, { silent: pollCountRef.current > 0 });
        if (result && result.status !== "pending") {
          stopPolling();
          return;
        }
        pollCountRef.current += 1;
        if (pollCountRef.current < 40) {
          pollTimerRef.current = window.setTimeout(tick, 3500);
        }
      };

      void tick();
    },
    [fetchOrderStatus, stopPolling]
  );

  // Load live checkout config + detect redirect return (?order_id=...) or saved session
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/checkout", { method: "GET", cache: "no-store" });
        const data = (await res.json().catch(() => null)) as
          | (CheckoutConfig & { ok?: boolean })
          | null;
        if (!cancelled && res.ok && data?.ok) {
          const amountIdr =
            typeof data.amountIdr === "number" ? data.amountIdr : DEFAULT_PRICE_IDR;
          const basePriceIdr =
            typeof data.basePriceIdr === "number" ? data.basePriceIdr : amountIdr;
          setConfig({
            configured: Boolean(data.configured),
            isSandbox: Boolean(data.isSandbox),
            amountIdr,
            basePriceIdr,
            promoActive: Boolean(data.promoActive && basePriceIdr > amountIdr),
            effectiveDiscountPercent:
              typeof data.effectiveDiscountPercent === "number"
                ? data.effectiveDiscountPercent
                : 0,
            savingsIdr:
              typeof data.savingsIdr === "number"
                ? data.savingsIdr
                : Math.max(0, basePriceIdr - amountIdr),
            promoLabel: typeof data.promoLabel === "string" ? data.promoLabel : null,
            promoEndsAt: typeof data.promoEndsAt === "number" ? data.promoEndsAt : null,
            currency: data.currency || "IDR",
            maxDevices: typeof data.maxDevices === "number" ? data.maxDevices : 2,
            clientKey: data.clientKey ?? null,
            snapJsUrl: data.snapJsUrl || "https://app.sandbox.midtrans.com/snap/snap.js",
            emailConfigured: Boolean(data.emailConfigured),
            kofiConfigured:
              KOFI_CHECKOUT_ENABLED &&
              (typeof data.kofiConfigured === "boolean" ? data.kofiConfigured : true),
            kofiUrl:
              typeof data.kofiUrl === "string" && data.kofiUrl.trim()
                ? data.kofiUrl.trim()
                : DEFAULT_KOFI_URL,
            kofiPriceUsd:
              typeof data.kofiPriceUsd === "number" && data.kofiPriceUsd > 0
                ? data.kofiPriceUsd
                : DEFAULT_KOFI_USD,
            kofiBasePriceUsd:
              typeof data.kofiBasePriceUsd === "number" && data.kofiBasePriceUsd > 0
                ? data.kofiBasePriceUsd
                : typeof data.kofiPriceUsd === "number" && data.kofiPriceUsd > 0
                  ? data.kofiPriceUsd
                  : DEFAULT_KOFI_USD,
            kofiPromoActive: Boolean(data.kofiPromoActive),
            kofiPromoLabel: typeof data.kofiPromoLabel === "string" ? data.kofiPromoLabel : null,
            kofiPromoEndsAt:
              typeof data.kofiPromoEndsAt === "number" ? data.kofiPromoEndsAt : null,
            kofiEffectiveDiscountPercent:
              typeof data.kofiEffectiveDiscountPercent === "number"
                ? data.kofiEffectiveDiscountPercent
                : 0,
            kofiSavingsUsd: typeof data.kofiSavingsUsd === "number" ? data.kofiSavingsUsd : 0,
          });
          // Preload Midtrans Snap.js early so popup opens instantly when user clicks Pay / Continue
          if (data.clientKey && (data.snapJsUrl || "https://app.sandbox.midtrans.com/snap/snap.js")) {
            void loadSnapScript(
              data.snapJsUrl || "https://app.sandbox.midtrans.com/snap/snap.js",
              data.clientKey
            );
          }
        }
      } catch {
        // Keep fallback UI defaults
      } finally {
        if (!cancelled) setConfigLoaded(true);
      }
    })();

    const params = new URLSearchParams(window.location.search);
    const urlOrderId = params.get("order_id");
    const lastSaved = readOrderSession(null);
    if (lastSaved) {
      setSavedLastOrder(lastSaved);
    }

    if (urlOrderId) {
      const matched = readOrderSession(urlOrderId);
      if (matched) {
        setActiveSession(matched);
        startPollingOrder(matched);
      } else {
        setErrorMsg(p.errOrderMissing(urlOrderId));
      }
    }

    return () => {
      cancelled = true;
      stopPolling();
    };
  }, [p, startPollingOrder, stopPolling]);

  const openSnapOrRedirect = useCallback(
    async (
      session: StoredOrderSession,
      snapToken: string | null | undefined,
      redirectUrl: string | null | undefined,
      clientKey: string | null | undefined,
      snapJsUrl: string | null | undefined
    ) => {
      setOpeningSnap(true);
      setErrorMsg(null);
      try {
        if (snapToken && clientKey && snapJsUrl) {
          const loaded = await loadSnapScript(snapJsUrl, clientKey);
          if (loaded && window.snap?.pay) {
            window.snap.pay(snapToken, {
              onSuccess: () => {
                setOpeningSnap(false);
                startPollingOrder(session);
              },
              onPending: () => {
                setOpeningSnap(false);
                startPollingOrder(session);
              },
              onError: () => {
                setOpeningSnap(false);
                setErrorMsg(p.errMidtransFail);
                void fetchOrderStatus(session);
              },
              onClose: () => {
                setOpeningSnap(false);
                void fetchOrderStatus(session);
              },
            });
            // Midtrans Snap renders an overlay iframe asynchronously; re-enable button shortly after
            window.setTimeout(() => setOpeningSnap(false), 1800);
            return;
          }
        }

        if (redirectUrl) {
          window.location.href = redirectUrl;
          return;
        }
      } finally {
        window.setTimeout(() => setOpeningSnap(false), 2000);
      }
    },
    [fetchOrderStatus, p, startPollingOrder]
  );

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setResendNotice(null);

    if (!agreedTerms) {
      setTermsWarning(true);
      setErrorMsg(p.errAgreeTerms);
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setErrorMsg(p.errInvalidEmail);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cleanEmail,
          name: name.trim() || undefined,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        orderId?: string;
        orderToken?: string;
        amountIdr?: number;
        snapToken?: string;
        redirectUrl?: string;
        clientKey?: string | null;
        snapJsUrl?: string;
        isSandbox?: boolean;
      } | null;

      if (!res.ok || !data?.ok || !data.orderId || !data.orderToken) {
        setErrorMsg(data?.message || p.errCheckoutInit);
        return;
      }

      const session: StoredOrderSession = {
        orderId: data.orderId,
        orderToken: data.orderToken,
        email: cleanEmail,
        amountIdr: data.amountIdr ?? config.amountIdr,
        snapToken: data.snapToken ?? null,
        redirectUrl: data.redirectUrl ?? null,
        createdAt: Date.now(),
      };
      saveOrderSession(session);
      setSavedLastOrder(session);
      setActiveSession(session);
      setOrderStatus({
        orderId: session.orderId,
        status: "pending",
        amountIdr: session.amountIdr,
        currency: "IDR",
        email: cleanEmail,
        paymentType: null,
        paidAt: null,
        licenseKey: null,
        emailConfigured: config.emailConfigured,
        emailSent: false,
        emailError: null,
        redirectUrl: session.redirectUrl ?? null,
        snapToken: session.snapToken ?? null,
        isSandbox: Boolean(data.isSandbox ?? config.isSandbox),
      });

      // Keep URL synced with order_id so reload preserves context
      try {
        const nextUrl = `${window.location.pathname}?order_id=${encodeURIComponent(session.orderId)}`;
        window.history.replaceState(null, "", nextUrl);
      } catch {
        // ignore
      }

      await openSnapOrRedirect(
        session,
        data.snapToken,
        data.redirectUrl,
        data.clientKey ?? config.clientKey,
        data.snapJsUrl ?? config.snapJsUrl
      );
    } catch {
      setErrorMsg(p.errCheckoutConn);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyLicense = async () => {
    if (!orderStatus?.licenseKey) return;
    try {
      await navigator.clipboard.writeText(orderStatus.licenseKey);
      setCopiedKey(true);
      window.setTimeout(() => setCopiedKey(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyRecoveredKey = async () => {
    if (!recoveredData?.licenseKey) return;
    try {
      await navigator.clipboard.writeText(recoveredData.licenseKey);
      setCopiedRecoveredKey(true);
      window.setTimeout(() => setCopiedRecoveredKey(false), 2200);
    } catch {
      // ignore
    }
  };

  const handleRecoverSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecoverError(null);
    setRecoveredData(null);

    const cleanEmail = recoverEmail.trim().toLowerCase();
    const cleanOrderId = recoverOrderId.trim().toUpperCase().replace(/\s+/g, "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setRecoverError(p.errRecoverEmail);
      return;
    }
    const looksValidMidtrans = /^WIZZ-[A-Z0-9-]{6,32}$/.test(cleanOrderId);
    const looksValidKofi = /^(KOFI-)?[A-Z0-9-]{8,64}$/.test(cleanOrderId);
    if (!looksValidMidtrans && !looksValidKofi) {
      setRecoverError(p.errRecoverOrder);
      return;
    }

    setRecovering(true);
    try {
      const res = await fetch("/api/license/recover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, orderId: cleanOrderId }),
      });
      const data = (await res.json().catch(() => null)) as
        | (RecoveredLicenseData & { ok?: boolean; message?: string })
        | null;

      if (!res.ok || !data?.ok) {
        setRecoverError(data?.message || p.errRecoverNotFound);
        return;
      }

      setRecoveredData(data);
    } catch {
      setRecoverError(p.errNetwork);
    } finally {
      setRecovering(false);
    }
  };

  const handleResendEmail = async () => {
    if (!activeSession) return;
    setResendingEmail(true);
    setResendNotice(null);
    try {
      const res = await fetch("/api/checkout/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: activeSession.orderId,
          orderToken: activeSession.orderToken,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        email?: string;
      } | null;
      if (res.ok && data?.ok) {
        setResendNotice(p.errResendOk(data.email ?? activeSession.email));
        setOrderStatus((prev) => (prev ? { ...prev, emailSent: true, emailError: null } : prev));
      } else {
        setResendNotice(data?.message || p.errResendFail);
      }
    } catch {
      setResendNotice(p.errServerConn);
    } finally {
      setResendingEmail(false);
    }
  };

  const handleResetToForm = () => {
    stopPolling();
    setActiveSession(null);
    setOrderStatus(null);
    setErrorMsg(null);
    setResendNotice(null);
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch {
      // ignore
    }
  };

  const proFeatures = [
    {
      icon: FolderKanban,
      tint: "bg-[#FFD24A] text-[#10204A]",
      title: isId ? "Dock Pro Modular & App Folders" : "Modular Dock Pro & App Folders",
      desc: isId
        ? "Susun pulau Dock sendiri dengan modul musik, 4 jam, cincin agenda, Kamar Mini hewan, & lilin fokus — plus folder kaca 2×2."
        : "Build modular Dock islands with music, 4 clocks, agenda ring, mini pet room, & focus candle — plus 2×2 glass folders.",
    },
    {
      icon: Sparkles,
      tint: "bg-[#1557E6] text-white",
      title: isId ? "Wizzly AI Pro (Multi-Profil & Monitor)" : "Wizzly AI Pro (Multi-Profile & Monitor)",
      desc: isId
        ? "Tetap BYOK tanpa langganan: multi-profil AI, Widget Monitor AI di desktop, konteks clipboard 1 klik, & preset prompt."
        : "Still BYOK with no subscription: multi-profile switching, AI Monitor desktop widget, clipboard context, & prompt presets.",
    },
    {
      icon: Calendar,
      tint: "bg-emerald-500 text-white",
      title: isId ? "Google Calendar 2 Arah & Agenda Kerja" : "Two-Way Google Calendar & Work Agenda",
      desc: isId
        ? "Login sekali untuk tambah/ubah/hapus acara langsung dari Wizzly (offline queue) plus widget Agenda Kerja & tombol Gabung."
        : "Sign in once for two-way event sync with offline queueing, plus the Work Agenda widget with one-click meeting Join.",
    },
    {
      icon: Monitor,
      tint: "bg-[#0EA5E9] text-white",
      title: isId ? "Multi-Monitor Dock & Dynamic Island" : "Multi-Monitor Dock & Dynamic Island",
      desc: isId
        ? "Tampilkan bersamaan di 2+ layar dengan ukuran ikon, Auto-Hide, Reserve Space per monitor, & Active-Screen Emphasis."
        : "Run on 2+ screens simultaneously with per-display icon sizing, Auto-Hide, Reserve Space, & Active-Screen Emphasis.",
    },
    {
      icon: PanelTop,
      tint: "bg-indigo-500 text-white",
      title: isId ? "Top Menu Bar & Hot Corners" : "Top Menu Bar & Hot Corners",
      desc: isId
        ? "Gaya Tahoe adaptif, Seamless, & Frosted dengan Alt+Drag, plus 15 aksi sudut layar otomatis berhenti saat game fullscreen."
        : "Adaptive Tahoe, Seamless, & Frosted styles with Alt+Drag, plus 15 screen-corner actions that pause in fullscreen games.",
    },
    {
      icon: LayoutGrid,
      tint: "bg-violet-500 text-white",
      title: isId ? "Window Tiling & Workspaces" : "Window Tiling & Workspaces",
      desc: isId
        ? "Tata jendela 50/50, 1/3, 2×2, pindah antar monitor beda DPI, & ganti mode kerja (Coding, Design, Gaming) dalam 1 klik."
        : "Snap windows into halves, thirds, or 2×2 grids across displays, and switch full workspaces in a single click.",
    },
    {
      icon: Layers,
      tint: "bg-orange-500 text-white",
      title: isId ? "Lirik Poster, Widget Foto & Animasi Notch" : "Poster Lyrics, Photo Widget & Notch Idle",
      desc: isId
        ? "Mode lirik Poster layar penuh, 12 kebiasaan + hewan pilihan, Kamera Instan & Kenangan, Pixel Pet, & Langit Hidup."
        : "Fullscreen kinetic Poster lyrics, 12 habits + pet picker, Instant Camera & Memories, Pixel Pet, & Live Sky.",
    },
    {
      icon: Palette,
      tint: "bg-rose-500 text-white",
      title: isId ? "Tema Ikut Wallpaper 2.0 & Quick Convert" : "Follow Wallpaper 2.0 & Quick Convert",
      desc: isId
        ? "Preset Kalem/Cahaya/Kabut, 6 gradasi kustom dari wallpaper, plus konversi gambar/file offline langsung di tab Convert Notch."
        : "Calm/Light/Mist presets, 6 custom wallpaper gradients, plus offline image/file conversion inside the Notch.",
    },
    {
      icon: BadgeCheck,
      tint: "bg-slate-700 text-white",
      title: isId
        ? `Lisensi Seumur Hidup (${config.maxDevices} PC) + Update Gratis`
        : `Lifetime License (${config.maxDevices} PCs) + Free Updates`,
      desc: isId
        ? `Sekali bayar tanpa langganan untuk hingga ${config.maxDevices} PC (Store & .exe), mudah dipindah ke laptop baru kapan saja.`
        : `One payment with no subscription for up to ${config.maxDevices} PCs (Store & .exe), easily transferable anytime.`,
    },
  ];

  const intlUnderMaintenance = !KOFI_CHECKOUT_ENABLED && payRegion === "kofi";
  const effectiveCardMode = intlUnderMaintenance ? "recover" : cardMode;

  const activePromo = payRegion === "kofi" ? config.kofiPromoActive : config.promoActive;
  const heroPriceText =
    payRegion === "kofi"
      ? `$${config.kofiPriceUsd.toFixed(2)} USD`
      : formatIdr(config.amountIdr);
  const heroBasePriceText =
    payRegion === "kofi"
      ? config.kofiPromoActive && config.kofiBasePriceUsd > config.kofiPriceUsd
        ? `$${config.kofiBasePriceUsd.toFixed(2)}`
        : null
      : config.promoActive && config.basePriceIdr > config.amountIdr
        ? formatIdr(config.basePriceIdr)
        : null;
  const heroPromoBadge =
    payRegion === "kofi"
      ? config.kofiPromoActive
        ? config.kofiPromoLabel || (config.kofiEffectiveDiscountPercent > 0 ? `-${config.kofiEffectiveDiscountPercent}%` : "PROMO")
        : null
      : config.promoActive
        ? config.promoLabel || (config.effectiveDiscountPercent > 0 ? `-${config.effectiveDiscountPercent}%` : "PROMO")
        : null;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader lang={lang} onSelectLang={setLang} />

      <SubpageHero
        title={
          <>
            {p.heroTitleBefore}
            <span className="mt-1 inline-block rounded-2xl bg-[#10204A] px-3.5 py-0.5 text-[#FFD24A] dark:bg-white dark:text-[#09090B] sm:mt-0">
              Wizzly Pro
            </span>
          </>
        }
        subtitle={p.heroSub}
      >
        <div className="flex flex-col items-center gap-3">
          {configLoaded && config.isSandbox && (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-black/10 px-3 py-1 text-[12px] font-bold dark:bg-white/10">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>Midtrans Sandbox Mode</span>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#checkout"
              className="tap inline-flex h-12 items-center gap-2.5 rounded-full bg-[#10204A] px-7 text-[15px] font-bold text-white shadow-[0_12px_28px_rgba(16,32,74,0.22)] transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-[#09090B] dark:shadow-none"
            >
              <span>{p.heroCtaBuy}</span>
              <span className="rounded-full bg-[#FFD24A] px-2.5 py-0.5 text-[12px] font-extrabold text-[#10204A]">
                {heroPriceText}
              </span>
            </a>
            <a
              href="#pro-features"
              className="tap inline-flex h-12 items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-[14.5px] font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--tint-soft)]"
            >
              {p.heroCtaIncluded}
            </a>
          </div>
          <p className="text-[13.5px] font-semibold opacity-75">
            {heroBasePriceText && (
              <>
                <span className="line-through">{heroBasePriceText}</span>
                {" · "}
              </>
            )}
            {activePromo && heroPromoBadge ? `${heroPromoBadge} · ` : ""}
            {p.heroOneTime(config.maxDevices)}
          </p>
        </div>
      </SubpageHero>

      <main className="mx-auto max-w-[1120px] px-4 pb-16 pt-4 sm:px-6">
        {/* STANDOUT VISUAL BENTO GRID (3x2) */}
        <section id="pro-features" className="scroll-mt-24">
          <div className="mx-auto max-w-[580px] text-center">
            <h2 className="font-display text-[28px] font-bold sm:text-[38px]">
              {p.bentoTitle}
            </h2>
            <p className="mt-2 text-[15.5px] text-[var(--text-secondary)]">
              {p.bentoSub}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* 1. Dock Pro Modular */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
              <div className="flex h-[116px] items-center justify-center gap-2 rounded-[18px] bg-gradient-to-br from-[#1557E6] to-[#0E42B8] p-3">
                <div className="flex gap-1.5 rounded-xl bg-white/15 p-2 backdrop-blur-md">
                  <span className="h-6 w-6 rounded-md bg-[#38BDF8]" />
                  <span className="h-6 w-6 rounded-md bg-[#22C55E]" />
                </div>
                <div className="rounded-xl bg-white/15 px-2.5 py-1.5 text-white backdrop-blur-md">
                  <div className="text-[10px] font-bold">{p.mockBlueNight}</div>
                  <div className="text-[9px] opacity-75">02:14</div>
                </div>
                <div className="rounded-xl border border-[#FFD24A]/60 bg-[#FFD24A]/20 px-2.5 py-1.5 text-[10px] font-bold text-[#FFD24A] backdrop-blur-md">
                  3/3 ✓
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-[18.5px] font-bold">
                  {p.cards[0].title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
                  {p.cards[0].desc}
                </p>
              </div>
            </div>

            {/* 2. Wizzly AI Pro */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
              <div className="flex h-[116px] flex-col justify-center gap-2 rounded-[18px] bg-[#0B0D14] p-3.5 text-white">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-[#FFD24A]">AI Monitor · BYOK</span>
                  <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px]">
                    {p.mockMultiProfile}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[42%] rounded-full bg-[#2563EB]" />
                </div>
                <div className="flex gap-1 text-[10px] font-semibold">
                  <span className="rounded-full bg-white/10 px-2 py-0.5">Ask</span>
                  <span className="rounded-full bg-[#2563EB] px-2 py-0.5">Fix</span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5">Summary</span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-[18.5px] font-bold">{p.cards[1].title}</h3>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
                  {p.cards[1].desc}
                </p>
              </div>
            </div>

            {/* 3. Google Calendar 2 Arah */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
              <div className="flex h-[116px] flex-col justify-center rounded-[18px] bg-[var(--tint-soft)] p-3.5">
                <div className="flex items-center justify-between rounded-xl border border-[var(--band-border)] bg-[var(--bg-surface)] p-3">
                  <div>
                    <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      {p.mockSync}
                    </div>
                    <div className="text-[13px] font-bold">Design Review</div>
                  </div>
                  <span className="rounded-full bg-[#1557E6] px-2.5 py-1 text-[11px] font-bold text-white">
                    {p.mockJoin}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-[18.5px] font-bold">
                  {p.cards[2].title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
                  {p.cards[2].desc}
                </p>
              </div>
            </div>

            {/* 4. Top Bar & Hot Corners */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
              <div className="flex h-[116px] flex-col overflow-hidden rounded-[18px] bg-gradient-to-br from-[#1B2242] to-[#0F172A] p-3 text-white">
                <div className="flex items-center justify-between rounded-full bg-white/12 px-3 py-1 text-[10px] font-semibold backdrop-blur-md">
                  <span>Wizzly · File · Edit</span>
                  <span className="h-2.5 w-10 rounded-full bg-black" />
                  <span>Wi-Fi · 23:10</span>
                </div>
                <span className="mt-auto flex h-5 w-5 items-center justify-center self-end rounded-full bg-[#FFD24A] text-[10px] font-black text-[#10204A]">
                  ↗
                </span>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-[18.5px] font-bold">
                  {p.cards[3].title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
                  {p.cards[3].desc}
                </p>
              </div>
            </div>

            {/* 5. Lirik Poster, Foto & Hewan */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
              <div className="flex h-[116px] flex-col items-center justify-center rounded-[18px] bg-[#FFD24A] p-3 text-center text-[#10204A]">
                <span className="rounded-full bg-[#10204A]/10 px-2 py-0.5 text-[10px] font-bold">
                  POSTER MODE
                </span>
                <p className="font-display mt-1.5 text-[20px] font-bold leading-tight">
                  {p.mockPosterBefore}
                  <span className="rounded bg-[#10204A] px-1.5 text-[#FFD24A]">
                    {p.mockPosterHighlight}
                  </span>
                  {p.mockPosterAfter}
                </p>
                <span className="mt-1 text-[10px] font-bold opacity-75">
                  {p.mockPosterMeta}
                </span>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-[18.5px] font-bold">
                  {p.cards[4].title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
                  {p.cards[4].desc}
                </p>
              </div>
            </div>

            {/* 6. Multi-Monitor & Workspaces */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
              <div className="flex h-[116px] items-center justify-center gap-3 rounded-[18px] bg-[var(--tint-soft)]">
                <div className="h-14 w-20 rounded-xl border-2 border-[#1557E6] bg-[var(--bg-surface)] p-1.5">
                  <div className="grid h-full grid-cols-2 gap-1">
                    <span className="rounded bg-[#1557E6]/25" />
                    <span className="rounded bg-[#FFD24A]/70" />
                  </div>
                </div>
                <div className="h-12 w-16 rounded-xl border border-[#1557E6]/50 bg-[var(--bg-surface)] p-1.5">
                  <div className="h-full rounded bg-emerald-500/25" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-[18.5px] font-bold">
                  {p.cards[5].title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
                  {p.cards[5].desc}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[13px] font-semibold text-[var(--text-secondary)]">
            <span className="rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-3 py-1">
              + App Folders 2×2
            </span>
            <span className="rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-3 py-1">
              + {p.chipWallpaper}
            </span>
            <span className="rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-3 py-1">
              + Quick Convert Offline
            </span>
            <span className="rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-3 py-1">
              + {p.chipUpdates}
            </span>
          </div>
        </section>

        {/* ELEVATED SPLIT CHECKOUT SECTION */}
        <section id="checkout" className="mx-auto mt-16 max-w-[980px] scroll-mt-24">
          <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
            {/* Left High-Contrast Lifetime Summary Card */}
            <div className="flex flex-col justify-between rounded-[28px] border border-[var(--band-border)] bg-[#10204A] p-7 text-white sm:p-8 dark:bg-[#15151B]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold uppercase tracking-wider text-[#FFD24A]">
                    {p.lifetimeLabel}
                  </span>
                  {activePromo && heroPromoBadge && (
                    <span className="rounded-full bg-[#FFD24A] px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-[#10204A]">
                      {heroPromoBadge}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
                  <span className="font-display text-[40px] font-bold leading-none sm:text-[44px]">
                    {heroPriceText}
                  </span>
                  {heroBasePriceText && (
                    <span className="text-[16px] font-semibold line-through opacity-55">
                      {heroBasePriceText}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-[14px] text-white/75 dark:text-[#A1A1AA]">
                  {p.payOnceBefore}
                  <strong className="text-white">{p.payOncePcs(config.maxDevices)}</strong>
                  {p.payOnceAfter}
                </p>

                <ul className="mt-7 space-y-3 text-[14.5px] text-white/80 dark:text-[#A1A1AA]">
                  {p.bullets.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD24A]" strokeWidth={3} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5 text-[13px] leading-relaxed text-white/75 dark:text-[#A1A1AA]">
                {p.trialBefore}
                <strong className="text-white">{p.trialHighlight}</strong>
                {p.trialAfter}
              </div>
            </div>

            {/* Right Checkout / Recover Card */}
            <div className="min-w-0">
              <section className="rounded-[28px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-6 sm:p-7">
              {(!activeSession || !orderStatus) && intlUnderMaintenance && (
                <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-[13px] leading-relaxed text-amber-900 dark:border-amber-400/30 dark:text-amber-200">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-amber-900 dark:text-amber-100">
                      {p.intlMaintenanceTitle}
                    </div>
                    <p className="mt-1 text-[12.5px] text-amber-800/90 dark:text-amber-200/85">
                      {p.intlMaintenanceBody}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPayRegion("midtrans");
                        setCardMode("buy");
                        setErrorMsg(null);
                      }}
                      className="mt-2.5 inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-bold text-amber-900 underline underline-offset-2 transition hover:opacity-80 dark:text-[#FFD24A]"
                    >
                      <span>{p.regionId} ({formatIdr(config.amountIdr)})</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {(!activeSession || !orderStatus) && !intlUnderMaintenance && (
                <div className="mb-5 grid grid-cols-2 gap-1 rounded-full bg-[var(--tint-soft)] p-1">
                  <button
                    type="button"
                    onClick={() => setCardMode("buy")}
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[13.5px] font-bold transition ${
                      cardMode === "buy"
                        ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    {p.tabBuy}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardMode("recover")}
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[13.5px] font-bold transition ${
                      cardMode === "recover"
                        ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Search className="h-3.5 w-3.5" />
                    {p.tabRecover}
                  </button>
                </div>
              )}

              {(!activeSession || !orderStatus) && effectiveCardMode === "recover" ? (
                <div>
                  <div className="border-b border-[var(--border-hairline)] pb-4">
                    <h2 className="text-lg font-bold text-[var(--text-primary)]">
                      {p.recoverTitle}
                    </h2>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      {p.recoverSub}
                    </p>
                  </div>

                  <form onSubmit={handleRecoverSubmit} className="mt-4 space-y-3.5">
                    <div>
                      <label
                        htmlFor="recover-email"
                        className="block text-[13px] font-semibold text-[var(--text-primary)]"
                      >
                        {p.recoverEmailLabel}
                      </label>
                      <input
                        id="recover-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={recoverEmail}
                        onChange={(e) => setRecoverEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-tertiary)] focus:border-[#1557E6] dark:focus:border-[#7CB8FF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="recover-order-id"
                        className="block text-[13px] font-semibold text-[var(--text-primary)]"
                      >
                        {p.recoverOrderLabel}
                      </label>
                      <input
                        id="recover-order-id"
                        type="text"
                        required
                        value={recoverOrderId}
                        onChange={(e) => setRecoverOrderId(e.target.value.toUpperCase())}
                        placeholder="WIZZ-20261213-XXXXXX or Ko-fi Transaction ID"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-[15px] uppercase text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-tertiary)] focus:border-[#1557E6] dark:focus:border-[#7CB8FF]"
                      />
                      <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                        {p.recoverOrderHint}
                      </p>
                    </div>

                    {recoverError && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-[13px] text-rose-600 dark:text-rose-300">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{recoverError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={recovering}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1557E6] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#1E68E6] disabled:opacity-55"
                    >
                      {recovering ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {p.recovering}
                        </>
                      ) : (
                        <>
                          <KeyRound className="h-4 w-4" />
                          {p.recoverSubmit}
                        </>
                      )}
                    </button>

                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-[13px] text-[var(--text-secondary)]">
                      <p className="font-semibold text-[var(--text-primary)]">
                        {p.recoverHelpTitle}
                      </p>
                      <p className="mt-0.5 leading-relaxed">
                        {p.recoverHelpDesc}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        <a
                          href={`mailto:${WIZZLY_META.donation.contact.email}?subject=Wizzly%20Pro%20License%20Support`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-medium text-[var(--text-primary)] transition hover:border-[#1557E6] dark:hover:border-[#7CB8FF]"
                        >
                          <Mail className="h-3 w-3 text-[#1557E6] dark:text-[#7CB8FF]" />
                          {WIZZLY_META.donation.contact.email}
                        </a>
                        <a
                          href={WIZZLY_META.donation.contact.threadsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-medium text-[var(--text-primary)] transition hover:border-[#1557E6] dark:hover:border-[#7CB8FF]"
                        >
                          <MessageCircle className="h-3 w-3 text-[#1557E6] dark:text-[#7CB8FF]" />
                          Threads {WIZZLY_META.donation.contact.threadsHandle}
                        </a>
                        <a
                          href={WIZZLY_META.donation.contact.telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-medium text-[var(--text-primary)] transition hover:border-[#1557E6] dark:hover:border-[#7CB8FF]"
                        >
                          <Send className="h-3 w-3 text-[#1557E6] dark:text-[#7CB8FF]" />
                          Telegram {WIZZLY_META.donation.contact.telegramHandle}
                        </a>
                      </div>
                    </div>
                  </form>

                  {recoveredData && (
                    <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
                      {recoveredData.status === "paid" && recoveredData.licenseKey ? (
                        <>
                          <div className="rounded-2xl border border-[#1557E6]/35 bg-[#1557E6]/8 p-4 dark:border-[#7CB8FF]/35 dark:bg-[#7CB8FF]/10">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1557E6] dark:text-[#7CB8FF]">
                                <KeyRound className="h-3.5 w-3.5" />
                                Wizzly Pro License Key
                              </span>
                              <span
                                className={`rounded-lg px-2 py-0.5 font-mono text-[13px] font-semibold ${
 recoveredData.licenseStatus === "revoked"
 ? "bg-rose-500/15 text-rose-500"
 : "bg-[#159B68]/15 text-[#159B68] dark:text-[#38D996]"
 }`}
                              >
                                {recoveredData.licenseStatus === "revoked"
                                  ? p.statusRevoked
                                  : `${recoveredData.devicesUsed}/${recoveredData.maxDevices} PCs`}
                              </span>
                            </div>

                            <code className="mt-2.5 block select-all break-all font-mono text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                              {recoveredData.licenseKey}
                            </code>

                            <div className="mt-3 flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={handleCopyRecoveredKey}
                                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1557E6] px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#1E68E6]"
                              >
                                {copiedRecoveredKey ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    {p.copied}
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    {p.copyKey}
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  downloadLicenseBackupFile({
                                    licenseKey: recoveredData.licenseKey!,
                                    orderId: recoveredData.orderId,
                                    email: recoveredData.email,
                                    amountIdr: recoveredData.amountIdr,
                                    currency: recoveredData.currency,
                                  })
                                }
                                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-[#1557E6]"
                              >
                                <Download className="h-3.5 w-3.5" />
                                {p.saveTxt}
                              </button>
                            </div>
                          </div>

                          <dl className="mt-3 space-y-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-[13px]">
                            <div className="flex items-center justify-between gap-2">
                              <dt className="text-[var(--text-secondary)]">Order ID</dt>
                              <dd className="font-mono font-semibold text-[var(--text-primary)]">
                                {recoveredData.orderId}
                              </dd>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <dt className="text-[var(--text-secondary)]">
                                {p.activeDevices}
                              </dt>
                              <dd className="font-mono font-semibold text-[var(--text-primary)]">
                                {recoveredData.devicesUsed} / {recoveredData.maxDevices} PCs
                              </dd>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <dt className="text-[var(--text-secondary)]">
                                {p.method}
                              </dt>
                              <dd className="font-medium text-[var(--text-primary)]">
                                {formatPaymentType(recoveredData.paymentType, p)}
                              </dd>
                            </div>
                          </dl>

                          <div className="mt-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 text-[13px] leading-relaxed text-[var(--text-secondary)] dark:border-amber-400/35">
                            <span className="font-bold text-amber-700 dark:text-amber-300">
                              {p.redeemTroubleTitle}
                            </span>{" "}
                            {p.redeemTroubleDesc}
                            <Link
                              href="/pro/activate/"
                              className="inline-flex items-center gap-0.5 font-semibold text-amber-700 underline underline-offset-2 hover:opacity-85 dark:text-amber-300"
                            >
                              wizzly.web.id/pro/activate/
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                        </>
                      ) : recoveredData.status === "pending" ? (
                        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-[13px] text-amber-700 dark:text-amber-300">
                          <div className="font-semibold">
                            {p.pendingOrderMsg(recoveredData.orderId)}
                          </div>
                          {recoveredData.redirectUrl && (
                            <a
                              href={recoveredData.redirectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex items-center gap-1 font-semibold underline"
                            >
                              {p.continueMidtrans}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-[13px] text-rose-600 dark:text-rose-300">
                          {p.inactiveOrderMsg(recoveredData.orderId, recoveredData.status)}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : !activeSession || !orderStatus ? (
                <>
                  {/* Payment region selector: Indonesia (Midtrans) vs International (Ko-fi) */}
                  {KOFI_CHECKOUT_ENABLED && (
                    <div className="mb-5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPayRegion("midtrans");
                          setErrorMsg(null);
                        }}
                        className={`flex flex-col items-start rounded-2xl border px-3.5 py-2.5 text-left transition ${
 payRegion === "midtrans"
 ? "border-[#1557E6] bg-[#1557E6]/10 shadow-sm dark:border-[#7CB8FF] dark:bg-[#7CB8FF]/12"
 : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
 }`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--text-primary)]">
                          <CreditCard className="h-3.5 w-3.5 text-[#1557E6] dark:text-[#7CB8FF]" />
                          {p.regionId}
                        </span>
                        <span className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                          QRIS · GoPay · VA · {formatIdr(config.amountIdr)}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPayRegion("kofi");
                          setErrorMsg(null);
                        }}
                        className={`flex flex-col items-start rounded-2xl border px-3.5 py-2.5 text-left transition ${
 payRegion === "kofi"
 ? "border-[#1557E6] bg-[#1557E6]/10 shadow-sm dark:border-[#7CB8FF] dark:bg-[#7CB8FF]/12"
 : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
 }`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--text-primary)]">
                          <Globe className="h-3.5 w-3.5 text-[#1557E6] dark:text-[#7CB8FF]" />
                          {p.regionIntl}
                        </span>
                        <span className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                          PayPal · Card · ${config.kofiPriceUsd.toFixed(2)} USD
                        </span>
                      </button>
                    </div>
                  )}

                  {KOFI_CHECKOUT_ENABLED && payRegion === "kofi" ? (
                    <>
                      <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[13px] font-semibold text-[var(--text-secondary)]">
                              Wizzly Pro Lifetime
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-lg border border-[#1557E6]/30 bg-[#1557E6]/10 px-2 py-0.5 font-mono text-[13px] font-bold text-[#1557E6] dark:border-[#7CB8FF]/30 dark:bg-[#7CB8FF]/12 dark:text-[#7CB8FF]">
                              International
                            </span>
                            {config.kofiPromoActive && (
                              <span className="inline-flex items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/12 px-2 py-0.5 font-mono text-[13px] font-bold text-rose-600 dark:text-rose-300">
                                {config.kofiPromoLabel || "Promo"}
                                {config.kofiEffectiveDiscountPercent > 0
                                  ? ` · -${config.kofiEffectiveDiscountPercent}%`
                                  : ""}
                              </span>
                            )}
                          </div>
                          <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                            <span className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                              ${config.kofiPriceUsd.toFixed(2)}
                            </span>
                            {config.kofiPromoActive &&
                              config.kofiBasePriceUsd > config.kofiPriceUsd && (
                                <span className="text-[15px] font-semibold text-[var(--text-secondary)] line-through opacity-75">
                                  ${config.kofiBasePriceUsd.toFixed(2)}
                                </span>
                              )}
                            <span className="text-[13px] font-semibold text-[var(--text-secondary)]">
                              USD
                            </span>
                            <span className="text-[13px] font-medium text-[var(--text-secondary)]">
                              {p.perOneTime}
                            </span>
                          </div>
                          {config.kofiPromoActive &&
                            (config.kofiSavingsUsd > 0 || config.kofiPromoEndsAt) && (
                              <p className="mt-1 text-[13px] font-medium text-[#159B68] dark:text-[#38D996]">
                                {config.kofiSavingsUsd > 0
                                  ? p.saveUsd(config.kofiSavingsUsd.toFixed(2))
                                  : p.promoActive}
                                {config.kofiPromoEndsAt
                                  ? ` · ${p.ends} ${new Date(
                                      config.kofiPromoEndsAt * 1000
                                    ).toLocaleDateString(dateLocale, {
                                      day: "numeric",
                                      month: "short",
                                      year: "numeric",
                                    })}`
                                  : ""}
                              </p>
                            )}
                        </div>
                        <span className="shrink-0 rounded-lg border border-[#159B68]/30 bg-[#159B68]/10 px-2.5 py-1 font-mono text-[13px] font-semibold text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]">
                          {config.maxDevices} PCs
                        </span>
                      </div>

                      {configLoaded && !config.kofiConfigured && (
                        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-[13px] text-amber-700 dark:text-amber-300">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <div>{p.kofiNotConfigured}</div>
                        </div>
                      )}

                      <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                        <div className="font-semibold text-[var(--text-primary)]">
                          {p.kofiHowTitle}
                        </div>
                        <ol className="mt-2 list-decimal space-y-1.5 pl-4">
                          {p.kofiHowSteps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="pro-agree-terms-kofi"
                          className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 text-[13px] leading-relaxed transition ${
 termsWarning && !agreedTerms
 ? "border-rose-500/50 bg-rose-500/8 text-[var(--text-primary)]"
 : agreedTerms
 ? "border-[#1557E6]/40 bg-[#1557E6]/6 text-[var(--text-primary)] dark:border-[#7CB8FF]/40 dark:bg-[#7CB8FF]/8"
 : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
 }`}
                        >
                          <input
                            id="pro-agree-terms-kofi"
                            type="checkbox"
                            checked={agreedTerms}
                            onChange={(e) => {
                              setAgreedTerms(e.target.checked);
                              if (e.target.checked) setTermsWarning(false);
                            }}
                            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#1557E6]"
                          />
                          <span>
                            {p.agreeBefore}
                            <Link
                              href="/terms"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-[#1557E6] underline underline-offset-2 hover:opacity-80 dark:text-[#7CB8FF]"
                            >
                              {p.termsLink}
                            </Link>
                            {p.agreeMid}
                            <Link
                              href="/privacy"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-[#1557E6] underline underline-offset-2 hover:opacity-80 dark:text-[#7CB8FF]"
                            >
                              {p.privacyLink}
                            </Link>
                            {p.agreeAfter}
                          </span>
                        </label>
                        {termsWarning && !agreedTerms && (
                          <p className="mt-1.5 flex items-center gap-1 text-[13px] font-medium text-rose-600 dark:text-rose-300">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {p.checkTermsWarn}
                          </p>
                        )}
                      </div>

                      {agreedTerms ? (
                        <a
                          href={config.kofiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1557E6] px-5 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#1E68E6]"
                        >
                          <Globe className="h-4 w-4" />
                          {p.buyKofi(config.kofiPriceUsd.toFixed(2))}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setTermsWarning(true)}
                          className="mt-4 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl bg-[#1557E6] px-5 py-3.5 text-[15px] font-semibold text-white opacity-55 transition"
                        >
                          <Globe className="h-4 w-4" />
                          {p.buyKofi(config.kofiPriceUsd.toFixed(2))}
                          <ExternalLink className="h-4 w-4" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setCardMode("recover")}
                        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-[#1557E6] dark:hover:border-[#7CB8FF]"
                      >
                        <KeyRound className="h-3.5 w-3.5 text-[#1557E6] dark:text-[#7CB8FF]" />
                        {p.alreadyPaidKofi}
                      </button>

                      <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-hairline)] pt-4">
                        {["PayPal", "Visa / Mastercard", "Apple Pay", "Google Pay", "Ko-fi Shop"].map(
                          (method) => (
                            <span
                              key={method}
                              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[13px] font-medium text-[var(--text-secondary)]"
                            >
                              {method}
                            </span>
                          )
                        )}
                      </div>
                      <p className="mt-3 flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)]">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#159B68] dark:text-[#38D996]" />
                        {p.kofiSecurityNote}
                      </p>
                    </>
                  ) : (
                    <>
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[13px] font-semibold text-[var(--text-secondary)]">
                          Wizzly Pro Lifetime
                        </span>
                        {config.promoActive && (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/12 px-2 py-0.5 font-mono text-[13px] font-bold text-rose-600 dark:text-rose-300">
                            {config.promoLabel || p.saleBadge}
                            {config.effectiveDiscountPercent > 0
                              ? ` · -${config.effectiveDiscountPercent}%`
                              : ""}
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-baseline gap-2.5">
                        <span className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                          {formatIdr(config.amountIdr)}
                        </span>
                        {config.promoActive && config.basePriceIdr > config.amountIdr && (
                          <span className="text-[15px] font-medium text-[var(--text-tertiary)] line-through">
                            {formatIdr(config.basePriceIdr)}
                          </span>
                        )}
                        <span className="text-[13px] font-medium text-[var(--text-secondary)]">
                          {p.perOneTime}
                        </span>
                      </div>
                      {config.promoActive && config.savingsIdr > 0 && (
                        <p className="mt-1 text-[13px] font-medium text-[#159B68] dark:text-[#38D996]">
                          {p.saveIdr(formatIdr(config.savingsIdr))}
                          {config.promoEndsAt
                            ? ` · ${p.ends} ${new Date(config.promoEndsAt * 1000).toLocaleDateString(
                                dateLocale,
                                { day: "numeric", month: "short", year: "numeric" }
                              )}`
                            : ""}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 rounded-lg border border-[#159B68]/30 bg-[#159B68]/10 px-2.5 py-1 font-mono text-[13px] font-semibold text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]">
                      {config.maxDevices} PCs
                    </span>
                  </div>

                  {savedLastOrder && (
                    <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#1557E6]/25 bg-[#1557E6]/8 px-3.5 py-2.5 text-[13px]">
                      <div className="min-w-0">
                        <div className="font-semibold text-[var(--text-primary)]">
                          {p.prevOrderFound}
                        </div>
                        <div className="truncate font-mono text-[13px] text-[var(--text-secondary)]">
                          {savedLastOrder.orderId}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSession(savedLastOrder);
                          startPollingOrder(savedLastOrder);
                        }}
                        className="shrink-0 rounded-lg bg-[#1557E6] px-3 py-1.5 text-[13px] font-semibold text-white transition hover:bg-[#1E68E6]"
                      >
                        {p.viewOrder}
                      </button>
                    </div>
                  )}

                  {configLoaded && !config.configured && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-[13px] text-amber-700 dark:text-amber-300">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <div>{p.midtransNotConfigured}</div>
                    </div>
                  )}

                  <form onSubmit={handleCheckoutSubmit} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="pro-email"
                        className="block text-[13px] font-semibold text-[var(--text-primary)]"
                      >
                        {p.emailLabel}
                      </label>
                      <input
                        id="pro-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-tertiary)] focus:border-[#1557E6] dark:focus:border-[#7CB8FF]"
                      />
                      <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                        {p.emailHint}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="pro-name"
                        className="block text-[13px] font-semibold text-[var(--text-primary)]"
                      >
                        {p.nameLabel}
                      </label>
                      <input
                        id="pro-name"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={p.namePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-tertiary)] focus:border-[#1557E6] dark:focus:border-[#7CB8FF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pro-agree-terms-midtrans"
                        className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 text-[13px] leading-relaxed transition ${
 termsWarning && !agreedTerms
 ? "border-rose-500/50 bg-rose-500/8 text-[var(--text-primary)]"
 : agreedTerms
 ? "border-[#1557E6]/40 bg-[#1557E6]/6 text-[var(--text-primary)] dark:border-[#7CB8FF]/40 dark:bg-[#7CB8FF]/8"
 : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
 }`}
                      >
                        <input
                          id="pro-agree-terms-midtrans"
                          type="checkbox"
                          checked={agreedTerms}
                          onChange={(e) => {
                            setAgreedTerms(e.target.checked);
                            if (e.target.checked) {
                              setTermsWarning(false);
                              setErrorMsg(null);
                            }
                          }}
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#1557E6]"
                        />
                        <span>
                          {p.agreeBefore}
                          <Link
                            href="/terms"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#1557E6] underline underline-offset-2 hover:opacity-80 dark:text-[#7CB8FF]"
                          >
                            {p.termsLink}
                          </Link>
                          {p.agreeMid}
                          <Link
                            href="/privacy"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#1557E6] underline underline-offset-2 hover:opacity-80 dark:text-[#7CB8FF]"
                          >
                            {p.privacyLink}
                          </Link>
                          {p.agreeAfter}
                        </span>
                      </label>
                    </div>

                    {errorMsg && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-[13px] text-rose-600 dark:text-rose-300">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || !agreedTerms || (configLoaded && !config.configured)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1557E6] px-5 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#1E68E6] disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {p.preparingMidtrans}
                        </>
                      ) : (
                        <>
                          <CreditCard className="h-4 w-4" />
                          {p.payMidtrans(formatIdr(config.amountIdr))}
                        </>
                      )}
                    </button>
                  </form>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-hairline)] pt-4">
                    {["QRIS", "GoPay", "ShopeePay", "BCA / BRI / BNI / Mandiri VA", "Card"].map(
                      (method) => (
                        <span
                          key={method}
                          className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[13px] font-medium text-[var(--text-secondary)]"
                        >
                          {method}
                        </span>
                      )
                    )}
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#159B68] dark:text-[#38D996]" />
                    {p.midtransSecurityNote}
                  </p>
                    </>
                  )}
                </>
              ) : orderStatus.status === "paid" && orderStatus.licenseKey ? (
                /* PAID / SUCCESS STATE */
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#159B68]/15 text-[#159B68] dark:bg-[#38D996]/18 dark:text-[#38D996]">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)]">
                        {p.paidTitle}
                      </h2>
                      <p className="text-[13px] text-[var(--text-secondary)]">
                        {p.paidSub}
                      </p>
                    </div>
                  </div>

                  {/* License Key Box */}
                  <div className="mt-5 rounded-2xl border border-[#1557E6]/35 bg-[#1557E6]/8 p-4 dark:border-[#7CB8FF]/35 dark:bg-[#7CB8FF]/10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1557E6] dark:text-[#7CB8FF]">
                        <KeyRound className="h-3.5 w-3.5" />
                        Wizzly Pro License Key
                      </span>
                      <span className="font-mono text-[13px] text-[var(--text-secondary)]">
                        2 PCs · Lifetime
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                      <code className="select-all break-all font-mono text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                        {orderStatus.licenseKey}
                      </code>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyLicense}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1557E6] px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#1E68E6]"
                        >
                          {copiedKey ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              {p.copied}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              {p.copyKey}
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                              downloadLicenseBackupFile({
                                licenseKey: orderStatus.licenseKey!,
                                orderId: orderStatus.orderId,
                                email: orderStatus.email,
                                amountIdr: orderStatus.amountIdr,
                                currency: orderStatus.currency,
                              })
                          }
                          title={p.backupTitle}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-[#1557E6]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>.txt</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <dl className="mt-4 space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-[13px]">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">Order ID</dt>
                      <dd className="font-mono font-semibold text-[var(--text-primary)]">
                        {orderStatus.orderId}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">Email</dt>
                      <dd className="truncate font-medium text-[var(--text-primary)]">
                        {orderStatus.email}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">
                        {p.amountPaid}
                      </dt>
                      <dd className="font-semibold text-[var(--text-primary)]">
                        {formatOrderAmount(orderStatus.amountIdr, orderStatus.currency)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">
                        {p.method}
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        {formatPaymentType(orderStatus.paymentType, p)}
                      </dd>
                    </div>
                  </dl>

                  {/* Email delivery notice */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[13px]">
                    <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#1557E6] dark:text-[#7CB8FF]" />
                      {orderStatus.emailSent ? (
                        <span>{p.emailedTo(orderStatus.email)}</span>
                      ) : orderStatus.emailConfigured ? (
                        <span>{p.saveOrEmail}</span>
                      ) : (
                        <span>{p.copyOrBookmark}</span>
                      )}
                    </div>
                    {orderStatus.emailConfigured && (
                      <button
                        type="button"
                        disabled={resendingEmail}
                        onClick={handleResendEmail}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-[#1557E6] disabled:opacity-50"
                      >
                        {resendingEmail ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <Mail className="h-3 w-3" />
                        )}
                        {p.resend}
                      </button>
                    )}
                  </div>
                  {resendNotice && (
                    <p className="mt-2 text-[13px] text-[var(--text-secondary)]">{resendNotice}</p>
                  )}

                  {/* Activation steps */}
                  <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] p-4">
                    <h3 className="text-[13px] font-bold text-[var(--text-primary)]">
                      {p.activateTitle}
                    </h3>
                    <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      {p.activateSteps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <div className="mt-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      <span className="font-bold text-amber-700 dark:text-amber-300">
                        {p.directRedeemFailed}
                      </span>{" "}
                      {p.followBrowserGuide}
                      <Link
                        href="/pro/activate/"
                        className="font-semibold text-amber-700 underline underline-offset-2 hover:opacity-85 dark:text-amber-300"
                      >
                        wizzly.web.id/pro/activate/
                      </Link>
                      .
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href="/#download"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1557E6] hover:underline dark:text-[#7CB8FF]"
                    >
                      {p.downloadLatest}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={handleResetToForm}
                      className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      {p.buyAnother}
                    </button>
                  </div>
                </div>
              ) : orderStatus.status === "pending" ? (
                /* PENDING PAYMENT STATE */
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1557E6]/12 text-[#1557E6] dark:bg-[#7CB8FF]/15 dark:text-[#7CB8FF]">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)]">
                        {p.pendingTitle}
                      </h2>
                      <p className="text-[13px] text-[var(--text-secondary)]">
                        {p.pendingSub}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-[13px]">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">Order ID</dt>
                      <dd className="font-mono font-semibold text-[var(--text-primary)]">
                        {orderStatus.orderId}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">Email</dt>
                      <dd className="truncate font-medium text-[var(--text-primary)]">
                        {orderStatus.email}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">
                        {p.amount}
                      </dt>
                      <dd className="font-semibold text-[var(--text-primary)]">
                        {formatOrderAmount(orderStatus.amountIdr, orderStatus.currency)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">
                        {p.method}
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        {formatPaymentType(orderStatus.paymentType, p)}
                      </dd>
                    </div>
                  </dl>

                  {errorMsg && (
                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-[13px] text-rose-600 dark:text-rose-300">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                    {(orderStatus.snapToken || orderStatus.redirectUrl) && (
                      <button
                        type="button"
                        disabled={openingSnap}
                        onClick={() =>
                          void openSnapOrRedirect(
                            activeSession,
                            orderStatus.snapToken ?? activeSession.snapToken,
                            orderStatus.redirectUrl ?? activeSession.redirectUrl,
                            config.clientKey,
                            config.snapJsUrl
                          )
                        }
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#1557E6] px-4 py-3 text-[13px] font-semibold text-white transition hover:bg-[#1E68E6] disabled:cursor-wait disabled:opacity-65"
                      >
                        {openingSnap ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            {p.openingMidtrans}
                          </>
                        ) : (
                          <>
                            <CreditCard className="h-4 w-4" />
                            {p.continuePayment}
                          </>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={checkingStatus}
                      onClick={() => void fetchOrderStatus(activeSession)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] disabled:opacity-55"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${checkingStatus ? "animate-spin" : ""}`}
                      />
                      {p.checkStatus}
                    </button>
                  </div>

                  {(orderStatus.redirectUrl ?? activeSession.redirectUrl) && (
                    <div className="mt-3 text-center">
                      <a
                        href={orderStatus.redirectUrl ?? activeSession.redirectUrl ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1557E6] hover:underline dark:text-[#7CB8FF]"
                      >
                        {p.popupFallback}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleResetToForm}
                    className="mt-4 w-full text-center text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {p.startNewOrder}
                  </button>
                </div>
              ) : (
                /* FAILED / EXPIRED / REFUNDED STATE */
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-500/12 text-rose-500">
                      <AlertCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)]">
                        {orderStatus.status === "expired"
                          ? p.expiredTitle
                          : orderStatus.status === "refunded"
                            ? p.refundedTitle
                            : p.failedTitle}
                      </h2>
                      <p className="text-[13px] text-[var(--text-secondary)]">
                        {p.failedSub(orderStatus.orderId, orderStatus.status)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetToForm}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1557E6] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#1E68E6]"
                  >
                    {p.tryAgain}
                  </button>
                </div>
              )}
            </section>

            </div>
          </div>

          {/* Clean 3-Column Support Strip */}
          <div id="contact-support" className="mt-6 grid gap-3.5 sm:grid-cols-3">
            <Link
              href="/pro/activate/"
              className="group rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div className="text-[15px] font-bold text-[var(--text-primary)]">
                {p.sup1Title}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {p.sup1Desc}
              </p>
              <span className="mt-3 inline-block text-[12.5px] font-bold text-[#1557E6] dark:text-[#FFD24A]">
                {p.sup1Action}
              </span>
            </Link>

            <a
              href="https://t.me/wizzlyapp"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div className="text-[15px] font-bold text-[var(--text-primary)]">
                {p.sup2Title}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {p.sup2Desc}
              </p>
              <span className="mt-3 inline-block text-[12.5px] font-bold text-[var(--text-secondary)]">
                {p.sup2Action}
              </span>
            </a>

            <a
              href={`mailto:${WIZZLY_META.donation.contact.email}?subject=Wizzly%20Pro%20License%20Support`}
              className="group rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div className="text-[15px] font-bold text-[var(--text-primary)]">
                {p.sup3Title}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {p.sup3Desc}
              </p>
              <span className="mt-3 inline-block font-mono text-[12.5px] font-bold text-[var(--text-secondary)]">
                {WIZZLY_META.donation.contact.email} ↗
              </span>
            </a>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
