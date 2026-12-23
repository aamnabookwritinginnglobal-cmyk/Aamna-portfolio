import { Marketing } from "../../components/sections/Portfolio";
export const metadata = {
  title: "Digital Marketing",
  description: "Marketing strategy, content and campaign development.",
  alternates: { canonical: "/digital-marketing" },
};
export default function Page() {
  return (
    <>
      <section className="section page-intro">
        <h1>Digital Marketing</h1>
        <p>Marketing strategy, content and campaign development.</p>
      </section>
      <Marketing />
    </>
  );
}
