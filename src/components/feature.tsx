'use client'

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ExternalLink, Layers, Maximize, Play, Video, Zap } from 'lucide-react';

const LazyFeatureVideo: React.FC<{ src: string; poster: string; label: string }> = ({ src, poster, label }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [shouldLoad, setShouldLoad] = useState(false);

    useEffect(() => {
        if (shouldLoad) return;
        const el = containerRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') {
            setShouldLoad(true);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    setShouldLoad(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '200px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [shouldLoad]);

    return (
        <div ref={containerRef} className="absolute inset-0 w-full h-full">
            {shouldLoad ? (
                <video
                    src={src}
                    poster={poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    aria-label={label}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
            ) : (
                <Image
                    src={poster}
                    alt={label}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 66vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
            )}
        </div>
    );
};

export const FeatureShowcase: React.FC<{ disableHeading?: boolean }> = ({ disableHeading = false }) => {
    const t = useTranslations('FeatureShowcase');

    const features = [
        {
            id: 'edit',
            title: t('features.edit.title'),
            subtitle: t('features.edit.subtitle'),
            videoSrc: '/videos/edit-regions-preview.mp4',
            icon: <Layers className="w-5 h-5" />,
            cta: t('features.edit.cta'),
            link: '/edit',
            externalUrl: 'https://www.instagram.com/reel/DgcBdECBazQ/',
            badge: t('features.edit.badge'),
            className: "md:col-span-2 md:row-span-1"
        },
        {
            id: 'upscale',
            title: t('features.upscale.title'),
            subtitle: t('features.upscale.subtitle'),
            image: '/image_templates/arch-monochrome-grid-facade.jpg',
            icon: <Maximize className="w-5 h-5" />,
            cta: t('features.upscale.cta'),
            link: '/upscale',
            badge: t('features.upscale.badge'),
            className: "md:col-span-1 md:row-span-1"
        },
        {
            id: 'video',
            title: t('features.video.title'),
            subtitle: t('features.video.subtitle'),
            image: '/image_templates/arch-beige-loggia-building.jpg',
            icon: <Video className="w-5 h-5" />,
            cta: t('features.video.cta'),
            link: '/generate-video',
            badge: t('features.video.badge'),
            className: "md:col-span-1 md:row-span-1",
            animatedVideo: true,
        },
        {
            id: 'workflow',
            title: t('features.workflow.title'),
            subtitle: t('features.workflow.subtitle'),
            image: '/image_templates/Modern-Multi-Level-House.webp',
            icon: <Zap className="w-5 h-5" />,
            cta: t('features.workflow.cta'),
            link: '/create',
            badge: t('features.workflow.badge'),
            className: "md:col-span-2 md:row-span-1"
        }
    ];

    return (
        <section className={`bg-[#F7F7F7] font-space-grotesk overflow-hidden ${!disableHeading ? 'py-2' : 'py-12'}`}>
            <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-20">
                {!disableHeading && (
                    <div className="text-center space-y-4">
                        <p className="text-2xl md:text-3xl text-gray-900 max-w-5xl mx-auto font-light break-words">
                            {t('subtitle')}
                        </p>
                    </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => {
                        const CardWrapper: React.ElementType = feature.externalUrl ? 'a' : 'div';
                        const wrapperProps = feature.externalUrl
                            ? {
                                href: feature.externalUrl,
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                'aria-label': `${feature.title} - Video`,
                              }
                            : {};

                        return (
                        <CardWrapper
                            key={index}
                            {...wrapperProps}
                            className={cn(
                                "group relative bg-white rounded-[40px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-all duration-700 flex flex-col",
                                feature.externalUrl && "cursor-pointer",
                                feature.className
                            )}
                        >
                            <div className="relative h-full min-h-[350px] overflow-hidden">
                                {feature.videoSrc ? (
                                    <LazyFeatureVideo
                                        src={feature.videoSrc}
                                        poster="/videos/edit-regions-preview-poster.webp"
                                        label={feature.title}
                                    />
                                ) : feature.animatedVideo ? (
                                    <>
                                        <motion.img
                                            src={feature.image}
                                            alt={feature.title}
                                            loading="lazy"
                                            animate={{
                                                scale: [1.06, 1.18, 1.12, 1.06],
                                                x: ['-2%', '2.5%', '-1%', '-2%'],
                                                y: ['2%', '-2.5%', '1%', '2%'],
                                            }}
                                            transition={{
                                                duration: 12,
                                                repeat: Infinity,
                                                ease: 'easeInOut',
                                            }}
                                            className="absolute inset-0 w-full h-full object-cover will-change-transform"
                                        />
                                        {/* Subtle sunlit camera sweep */}
                                        <motion.div
                                            aria-hidden="true"
                                            animate={{
                                                x: ['-120%', '140%'],
                                                opacity: [0, 0.28, 0],
                                            }}
                                            transition={{
                                                duration: 6,
                                                repeat: Infinity,
                                                repeatDelay: 2,
                                                ease: 'easeInOut',
                                            }}
                                            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 pointer-events-none"
                                        />
                                    </>
                                ) : (
                                    <Image
                                        src={feature.image || ''}
                                        alt={feature.title}
                                        fill
                                        loading='lazy'
                                        sizes={feature.className?.includes('col-span-2') ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                )}

                                <div
                                    className={cn(
                                        "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-500",
                                        feature.animatedVideo
                                            ? "from-black/75 via-black/15 opacity-70 group-hover:opacity-80"
                                            : "opacity-40 group-hover:opacity-60"
                                    )}
                                />

                                {/* Badge */}
                                <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/20 flex items-center gap-2 z-20">
                                    <div className="text-white">
                                        {feature.icon}
                                    </div>
                                    <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">{feature.badge}</span>
                                </div>

                                {/* External Video Reel Link Badge */}
                                {feature.externalUrl && (
                                    <div className="absolute top-8 right-8 z-20 flex items-center gap-2 bg-black/35 group-hover:bg-black/55 backdrop-blur-xl px-3.5 py-2 rounded-full border border-white/20 transition-colors duration-300">
                                        <Play className="w-3 h-3 text-white fill-white" />
                                        <span className="text-[10px] font-bold text-white uppercase tracking-[0.15em]">Video</span>
                                        <ExternalLink className="w-3 h-3 text-white/80" />
                                    </div>
                                )}

                                {/* Live Motion / Play Indicator + Timeline Bar for Video Card */}
                                {feature.animatedVideo && (
                                    <>
                                        <div className="absolute top-8 right-8 z-20 flex items-center gap-2 bg-black/35 backdrop-blur-xl px-3 py-2 rounded-full border border-white/20">
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                                            </span>
                                            <Play className="w-3 h-3 text-white fill-white" />
                                        </div>

                                        <div className="absolute inset-x-10 bottom-5 z-20 h-[2px] rounded-full bg-white/25 overflow-hidden">
                                            <motion.div
                                                animate={{ scaleX: [0, 1] }}
                                                transition={{
                                                    duration: 12,
                                                    repeat: Infinity,
                                                    ease: 'linear',
                                                }}
                                                className="h-full w-full origin-left bg-white/90 rounded-full"
                                            />
                                        </div>
                                    </>
                                )}

                                {/* Content */}
                                <div className="absolute inset-0 p-10 flex flex-col justify-end space-y-4 z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="p-8 pt-0 mt-auto">
                                        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight break-words">{feature.title}</h3>
                                        <p className="text-sm text-gray-200 font-light leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            {feature.subtitle}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardWrapper>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
