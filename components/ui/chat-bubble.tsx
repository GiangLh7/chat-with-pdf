import { CardContent, CardTitle, Card } from '@/components/ui/card';
import { UIMessage } from 'ai'


function ChatBubble({
  role,
  parts,
}: UIMessage) {
  const isAI = role === 'assistant' || role === 'system';
  return (
    <Card className='py-2 gap-1 flex-row'>
      <CardTitle className={`px-3 py-0 ${isAI ? 'text-amber-500 dark:text-amber-200' : 'text-blue-500 dark:text-blue-200'}`}>
        {isAI ? 'AI' : 'You'}
      </CardTitle>
      <CardContent className='text-sm px-0 py-0 my-0'>
        {parts.map((part, index) =>
            part.type === 'text' ? <span key={index}>{part.text}</span> : null,
          )}
      </CardContent>
    </Card>
  )
}

export { ChatBubble }