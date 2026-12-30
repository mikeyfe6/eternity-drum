import React, { useState } from "react";
import { Link } from "gatsby";

import { useSrcImages } from "../../hooks/use-src-image";

import YouTubePlayer from "./youtubePlayer";

import LightBox from "../plugins/lightbox";

import * as styles from "../../styles/modules/components/actual.module.scss";
import * as headingStyles from "../../styles/modules/components/section-heading.module.scss";

const items = [
    { key: "onderscheiding-orlando-ceder", category: "Artikel", title: "Onderscheiding Orlando Ceder" },
    {
        key: "docent-percussie-talentontwikkeling",
        category: "Vacature",
        title: "Docent Percussie & Talentontwikkeling",
    },
    {
        key: "projectleider-jeugd-talentontwikkeling",
        category: "Vacature",
        title: "Projectleider Jeugd & Talentontwikkeling",
    },
    { key: "notting-hill-carnival", category: "Artikel", title: "Notting Hill Carnival 2025" },
    { key: "sankofa-media", category: "Media", title: "Sankofa Academy" },
    { key: "sankofa-workshops", category: "Workshops", title: "Sankofa Academy" },
    { key: "summerschool-2021", category: "Workshops", title: "Eternity Summerschool 2021" },
    { key: "building-strong-communities", category: "Artikel", title: "Building Strong Communities" },
    { key: "drum-academy", category: "Artikel", title: "Drum Academy" },
    { key: "summerschool-2020", category: "Workshops", title: "Eternity Summerschool 2020" },
    { key: "rite-of-passage", category: "Artikel", title: "Rite Of Passage" },
];

const Actualiteiten: React.FC = () => {
    const { sankofaB, sankofaF, rotpF, rotpB } = useSrcImages();
    const [activeButton, setActiveButton] = useState<number>(0);

    const renderContent = (index: number) => {
        if (activeButton !== index) return null;

        switch (index) {
            case 0:
                return (
                    <div>
                        <p>
                            Artistiek directeur Orlando Ceder ontvangt Koninklijke onderscheiding voor zijn jarenlange
                            inzet voor muziek, talentontwikkeling en Afro-Surinaams cultureel erfgoed.
                        </p>
                        <span>- Bron: Jan van Zanen</span>
                        <a
                            href="https://janvanzanen.denhaag.nl/koninklijke-onderscheiding-voor-orlando-ceder/"
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            Lees het artikel
                        </a>
                    </div>
                );
            case 1:
                return (
                    <div>
                        <p>
                            Maak muziek die jonge mensen in beweging brengt. Geef percussielessen, bouw mee aan talent
                            en zie deelnemers groeien in ritme, zelfvertrouwen en performance.
                        </p>
                        <Link to="/over-ons/vacatures/docent-percussie-en-talentontwikkeling/">Zie vacature</Link>
                    </div>
                );
            case 2:
                return (
                    <div>
                        <p>
                            Wil jij bijdragen aan de talenten van morgen? Coördineer inspirerende projecten voor
                            kinderen en jongeren en verbind deelnemers, docenten en partners binnen SEDA.
                        </p>
                        <Link to="/over-ons/vacatures/projectleider-jeugd-en-talentontwikkeling/">Zie vacature</Link>
                    </div>
                );
            case 3:
                return (
                    <div>
                        <img
                            src="https://ichef.bbci.co.uk/ace/standard/800/cpsprodpb/vivo/live/images/2025/8/25/e5012a3c-c294-4476-a55a-0de97a8ce6a4.jpg.webp"
                            alt="BBC Thumbnail"
                        />
                        <br />
                        <br />
                        <p>
                            Eternity Percussion &{" "}
                            <a
                                href="https://www.originals-entertainment.com/"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                The Originals Entertainment
                            </a>{" "}
                            tijdens het <b>Notting Hill Carnival 2025!</b>
                        </p>
                        <span>- Bron: BBC News, door Harry Low</span>
                        <a
                            href="https://www.bbc.com/news/live/c3dpz3755d3t?post=asset%3A338cddae-6618-4298-b40f-6cec1513e2e7#post"
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            Lees het artikel
                        </a>
                    </div>
                );
            case 4:
                return <YouTubePlayer videoId="5lMEV6HLFQQ" />;
            case 5:
                return (
                    <div>
                        <p>
                            Sankofa Academy is een educatief programma in het kader van een gedeelte geschiedenis om
                            mensen van Afrikaanse afkomst te leren over hun eigen geschiedenis en de maatschappelijke
                            gevolgen hiervan.
                        </p>
                        <div className={styles.collapsibleImages}>
                            {sankofaB && <LightBox image={sankofaB} alt="Sankofa Flyer Achterkant" />}
                            {sankofaF && <LightBox image={sankofaF} alt="Sankofa Flyer Voorkant" />}
                        </div>
                        <Link to="/projecten/sankofa-academy/">Leer meer</Link>
                    </div>
                );
            case 6:
                return (
                    <div>
                        <p>
                            Percussionband Eternity, Untold Empowerment & Black Harmony geven dit jaar na groot succes
                            OPNIEUW gratis workshops!
                        </p>
                        <Link to="/drumworkshops/summerschool-2021/">Leer meer</Link>
                    </div>
                );
            case 7:
                return (
                    <div>
                        <p>"Building Strong Communities: op zoek naar het verleden."</p>
                        <span>- Bron: Salto PI, door Lilla Gősi</span>
                        <a
                            href="https://participationpool.eu/project/discover-black-history-building-strong-communities/"
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            Lees het artikel
                        </a>
                    </div>
                );
            case 8:
                return (
                    <div>
                        <p>"Drum Academy: eindelijk kunnen drumbands weer decibellen maken."</p>
                        <span>- Bron: Parool, door Patrick Meershoek</span>
                        <a
                            href="https://www.parool.nl/ps/drum-academy-eindelijk-kunnen-drumbands-weer-decibellen-maken~b48470e0b/"
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            Lees het artikel
                        </a>
                    </div>
                );
            case 9:
                return (
                    <div>
                        <p>Percussionband Eternity, Untold Empowerment & Black Harmony geven gratis workshops!</p>
                        <Link to="/drumworkshops/summerschool-2020/">Lees meer</Link>
                    </div>
                );
            case 10:
                return (
                    <div className={styles.collapsibleImages}>
                        {rotpF && <LightBox image={rotpF} alt="Rite Of The Passage Artikel (voorkant)" />}
                        {rotpB && <LightBox image={rotpB} alt="Rite Of The Passage Artikel (achterkant)" />}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <section className={styles.actual} aria-labelledby="actual-title">
            <div className={headingStyles.heading}>
                <div>
                    <span className={headingStyles.eyebrow}>Nieuws. Verhalen. Ontwikkelingen.</span>
                    <h2 id="actual-title" className="page-subtitle">
                        Actualiteiten
                    </h2>
                </div>
                {/* <p>Ontdek wat er speelt bij Eternity Percussion.</p> */}
            </div>
            <div className={styles.collapsible}>
                <div className={styles.collapsibleControls} aria-label="Kies een actualiteit">
                    {items.map((item, index) => (
                        <button
                            key={item.key}
                            type="button"
                            onClick={() => setActiveButton(index)}
                            className={`${styles.collapsibleButton} ${activeButton === index ? styles.activeButton : ""}`}
                            aria-pressed={activeButton === index}
                            aria-controls="actual-content"
                        >
                            <span>{item.category}</span>
                            <strong>{item.title}</strong>
                        </button>
                    ))}
                </div>
                <div
                    key={items[activeButton].key}
                    className={styles.collapsibleContent}
                    id="actual-content"
                    aria-live="polite"
                >
                    <span className={styles.collapsibleCategory}>{items[activeButton].category}</span>
                    <h3>{items[activeButton].title}</h3>
                    <div className={styles.collapsibleItem}>{renderContent(activeButton)}</div>
                </div>
            </div>
        </section>
    );
};

export default Actualiteiten;
