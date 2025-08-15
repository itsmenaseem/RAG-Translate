const { RecursiveCharacterTextSplitter } = require('@langchain/textsplitters');

const CHUNK_SIZE = 800;
const CHUNK_OVERLAP = 120;
async function textChunk(text){
     const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: CHUNK_SIZE,
    chunkOverlap: CHUNK_OVERLAP,
  });

  const chunks = await textSplitter.splitText(text);
  return chunks
}

module.exports = {textChunk}