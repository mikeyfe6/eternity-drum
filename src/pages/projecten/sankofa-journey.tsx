import * as React from "react";

import type { HeadFC, PageProps } from "gatsby";

import { useSrcImages } from "../../hooks/use-src-image";

import Breadcrumbs from "../../components/layout/breadcrumbs";

import LightBox from "../../components/plugins/lightbox";

import { Seo } from "../../components/seo";

const SankofaJourney: React.FC<PageProps> = () => {
    const { sankofaJourneyOne, sankofaJourneyTwo, sankofaJourneyThree } = useSrcImages();

    const breadcrumbs = [
        { label: "Home", link: "/" },
        { label: "Projecten", link: "/projecten/" },
        { label: "Sankofa Journey" },
    ];

    return (
        <>
            <section className="page-intro">
                <Breadcrumbs crumbs={breadcrumbs} />
                <h1 className="page-title">Sankofa Journey</h1>
            </section>

            <section data-main-section>
                <div data-main-content className="page-content basic alternative">
                    <div>
                        <h2>Sankofa Journey</h2>
                        <p>
                            <b>Sankofa Journey</b> is een jongerenproject van Stichting Eternity Percussion waarin het
                            trans-Atlantisch slavernijverleden en de betekenis daarvan voor het heden centraal staan.
                        </p>
                        <p>
                            Door middel van theater, dans, muziek, spoken word, film, panelgesprekken en interactieve
                            Black History Quizzen verdiepen jongeren zich in verhalen over verzet, cultureel erfgoed,
                            veerkracht en de nalatenschap van hun voorouders. Het project verbindt geschiedenis, kunst
                            en cultuur en draagt bij aan kennis, bewustwording en versterking van de culturele
                            identiteit van jongeren.
                        </p>
                        <p>
                            <i>
                                Sankofa Journey is mede mogelijk gemaakt door het Ministerie van Binnenlandse Zaken en
                                Koninkrijksrelaties in het kader van de Subsidieregeling Maatschappelijke initiatieven
                                trans-Atlantisch slavernijverleden voor Europees Nederland (SUMS-NL).
                            </i>
                        </p>
                    </div>
                    <div>
                        <LightBox image={sankofaJourneyOne} alt="Summerschool 2020 Flyer" />
                        <LightBox image={sankofaJourneyTwo} alt="Sankofa Flyer Voorkant" />
                        <LightBox image={sankofaJourneyThree} alt="Sankofa Flyer Achterkant" />
                    </div>
                </div>
            </section>
        </>
    );
};

export default SankofaJourney;

export const Head: HeadFC = () => (
    <Seo
        title="Sankofa Journey"
        pathname="/projecten/sankofa-journey/"
        description="Sankofa Journey is een jongerenproject van Stichting Eternity Percussion waarin het trans-Atlantisch slavernijverleden en de betekenis daarvan voor het heden centraal staan."
    />
);
