import * as React from "react";

import { graphql, useStaticQuery, Link } from "gatsby";

import { GatsbyImage, getImage, IGatsbyImageData } from "gatsby-plugin-image";
import { SwiperSlide } from "swiper/react";

import CardSlider from "./cardSlider";

import * as styles from "../../styles/modules/components/posts.module.scss";
import * as headingStyles from "../../styles/modules/components/section-heading.module.scss";

interface Post {
    title: string;
    slug: string;
    id: string;
    postType: [
        {
            name?: string;
        },
    ];
    publishedDate: string;
    featuredImage: {
        gatsbyImageData: IGatsbyImageData;
        title: string;
    };
    content: {
        raw: any;
    };
    excerpt: {
        excerptText: string;
    };
}

const Berichten: React.FC = () => {
    const data = useStaticQuery(graphql`
        query {
            allContentfulPost(sort: { publishedDate: DESC }) {
                nodes {
                    content {
                        raw
                    }
                    featuredImage {
                        gatsbyImageData(width: 480)
                        title
                    }
                    postType {
                        name
                    }
                    publishedDate
                    title
                    tags
                    excerpt {
                        excerptText: excerpt
                    }
                    id
                    slug
                }
            }
        }
    `);

    const posts: Post[] = data.allContentfulPost.nodes;

    // hiding certian posts, but keep them on the overview
    const visiblePosts = posts.filter((post) => post.slug !== "bijlmer-drum-festival-2024");

    const options: Intl.DateTimeFormatOptions = {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
    };

    return (
        <section aria-labelledby="posts-title">
            <div className={headingStyles.heading}>
                <div>
                    <span className={headingStyles.eyebrow}>Nieuws. Verhalen. Updates.</span>
                    <h2 id="posts-title" className="page-subtitle">
                        Berichten
                    </h2>
                </div>
                <Link to="/nieuws/" className={`${headingStyles.action} ${headingStyles.headerAction}`}>
                    Bekijk alle berichten
                </Link>
            </div>

            {visiblePosts.length > 0 ?
                <CardSlider paginationBulletMessage="Ga naar bericht {{index}}">
                    {visiblePosts.map(({ title, id, postType, publishedDate, featuredImage, excerpt, slug }) => {
                        const formattedDate = new Date(publishedDate);

                        const formattedDateString = formattedDate.toLocaleDateString("nl-NL", options);

                        const image = featuredImage?.gatsbyImageData ? getImage(featuredImage.gatsbyImageData) : null;

                        return (
                            <SwiperSlide key={id} tag="li" className={styles.post}>
                                <Link to={`/nieuws/${slug}/`}>
                                    <GatsbyImage
                                        image={image!}
                                        alt={featuredImage.title}
                                        className={styles.postImage}
                                        objectPosition="top"
                                    />
                                </Link>
                                <div>
                                    <h3>
                                        <Link to={`/nieuws/${slug}/`} className={styles.postLink}>
                                            {title}
                                        </Link>
                                    </h3>

                                    <span>{postType.map((cato) => cato.name)}</span>
                                    <p>{excerpt.excerptText}</p>
                                    <hr />
                                    <div>
                                        <time dateTime={formattedDate.toISOString()}>{formattedDateString}</time>
                                        <Link to={`/nieuws/${slug}/`}>Lees meer...</Link>
                                    </div>
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </CardSlider>
            :   <p>(Nog) geen berichten...</p>}

            <Link to="/nieuws/" className={`${headingStyles.action} ${headingStyles.sliderAction}`}>
                Bekijk alle berichten
            </Link>
        </section>
    );
};

export default Berichten;
