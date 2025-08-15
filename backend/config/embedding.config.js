
const { GoogleGenerativeAIEmbeddings } = require('@langchain/google-genai');
require("dotenv").config()
const embeddings = new GoogleGenerativeAIEmbeddings({
    apiKey: process.env.GEMINI_API_KEY,
    model: process.env.EMBEDDING_MODEL,
  });

module.exports = {embeddings}