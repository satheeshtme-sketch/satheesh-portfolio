
async function loadPortfolioProjects() {
  const projectGrid = document.getElementById("project-grid");

  if (!projectGrid) return;

  try {
    const response = await fetch("./data/projects.json");

    if (!response.ok) {
      throw new Error("Unable to load projects");
    }

    const projects = await response.json();

    projectGrid.replaceChildren();

    projects
      .filter(project => project.status === "published")
      .forEach(project => {
        const article = document.createElement("article");
        article.className = "project";

        const cover = document.createElement("div");
        cover.className = `project-cover ${project.coverStyle || "orange"}`;

        const label = document.createElement("span");
        label.className = "cover-label";
        label.textContent = project.type || "";

        const symbol = document.createElement("span");
        symbol.className = "cover-symbol";
        symbol.textContent = project.symbol || "";

        const title = document.createElement("span");
        title.className = "cover-title";
        title.textContent = project.name || project.title;

        cover.append(label, symbol, title);

        if (project.image) {
          const img = document.createElement("img");
          img.src = project.image;
          img.alt = project.title;
          img.loading = "lazy";
          img.style.width = "100%";
          img.style.height = "190px";
          img.style.objectFit = "cover";
          cover.prepend(img);
        }

        const body = document.createElement("div");
        body.className = "project-body";

        const category = document.createElement("div");
        category.className = "project-type";
        category.textContent = project.category || "";

        const heading = document.createElement("h3");
        heading.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description || "";

        const meta = document.createElement("div");
        meta.className = "project-meta";
        meta.textContent = "Focus: " + (project.focus || "");

        body.append(category, heading, description, meta);

        article.append(cover, body);

        projectGrid.appendChild(article);
      });

  } catch (error) {
    console.error("Portfolio loading error:", error);
    projectGrid.textContent = "Projects are temporarily unavailable.";
  }
}

document.addEventListener("DOMContentLoaded", loadPortfolioProjects);
