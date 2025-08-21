import { OpenAIEmbeddings } from "@langchain/openai";
import { embed } from "ai";
import { openai } from "@ai-sdk/openai";
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeStore } from '@langchain/pinecone'
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { download } from "../s3";

let client: Pinecone | null = null;
const indexName = process.env.PINECONE_INDEX_NAME!;

try {
  client = new Pinecone({
    apiKey: process.env.PINCONE_API_KEY!
  });
} catch {
  console.log('Pinecone is failed to run');
}

export async function loadPdfToVectorDatabase(fileKey: string) {
  if (!client) {
    throw new Error('Pinecone is not setup yet');
  }

  try {
    // load document
    const fileName = await download(fileKey);
    if (!fileName) {
      throw new Error('Error while downloading file');
    }

    const loader = new PDFLoader(fileName);
    const docs = await loader.load();

    // split into chunks
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200
    });
    const chunks = await splitter.splitDocuments(docs);

    const embeddings = new OpenAIEmbeddings();
    const pineconeIndex = await client.index(indexName);

    await PineconeStore.fromDocuments(chunks, embeddings, {
      pineconeIndex,
      namespace: fileKey
    });
  } catch (error) {
    console.log(error);
  }
}

export async function getContext(query: string, fileKey: string) {
  if (!client) {
    throw new Error('Pinecone is not setup yet');
  }

  // convert query to vector
  const { embedding } = await embed({
    model: openai.textEmbeddingModel('text-embedding-ada-002'),
    value: query.replace(/\n/g, " "),
  });

  const index = await client.index(indexName);
  const matchedResult = await index.namespace(fileKey).query({
    topK: 5,
    vector: embedding,
    includeMetadata: true,
  });

  const qualifiedMatches = matchedResult.matches.filter(match => match.score && match.score > 0.5);
  const docs = qualifiedMatches.map(match => match.metadata?.text);

  return docs.join('\n');
}