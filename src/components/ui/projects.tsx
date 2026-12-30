import * as React from "react";

import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import { SwiperSlide } from "swiper/react";

import CardSlider from "./cardSlider";

import * as styles from "../../styles/modules/components/projects.module.scss";
import * as headingStyles from "../../styles/modules/components/section-heading.module.scss";

const Projecten: React.FC = () => {
    return (
        <section className={styles.projects} aria-labelledby="projects-title">
            <div className={headingStyles.heading}>
                <div>
                    <span className={headingStyles.eyebrow}>Muziek. Cultuur. Verbinding.</span>
                    <h2 id="projects-title" className="page-subtitle">
                        Onze projecten
                    </h2>
                </div>
                <Link to="/projecten/" className={`${headingStyles.action} ${headingStyles.headerAction}`}>
                    Bekijk alle projecten
                </Link>
            </div>

            <CardSlider paginationBulletMessage="Ga naar project {{index}}">
                <SwiperSlide tag="li">
                    <article className={styles.card}>
                        <Link to="/projecten/bijlmer-drum-festival/" className={styles.cardLink}>
                            <div className={styles.imageContainer}>
                                <StaticImage
                                    src="../../images/projects/bijlmer-drum-festival-2026.jpeg"
                                    alt=""
                                    className={styles.image}
                                    layout="fullWidth"
                                    aspectRatio={4 / 3}
                                    objectPosition="center top"
                                    transformOptions={{ cropFocus: "north" }}
                                />
                            </div>
                            <div className={styles.content}>
                                <span className={styles.category}>Festival</span>
                                <h3>Bijlmer Drum Festival</h3>
                                <p>
                                    Een viering van percussie, talent en de muzikale tradities van de Afrikaanse diaspora.
                                </p>
                                <span className={styles.more}>
                                    Bekijk project <span aria-hidden="true">→</span>
                                </span>
                            </div>
                        </Link>
                    </article>
                </SwiperSlide>

                <SwiperSlide tag="li">
                    <article className={styles.card}>
                        <Link to="/projecten/sankofa-journey/" className={styles.cardLink}>
                            <div className={styles.imageContainer}>
                                <StaticImage
                                    src="../../images/projects/sankofa-journey-1.jpg"
                                    alt=""
                                    className={styles.image}
                                    layout="fullWidth"
                                    aspectRatio={4 / 3}
                                    objectPosition="center top"
                                    transformOptions={{ cropFocus: "north" }}
                                />
                            </div>
                            <div className={styles.content}>
                                <span className={styles.category}>Kunst & erfgoed</span>
                                <h3>Sankofa Journey</h3>
                                <p>Jongeren ontdekken de verbinding tussen geschiedenis, kunst en culturele identiteit.</p>
                                <span className={styles.more}>
                                    Bekijk project <span aria-hidden="true">→</span>
                                </span>
                            </div>
                        </Link>
                    </article>
                </SwiperSlide>

                <SwiperSlide tag="li">
                    <article className={styles.card}>
                        <Link to="/projecten/sankofa-voices/" className={styles.cardLink}>
                            <div className={styles.imageContainer}>
                                <StaticImage
                                    src="../../images/projects/sankofa-voices.jpg"
                                    alt=""
                                    className={styles.image}
                                    layout="fullWidth"
                                    aspectRatio={4 / 3}
                                    objectPosition="center top"
                                    transformOptions={{ cropFocus: "north" }}
                                />
                            </div>
                            <div className={styles.content}>
                                <span className={styles.category}>Verhalen & verbinding</span>
                                <h3>Sankofa Voices</h3>
                                <p>Ontmoetingen en verhalen over het slavernijverleden en de betekenis ervan vandaag.</p>
                                <span className={styles.more}>
                                    Bekijk project <span aria-hidden="true">→</span>
                                </span>
                            </div>
                        </Link>
                    </article>
                </SwiperSlide>
            </CardSlider>

            <Link to="/projecten/" className={`${headingStyles.action} ${headingStyles.sliderAction}`}>
                Bekijk alle projecten
            </Link>
        </section>
    );
};

export default Projecten;
