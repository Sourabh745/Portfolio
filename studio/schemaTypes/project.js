export default {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "description",
      title: "Short Description",
      type: "text",
    },
    {
      name: "longDescription",
      title: "Full Description",
      type: "text",
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Full Stack", value: "Full Stack" },
          { title: "Frontend", value: "Frontend" },
          { title: "Backend", value: "Backend" },
        ],
      },
    },
    {
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "images",
      title: "Project Screenshots",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    },
    {
      name: "tags",
      title: "Tech Stack Tags",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "liveUrl",
      title: "Live URL",
      type: "url",
    },
    {
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
    },
    {
      name: "featured",
      title: "Featured Project",
      type: "boolean",
    },
    {
      name: "highlights",
      title: "Key Highlights",
      type: "array",
      of: [{ type: "string" }],
      description: "Add bullet points highlighting key features (e.g. 'Real-time collaboration', 'Stripe integration')",
    },
    {
      name: "role",
      title: "Your Role",
      type: "string",
    },
    {
      name: "duration",
      title: "Duration",
      type: "string",
    },
    {
      name: "year",
      title: "Year",
      type: "string",
    },
    {
      name: "order",
      title: "Display Order",
      type: "number",
    },
  ],
};