import * as React from "react";

import { Link } from "gatsby";

import * as styles from "../../styles/modules/components/agenda.module.scss";
import * as headingStyles from "../../styles/modules/components/section-heading.module.scss";

interface AgendaEvent {
    id: string;
    period: "thisMonth" | "upcomingOrOngoing";
    date: string;
    type: string;
    title: string;
    location: string;
    details?: string;
    link?: string;
}

const events: AgendaEvent[] = [
    {
        id: "sankofa-voices",
        period: "upcomingOrOngoing",
        date: "sep 2026 – jun 2027",
        type: "Doorlopend programma",
        title: "Sankofa Voices",
        location: "Amsterdam & Rotterdam",
        details: "Meerdere bijeenkomsten; specifieke datums nog niet ingevuld.",
        link: "/projecten/sankofa-voices/",
    },
];

const periods = [
    { id: "thisMonth", title: "Deze maand" },
    { id: "upcomingOrOngoing", title: "Binnenkort & doorlopend" },
] as const;

const Agenda: React.FC = () => (
    <section className={styles.agenda} aria-labelledby="agenda-title">
        <div className={headingStyles.heading}>
            <div>
                <span className={headingStyles.eyebrow}>Ontmoet. Beleef. Ontdek.</span>
                <h2 id="agenda-title" className="page-subtitle">
                    Agenda
                </h2>
            </div>
            {/* <p>Ontdek wat er op de planning staat bij Eternity Percussion.</p> */}
        </div>

        <div className={styles.groups}>
            {periods.map((period) => {
                const periodEvents = events.filter((event) => event.period === period.id);

                return (
                    <section key={period.id} className={styles.group} aria-labelledby={`agenda-${period.id}`}>
                        <h3 id={`agenda-${period.id}`}>{period.title}</h3>
                        {periodEvents.length > 0 ?
                            <ul className={styles.eventList}>
                                {periodEvents.map((event) => (
                                    <li key={event.id} className={styles.event}>
                                        <span className={styles.date}>{event.date}</span>
                                        <div className={styles.details}>
                                            <span className={styles.type}>{event.type}</span>
                                            <h4>{event.title}</h4>
                                            <p>{event.location}</p>
                                            {event.details && <p>{event.details}</p>}
                                            {event.link && <Link to={event.link}>Meer over {event.title} →</Link>}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        :   <p className={styles.empty}>Geen activiteiten in de agenda voor deze periode.</p>}
                    </section>
                );
            })}
        </div>
    </section>
);

export default Agenda;
