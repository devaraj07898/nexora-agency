const projects = [
{
title: "Creative Studio",
category: "Branding & Web Design",
image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"
},
{
title: "Digital Commerce",
category: "UI/UX Design",
image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=900"
},
{
title: "Modern Architecture",
category: "Website Development",
image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"
},
{
title: "Creative Workspace",
category: "Digital Experience",
image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900"
}
];

export default function Portfolio() {
return (
<section className="portfolio" id="work">
<p className="tagline">OUR RECENT WORK</p>
<h2>Selected Projects</h2>

  <div className="project-grid">
    {projects.map((project, index) => (
      <div className="project" key={index}>
        <img
          src={project.image}
          alt={project.title}
          className="project-image"
        />

        <h3>{project.title}</h3>
        <p>{project.category}</p>
      </div>
    ))}
  </div>
</section>

);
}