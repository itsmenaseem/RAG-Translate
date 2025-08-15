const pdfParse = require("pdf-parse")
const { asyncHandler } = require("../utils/async_handler");
const { CustomError } = require("../utils/custom_error");
const { textChunk } = require("../utils/text_chunk");
const { pineconeIndex } = require("../config/pinecone.config");
const { embeddings } = require("../config/embedding.config");
const { PineconeStore } = require('@langchain/pinecone');
const {GoogleGenAI} = require("@google/genai");
const { Session } = require("../models/session.model");
const { User } = require("../models/user.model");

const uploadDocument = asyncHandler(async (req, res, next) => {
    if (!req.files || req.files.length === 0) {
        return next(new CustomError("Please provide file/document", 400));
    }
    const {title} = req.body
    const pdfs = []
    const user = await User.findById(req.user.id)
    if(!user)return next(new CustomError("unauthorized",403))
    const chunks = [];
    //create a session 
    const session = await Session.create({});
    for (const file of req.files) {
        pdfs.push(file.originalname)
        if (file.mimetype !== "application/pdf") {
            return next(new CustomError("Please provide PDF document only", 400));
        }

        const data = await pdfParse(file.buffer || file.path);
        if (!data.text || typeof data.text !== "string" || data.text.trim() === "") {
            return next(new CustomError("PDF contains no readable text", 400));
        }

        const fileChunks = await textChunk(data.text);
        chunks.push(...fileChunks); 
    }
     user.sessions.push({title,session_id:session._id,pdfs})
    await PineconeStore.fromDocuments(
    chunks.map((text, index) => ({
        pageContent: text,
        metadata: { id:session._id.toString() } 
    })),
    embeddings,
    { pineconeIndex }
);
    await user.save()
    return res.status(201).json({
        success: true,
        message: "Document inserted successfully",
        session:{title,session_id:session._id,pdfs,createdAt:Date.now()}
    });
});

const query = asyncHandler(async(req,res,next)=>{
    let {id,question} = req.query
    if(!id || !question)return next(new CustomError("Please provide all fields",400))
     const userQues = {
        id: String(Date.now()),
        role: 'user',
        text: question
    };
    const session = await Session.findById(id)
    if(!session)return next(new CustomError("Session not found",404))
    const user = await User.findById(req.user.id).select("-password")
    if(!user)return next(new CustomError("Login first",401))
    const validUser = user.sessions.find((session)=>session.session_id == id)
    if(!validUser)return next(new CustomError("Your are not allowed to view",403))
    const ai = new GoogleGenAI({});
    const chats = [];
    const size = session.chats.length;
    for(let i = size - 1 ; i >= size - 6 && i >= 0 ; --i){
        const role = session.chats[i].role ==="ai"?"model":"user"
        chats.push({
            role,
            parts:[{text:session.chats[i].text}]
        })
    }
     if(chats.length > 0){
        const result = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: chats,
            config: {
            systemInstruction: `
                You are a query rewriting expert. You will receive two parts:
                1. "Chat History": previous conversation messages.
                2. "Follow Up User Question": the latest user question.

                Your task:
                - If the Follow Up User Question can be fully understood without the Chat History, return it unchanged.
                - If it depends on the Chat History for context, rewrite it into a complete, standalone question that preserves the original meaning.
                - Only use relevant parts of the Chat History when rewriting.

                Output rules:
                - Output only the rewritten question as plain text.
                - Do not include quotes, labels, explanations, markdown, or any other extra text.

                Example 1:
                Chat History: User asked about setting up MongoDB in Node.js.
                Follow Up User Question: "And how do I connect it to my API?"
                Rewritten Question: "How can I connect MongoDB to my Node.js API?"

                Example 2:
                Chat History: User asked about weather in New York.
                Follow Up User Question: "What’s the temperature in Delhi right now?"
                Rewritten Question: "What’s the temperature in Delhi right now?"
`,
            },
        });
        question = result.text
     }
    const queryVector = await embeddings.embedQuery(question);
    const searchResults = await pineconeIndex.query({
    vector: queryVector,
    topK: 10,
    includeMetadata: true,
    filter: { id } 
    });
    const context = searchResults.matches
                   .map(match => match.metadata.text)
                   .join("\n\n---\n\n");
    const History = []

    History.push({
    role:'user',
    parts:[{text:question}]
    })    
    const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: History,
    config: {
      systemInstruction: `You have to behave like Expert .
    You will be given a context of relevant information and a user question.
    Your task is to answer the user's question based ONLY on the provided context.
    If the answer is not in the context, you must say "I could not find the answer in the provided document."
    Keep your answers clear, concise, and educational.
    langauage use as ${question}.
      Context: ${context}  
      `,
    },
   });
   const aiRes = {
        id: String(Date.now()),
        role: 'ai',
        text: response.text
    };
    session.chats.push(...[userQues,aiRes]);
    await session.save();
   return res.status(200).json({
    success:true,
    message:"query resolved",
    answer:response.text
   })
})

const getAllSession = asyncHandler(async(req,res,next)=>{
    const user = await User.findById(req.user.id).select("-password")
    if(!user)return next(new CustomError("Login first",401))
    return res.status(200).json({
        success:false,
        message:"All sessions retrieved",
        sessions:user.sessions
    })
});

const getSession = asyncHandler(async(req,res,next)=>{
    const {sessionId} = req.params
    if(!sessionId)return next(new CustomError("Please provide  valid session id",400))
    const session = await Session.findById(sessionId)
    if(!session)return next(new CustomError("Session not found",404))
    const user = await User.findById(req.user.id).select("-password")
    if(!user)return next(new CustomError("Login first",401))
    const validUser = user.sessions.find((session)=>session.session_id == sessionId)
    if(!validUser)return next(new CustomError("Your are not allowed to view",403))
    return res.status(200).json({
        success:true,
        message:"Session data are retrieved",
        session
    })
})

module.exports = { uploadDocument,query,getAllSession ,getSession};
