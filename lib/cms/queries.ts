import { defineQuery } from "next-sanity";

/** Image projection → CmsImage shape. */
const IMG = `{
  "src": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "lqip": asset->metadata.lqip,
  alt
}`;

const PROJECT_CARD = `
  _id,
  title,
  "slug": slug.current,
  "client": client->{ name, "logo": logo${IMG} },
  year,
  "services": coalesce(services, []),
  summary,
  "cover": coverImage${IMG}
`;

export const HOME_QUERY = defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  highlightsHeading,
  "highlights": highlightedProjects[defined(@->slug.current)]->{ ${PROJECT_CARD} },
  aboutHeading,
  aboutBody
}`);

export const PROJECTS_QUERY = defineQuery(`*[_type == "project" && defined(slug.current)]
  | order(coalesce(order, 999) asc, _createdAt desc){ ${PROJECT_CARD} }`);

export const PROJECT_QUERY = defineQuery(`*[_type == "project" && slug.current == $slug][0]{
  ${PROJECT_CARD},
  "details": coalesce(details, []),
  liveUrl,
  "body": coalesce(body[]{
    _key,
    _type,
    _type == "gallery" => { "images": images[]${IMG} },
    _type == "textSection" => { label, heading, body }
  }, [])
}`);

export const PROJECT_SLUGS_QUERY = defineQuery(
  `*[_type == "project" && defined(slug.current)].slug.current`,
);

export const CLIENTS_QUERY = defineQuery(`*[_type == "client" && defined(logo.asset)]
  | order(coalesce(order, 999) asc, name asc){ _id, name, website, "logo": logo${IMG} }`);

export const TEAM_QUERY = defineQuery(`*[_type == "teamMember"]
  | order(coalesce(order, 999) asc, name asc){ _id, name, role, "photo": photo${IMG} }`);

export const CONTACT_QUERY = defineQuery(`*[_type == "contactPage" && _id == "contactPage"][0]{
  introHeading, introSub, directHeading, directBody, phones, email, socials[]{ label, url }
}`);
