import './style.css';

interface Resource {
  id: number;
  name: string;
  category: string;
  description: string;
}
const resources: Resource[] = [
  {
    id: 1,
    name: "JavaScript Tutorial",
    category: "Programming",
    description: "Learn JavaScript fundamentals and DOM."
  },
  {
    id: 2,
    name: "HTML Complete Guide",
    category: "Web Development",
    description: "Learn HTML elements and page structure."
  },
  {
    id: 3,
    name: "Python Programming",
    category: "Programming",
    description: "Learn Python basics and programming concepts."
  },
  {
    id: 4,
    name: "Computer Networks Notes",
    category: "Networking",
    description: "Understand networking fundamentals and protocols."
  },
  {
    id: 5,
    name: "Database Management",
    category: "Database",
    description: "Learn databases, SQL and data management."
  }
];
const app = document.querySelector<HTMLDivElement>("#app")!;
const searchInput = document.querySelector<HTMLInputElement>("#searchInput")!;
const categoryFilter = document.querySelector<HTMLSelectElement>("#categoryFilter")!;


function renderResources(items: Resource[]): void {

  if (items.length === 0) {
    app.innerHTML = "<p>No matching resources found.</p>";
    return;
  }

  app.innerHTML = items.map(resource => `
    <div class="resource-card">
      <span class="category">${resource.category}</span>
      <h3>${resource.name}</h3>
      <p>${resource.description}</p>
    </div>
  `).join("");
}

function filterResources(): void {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredResources = resources.filter(resource => {
    const matchesName = resource.name.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" || resource.category === selectedCategory;

    return matchesName && matchesCategory;
  });

  renderResources(filteredResources);
}
searchInput.addEventListener("input", filterResources);

categoryFilter.addEventListener("change", filterResources);

renderResources(resources);