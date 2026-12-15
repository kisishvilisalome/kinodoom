import readData from "./readData";
import writeData from "./writeData";

const editProduct = async (id, { title, description, category, price, image }) => {
  const validTitle = title.trim() ? true : false;
  const validDescription = description.trim() ? true : false;
  const validCategory = category.trim() ? true : false;
  const validProductPrice = price > 0 ? true : false;
  const validImage = image.trim() ? true : false;

  const data = await readData();

  const modifiedArray = data.map((product) => {
    if (product.id === id) {
      const modifiedObject = { ...product };
      if (validTitle) modifiedObject.title = title;
      if (validDescription) modifiedObject.description = description;
      if (validCategory) modifiedObject.category = category;
      if (validProductPrice) modifiedObject.price = price;
      if (validImage) modifiedObject.image = image;

      return modifiedObject;
    }
    return product;
  });

  await writeData(modifiedArray);

  return { message: `Product id:${id} has been modified!` };
};

export default editProduct;