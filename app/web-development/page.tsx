import { Projects } from "../../components/sections/Portfolio";
export const metadata = {
  title: "Web Development",
  description: "Explore the live websites featured in my portfolio.",
  alternates: { canonical: "/web-development" },
};
export default function Page() {
  return (
    <>
      <section className="section page-intro">
        <h1>Web Development</h1>
        <p>Explore the live websites featured in my portfolio.</p>
      </section>
      <Projects directory />
    </>
  );
}
