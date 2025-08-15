const { Pinecone } = require("@pinecone-database/pinecone");
require("dotenv").config();

(async () => {
  try {
    const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
    const index = pc.index(process.env.PINECONE_INDEX_NAME);

    const stats = await index.describeIndexStats();
    console.log("Found namespaces:", stats.namespaces);

    for (const ns of Object.keys(stats.namespaces)) {
      console.log(`Deleting namespace: ${ns}`);
      await index.namespace(ns).deleteAll();
    }

    console.log("✅ All existing namespaces cleared.");
  } catch (err) {
    console.error("❌ Error deleting vectors:", err);
  }
})();
