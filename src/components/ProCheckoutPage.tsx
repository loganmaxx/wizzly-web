"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDownToLine,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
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
import { UI_COPY } from "@/data/translations/uiCopy";
import { WIZZLY_META } from "@/data/wizzlyData";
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
    "1. Open Wizzly v1.0.1 on Windows.",
    "2. Go to Settings -> Wizzly Pro.",
    "3. Paste the License Key into 'Redeem License Key' and click Redeem Key.",
    "",
    "Having trouble redeeming directly in the app?",
    "Update to v1.0.1 and activate via browser:",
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

const DEFAULT_PRICE_IDR = 39_000;
const DEFAULT_KOFI_URL = "https://ko-fi.com/s/06637f73c1";
const DEFAULT_KOFI_USD = 3.99;
const LAST_ORDER_STORAGE_KEY = "wizzly_pro_last_order_v1";

function isIndonesianBrowserTimezone(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return tz === "Asia/Jakarta" || tz === "Asia/Makassar" || tz === "Asia/Jayapura" || tz === "Asia/Pontianak";
  } catch {
    return false;
  }
}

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

function formatPaymentType(raw: string | null, isId: boolean): string {
  if (!raw) return isId ? "Menunggu pilihan metode" : "Awaiting method selection";
  const map: Record<string, string> = {
    qris: "QRIS",
    gopay: "GoPay",
    shopeepay: "ShopeePay",
    bank_transfer: "Virtual Account",
    echannel: "Mandiri Bill (VA)",
    permata: "Permata VA",
    credit_card: isId ? "Kartu Kredit / Debit" : "Credit / Debit Card",
    cstore: "Alfamart / Indomaret",
    kofi_shop: "Ko-fi Shop (PayPal / Card)",
  };
  return map[raw.toLowerCase()] ?? raw.replace(/_/g, " ").toUpperCase();
}

export function ProCheckoutPage() {
  const { lang, setLang } = useSiteLang("en");
  const isId = lang === "id";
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
    kofiConfigured: true,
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
  const [payRegion, setPayRegion] = useState<"midtrans" | "kofi">("midtrans");
  const regionTouchedRef = useRef(false);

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
            setErrorMsg(
              data?.message ||
                (isId ? "Gagal memeriksa status pembayaran." : "Could not check payment status.")
            );
          }
          return null;
        }

        setErrorMsg(null);
        setOrderStatus(data);
        return data;
      } catch {
        if (!opts?.silent) {
          setErrorMsg(
            isId
              ? "Tidak dapat terhubung ke server Wizzly. Periksa koneksi internet kamu."
              : "Could not reach the Wizzly server. Please check your connection."
          );
        }
        return null;
      } finally {
        if (!opts?.silent) setCheckingStatus(false);
      }
    },
    [isId]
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
        const res = await fetch("/api/checkout", { method: "GET" });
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
              typeof data.kofiConfigured === "boolean" ? data.kofiConfigured : true,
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
          if (!regionTouchedRef.current) {
            const preferIndonesia = isId || isIndonesianBrowserTimezone();
            const kofiReady =
              typeof data.kofiConfigured === "boolean" ? data.kofiConfigured : true;
            setPayRegion(preferIndonesia || !kofiReady ? "midtrans" : "kofi");
          }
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
        setErrorMsg(
          isId
            ? `Pesanan ${urlOrderId} tidak ditemukan di sesi browser ini. Cek email kamu untuk License Key, atau hubungi dukungan dengan Order ID tersebut.`
            : `Order ${urlOrderId} is not stored in this browser session. Please check your email for your license key or contact support with this Order ID.`
        );
      }
    }

    return () => {
      cancelled = true;
      stopPolling();
    };
  }, [isId, startPollingOrder, stopPolling]);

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
                setErrorMsg(
                  isId
                    ? "Pembayaran gagal diproses di Midtrans. Kamu bisa mencoba lagi."
                    : "Payment failed in Midtrans. You can try again."
                );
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
    [fetchOrderStatus, isId, startPollingOrder]
  );

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setResendNotice(null);

    if (!agreedTerms) {
      setTermsWarning(true);
      setErrorMsg(
        isId
          ? "Centang persetujuan Syarat & Ketentuan terlebih dahulu sebelum melanjutkan pembayaran."
          : "Please agree to the Terms & Conditions and Privacy Policy before proceeding."
      );
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setErrorMsg(
        isId
          ? "Masukkan alamat email yang valid untuk bukti pembayaran & License Key."
          : "Please enter a valid email address for your receipt and license key."
      );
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
        setErrorMsg(
          data?.message ||
            (isId
              ? "Gagal membuat transaksi Midtrans. Coba beberapa saat lagi."
              : "Failed to initialize Midtrans checkout. Please try again.")
        );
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
      setErrorMsg(
        isId
          ? "Gagal menghubungi server checkout. Periksa koneksi internet kamu."
          : "Could not connect to the checkout server. Please check your internet connection."
      );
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
      setRecoverError(
        isId
          ? "Masukkan alamat email yang kamu gunakan saat pembelian."
          : "Please enter the email address you used during purchase."
      );
      return;
    }
    const looksValidMidtrans = /^WIZZ-[A-Z0-9-]{6,32}$/.test(cleanOrderId);
    const looksValidKofi = /^(KOFI-)?[A-Z0-9-]{8,64}$/.test(cleanOrderId);
    if (!looksValidMidtrans && !looksValidKofi) {
      setRecoverError(
        isId
          ? "Masukkan Order ID Midtrans (WIZZ-20261213-XXXXXX) atau Ko-fi Transaction ID yang valid."
          : "Please enter a valid Midtrans Order ID (WIZZ-20261213-XXXXXX) or Ko-fi Transaction ID."
      );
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
        setRecoverError(
          data?.message ||
            (isId
              ? "Order ID dan email tidak ditemukan atau tidak cocok."
              : "Order ID and email do not match any purchase.")
        );
        return;
      }

      setRecoveredData(data);
    } catch {
      setRecoverError(
        isId
          ? "Gagal menghubungi server Wizzly. Periksa koneksi internet kamu."
          : "Could not reach Wizzly server. Please check your internet connection."
      );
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
        setResendNotice(
          isId
            ? `License Key berhasil dikirim ke ${data.email ?? activeSession.email}.`
            : `License key sent to ${data.email ?? activeSession.email}.`
        );
        setOrderStatus((prev) => (prev ? { ...prev, emailSent: true, emailError: null } : prev));
      } else {
        setResendNotice(
          data?.message || (isId ? "Gagal mengirim ulang email." : "Failed to resend email.")
        );
      }
    } catch {
      setResendNotice(isId ? "Gagal menghubungi server." : "Could not reach the server.");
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
      icon: Monitor,
      tint: "bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]",
      title: isId
        ? "Multi-Monitor Dock & Dynamic Island Bersamaan"
        : "Simultaneous Multi-Monitor Dock & Dynamic Island",
      desc: isId
        ? "Tampilkan Dock & Dynamic Island bersamaan di 2+ layar dengan mode Mirror atau Per-Monitor Running Apps, ukuran ikon & DPI tiap layar, Auto-Hide & Reserve Space independen, serta Active-Screen Emphasis."
        : "Run independent Dock and Dynamic Island instances on 2+ displays simultaneously with Mirror or Per-Monitor Running Apps, per-display icon sizing & DPI scaling, independent Auto-Hide & Reserve Space, and Active-Screen Emphasis.",
    },
    {
      icon: PanelTop,
      tint: "bg-[#0EA5E9]/12 text-[#0284C7] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]",
      title: isId ? "Top Menu Bar ala macOS" : "macOS-Style Top Menu Bar",
      desc: isId
        ? "Gaya Tahoe adaptif wallpaper, Seamless, & Frosted menyatu di Dynamic Island — lengkap dengan Reserve Top Space, Active App Window Actions, popover status, tata letak Alt+Drag, & Multi-Monitor."
        : "Wallpaper-adaptive Tahoe, Seamless, and Frosted styles fused into Dynamic Island — with Top Reserve Space, Active App Window Actions, reusable status popovers, Alt+Drag layout customization, and Multi-Monitor support.",
    },
    {
      icon: LayoutGrid,
      tint: "bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]",
      title: isId
        ? "Window Tiling Manager & Pindah Monitor"
        : "Window Tiling Manager & Multi-Monitor Move",
      desc: isId
        ? "Tata jendela 50/50, 1/3, 2/3, Grid 2×2, Center 70%, gap kustom, & lempar antar monitor beda DPI lewat Visual Picker Top Bar atau shortcut global yang aman saat game fullscreen."
        : "Snap windows into halves, ultrawide thirds, 2×2 quarters, Center 70%, custom gaps, or move across mixed-DPI monitors via Top Bar visual picker and fullscreen-safe global shortcuts.",
    },
    {
      icon: Layers,
      tint: "bg-[#8B5CF6]/12 text-[#7C3AED] dark:bg-[#A78BFA]/15 dark:text-[#C4B5FD]",
      title: isId
        ? "Workspaces (1-Klik Profil Kerja)"
        : "Workspaces (1-Click Setup Profiles)",
      desc: isId
        ? "Ganti setup kerja dalam 1 klik (Coding, Design, Gaming, Meeting, atau kustom) — otomatis ubah tema, buka aplikasi kerja, dan tata jendelanya sesuai layout tersimpan."
        : "Switch your entire setup in 1 click (Coding, Design, Gaming, Meeting, or custom) — automatically applies theme, launches workspace apps, and tiles windows into saved layouts.",
    },
    {
      icon: FolderKanban,
      tint: "bg-amber-500/12 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300",
      title: isId ? "App Folders di Dock" : "App Folders on Dock",
      desc: isId
        ? "Kelompokkan aplikasi pin ke dalam folder kaca 2×2 langsung di Dock — cukup drag & drop ikon di atas ikon lain, beri nama, dan buka lewat popover cepat."
        : "Group pinned apps into clean 2×2 glass folders right on the Dock — drag & drop icons together, rename, and open with a quick glass popover.",
    },
    {
      icon: ArrowLeftRight,
      tint: "bg-[#159B68]/12 text-[#159B68] dark:bg-[#38D996]/15 dark:text-[#38D996]",
      title: isId
        ? "Quick Convert di Dynamic Island"
        : "Quick Convert in Dynamic Island",
      desc: isId
        ? "Tarik file atau ambil dari Shelf langsung di Dynamic Island untuk konversi gambar (PNG/JPG/WebP/ICO/PDF), kompres/ekstrak ZIP, hingga konversi video/audio via FFmpeg."
        : "Drop files or import from Shelf inside Dynamic Island to convert images (PNG/JPG/WebP/ICO/PDF), zip/unzip archives, and convert video/audio via FFmpeg.",
    },
    {
      icon: Palette,
      tint: "bg-rose-500/12 text-rose-600 dark:bg-rose-400/15 dark:text-rose-300",
      title: isId
        ? "Pro Theme Studio & Wallpaper Auto-Match"
        : "Pro Theme Studio & Wallpaper Auto-Match",
      desc: isId
        ? "Cocokkan palet warna & kaca otomatis dari wallpaper Windows, buka tema Pro (Solar Yellow, Summer Meadow), tint/glow kaca kustom, indikator & bentuk sudut Dock, gaya ikon, serta font UI."
        : "Auto-match glass & accent colors from your Windows wallpaper, unlock Pro themes (Solar Yellow, Summer Meadow), custom tint/glow, Dock indicators, corners, icon styles, and UI fonts.",
    },
    {
      icon: Sparkles,
      tint: "bg-[#159B68]/12 text-[#159B68] dark:bg-[#38D996]/15 dark:text-[#38D996]",
      title: isId
        ? `Lisensi Seumur Hidup (${config.maxDevices} PC) + Update Pro Gratis`
        : `Lifetime License (${config.maxDevices} PCs) + Free Future Pro Updates`,
      desc: isId
        ? `Sekali bayar tanpa langganan untuk hingga ${config.maxDevices} PC Windows (berlaku di versi Microsoft Store maupun .exe, bisa pindah PC kapan saja) plus semua fitur Pro baru di masa depan.`
        : `One-time payment with no subscription for up to ${config.maxDevices} Windows PCs (works on both Microsoft Store and .exe builds, transferable anytime) plus all upcoming Pro features free.`,
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px]"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none fixed inset-x-0 top-0 -z-10 h-[460px]"
        style={{
          maskImage: "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
        }}
      />

      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {nav.backHome}
          </Link>

          {configLoaded && config.isSandbox && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-300">
              <AlertCircle className="h-3 w-3" />
              Midtrans Sandbox Mode
            </span>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/30 bg-[#2878FF]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
            <Sparkles className="h-3 w-3" />
            {isId ? "Wizzly Pro · Lisensi Seumur Hidup" : "Wizzly Pro · Lifetime License"}
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
            {isId
              ? "Upgrade Workspace Multi-Monitor Windows Kamu"
              : "Upgrade Your Multi-Monitor Windows Workspace"}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {isId
              ? `Coba semua fitur Wizzly Pro gratis 7 hari dulu tanpa kartu kredit dan tanpa tagihan saat habis — atau miliki selamanya dengan sekali bayar ${formatIdr(config.amountIdr)} (Indonesia) / $${config.kofiPriceUsd.toFixed(2)} USD (Internasional) untuk ${config.maxDevices} PC Windows.`
              : `Try every Wizzly Pro feature free for 7 days first with no credit card and zero charge when it expires — or unlock lifetime access with a one-time payment of $${config.kofiPriceUsd.toFixed(2)} USD (International via Ko-fi) or ${formatIdr(config.amountIdr)} (Indonesia via Midtrans) for up to ${config.maxDevices} Windows PCs.`}
          </p>
        </motion.div>

        {/* HIGHLIGHTED ANNOUNCEMENT: Can't Redeem Pro Key? Update to v1.0.1 & Browser Activation */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.04 }}
          aria-label={
            isId
              ? "Pengumuman penting aktivasi Wizzly Pro"
              : "Important Wizzly Pro activation notice"
          }
          className="relative mt-6 overflow-hidden rounded-3xl border-2 border-amber-500/60 bg-gradient-to-br from-amber-500/[0.13] via-amber-400/[0.06] to-[#2878FF]/[0.08] p-5 shadow-[0_14px_38px_rgba(245,158,11,0.14)] dark:border-amber-400/55 dark:from-amber-500/[0.16] dark:via-amber-400/[0.07] dark:to-[#31C8FF]/[0.10] sm:p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-amber-400/20 blur-3xl dark:bg-amber-400/15"
          />
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#0B1528] shadow-sm">
                  <AlertTriangle className="h-3 w-3" />
                  {isId ? "Pengumuman Penting" : "Important Notice"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:border-amber-400/40 dark:text-amber-300">
                  {isId ? "Wajib Update v1.0.1" : "Update to v1.0.1"}
                </span>
              </div>

              <h2 className="mt-3 text-base font-extrabold tracking-tight text-[var(--text-primary)] sm:text-lg">
                {isId
                  ? "Tidak bisa redeem key Pro di aplikasi? Update ke v1.0.1 & aktifkan lewat browser!"
                  : "Can't redeem your Pro key in the app? Update to v1.0.1 & activate via browser!"}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                {isId
                  ? "Jika aktivasi langsung di aplikasi gagal atau error (karena firewall, VPN, proxy, atau antivirus), silakan update Wizzly ke versi v1.0.1 lalu ikuti panduan aktivasi resmi di "
                  : "If direct activation fails inside Wizzly (due to firewall, VPN, proxy, or antivirus), update Wizzly to v1.0.1 and follow the official browser activation instructions at "}
                <Link
                  href="/pro/activate/"
                  className="font-mono font-bold text-amber-700 underline decoration-amber-500/60 underline-offset-2 hover:opacity-85 dark:text-amber-300"
                >
                  wizzly.web.id/pro/activate/
                </Link>
                .
              </p>

              <ol className="mt-3.5 grid gap-2 sm:grid-cols-3">
                <li className="flex items-start gap-2 rounded-2xl border border-amber-500/25 bg-[var(--bg-surface)]/85 px-3 py-2.5 text-[11.5px] leading-snug text-[var(--text-secondary)]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 font-mono text-[10px] font-extrabold text-[#0B1528]">
                    1
                  </span>
                  <span>
                    <strong className="text-[var(--text-primary)]">
                      {isId ? "Update ke v1.0.1" : "Update to v1.0.1"}
                    </strong>
                    <br />
                    {isId ? "Install versi terbaru Wizzly" : "Install the latest build"}
                  </span>
                </li>
                <li className="flex items-start gap-2 rounded-2xl border border-amber-500/25 bg-[var(--bg-surface)]/85 px-3 py-2.5 text-[11.5px] leading-snug text-[var(--text-secondary)]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 font-mono text-[10px] font-extrabold text-[#0B1528]">
                    2
                  </span>
                  <span>
                    <strong className="text-[var(--text-primary)]">
                      {isId ? "Salin Device ID" : "Copy Device ID"}
                    </strong>
                    <br />
                    {isId ? "Settings → Wizzly Pro" : "Settings → Wizzly Pro"}
                  </span>
                </li>
                <li className="flex items-start gap-2 rounded-2xl border border-amber-500/25 bg-[var(--bg-surface)]/85 px-3 py-2.5 text-[11.5px] leading-snug text-[var(--text-secondary)]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 font-mono text-[10px] font-extrabold text-[#0B1528]">
                    3
                  </span>
                  <span>
                    <strong className="text-[var(--text-primary)]">
                      {isId ? "Buat & Paste Token" : "Generate & Paste Token"}
                    </strong>
                    <br />
                    {isId ? "Lewat /pro/activate/" : "Via /pro/activate/"}
                  </span>
                </li>
              </ol>
            </div>

            <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
              <Link
                href="/pro/activate/"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-xs font-extrabold text-[#0B1528] shadow-[0_10px_24px_rgba(245,158,11,0.32)] transition hover:bg-amber-400"
              >
                <KeyRound className="h-4 w-4" />
                <span>{isId ? "Ikuti Instruksi Aktivasi" : "Open Activation Guide"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={WIZZLY_META.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-500/45 bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-amber-500 hover:bg-amber-500/10"
              >
                <ArrowDownToLine className="h-3.5 w-3.5 text-amber-600 dark:text-amber-300" />
                <span>{isId ? "Update Wizzly v1.0.1" : "Download v1.0.1"}</span>
              </a>
            </div>
          </div>
        </motion.section>

        {/* Prominent 7-Day Free Trial Banner (No Credit Card · No Auto-Charge) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.06 }}
          className="mt-6 rounded-3xl border border-[#159B68]/30 bg-[#159B68]/[0.07] p-5 dark:border-[#38D996]/28 dark:bg-[#38D996]/[0.07] sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#159B68]/35 bg-[#159B68]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#159B68] dark:border-[#38D996]/35 dark:bg-[#38D996]/15 dark:text-[#38D996]">
                  <CalendarClock className="h-3 w-3" />
                  {isId ? "Trial Gratis 7 Hari" : "7-Day Free Trial"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
                  <BadgeCheck className="h-3 w-3 text-[#159B68] dark:text-[#38D996]" />
                  {isId ? "Tanpa Kartu Kredit" : "No Credit Card Required"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
                  <ShieldCheck className="h-3 w-3 text-[#159B68] dark:text-[#38D996]" />
                  {isId ? "Nol Tagihan Saat Habis" : "No Charge When Expired"}
                </span>
              </div>
              <h2 className="mt-2.5 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                {isId
                  ? "Belum yakin? Coba Wizzly Pro gratis 7 hari penuh langsung di aplikasi!"
                  : "Want to test before buying? Try Wizzly Pro free for 7 full days in the app!"}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {isId
                  ? "Buka Wizzly v1.0.1 → Settings → Wizzly Pro → klik Start 7-Day Free Trial. Tidak perlu kartu kredit, tidak perlu login, dan tidak ada penagihan otomatis — setelah 7 hari berakhir, Wizzly otomatis kembali ke mode Gratis."
                  : "Open Wizzly v1.0.1 → Settings → Wizzly Pro → click Start 7-Day Free Trial. No credit card, no account, and zero auto-billing — after 7 days, Wizzly cleanly reverts to the Free Core with zero charges."}
              </p>
            </div>
            <a
              href={WIZZLY_META.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#159B68] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(21,155,104,0.28)] transition hover:bg-[#118055] dark:bg-[#38D996] dark:text-[#080F24] dark:hover:bg-[#52E5A8]"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" />
              {isId ? `Unduh v${WIZZLY_META.version} (.exe)` : `Download v${WIZZLY_META.version} (.exe)`}
            </a>
          </div>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Right/Checkout column: Checkout Card + Directly Visible Contact Us Card */}
          <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-6 lg:order-2">
            <section className="surface-card rounded-3xl p-6 sm:p-7">
              {(!activeSession || !orderStatus) && (
                <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
                  <button
                    type="button"
                    onClick={() => setCardMode("buy")}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      cardMode === "buy"
                        ? "bg-[#2878FF] text-white shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    {isId ? "Beli Wizzly Pro" : "Buy Wizzly Pro"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardMode("recover")}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      cardMode === "recover"
                        ? "bg-[#2878FF] text-white shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Search className="h-3.5 w-3.5" />
                    {isId ? "Cek / Pulihkan Key" : "Find My License"}
                  </button>
                </div>
              )}

              {(!activeSession || !orderStatus) && cardMode === "recover" ? (
                <div>
                  <div className="border-b border-[var(--border-hairline)] pb-4">
                    <h2 className="text-lg font-bold text-[var(--text-primary)]">
                      {isId ? "Cek / Pulihkan License Key" : "Find or Recover Your License Key"}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {isId
                        ? "Sudah pernah beli Wizzly Pro? Masukkan email dan Order ID Midtrans atau Transaction ID Ko-fi kamu untuk menampilkan kode lisensi dan sisa slot PC."
                        : "Already purchased Wizzly Pro? Enter your purchase email and your Midtrans Order ID or Ko-fi Transaction ID to view your license key and active device slots."}
                    </p>
                  </div>

                  <form onSubmit={handleRecoverSubmit} className="mt-4 space-y-3.5">
                    <div>
                      <label
                        htmlFor="recover-email"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        {isId ? "Email Pembelian" : "Purchase Email"}
                      </label>
                      <input
                        id="recover-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={recoverEmail}
                        onChange={(e) => setRecoverEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-tertiary)] focus:border-[#2878FF] dark:focus:border-[#31C8FF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="recover-order-id"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        {isId ? "Order ID / Ko-fi Transaction ID" : "Order ID / Ko-fi Transaction ID"}
                      </label>
                      <input
                        id="recover-order-id"
                        type="text"
                        required
                        value={recoverOrderId}
                        onChange={(e) => setRecoverOrderId(e.target.value.toUpperCase())}
                        placeholder="WIZZ-20261213-XXXXXX or Ko-fi Transaction ID"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-sm uppercase text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-tertiary)] focus:border-[#2878FF] dark:focus:border-[#31C8FF]"
                      />
                      <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                        {isId
                          ? "Bisa pakai Order ID Midtrans (WIZZ-YYYYMMDD-XXXXXX) atau Transaction ID dari email bukti bayar Ko-fi."
                          : "Use your Midtrans Order ID (WIZZ-YYYYMMDD-XXXXXX) or the Transaction ID from your Ko-fi receipt email."}
                      </p>
                    </div>

                    {recoverError && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{recoverError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={recovering}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2878FF] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(40,120,255,0.28)] transition hover:bg-[#1E68E6] disabled:opacity-55"
                    >
                      {recovering ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {isId ? "Mencari Pesanan…" : "Looking Up Order…"}
                        </>
                      ) : (
                        <>
                          <KeyRound className="h-4 w-4" />
                          {isId ? "Tampilkan License Key" : "Find My License Key"}
                        </>
                      )}
                    </button>

                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-[11.5px] text-[var(--text-secondary)]">
                      <p className="font-semibold text-[var(--text-primary)]">
                        {isId
                          ? "Kode belum ketemu atau kendala saat redeem key?"
                          : "Missing your key or having trouble redeeming it?"}
                      </p>
                      <p className="mt-0.5 leading-relaxed">
                        {isId
                          ? "Hubungi kami dengan menyertakan email checkout, bukti pembayaran, dan pesan error (jika ada):"
                          : "Contact us with your checkout email, payment receipt, and any error message:"}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        <a
                          href={`mailto:${WIZZLY_META.donation.contact.email}?subject=Wizzly%20Pro%20License%20Support`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-medium text-[var(--text-primary)] transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
                        >
                          <Mail className="h-3 w-3 text-[#2878FF] dark:text-[#31C8FF]" />
                          {WIZZLY_META.donation.contact.email}
                        </a>
                        <a
                          href={WIZZLY_META.donation.contact.threadsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-medium text-[var(--text-primary)] transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
                        >
                          <MessageCircle className="h-3 w-3 text-[#2878FF] dark:text-[#31C8FF]" />
                          Threads {WIZZLY_META.donation.contact.threadsHandle}
                        </a>
                        <a
                          href={WIZZLY_META.donation.contact.telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-medium text-[var(--text-primary)] transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
                        >
                          <Send className="h-3 w-3 text-[#2878FF] dark:text-[#31C8FF]" />
                          Telegram {WIZZLY_META.donation.contact.telegramHandle}
                        </a>
                      </div>
                    </div>
                  </form>

                  {recoveredData && (
                    <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
                      {recoveredData.status === "paid" && recoveredData.licenseKey ? (
                        <>
                          <div className="rounded-2xl border border-[#2878FF]/35 bg-[#2878FF]/8 p-4 dark:border-[#31C8FF]/35 dark:bg-[#31C8FF]/10">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:text-[#31C8FF]">
                                <KeyRound className="h-3.5 w-3.5" />
                                Wizzly Pro License Key
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                  recoveredData.licenseStatus === "revoked"
                                    ? "bg-rose-500/15 text-rose-500"
                                    : "bg-[#159B68]/15 text-[#159B68] dark:text-[#38D996]"
                                }`}
                              >
                                {recoveredData.licenseStatus === "revoked"
                                  ? isId
                                    ? "Dicabut"
                                    : "Revoked"
                                  : `${recoveredData.devicesUsed}/${recoveredData.maxDevices} PCs`}
                              </span>
                            </div>

                            <code className="mt-2.5 block select-all break-all font-mono text-lg font-bold tracking-[0.08em] text-[var(--text-primary)] sm:text-xl">
                              {recoveredData.licenseKey}
                            </code>

                            <div className="mt-3 flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={handleCopyRecoveredKey}
                                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#2878FF] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1E68E6]"
                              >
                                {copiedRecoveredKey ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    {isId ? "Tersalin!" : "Copied!"}
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    {isId ? "Salin Kode" : "Copy Key"}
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
                                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#2878FF]"
                              >
                                <Download className="h-3.5 w-3.5" />
                                {isId ? "Simpan .txt" : "Save .txt"}
                              </button>
                            </div>
                          </div>

                          <dl className="mt-3 space-y-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <dt className="text-[var(--text-secondary)]">Order ID</dt>
                              <dd className="font-mono font-semibold text-[var(--text-primary)]">
                                {recoveredData.orderId}
                              </dd>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <dt className="text-[var(--text-secondary)]">
                                {isId ? "Perangkat Aktif" : "Active Devices"}
                              </dt>
                              <dd className="font-mono font-semibold text-[var(--text-primary)]">
                                {recoveredData.devicesUsed} / {recoveredData.maxDevices} PCs
                              </dd>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <dt className="text-[var(--text-secondary)]">
                                {isId ? "Metode" : "Method"}
                              </dt>
                              <dd className="font-medium text-[var(--text-primary)]">
                                {formatPaymentType(recoveredData.paymentType, isId)}
                              </dd>
                            </div>
                          </dl>

                          <div className="mt-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 text-[11.5px] leading-relaxed text-[var(--text-secondary)] dark:border-amber-400/35">
                            <span className="font-bold text-amber-700 dark:text-amber-300">
                              {isId ? "Gagal redeem di aplikasi?" : "Trouble redeeming in the app?"}
                            </span>{" "}
                            {isId
                              ? "Update ke v1.0.1 lalu aktifkan via browser: "
                              : "Update to v1.0.1 and activate via browser: "}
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
                        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-700 dark:text-amber-300">
                          <div className="font-semibold">
                            {isId
                              ? `Pesanan ${recoveredData.orderId} masih menunggu pembayaran.`
                              : `Order ${recoveredData.orderId} is still pending payment.`}
                          </div>
                          {recoveredData.redirectUrl && (
                            <a
                              href={recoveredData.redirectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex items-center gap-1 font-semibold underline"
                            >
                              {isId ? "Lanjutkan pembayaran di Midtrans" : "Continue payment in Midtrans"}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-600 dark:text-rose-300">
                          {isId
                            ? `Pesanan ${recoveredData.orderId} berstatus "${recoveredData.status}" dan tidak memiliki lisensi aktif.`
                            : `Order ${recoveredData.orderId} has status "${recoveredData.status}" and no active license.`}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : !activeSession || !orderStatus ? (
                <>
                  {/* Payment region selector: Indonesia (Midtrans) vs International (Ko-fi) */}
                  <div className="mb-5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        regionTouchedRef.current = true;
                        setPayRegion("midtrans");
                        setErrorMsg(null);
                      }}
                      className={`flex flex-col items-start rounded-2xl border px-3.5 py-2.5 text-left transition ${
                        payRegion === "midtrans"
                          ? "border-[#2878FF] bg-[#2878FF]/10 shadow-sm dark:border-[#31C8FF] dark:bg-[#31C8FF]/12"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--text-primary)]">
                        <CreditCard className="h-3.5 w-3.5 text-[#2878FF] dark:text-[#31C8FF]" />
                        {isId ? "Indonesia · Midtrans" : "Indonesia · Midtrans"}
                      </span>
                      <span className="mt-0.5 text-[10px] text-[var(--text-secondary)]">
                        QRIS · GoPay · VA · {formatIdr(config.amountIdr)}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        regionTouchedRef.current = true;
                        setPayRegion("kofi");
                        setErrorMsg(null);
                      }}
                      className={`flex flex-col items-start rounded-2xl border px-3.5 py-2.5 text-left transition ${
                        payRegion === "kofi"
                          ? "border-[#2878FF] bg-[#2878FF]/10 shadow-sm dark:border-[#31C8FF] dark:bg-[#31C8FF]/12"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--text-primary)]">
                        <Globe className="h-3.5 w-3.5 text-[#2878FF] dark:text-[#31C8FF]" />
                        {isId ? "Internasional · Ko-fi" : "International · Ko-fi"}
                      </span>
                      <span className="mt-0.5 text-[10px] text-[var(--text-secondary)]">
                        PayPal · Card · ${config.kofiPriceUsd.toFixed(2)} USD
                      </span>
                    </button>
                  </div>

                  {payRegion === "kofi" ? (
                    <>
                      <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                              Wizzly Pro Lifetime
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#2878FF]/30 bg-[#2878FF]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#2878FF] dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
                              International
                            </span>
                            {config.kofiPromoActive && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/35 bg-rose-500/12 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-600 dark:text-rose-300">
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
                                <span className="text-sm font-semibold text-[var(--text-secondary)] line-through opacity-75">
                                  ${config.kofiBasePriceUsd.toFixed(2)}
                                </span>
                              )}
                            <span className="text-xs font-semibold text-[var(--text-secondary)]">
                              USD
                            </span>
                            <span className="text-xs font-medium text-[var(--text-secondary)]">
                              {isId ? "/ sekali bayar" : "/ one-time"}
                            </span>
                          </div>
                          {config.kofiPromoActive &&
                            (config.kofiSavingsUsd > 0 || config.kofiPromoEndsAt) && (
                              <p className="mt-1 text-[11px] font-medium text-[#159B68] dark:text-[#38D996]">
                                {config.kofiSavingsUsd > 0
                                  ? isId
                                    ? `Hemat $${config.kofiSavingsUsd.toFixed(2)} USD`
                                    : `Save $${config.kofiSavingsUsd.toFixed(2)} USD`
                                  : isId
                                    ? "Harga spesial promo aktif"
                                    : "Limited promo pricing active"}
                                {config.kofiPromoEndsAt
                                  ? ` · ${isId ? "Berakhir" : "Ends"} ${new Date(
                                      config.kofiPromoEndsAt * 1000
                                    ).toLocaleDateString(isId ? "id-ID" : "en-US", {
                                      day: "numeric",
                                      month: "short",
                                      year: "numeric",
                                    })}`
                                  : ""}
                              </p>
                            )}
                        </div>
                        <span className="shrink-0 rounded-full border border-[#159B68]/30 bg-[#159B68]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]">
                          {config.maxDevices} PCs
                        </span>
                      </div>

                      {configLoaded && !config.kofiConfigured && (
                        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-700 dark:text-amber-300">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <div>
                            {isId
                              ? "Webhook Ko-fi sedang dalam konfigurasi di server. Pastikan kamu sudah memasang KOFI_VERIFICATION_TOKEN di Cloudflare Pages."
                              : "Ko-fi webhook delivery is still being configured on the server. You can also try the 7-day free trial inside Wizzly."}
                          </div>
                        </div>
                      )}

                      <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                        <div className="font-semibold text-[var(--text-primary)]">
                          {isId
                            ? "Cara Pembelian Internasional (via Ko-fi):"
                            : "How International Checkout Works (via Ko-fi):"}
                        </div>
                        <ol className="mt-2 list-decimal space-y-1.5 pl-4">
                          <li>
                            {isId
                              ? "Klik tombol di bawah untuk membuka halaman Ko-fi Shop resmi Wizzly Pro dan bayar dengan PayPal atau kartu internasional."
                              : "Click below to open the official Wizzly Pro Ko-fi Shop page and pay with PayPal or international card."}
                          </li>
                          <li>
                            {isId
                              ? "License Key (WIZZ-PRO-XXXX-XXXX) otomatis dikirim ke email checkout kamu dalam ~1 menit."
                              : "Your unique License Key (WIZZ-PRO-XXXX-XXXX) is emailed automatically to your checkout email within ~1 minute."}
                          </li>
                          <li>
                            {isId
                              ? "Email masuk spam atau belum muncul? Buka tab Cek / Pulihkan Key di atas pakai email + Ko-fi Transaction ID kamu."
                              : "Email didn't arrive or landed in spam? Switch to Find My License above using your email + Ko-fi Transaction ID."}
                          </li>
                        </ol>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="pro-agree-terms-kofi"
                          className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 text-[11px] leading-relaxed transition ${
                            termsWarning && !agreedTerms
                              ? "border-rose-500/50 bg-rose-500/8 text-[var(--text-primary)]"
                              : agreedTerms
                                ? "border-[#2878FF]/40 bg-[#2878FF]/6 text-[var(--text-primary)] dark:border-[#31C8FF]/40 dark:bg-[#31C8FF]/8"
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
                            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#2878FF]"
                          />
                          <span>
                            {isId ? (
                              <>
                                Saya telah membaca dan menyetujui{" "}
                                <Link
                                  href="/terms"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-[#2878FF] underline underline-offset-2 hover:opacity-80 dark:text-[#31C8FF]"
                                >
                                  Syarat &amp; Ketentuan
                                </Link>{" "}
                                (termasuk kebijakan tidak dapat di-refund setelah License Key diterbitkan) serta{" "}
                                <Link
                                  href="/privacy"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-[#2878FF] underline underline-offset-2 hover:opacity-80 dark:text-[#31C8FF]"
                                >
                                  Kebijakan Privasi
                                </Link>
                                .
                              </>
                            ) : (
                              <>
                                I have read and agree to the{" "}
                                <Link
                                  href="/terms"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-[#2878FF] underline underline-offset-2 hover:opacity-80 dark:text-[#31C8FF]"
                                >
                                  Terms &amp; Conditions
                                </Link>{" "}
                                (including the no-refund policy once a License Key is issued) and{" "}
                                <Link
                                  href="/privacy"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-[#2878FF] underline underline-offset-2 hover:opacity-80 dark:text-[#31C8FF]"
                                >
                                  Privacy Policy
                                </Link>
                                .
                              </>
                            )}
                          </span>
                        </label>
                        {termsWarning && !agreedTerms && (
                          <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-rose-600 dark:text-rose-300">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {isId
                              ? "Centang kotak persetujuan Syarat & Ketentuan di atas terlebih dahulu."
                              : "Please check the Terms & Conditions box above before continuing."}
                          </p>
                        )}
                      </div>

                      {agreedTerms ? (
                        <a
                          href={config.kofiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2878FF] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(40,120,255,0.32)] transition hover:bg-[#1E68E6]"
                        >
                          <Globe className="h-4 w-4" />
                          {isId
                            ? `Beli $${config.kofiPriceUsd.toFixed(2)} USD via Ko-fi`
                            : `Buy for $${config.kofiPriceUsd.toFixed(2)} USD on Ko-fi`}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setTermsWarning(true)}
                          className="mt-4 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl bg-[#2878FF] px-5 py-3.5 text-sm font-semibold text-white opacity-55 shadow-[0_10px_28px_rgba(40,120,255,0.2)] transition"
                        >
                          <Globe className="h-4 w-4" />
                          {isId
                            ? `Beli $${config.kofiPriceUsd.toFixed(2)} USD via Ko-fi`
                            : `Buy for $${config.kofiPriceUsd.toFixed(2)} USD on Ko-fi`}
                          <ExternalLink className="h-4 w-4" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setCardMode("recover")}
                        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
                      >
                        <KeyRound className="h-3.5 w-3.5 text-[#2878FF] dark:text-[#31C8FF]" />
                        {isId
                          ? "Sudah bayar di Ko-fi? Ambil / Cek License Key di sini"
                          : "Already paid on Ko-fi? Look up your License Key here"}
                      </button>

                      <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-hairline)] pt-4">
                        {["PayPal", "Visa / Mastercard", "Apple Pay", "Google Pay", "Ko-fi Shop"].map(
                          (method) => (
                            <span
                              key={method}
                              className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
                            >
                              {method}
                            </span>
                          )
                        )}
                      </div>
                      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#159B68] dark:text-[#38D996]" />
                        {isId
                          ? "Diproses aman via Ko-fi & PayPal. Lisensi seumur hidup untuk hingga 2 PC Windows."
                          : "Processed securely via Ko-fi & PayPal. Lifetime license valid for up to 2 Windows PCs."}
                      </p>
                    </>
                  ) : (
                    <>
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                          Wizzly Pro Lifetime
                        </span>
                        {config.promoActive && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/35 bg-rose-500/12 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-600 dark:text-rose-300">
                            {config.promoLabel || (isId ? "Promo" : "Sale")}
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
                          <span className="text-sm font-medium text-[var(--text-tertiary)] line-through">
                            {formatIdr(config.basePriceIdr)}
                          </span>
                        )}
                        <span className="text-xs font-medium text-[var(--text-secondary)]">
                          {isId ? "/ sekali bayar" : "/ one-time"}
                        </span>
                      </div>
                      {config.promoActive && config.savingsIdr > 0 && (
                        <p className="mt-1 text-[11px] font-medium text-[#159B68] dark:text-[#38D996]">
                          {isId
                            ? `Hemat ${formatIdr(config.savingsIdr)}`
                            : `Save ${formatIdr(config.savingsIdr)}`}
                          {config.promoEndsAt
                            ? ` · ${
                                isId ? "Berakhir" : "Ends"
                              } ${new Date(config.promoEndsAt * 1000).toLocaleDateString(
                                isId ? "id-ID" : "en-US",
                                { day: "numeric", month: "short", year: "numeric" }
                              )}`
                            : ""}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 rounded-full border border-[#159B68]/30 bg-[#159B68]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]">
                      {config.maxDevices} PCs
                    </span>
                  </div>

                  {savedLastOrder && (
                    <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#2878FF]/25 bg-[#2878FF]/8 px-3.5 py-2.5 text-xs">
                      <div className="min-w-0">
                        <div className="font-semibold text-[var(--text-primary)]">
                          {isId ? "Pesanan terakhir ditemukan" : "Previous order found"}
                        </div>
                        <div className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                          {savedLastOrder.orderId}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSession(savedLastOrder);
                          startPollingOrder(savedLastOrder);
                        }}
                        className="shrink-0 rounded-full bg-[#2878FF] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#1E68E6]"
                      >
                        {isId ? "Lihat Status" : "View Order"}
                      </button>
                    </div>
                  )}

                  {configLoaded && !config.configured && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-700 dark:text-amber-300">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <div>
                        {isId
                          ? "Checkout Midtrans sedang dalam persiapan di server. Kamu tetap bisa mencoba Wizzly Pro gratis 7 hari langsung dari aplikasi Wizzly."
                          : "Midtrans checkout is being configured on the server. You can still start a 7-day free trial directly inside the Wizzly desktop app."}
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleCheckoutSubmit} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="pro-email"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        {isId ? "Alamat Email (Wajib)" : "Email Address (Required)"}
                      </label>
                      <input
                        id="pro-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-tertiary)] focus:border-[#2878FF] dark:focus:border-[#31C8FF]"
                      />
                      <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                        {isId
                          ? "Digunakan untuk bukti pembayaran dan cadangan pengiriman License Key."
                          : "Used for your receipt and backup license key delivery."}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="pro-name"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        {isId ? "Nama (Opsional)" : "Name (Optional)"}
                      </label>
                      <input
                        id="pro-name"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isId ? "Nama panggilan kamu" : "Your name"}
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-tertiary)] focus:border-[#2878FF] dark:focus:border-[#31C8FF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pro-agree-terms-midtrans"
                        className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 text-[11px] leading-relaxed transition ${
                          termsWarning && !agreedTerms
                            ? "border-rose-500/50 bg-rose-500/8 text-[var(--text-primary)]"
                            : agreedTerms
                              ? "border-[#2878FF]/40 bg-[#2878FF]/6 text-[var(--text-primary)] dark:border-[#31C8FF]/40 dark:bg-[#31C8FF]/8"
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
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#2878FF]"
                        />
                        <span>
                          {isId ? (
                            <>
                              Saya telah membaca dan menyetujui{" "}
                              <Link
                                href="/terms"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#2878FF] underline underline-offset-2 hover:opacity-80 dark:text-[#31C8FF]"
                              >
                                Syarat &amp; Ketentuan
                              </Link>{" "}
                              (termasuk kebijakan tidak dapat di-refund setelah License Key diterbitkan) serta{" "}
                              <Link
                                href="/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#2878FF] underline underline-offset-2 hover:opacity-80 dark:text-[#31C8FF]"
                              >
                                Kebijakan Privasi
                              </Link>
                              .
                            </>
                          ) : (
                            <>
                              I have read and agree to the{" "}
                              <Link
                                href="/terms"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#2878FF] underline underline-offset-2 hover:opacity-80 dark:text-[#31C8FF]"
                              >
                                Terms &amp; Conditions
                              </Link>{" "}
                              (including the no-refund policy once a License Key is issued) and{" "}
                              <Link
                                href="/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#2878FF] underline underline-offset-2 hover:opacity-80 dark:text-[#31C8FF]"
                              >
                                Privacy Policy
                              </Link>
                              .
                            </>
                          )}
                        </span>
                      </label>
                    </div>

                    {errorMsg && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || !agreedTerms || (configLoaded && !config.configured)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2878FF] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(40,120,255,0.32)] transition hover:bg-[#1E68E6] disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {isId ? "Menyiapkan Midtrans…" : "Preparing Midtrans…"}
                        </>
                      ) : (
                        <>
                          <CreditCard className="h-4 w-4" />
                          {isId
                            ? `Bayar ${formatIdr(config.amountIdr)} via Midtrans`
                            : `Pay ${formatIdr(config.amountIdr)} via Midtrans`}
                        </>
                      )}
                    </button>
                  </form>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-hairline)] pt-4">
                    {["QRIS", "GoPay", "ShopeePay", "BCA / BRI / BNI / Mandiri VA", "Card"].map(
                      (method) => (
                        <span
                          key={method}
                          className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
                        >
                          {method}
                        </span>
                      )
                    )}
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#159B68] dark:text-[#38D996]" />
                    {isId
                      ? "Diproses aman oleh Midtrans. License Key langsung tampil di layar setelah pembayaran terverifikasi."
                      : "Processed securely by Midtrans. Your license key appears immediately on screen once verified."}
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
                        {isId ? "Pembayaran Berhasil!" : "Payment Confirmed!"}
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {isId
                          ? "License Key Wizzly Pro kamu sudah aktif dan siap digunakan."
                          : "Your Wizzly Pro lifetime license key is ready to activate."}
                      </p>
                    </div>
                  </div>

                  {/* License Key Box */}
                  <div className="mt-5 rounded-2xl border border-[#2878FF]/35 bg-[#2878FF]/8 p-4 dark:border-[#31C8FF]/35 dark:bg-[#31C8FF]/10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:text-[#31C8FF]">
                        <KeyRound className="h-3.5 w-3.5" />
                        Wizzly Pro License Key
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                        2 PCs · Lifetime
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                      <code className="select-all break-all font-mono text-lg font-bold tracking-[0.08em] text-[var(--text-primary)] sm:text-xl">
                        {orderStatus.licenseKey}
                      </code>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyLicense}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2878FF] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1E68E6]"
                        >
                          {copiedKey ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              {isId ? "Tersalin!" : "Copied!"}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              {isId ? "Salin Kode" : "Copy Key"}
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
                          title={isId ? "Unduh cadangan .txt" : "Download .txt backup"}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#2878FF]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>.txt</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <dl className="mt-4 space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-xs">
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
                        {isId ? "Total Dibayar" : "Amount Paid"}
                      </dt>
                      <dd className="font-semibold text-[var(--text-primary)]">
                        {formatOrderAmount(orderStatus.amountIdr, orderStatus.currency)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">
                        {isId ? "Metode" : "Method"}
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        {formatPaymentType(orderStatus.paymentType, isId)}
                      </dd>
                    </div>
                  </dl>

                  {/* Email delivery notice */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs">
                    <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#2878FF] dark:text-[#31C8FF]" />
                      {orderStatus.emailSent ? (
                        <span>
                          {isId
                            ? `Salinan kode dikirim ke ${orderStatus.email}`
                            : `Copy emailed to ${orderStatus.email}`}
                        </span>
                      ) : orderStatus.emailConfigured ? (
                        <span>
                          {isId
                            ? "Simpan kode di atas atau kirim salinan ke email."
                            : "Save the key above or send a copy to your email."}
                        </span>
                      ) : (
                        <span>
                          {isId
                            ? "Simpan atau screenshot kode lisensi di atas sebagai cadangan."
                            : "Please copy or bookmark your license key above for safekeeping."}
                        </span>
                      )}
                    </div>
                    {orderStatus.emailConfigured && (
                      <button
                        type="button"
                        disabled={resendingEmail}
                        onClick={handleResendEmail}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition hover:border-[#2878FF] disabled:opacity-50"
                      >
                        {resendingEmail ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <Mail className="h-3 w-3" />
                        )}
                        {isId ? "Kirim Ulang" : "Resend"}
                      </button>
                    )}
                  </div>
                  {resendNotice && (
                    <p className="mt-2 text-[11px] text-[var(--text-secondary)]">{resendNotice}</p>
                  )}

                  {/* Activation steps */}
                  <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      {isId ? "Cara Aktivasi di Aplikasi Wizzly" : "How to Activate in Wizzly"}
                    </h3>
                    <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <li>
                        {isId
                          ? "Buka Wizzly di Windows (pastikan sudah update ke v1.0.1)."
                          : "Open Wizzly on Windows (make sure you updated to v1.0.1)."}
                      </li>
                      <li>
                        {isId
                          ? "Masuk ke Settings → Wizzly Pro."
                          : "Go to Settings → Wizzly Pro."}
                      </li>
                      <li>
                        {isId
                          ? "Tempel kode di kolom Redeem License Key lalu klik Redeem Key."
                          : "Paste the key into Redeem License Key and click Redeem Key."}
                      </li>
                    </ol>
                    <div className="mt-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                      <span className="font-bold text-amber-700 dark:text-amber-300">
                        {isId
                          ? "Tidak bisa redeem langsung?"
                          : "Direct redeem failed?"}
                      </span>{" "}
                      {isId
                        ? "Update ke v1.0.1 lalu ikuti panduan aktivasi via browser di "
                        : "Update to v1.0.1 and follow the browser activation guide at "}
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
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2878FF] hover:underline dark:text-[#31C8FF]"
                    >
                      {isId ? "Unduh Wizzly Terbaru" : "Download Latest Wizzly"}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={handleResetToForm}
                      className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      {isId ? "Beli Lisensi Lain" : "Buy Another License"}
                    </button>
                  </div>
                </div>
              ) : orderStatus.status === "pending" ? (
                /* PENDING PAYMENT STATE */
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)]">
                        {isId ? "Menunggu Konfirmasi Pembayaran" : "Waiting for Payment Confirmation"}
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {isId
                          ? "Selesaikan pembayaran di Midtrans. Halaman ini otomatis menampilkan License Key begitu lunas."
                          : "Complete your Midtrans payment. This page automatically reveals your license key once settled."}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-xs">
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
                        {isId ? "Nominal" : "Amount"}
                      </dt>
                      <dd className="font-semibold text-[var(--text-primary)]">
                        {formatOrderAmount(orderStatus.amountIdr, orderStatus.currency)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--text-secondary)]">
                        {isId ? "Metode" : "Method"}
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        {formatPaymentType(orderStatus.paymentType, isId)}
                      </dd>
                    </div>
                  </dl>

                  {errorMsg && (
                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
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
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#2878FF] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#1E68E6] disabled:cursor-wait disabled:opacity-65"
                      >
                        {openingSnap ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            {isId ? "Membuka Midtrans…" : "Opening Midtrans…"}
                          </>
                        ) : (
                          <>
                            <CreditCard className="h-4 w-4" />
                            {isId ? "Lanjutkan Pembayaran" : "Continue Payment"}
                          </>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={checkingStatus}
                      onClick={() => void fetchOrderStatus(activeSession)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] disabled:opacity-55"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${checkingStatus ? "animate-spin" : ""}`}
                      />
                      {isId ? "Cek Status Sekarang" : "Check Status Now"}
                    </button>
                  </div>

                  {(orderStatus.redirectUrl ?? activeSession.redirectUrl) && (
                    <div className="mt-3 text-center">
                      <a
                        href={orderStatus.redirectUrl ?? activeSession.redirectUrl ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2878FF] hover:underline dark:text-[#31C8FF]"
                      >
                        {isId
                          ? "Popup tidak muncul? Buka halaman pembayaran Midtrans"
                          : "Popup didn't open? Open Midtrans payment page directly"}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleResetToForm}
                    className="mt-4 w-full text-center text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {isId ? "Batalkan & Buat Pesanan Baru" : "Start a New Order"}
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
                          ? isId
                            ? "Transaksi Kedaluwarsa"
                            : "Payment Expired"
                          : orderStatus.status === "refunded"
                            ? isId
                              ? "Pesanan Direfund"
                              : "Order Refunded"
                            : isId
                              ? "Pembayaran Tidak Berhasil"
                              : "Payment Unsuccessful"}
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {isId
                          ? `Order ${orderStatus.orderId} berstatus "${orderStatus.status}". Kamu bisa membuat transaksi baru kapan saja.`
                          : `Order ${orderStatus.orderId} is currently "${orderStatus.status}". You can start a fresh checkout anytime.`}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetToForm}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2878FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E68E6]"
                  >
                    {isId ? "Coba Checkout Lagi" : "Try Checkout Again"}
                  </button>
                </div>
              )}
            </section>

            {/* Contact Us / Payment & License Support Card — directly below Checkout so it is immediately visible */}
            <div id="contact-support" className="surface-card rounded-2xl p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                    {isId
                      ? "Belum Dapat Kode atau Kendala Redeem Key? Hubungi Kami"
                      : "Missing Your Key or Redeem Issue? Contact Us"}
                  </h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                    {isId
                      ? "Jika sudah bayar tapi key belum masuk atau gagal saat redeem, hubungi kami dengan email checkout, bukti transaksi / Order ID, dan screenshot error (bila ada):"
                      : "Paid & missing your key, or running into a problem redeeming it? Reach out with your checkout email, receipt / Order ID, and error screenshot (if any):"}
                  </p>
                  <div className="mt-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                    <span className="font-bold text-amber-700 dark:text-amber-300">
                      {isId ? "Coba dulu:" : "Try first:"}
                    </span>{" "}
                    {isId
                      ? "Update ke v1.0.1 & aktifkan lewat browser di "
                      : "Update to v1.0.1 & activate via browser at "}
                    <Link
                      href="/pro/activate/"
                      className="font-semibold text-amber-700 underline underline-offset-2 hover:opacity-85 dark:text-amber-300"
                    >
                      wizzly.web.id/pro/activate/
                    </Link>
                    .
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${WIZZLY_META.donation.contact.email}?subject=Wizzly%20Pro%20License%20Support`}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#2878FF] dark:text-[#31C8FF]" />
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        Email
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                        {WIZZLY_META.donation.contact.email}
                      </span>
                    </a>
                    <a
                      href={WIZZLY_META.donation.contact.threadsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#2878FF] dark:text-[#31C8FF]" />
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        Threads
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                        {WIZZLY_META.donation.contact.threadsHandle}
                      </span>
                    </a>
                    <a
                      href={WIZZLY_META.donation.contact.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
                    >
                      <Send className="h-3.5 w-3.5 shrink-0 text-[#2878FF] dark:text-[#31C8FF]" />
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        Telegram
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                        {WIZZLY_META.donation.contact.telegramHandle}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right/Info Column: Included Pro Features & Free Forever Promise */}
          <div className="space-y-4 lg:col-span-6 lg:order-1">
            <div className="space-y-3">
              {proFeatures.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="surface-card rounded-2xl p-5">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${feat.tint}`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-[var(--text-primary)]">
                          {feat.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {feat.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#159B68]/12 text-[#159B68] dark:bg-[#38D996]/15 dark:text-[#38D996]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {isId
                      ? "Fitur Wizzly Gratis Tetap 100% Gratis Selamanya"
                      : "All Current Wizzly Features Stay 100% Free Forever"}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {isId
                      ? "Single-monitor Dock & Dynamic Island, Corner Toast, Lirik Per-Kata, Follow Cursor, 9 Desktop Widgets multi-monitor, Wizzly Drop, Spotlight, Launchpad, Jadwal Sholat & Adzan, serta Quiet Mode tetap gratis tanpa batas. Mau coba Pro dulu? Aktifkan 7-Day Free Trial 1-klik langsung di Settings → Wizzly Pro tanpa kartu kredit dan tanpa tagihan saat habis."
                      : "Single-monitor Dock & Dynamic Island, Corner Toast, Word-by-Word Lyrics, Follow Cursor, 9 multi-monitor Desktop Widgets, Wizzly Drop, Spotlight, Launchpad, Prayer Times & Adhan, and Quiet Mode remain completely free. Want to test Pro first? Start a 1-click 7-Day Free Trial in Settings → Wizzly Pro with no credit card and zero charge when it expires."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
