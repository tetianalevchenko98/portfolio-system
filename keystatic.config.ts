import { collection, config, fields } from "@keystatic/core";

// Картинки кейсів. Keystatic сам додає теку з slug кейсу.
const images = { directory: "public/images/work", publicPath: "/images/work/" };

// На живому сайті кейси зберігаються в GitHub (одразу в main), локально — у файли на диску.
// GitHub-режим локально: NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev.
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: "tetianalevchenko98/portfolio-system" }
    : { kind: "local" },
  locale: "en-US",
  collections: {
    work: collection({
      label: "Work",
      // Скісна риска в кінці: кожен кейс — тека <slug> з файлом index.mdoc.
      path: "src/content/work/*/",
      slugField: "slug",
      // Текст кейсу в центрі, решта полів збоку.
      entryLayout: "content",
      format: { contentField: "content" },
      columns: ["order", "draft"],
      // Кнопка «Preview» в адмінці: кейс на сайті, навіть якщо це чернетка.
      previewUrl: "/api/preview?slug={slug}",
      schema: {
        title: fields.text({
          label: "Title",
          description: "The name of the case study, for example “Sokrates: a study app for school leavers”.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The last part of the page link, for example “sokrates”. Use only small Latin letters, numbers and hyphens.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small Latin letters (a–z), numbers and hyphens, with no spaces.",
            },
          },
        }),
        role: fields.text({
          label: "Your role",
          description: "For example “UI/UX Designer”.",
        }),
        year: fields.integer({
          label: "Year",
          description: "The year you did the work, for example 2025.",
        }),
        order: fields.integer({
          label: "Order",
          description:
            "The position of this case in the list: 1 comes first. Give every case a different number.",
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "Short topics such as “Mobile” or “EdTech”. Add one tag per line.",
          itemLabel: (props) => props.value,
        }),
        description: fields.text({
          label: "Short description",
          description: "One sentence that introduces the case.",
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The main picture of the case.",
          ...images,
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description:
            "Say what the cover shows, for people who cannot see it. For example “Five screens of the Sokrates app”.",
        }),
        content: fields.markdoc({
          label: "Case study text",
          description: "The task, process, solution and result. You can add pictures between paragraphs.",
          options: { image: images },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Tick while the case is not ready to be shown.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Sharing image",
          description: "The picture shown when someone shares a link to this case (Open Graph image).",
          ...images,
        }),
      },
    }),
  },
});
