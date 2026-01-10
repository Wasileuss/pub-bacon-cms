'use client';

import React from "react";
import { SplideSlide } from "@splidejs/react-splide";
import Slider from "@/components/ui/Slider";
import Image from "next/image";

interface HeroSliderProps {
    heroItems: Item[];
}

export default function HeroSlider({ heroItems }: HeroSliderProps) {
    return (
        <Slider
            options={{
                type  : 'fade',
                rewind: true,
                autoplay: true,
                arrows: false,
                pagination: false
            }}
        >
            {heroItems.map((slide, index) => (
                <SplideSlide key={slide.id} className="relative overflow-hidden h-auto">
                    {slide.imgUrl && (
                        <Image
                        src={slide.imgUrl}
                        alt={slide.title || "Main Site Image"}
                        width={1920}
                        height={1080}
                        priority={index === 0}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        loading={index === 0 ? "eager" : "lazy"}
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,..."
                        className="w-full h-screen object-cover"
                        />
                    )}
                </SplideSlide>
            ))}
        </Slider>
    );
}
