const { Pinecone } = require('@pinecone-database/pinecone');
require("dotenv").config()
const pinecone = new Pinecone();
const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);

module.exports = {pineconeIndex,pinecone}





