const { pinecone } = require("../config/pinecone.config");

const index = pinecone.index(process.env.PINECONE_INDEX_NAME); 

(async () => {
  try {
    await index.delete({
      deleteAll: true,
      namespace: "default" // or your actual namespace
    });
    console.log("✅ Deleted all vectors from namespace 'default'");
  } catch (err) {
    console.error("❌ Error deleting vectors:", err);
  }
})