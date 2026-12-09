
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

        // Project cover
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

        // Show cover image only when there is no gallery
        if (project.image && !project.gallery?.length) {
          const img = document.createElement("img");
          img.src = project.image;
          img.alt = project.title;
          img.loading = "lazy";
          img.style.width = "100%";
          img.style.height = "190px";
          img.style.objectFit = "cover";
          cover.prepend(img);
        }

        // Project information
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

        // Project image gallery
        if (Array.isArray(project.gallery) && project.gallery.length > 0) {
          const gallerySection = document.createElement("div");
          gallerySection.className = "project-gallery";
          gallerySection.style.marginTop = "20px";

          const galleryHeading = document.createElement("h4");
          galleryHeading.textContent = "Selected Design Works";
          galleryHeading.style.marginBottom = "12px";

          const galleryGrid = document.createElement("div");
          galleryGrid.style.display = "grid";
          galleryGrid.style.gridTemplateColumns =
            "repeat(auto-fit, minmax(130px, 1fr))";
          galleryGrid.style.gap = "10px";

          project.gallery.forEach((imagePath, index) => {
            const galleryImage = document.createElement("img");

            galleryImage.src = imagePath;
            galleryImage.alt =
              `${project.title} - Design ${index + 1}`;
            galleryImage.loading = "lazy";

            galleryImage.style.width = "100%";
            galleryImage.style.aspectRatio = "1 / 1";
            galleryImage.style.objectFit = "cover";
            galleryImage.style.borderRadius = "8px";

            galleryGrid.appendChild(galleryImage);
          });

          gallerySection.append(galleryHeading, galleryGrid);
          body.appendChild(gallerySection);
        }

        article.append(cover, body);
        projectGrid.appendChild(article);
      });

  } catch (error) {
    console.error("Portfolio loading error:", error);
    projectGrid.textContent =
      "Projects are temporarily unavailable.";
  }
}

document.addEventListener("DOMContentLoaded", loadPortfolioProjects);
