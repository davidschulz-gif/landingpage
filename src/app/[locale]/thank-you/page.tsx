'use client'

import { Button } from '@/components/ui/button'
import { CheckCircle } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useRef, useState } from 'react'
import { appUrl, apiUrl, landingPageUrl } from '@/lib/constants'
import {
  normalizeCurrency,
  fromStripeMinorUnits,
  hasTrackedEvent,
  markTrackedEvent,
} from '@/lib/gtmTracking'
import Script from 'next/script'

function ThankYouContent() {
  const t = useTranslations('ThankYou')
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [user, setUser] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);
  const hasPushedPurchaseRef = useRef(false);

  // Function to report conversion to Google Ads
  // const reportGoogleAdsConversion = (userData: any) => {
  //   if (typeof window !== 'undefined' && (window as any).gtag) {
  //     (window as any).gtag('event', 'conversion', {
  //       'send_to': 'AW-17657716865/4ZZwCM3aqK4bEIHB7eNB',
  //       'value': userData.amount,
  //       'currency': userData.currency || 'EUR',
  //       'transaction_id': userData.id || '',
  //     });
  //     console.log('✅ Google Ads Conversion Reported');
  //   }
  // };

  const fetchCheckoutSession = async (sessionId: string) => {
    setIsLoading(true)
    try {
      const res = await fetch(
        `${apiUrl}/api/subscription/checkout/retrieve/${sessionId}`
      );

      if (!res.ok) throw new Error('Failed to fetch session');

      const data = await res.json();
      if (data && data.session_details) {
        const s = data.session_details;
        const itemCurrency = normalizeCurrency(s?.currency || s?.item?.currency);
        const paidAmountMinor = s?.paid_amount ?? s?.item?.paid_price ?? s?.item?.price ?? 0;
        const paidAmount = fromStripeMinorUnits(paidAmountMinor, itemCurrency);
        const isTrial = Boolean(s?.is_trial || paidAmount <= 0);
        const conversionAmount = isTrial ? 0 : fromStripeMinorUnits(s?.conversion_value ?? paidAmountMinor, itemCurrency);
        const transactionId = s?.transaction_id || s?.subscription_id || sessionId;
        setUser({
          name: s?.customer_details?.name,
          email: s?.customer_details?.email,
          phone: s?.customer_details?.phone,
          address: s?.customer_details?.address,
          payment_status: s?.payment_status,
          is_trial: isTrial,
          id: sessionId,
          transaction_id: transactionId,
          subscription_id: s?.subscription_id || null,
          purchase_event_id: s?.purchase_event_id || `purchase_${transactionId}`,
          subscribe_event_id: s?.subscribe_event_id || (s?.subscription_id ? `subscribe_${s.subscription_id}` : null),
          amount: paidAmount,
          conversion_amount: conversionAmount,
          paid_amount: paidAmount,
          currency: itemCurrency,
          onboardingData: s?.onboardingData,
          item: {
            item_name: s?.item?.name,
            item_id: s?.item?.product_id,
            price: conversionAmount,
            quantity: s?.item?.quantity || 1
          },
          plan: s?.item?.name, // Extracting plan name for display
          metadata: s?.metadata, // Store metadata for GTM
          subscription: s?.subscription 
        });

      }
      return data;
    } catch (error) {
      console.error('❌ Fetch session error:', error);
      return null;
    } finally {
      setIsLoading(false)
    }
  };

  const pushPurchaseToDataLayer = (data: any) => {
    try {
      const normalizedCurrency = normalizeCurrency(data?.currency);
      if (!data || data?.payment_status !== 'paid' || data?.is_trial || !normalizedCurrency || (data?.conversion_amount ?? 0) <= 0 || hasPushedPurchaseRef.current) {
        if (data?.is_trial || (data?.conversion_amount ?? 0) <= 0 || !normalizedCurrency) {
          console.log('Free trial, zero amount, or missing currency purchase, skipping conversion tracking');
        }
        return;
      }

      const executePush = () => {
        if (hasPushedPurchaseRef.current) return;
        hasPushedPurchaseRef.current = true;

        const transactionId = data?.transaction_id || data?.id;
        const subscriptionId = data?.subscription_id || null;
        const purchaseEventId = data?.purchase_event_id || `purchase_${transactionId}`;
        const subscribeEventId = data?.subscribe_event_id || (subscriptionId ? `subscribe_${subscriptionId}` : null);
        const conversionAmount = Number(data?.conversion_amount);

        const sharedUserData = {
          first_name: data?.onboardingData?.firstName,
          last_name: data?.onboardingData?.lastName,
          email: data?.email,
          phone: data?.onboardingData?.phone,
          city: data?.onboardingData?.city,
          country: data?.onboardingData?.country,
          postal_code: data?.onboardingData?.postalCode
        };

        const sharedAttribution = {
          ...data?.metadata?.gclid && { gclid: data?.metadata?.gclid },
          ...data?.metadata?.utm_source && { utm_source: data?.metadata?.utm_source },
          ...data?.metadata?.utm_medium && { utm_medium: data?.metadata?.utm_medium },
          ...data?.metadata?.utm_campaign && { utm_campaign: data?.metadata?.utm_campaign },
          ...data?.metadata?.utm_campaign_name && { utm_campaign_name: data?.metadata?.utm_campaign_name },
          ...data?.metadata?.utm_content && { utm_content: data?.metadata?.utm_content },
          ...data?.metadata?.utm_term && { utm_term: data?.metadata?.utm_term },
          ...data?.metadata?.gad_source && { gad_source: data?.metadata?.gad_source },
          ...data?.metadata?.gad_campaignid && { gad_campaignid: data?.metadata?.gad_campaignid },
          ...data?.metadata?.bi && { bi: data?.metadata?.bi }
        };

        if (typeof window === 'undefined') return;
        (window as any).dataLayer = (window as any).dataLayer || [];

        const purchaseStorageKey = `typus_gtm_${purchaseEventId}`;
        if (!hasTrackedEvent(purchaseStorageKey, true)) {
          const purchasePayload = {
            event: 'purchase',
            event_id: purchaseEventId,
            transaction_id: transactionId,
            value: conversionAmount,
            currency: normalizedCurrency,
            user_data: sharedUserData,
            ecommerce: {
              transaction_id: transactionId,
              transactionValue: conversionAmount,
              value: conversionAmount,
              currency: normalizedCurrency,
              items: [data?.item]
            },
            ...sharedAttribution
          };

          markTrackedEvent(purchaseStorageKey, true);
          (window as any).dataLayer.push(purchasePayload);
          console.log('✅ GTM Purchase Event Pushed with User Data', purchasePayload);
        } else {
          console.log('ℹ️ Purchase already tracked for this transaction, skipping reload duplicate:', transactionId);
        }

        // Paid subscription event: only emitted for verified paid subscriptions (never trials/zero-amount/one-time top-ups)
        if (subscriptionId && subscribeEventId) {
          const subscribeStorageKey = `typus_gtm_${subscribeEventId}`;
          if (!hasTrackedEvent(subscribeStorageKey, true)) {
            const subscribePayload = {
              event: 'subscribe',
              event_id: subscribeEventId,
              transaction_id: subscriptionId,
              value: conversionAmount,
              currency: normalizedCurrency,
              user_data: sharedUserData,
              ecommerce: {
                transaction_id: subscriptionId,
                transactionValue: conversionAmount,
                value: conversionAmount,
                currency: normalizedCurrency,
                items: [data?.item]
              },
              ...sharedAttribution
            };

            markTrackedEvent(subscribeStorageKey, true);
            (window as any).dataLayer.push(subscribePayload);
            console.log('✅ GTM Paid Subscribe Event Pushed', subscribePayload);
          } else {
            console.log('ℹ️ Subscribe already tracked for this subscription, skipping reload duplicate:', subscriptionId);
          }
        }
      };

      // Check for consent event; if not seen within 2s (e.g. consent was saved on a prior page),
      // still push so GTM Consent Mode can evaluate the persisted consent state without losing the event.
      if (typeof window !== 'undefined') {
        const dataLayer = (window as any).dataLayer || [];
        const hasConsentEvent = (dl: any[]) =>
          dl.some((entry: any) =>
            entry?.event === 'cookie_consent_update' || entry?.event === 'consent_update'
          );

        if (hasConsentEvent(dataLayer)) {
          executePush();
        } else {
          console.log('⏳ Waiting briefly for consent update before pushing purchase event...');
          const checkInterval = setInterval(() => {
            const currentDataLayer = (window as any).dataLayer || [];
            if (hasConsentEvent(currentDataLayer)) {
              console.log('✅ Consent update detected, pushing purchase event');
              clearInterval(checkInterval);
              executePush();
            }
          }, 250);

          setTimeout(() => {
            clearInterval(checkInterval);
            executePush();
          }, 2000);
        }
      }

    } catch (error) {
      console.error('❌ GTM push error:', error);
    }
  };


  useEffect(() => {
    const handleTracking = async () => {
      if (!sessionId) return;

      console.log('Session ID:', sessionId);
      const session = await fetchCheckoutSession(sessionId);
    };

    handleTracking();
  }, [sessionId]);

  useEffect(() => {
    if (user) {
      console.log("Hitting gtm layer")
      pushPurchaseToDataLayer(user);
    }
  }, [user])

  if (isLoading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-medium tracking-widest uppercase">
            {t('loading')}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
      {user &&  <div className="max-w-md w-full text-center space-y-6">
       <div className="flex justify-center">
          <CheckCircle className="w-20 h-20 text-green-500" />
        </div>
        <h1
          className="text-4xl font-bold text-black"
          style={{ fontFamily: 'Arial' }}
        >
          {t('title')}
        </h1>
        <p className="text-lg text-gray-600">
          {t('message')}
        </p>

        {user && (
          <div className="bg-gray-50 p-6 rounded-lg text-left space-y-4 border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-black border-b border-gray-200 pb-2" style={{ fontFamily: 'Arial' }}>
              {t('detailsTitle')}
            </h2>
            <div className="grid grid-cols-1 gap-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-medium">{t('email')}</span>
                <span className="text-black font-semibold">{user?.email}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-medium">{t('transactionId')}</span>
                <span className="text-black font-mono text-xs opacity-70" title={user?.transaction_id}>
                  {user?.transaction_id?.substring(0, 15)}...
                </span>
              </div>

              <div className="border-t border-gray-200 pt-3 mt-1">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-medium">{t('plan')}</span>
                  <span className="text-black font-bold uppercase tracking-wider">{user?.plan}</span>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <span className="text-black font-bold text-lg">{t('amount')}</span>
                  <span className="text-black font-bold text-xl">
                    {user?.amount} {user?.currency}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="pt-8 flex flex-col items-center gap-4">
          {user?.email && (
            <Link href={`${appUrl}/login?email=${encodeURIComponent(user?.email)}`}>
              <Button
                className="bg-black cursor-pointer text-white hover:bg-black px-8 py-6 rounded-md text-sm font-bold uppercase tracking-widest transition-all"
                style={{ fontFamily: 'Arial' }}
              >
                {t('logIn')}
              </Button>
            </Link>
          ) }

          {user?.subscription && (
            <Link href={`${user?.subscription?.contractUrl}`} target="_blank" rel="noopener noreferrer">
              <Button
                className="bg-black cursor-pointer text-white hover:bg-black px-8 py-6 rounded-md text-sm font-bold uppercase tracking-widest transition-all"
                style={{ fontFamily: 'Arial' }}
              >
                {t('contractUrl')}
              </Button>
            </Link>
          )}
        </div>
      </div>}
    </div>
  )
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-[80vh] flex items-center justify-center">...</div>}>
      <ThankYouContent />
      {/* 
        OLD CONVERSION SCRIPT (Commented for reference)
        <Script id="google-ads-conversion" strategy="afterInteractive">
          {`
            function gtag_report_conversion(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              if (typeof gtag !== 'undefined') {
                gtag('event', 'conversion', {
                    'send_to': 'AW-17657716865/4ZZwCM3aqK4bEIHB7eNB',
                    'value': 1.0,
                    'currency': 'EUR',
                    'transaction_id': '',
                    'event_callback': callback
                });
              }
              return false;
            }
          `}
        </Script>
      */}
    </Suspense>
  )
}
