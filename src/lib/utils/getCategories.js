import readData from "./readData";

const getCategories = async () => {
  const categories = [];
  const data = await readData();
  data.forEach((product) => {
    const productCategory = product.category.trim();
    if (!categories.includes(productCategory)) {
      categories.push(productCategory);
    }
  });
  return categories;
};

export default getCategories;
