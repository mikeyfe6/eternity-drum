import * as React from "react";

import type { HeadFC, PageProps } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";

import Breadcrumbs from "../../components/layout/breadcrumbs";

import { Seo } from "../../components/seo";

const SankofaVoices: React.FC<PageProps> = () => {
    const breadcrumbs = [
        { label: "Home", link: "/" },
        { label: "Projecten", link: "/projecten/" },
        { label: "Sankofa Voices" },
    ];

    return (
        <>
            <section className="page-intro">
                <Breadcrumbs crumbs={breadcrumbs} />
                <h1 className="page-title">Sankofa Voices</h1>
            </section>
            <section data-main-section>
                <div data-main-content className="page-content basic ">
                    <div>
                        <h2>Sankofa Voices</h2>
                        <p>
                            <b>Sankofa Voices</b> is een gezamenlijk initiatief van Stichting Untold en Stichting
                            Eternity Percussion.
                        </p>

                        <p>
                            <u>Van september 2026 tot en met juni 2027</u> organiseren beide organisaties in Amsterdam
                            en Rotterdam inspirerende bijeenkomsten voor jongeren en volwassenen over het Nederlandse
                            slavernijverleden en de doorwerking daarvan in het heden. Door middel van interactieve
                            workshops, dialogen, erfgoedactiviteiten en artistieke optredens nemen deskundigen en
                            artiesten de deelnemers mee in verschillende thema’s rondom geschiedenis, identiteit,
                            racisme en cultureel erfgoed.
                        </p>
                        <p>
                            Met Sankofa Voices willen we kennis en bewustwording vergroten, vooroordelen doorbreken en
                            wederzijds begrip en verbinding tussen verschillende generaties en gemeenschappen
                            stimuleren.
                        </p>
                        <p>
                            Het project wordt in <u>juni 2027</u> afgesloten met een feestelijke eindmanifestatie in het
                            Bijlmer Parktheater, als onderdeel van de zevende editie van het Black Heritage Festival.
                        </p>
                        <p>
                            <i>
                                Sankofa Voices wordt mede mogelijk gemaakt door het Herdenkingscomité Slavernijverleden,
                                het Cultuurfonds en VSBfonds.
                            </i>
                        </p>
                    </div>
                    <div>
                        <StaticImage src="../../images/projects/sankofa-voices.jpg" alt={`Sankofa Voices`} />
                    </div>
                </div>
            </section>
        </>
    );
};

export default SankofaVoices;

export const Head: HeadFC = () => (
    <Seo
        title="Sankofa Voices"
        pathname="/projecten/sankofa-voices/"
        description="Sankofa Voices is een gezamenlijk initiatief van Stichting Untold en Stichting Eternity Percussion over het Nederlandse slavernijverleden en de doorwerking daarvan in het heden."
    />
);
