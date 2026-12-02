/**
 * Telegram WebApp SDK ustidan yupqa qatlam.
 *
 * Mini App Telegram ichida ham, oddiy brauzerda ham ochilishi kerak
 * (demo ko'rsatish uchun). Shuning uchun SDK yo'q bo'lsa, hamma narsa
 * jim ishlaydi — xato bermaydi.
 */

export interface TgUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

interface TgButton {
  text: string;
  isVisible: boolean;
  show(): void;
  hide(): void;
  setText(t: string): void;
  onClick(cb: () => void): void;
  offClick(cb: () => void): void;
  showProgress(leaveActive?: boolean): void;
  hideProgress(): void;
  enable(): void;
  disable(): void;
  setParams(p: Record<string, unknown>): void;
}

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: { user?: TgUser; start_param?: string };
  version: string;
  platform: string;
  colorScheme: "light" | "dark";
  themeParams: Record<string, string>;
  isExpanded: boolean;
  viewportStableHeight: number;
  MainButton: TgButton;
  BackButton: {
    isVisible: boolean;
    show(): void;
    hide(): void;
    onClick(cb: () => void): void;
    offClick(cb: () => void): void;
  };
  HapticFeedback: {
    impactOccurred(style: "light" | "medium" | "heavy"): void;
    notificationOccurred(type: "error" | "success" | "warning"): void;
    selectionChanged(): void;
  };
  ready(): void;
  expand(): void;
  close(): void;
  sendData(data: string): void;
  openTelegramLink(url: string): void;
  showAlert(message: string, cb?: () => void): void;
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp };
  }
}

export function getWebApp(): TelegramWebApp | null {
  return window.Telegram?.WebApp ?? null;
}

/** Telegram ichida ochilganmi (brauzerdagi demo emas) */
export function isInsideTelegram(): boolean {
  const wa = getWebApp();
  return Boolean(wa && wa.initData);
}

export const haptic = {
  tap() {
    getWebApp()?.HapticFeedback?.impactOccurred("light");
  },
  success() {
    getWebApp()?.HapticFeedback?.notificationOccurred("success");
  },
  error() {
    getWebApp()?.HapticFeedback?.notificationOccurred("error");
  },
  select() {
    getWebApp()?.HapticFeedback?.selectionChanged();
  },
};

/**
 * Telegram temasini CSS o'zgaruvchilariga o'tkazadi.
 * Telegram tashqarisida — do'konning o'z ranglari qoladi.
 */
export function applyTelegramTheme(): () => void {
  const wa = getWebApp();
  if (!wa) return () => {};

  const apply = () => {
    const root = document.documentElement;
    const p = wa.themeParams ?? {};
    const map: Record<string, string | undefined> = {
      "--tg-bg": p.bg_color,
      "--tg-text": p.text_color,
      "--tg-hint": p.hint_color,
      "--tg-link": p.link_color,
      "--tg-button": p.button_color,
      "--tg-button-text": p.button_text_color,
      "--tg-secondary-bg": p.secondary_bg_color,
    };
    for (const [k, v] of Object.entries(map)) {
      if (v) root.style.setProperty(k, v);
    }
    root.dataset.tgScheme = wa.colorScheme;
  };

  apply();
  wa.ready();
  wa.expand();
  return () => {};
}

const SDK_URL = "https://telegram.org/js/telegram-web-app.js";
let sdkPromise: Promise<void> | null = null;

/**
 * Telegram SDK skriptini faqat Mini App ochilganda yuklaydi
 * (butun saytga uchinchi tomon skriptini qo'shmaslik uchun).
 * Yuklanmasa ham ilova ishlaydi — oddiy web rejimida.
 */
export function loadTelegramSdk(): Promise<void> {
  if (window.Telegram?.WebApp) return Promise.resolve();
  if (sdkPromise) return sdkPromise;

  sdkPromise = new Promise<void>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SDK_URL}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => resolve(), { once: true });
      return;
    }
    const s = document.createElement("script");
    s.src = SDK_URL;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => resolve(); // xato bo'lsa ham davom etamiz
    document.head.appendChild(s);
  });

  return sdkPromise;
}
