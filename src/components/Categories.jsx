import { ArrowUpRight } from "lucide-react";
import "./Categories.css";

const categories = [
  { number: "01", name: "Category One" },
  { number: "02", name: "Category Two" },
  { number: "03", name: "Category Three" },
  { number: "04", name: "Category Four" },
];

const Categories = () => {
  return (
    <section className="categories-section">
      <div className="categories-heading">
        <span>FIND WHAT YOU LOVE</span>
        <h2>Shop by Category</h2>
        <p>Explore our collections and discover something special.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.number}>
            <span className="category-number">{category.number}</span>

            <div className="category-card-bottom">
              <h3>{category.name}</h3>
              <ArrowUpRight size={22} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
