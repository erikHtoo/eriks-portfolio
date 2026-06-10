import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/Portfolio";

export const Route = createFileRoute()({
  head: () => ({
    meta: [
      { title: "Erik Htoo(Thaw Zin Htoo) — Full-Stack Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Thaw Zin Htoo (Erik Htoo) - Computer Science student, full-stack developer based in Ho Chi Minh City.",
      },
      { property: "og:title", content: "Erik Htoo - Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Selected projects, timeline of experiences, and contact for Erik Htoo - Full-Stack Developer.",
      },
    ],
  }),
  component: Portfolio,
});
