const ZERO_DECIMAL_CURRENCIES = new Set([
  'BIF', 'CLP', 'DJF', 'GNF', 'JPY', 'KMF', 'KRW', 'MGA',
  'PYG', 'RWF', 'UGX', 'VND', 'VUV', 'XAF', 'XOF', 'XPF',
]);

const pushedEventKeys = new Set<string>();

export function normalizeCurrency(currency?: string | null): string | null {
  if (!currency || typeof currency !== 'string') return null;
  const upper = currency.trim().toUpperCase();
  return /^[A-Z]{3}$/.test(upper) ? upper : null;
}

export function fromStripeMinorUnits(minorAmount: number, currency?: string | null): number {
  if (!Number.isFinite(minorAmount)) return 0;
  const norm = normalizeCurrency(currency);
  if (norm && ZERO_DECIMAL_CURRENCIES.has(norm)) return Math.round(minorAmount);
  return Number((minorAmount / 100).toFixed(2));
}

export function generateEventId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function hasTrackedEvent(storageKey: string, persistent = true): boolean {
  if (pushedEventKeys.has(storageKey)) return true;
  if (typeof window === 'undefined') return false;
  try {
    const store = persistent ? window.localStorage : window.sessionStorage;
    return store.getItem(storageKey) === '1';
  } catch {
    return false;
  }
}

export function markTrackedEvent(storageKey: string, persistent = true): void {
  pushedEventKeys.add(storageKey);
  if (typeof window === 'undefined') return;
  try {
    const store = persistent ? window.localStorage : window.sessionStorage;
    store.setItem(storageKey, '1');
  } catch {
    // Ignore storage quota/privacy mode errors
  }
}

export interface LeadTrackingParams {
  eventId?: string;
  formName: string;
  email?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  company?: string;
  phone?: string;
}

/**
 * Push a clean `generate_lead` event to window.dataLayer without `value` or `currency`.
 * Deduplicates repeat submissions for the same form + email within the browser session.
 */
export function pushGenerateLead(params: LeadTrackingParams): string | null {
  if (typeof window === 'undefined') return null;

  const normalizedEmail = params.email?.trim().toLowerCase() || '';
  const formName = params.formName || 'lead_form';
  const dedupKey = normalizedEmail
    ? `typus_gtm_lead_${formName}_${normalizedEmail}`
    : params.eventId
      ? `typus_gtm_lead_${params.eventId}`
      : '';

  if (dedupKey && hasTrackedEvent(dedupKey, false)) {
    return null;
  }

  const eventId = params.eventId || generateEventId('lead');
  const trimmedFirst = params.firstName?.trim() || '';
  const trimmedLast = params.lastName?.trim() || '';
  const fullName =
    params.name?.trim() || [trimmedFirst, trimmedLast].filter(Boolean).join(' ');
  const phone = params.phone?.trim() || '';
  const company = params.company?.trim() || '';

  let derivedFirst = trimmedFirst;
  let derivedLast = trimmedLast;
  if (!derivedFirst && !derivedLast && fullName) {
    const parts = fullName.split(/\s+/);
    derivedFirst = parts[0] || '';
    derivedLast = parts.slice(1).join(' ');
  }

  const userData: Record<string, string> = {};
  if (normalizedEmail) userData.email = normalizedEmail;
  if (phone) userData.phone = phone;
  if (derivedFirst) userData.first_name = derivedFirst;
  if (derivedLast) userData.last_name = derivedLast;

  const payload: Record<string, any> = {
    event: 'generate_lead',
    event_id: eventId,
    form_name: formName,
  };

  if (normalizedEmail) payload.lead_email = normalizedEmail;
  if (fullName) payload.lead_name = fullName;
  if (company) payload.lead_company = company;
  if (phone) payload.lead_phone = phone;
  if (Object.keys(userData).length > 0) payload.user_data = userData;

  (window as any).dataLayer = (window as any).dataLayer || [];
  (window as any).dataLayer.push(payload);

  if (dedupKey) {
    markTrackedEvent(dedupKey, false);
  }

  return eventId;
}
