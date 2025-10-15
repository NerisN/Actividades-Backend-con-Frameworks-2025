const axios = require("axios");

const httpClientPlugin = {
  get: async (url) => {
    const { data } = await axios.get(url);
    return data;
  },

  // Este código es por si se requiere a futuro:
  post: async (url, body) => {},
  put: async (url, body) => {},
  delete: async (url, body) => {},
};

module.exports = {
  http: httpClientPlugin, // Se agrego un alias = http
};