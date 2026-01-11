'use client';

import { SplideSlide } from "@splidejs/react-splide";
import Slider from "@/components/ui/Slider";
import {safeParseJSON} from "@/utils/safeParseJSON";

interface PromoSliderProps {
    promoItems: Item[];
}

export default function PromoSlider({ promoItems }: PromoSliderProps) {
    if (!promoItems || promoItems.length === 0) return null;
    return (
        <Slider
            options={{
                type: "loop",
                perPage: 2,
                perMove: 1,
                autoplay: true,
                gap: "10px",
                arrows: true,
                pagination: false,
                breakpoints: {
                    1024: { perPage: 2 },
                    768: { perPage: 1 },
                },
            }}
        >
            {promoItems.map((slide) => {
                const parsedStyles = safeParseJSON(slide.info3 || null);
                return (
                    <SplideSlide key={slide.id} className="relative overflow-hidden h-auto">
                        {slide.desc && (
                            <div
                                className="flex flex-col justify-center items-center w-auto h-full text-[#f7f7f7] bg-white/20 rounded-[16px] shadow-lg shadow-black/10 backdrop-blur-[6.9px] px-6 py-10"
                            >
                                <p className="font-bold text-center" style={{ ...parsedStyles }}>{slide.desc}</p>
                                {slide.info1 && <p>{slide.info1}</p>}
                                {slide.info2 && <p>{slide.info2}</p>}
                            </div>
                        )}
                    </SplideSlide>
                );
            })}
        </Slider>
    );
};
