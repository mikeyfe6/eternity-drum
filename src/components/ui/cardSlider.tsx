import * as React from "react";

import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard, Pagination } from "swiper/modules";
import { Swiper } from "swiper/react";

import * as styles from "../../styles/modules/components/card-slider.module.scss";

interface CardSliderProps {
    children: React.ReactNode;
    paginationBulletMessage: string;
}

const CardSlider: React.FC<CardSliderProps> = ({ children, paginationBulletMessage }) => {
    const slider = React.useRef<SwiperInstance | null>(null);

    return (
        <div
            onFocus={() => slider.current?.keyboard.enable()}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    slider.current?.keyboard.disable();
                }
            }}
        >
            <Swiper
                className={styles.slider}
                wrapperTag="ul"
                modules={[A11y, Keyboard, Pagination]}
                slidesPerView={1}
                spaceBetween={20}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3, spaceBetween: 24 },
                }}
                pagination={{ clickable: true }}
                keyboard={{ enabled: false, onlyInViewport: true }}
                a11y={{ paginationBulletMessage }}
                onSwiper={(instance) => {
                    slider.current = instance;
                }}
            >
                {children}
            </Swiper>
        </div>
    );
};

export default CardSlider;
