import { Technology } from "../../components/sections/Portfolio";
export const metadata = {
  title: "My Tech Stack",
  description: "Development and design tools.",
  alternates: { canonical: "/technologies" },
};
export default function Page() {
  return (
    <>
      <section className="section page-intro">
        <h1>My Tech Stack</h1>
        <p>Development and design tools.</p>
      </section>
      <Technology expanded />
    </>
  );
}
