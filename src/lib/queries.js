export const ALL_PROJECTS_QUERY = `
  *[_type == "project"] | order(order asc) {
    "id": slug.current,
    title,
    description,
    longDescription,
    category,
    "image": coverImage.asset->url,
    "images": images[].asset->url,
    tags,
    liveUrl,
    githubUrl,
    featured,
    highlights,
    role,
    duration,
    year
  }
`;

export const PROJECT_BY_SLUG_QUERY = `
  *[_type == "project" && slug.current == $slug][0] {
    "id": slug.current,
    title,
    description,
    longDescription,
    category,
    "image": coverImage.asset->url,
    "images": images[].asset->url,
    tags,
    liveUrl,
    githubUrl,
    featured,
    highlights,
    role,
    duration,
    year,
  }
`;