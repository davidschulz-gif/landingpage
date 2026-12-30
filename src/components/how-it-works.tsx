'use client';
import { Clock, FileText, Image as ImageIcon, Sparkles, Type, Upload, Zap } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import React, { useEffect, useMemo, useRef, useState } from 'react';


import { CornerSquares } from '@/components/common/corner-squares';

const PromptTypewriter: React.FC<{ text: string }> = ({ text }) => {
    const [typedText, setTypedText] = useState(text);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === 'undefined') {
            setIsVisible(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { rootMargin: '100px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        let index = 0;
        let timeout: NodeJS.Timeout;

        const type = () => {
            if (index <= text.length) {
                setTypedText(text.slice(0, index));
                index++;
                timeout = setTimeout(type, 50);
            } else {
                timeout = setTimeout(() => {
                    index = 0;
                    type();
                }, 3000);
            }
        };

        type();

        return () => clearTimeout(timeout);
    }, [text, isVisible]);

    return (
        <div ref={ref} className="bg-[#F7F7F7] rounded-xl p-4 min-h-[100px] text-sm text-gray-600 font-mono leading-relaxed">
            {typedText}
            <span className="inline-block w-1.5 h-4 bg-black ml-1 animate-pulse" />
        </div>
    );
};

const HowItWorksWithoutOptimization: React.FC = () => {
    const t = useTranslations('HowItWorks');
    const fullText = t('visualization.prompt');

    const steps = useMemo(() => [
        {
            icon: <FileText className="w-6 h-6" />,
            title: t('landingSteps.step1.title'),
            description: t('landingSteps.step1.description'),
        },
        {
            icon: <Clock className="w-6 h-6" />,
            title: t('landingSteps.step2.title'),
            description: t('landingSteps.step2.description'),
        },
        {
            icon: <ImageIcon className="w-6 h-6" />,
            title: t('landingSteps.step3.title'),
            description: t('landingSteps.step3.description'),
        },
    ], [t]);

    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: '#f7f5f0' }}>
            <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-12">
                
                <div className="relative z-10 max-w-7xl mx-auto text-left">
                  <div>
                    <h2 className="text-center heading-primary mb-4">
                      {t('title')}
                    </h2>
                    <p className="text-gray-500 text-center dark:text-neutral-400 text-sm md:text-base font-medium font-sans">
                      {t('subtitle')}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="order-2 lg:order-1 space-y-10">
                        {steps.map((step, index) => (
                            <div key={index} className="flex gap-6 group">
                                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all duration-500 shadow-xs group-hover:shadow-md group-hover:-translate-y-1">
                                    {step.icon}
                                </div>
                                <div className="space-y-2">
                                    <h3 className="subheading-primary">{step.title}</h3>
                                    <p className="text-base sm:text-lg text-gray-500 font-light leading-relaxed max-w-md">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="order-1 lg:order-2 relative">
                        {/* Main Visualization Container */}
                        <div className="relative z-10 bg-white rounded-3xl p-3 sm:p-4 shadow-xl border border-neutral-200 dark:border-neutral-800 group">
                            {/* <CornerSquares /> */}
                            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                                <Image
                                    src={'https://prai-vision.s3.eu-central-1.amazonaws.com/templates/modern-coastal-green-facade.jpg'}
                                    alt="How it works visualization"
                                    fill
                                    loading="lazy"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent opacity-60" />

                                {/* Overlay: Processing State */}
                                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                                        <Zap className="w-6 h-6 text-white animate-pulse" />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                                            <div className="h-full bg-white w-2/3 animate-[progress_3s_ease-in-out_infinite]" />
                                        </div>
                                        <p className="text-[10px] font-bold text-white uppercase tracking-widest opacity-80">{t('visualization.generating')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Interaction UI: Prompt Box */}
                        <div className="absolute -top-10 -left-10 z-20 w-80 bg-white rounded-2xl p-6 shadow-xl border border-neutral-200 dark:border-neutral-800 hidden md:block animate-in zoom-in-95 slide-in-from-top-4 duration-700 delay-300">
                       
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center text-white">
                                    <Type className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('visualization.aiPromptBadge')}</span>
                            </div>
                            <PromptTypewriter text={fullText} />
                        </div>

                        {/* Floating Interaction UI: Upload Box */}
                        <div className="absolute -bottom-10 -right-10 z-20 bg-white rounded-2xl p-5 shadow-xl border border-neutral-200 dark:border-neutral-800 hidden md:flex items-center gap-4 animate-in zoom-in-95 slide-in-from-right-4 duration-700 delay-500">
                            {/* <CornerSquares /> */}
                            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                                <Upload className="w-6 h-6" />
                            </div>
                            <div className="space-y-1">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">{t('visualization.inputTypeBadge')}</span>
                                <span className="text-sm font-bold text-gray-900">{t('visualization.inputTypeValue')}</span>
                            </div>
                        </div>

                        {/* Background glowing accents */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100/50 rounded-full blur-[100px] opacity-40 -z-10" />
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-100/50 rounded-full blur-[100px] opacity-40 -z-10" />
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes progress {
                    0% { transform: translateX(-100%); }
                    50% { transform: translateX(0); }
                    100% { transform: translateX(100%); }
                }
            ` }} />
        </section>
    );
};

export const HowItWorks = React.memo(HowItWorksWithoutOptimization);

