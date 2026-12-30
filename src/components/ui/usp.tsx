import * as React from "react";

import { Link } from "gatsby";

import * as styles from "../../styles/modules/components/usp.module.scss";

const Usp: React.FC = () => {
    return (
        <section className={styles.usp} aria-labelledby="usp-title">
            <div className={styles.panel}>
                <div className={styles.heading}>
                    <span>Dit is Eternity</span>
                    <h2 id="usp-title" className="page-subtitle">
                        Meer dan muziek
                    </h2>
                    <p>We brengen erfgoed, talent en mensen samen door de kracht van percussie.</p>
                </div>

                <ul className={styles.list}>
                    <li>
                        <h3>Geworteld in cultuur</h3>
                        <p>
                            Vanuit onze Afro-Caribische roots houden we muziek en verhalen levend en geven we ze door
                            aan nieuwe generaties.
                        </p>
                        <Link to="/over-ons/">
                            Meer over ons <span aria-hidden="true">→</span>
                        </Link>
                    </li>
                    <li>
                        <h3>Ruimte voor talent</h3>
                        <p>
                            Van lessen en workshops tot samen repeteren: bij SEDA krijgen makers en jong talent ruimte
                            om te groeien.
                        </p>
                        <Link to="/seda/">
                            Ontdek SEDA <span aria-hidden="true">→</span>
                        </Link>
                    </li>
                    <li>
                        <h3>Van Zuidoost naar het podium</h3>
                        <p>
                            Vanuit Amsterdam Zuidoost brengen we percussie, dans en verhalen samen in producties en
                            samenwerkingen.
                        </p>
                        <Link to="/theater/">
                            Bekijk onze podiumkunst <span aria-hidden="true">→</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default Usp;
