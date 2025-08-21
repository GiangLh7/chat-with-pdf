import { generateText } from "ai"
import { openai } from '@ai-sdk/openai'
import { embedAndStoreDocs } from "./lib/vector-store"
import { getChunkedDocs } from "./lib/pdf-loader";
import { getAnswer } from "./lib/llm";
import { loadPdfToVectorDatabase } from "./lib/pinecone";
// import { anthropic } from '@ai-sdk/anthropic'

// const result = await generateText({
//   model: openai('gpt-4o'),
//   system: 'You are best assistant',
//   prompt: 'Why the sky is blue?'
// });

// const result2 = await generateText({
//   model: anthropic('claude-3-5-haiku-latest'),
//   prompt: 'Why the sky is blue?'
// })

// console.log(result.text);
// console.log(result2.text);

(async () => {
  // const docs = await getChunkedDocs();

  // if (!docs) {
  //   console.log('Failed to get docs');
  // }

  // await embedAndStoreDocs(docs);

  // const result = await getAnswer();
  // console.log(result);

  await loadPdfToVectorDatabase('uploads/1755700364045/Gary-Le_Full-stack-Developer.pdf');
})();