
const { http } = require('../../plugins/http-clientpluginAxion');


const getProductById = async (id) => {
  try {
    
    const url = `https://fakestoreapi.com/products/${id}`;

   
    const product = await http.get(url);

    [cite_start]
    return product.title;

  } catch (error) {
    
    throw new Error(`Producto con id ${id} no encontrado`);
  }
};


module.exports = {
  getProductById,
};