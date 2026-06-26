import ArticleCard from "./ArticleCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-white"
    >
      <h2 className="text-4xl font-bold text-center text-blue-600">
        Projects
      </h2>

      <div className="mt-10 flex flex-wrap justify-center gap-6">
        <ArticleCard
          title="Portfolio Website"
          description="A responsive personal portfolio built using Next.js and Tailwind CSS."
        />

        <ArticleCard
          title="Contact Form"
          description="A responsive contact form created using HTML and CSS."
        />

<ArticleCard
  title="Personal Portfolio"
  description="A responsive portfolio website built with Next.js and Tailwind CSS."
/>

<ArticleCard
  title="Story Generator"
  description="An interactive JavaScript application that generates random stories."
/>

<ArticleCard
  title="Image Gallery"
  description="A responsive gallery with image switching and dark/light mode."
/>
        <ArticleCard
          title="Ball Bouncing Game"
          description="A simple JavaScript animation project demonstrating DOM manipulation."
        />
      </div>
    </section>
  );
}