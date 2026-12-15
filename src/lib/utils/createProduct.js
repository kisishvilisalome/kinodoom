import readData from "./readData";
import writeData from "./writeData";

const createProduct = async ({title, description, price, image, category}) => {
  if ((!title, !description, !image, !category))
    throw new Error("title, description, image and category are mandatory!");
  const ifPrice = price ? price : 0; 
  try {
    const data = await readData();
    const nextSafeId = data.length + 1;

    const newObj = { id: nextSafeId, title, description, category, price: ifPrice, image };

    const modifiedArray = [newObj, ...data];

    const result = await writeData(modifiedArray);

    if (result.success) return newObj;

  } catch (error) {
    return { message: "couldn't write the data!" };
  }
};
export default createProduct;
