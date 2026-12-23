export const profile = {
  name: "Aamna Fatima",
  company: "Prislogics",
  location: "Karachi, Pakistan",
  employmentStart: "", // Set YYYY-MM once confirmed for both roles.
  dates: "Present",
  email: "",
  phone: "",
};
export const roles = [
  {
    title: "Full Stack Developer",
    summary: "I turn interface designs into responsive pages and connect them to backend services. When I update an existing site, I check how the change affects loading speed and interactions on smaller screens.",
    items: [
      "Develop responsive web applications",
      "Build frontend interfaces",
      "Integrate APIs and backend services",
      "Implement UI/UX designs",
      "Improve website performance",
      "Maintain existing websites",
      "Build interactive experiences",
    ],
  },
  {
    title: "Digital Marketer",
    summary: "I plan content around the audience and the action I want readers to take. I pair campaign copy with branded graphics and use performance reports to decide what to adjust in the next round.",
    items: [
      "Develop digital marketing strategies",
      "Manage social content and campaigns",
      "Create brand-focused content",
      "Support organic audience growth",
      "Monitor campaign performance",
      "Design marketing materials",
      "Support lead generation and brand awareness",
    ],
  },
];

export function getEmploymentPeriod(now = new Date()) {
  const [year, month] = profile.employmentStart.split("-").map(Number);
  if (!year || month < 1 || month > 12)
    return { range: profile.dates, duration: "" };
  const start = new Date(Date.UTC(year, month - 1, 1));
  const elapsed =
    (now.getUTCFullYear() - year) * 12 + now.getUTCMonth() - month + 1;
  if (elapsed < 0) return { range: profile.dates, duration: "" };
  const years = Math.floor(elapsed / 12),
    months = elapsed % 12;
  const parts = [
    years ? years + " " + (years === 1 ? "year" : "years") : "",
    months ? months + " " + (months === 1 ? "month" : "months") : "",
  ].filter(Boolean);
  return {
    range:
      new Intl.DateTimeFormat("en", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(start) + " – Present",
    duration: parts.join(", "),
  };
}
