"use client";
import type {
    Message
} from 'ai'
import ReactMarkdown from 'react-markdown'

interface ChatOutputProps {
    messages: Message[];
    status: string;
}

export default function ChatOutput({
    messages,
    status
}:ChatOutputProps) {
    return (
        <div className="flex flex-col gap-4">
           {
            messages.map(((message,index) => 
                message.role === 'user' ?(
                    <UserChat key={index} content={message.content} />
                ):(
                    <AssistantChat key={index} content={message.content} />
                )
            ))
           }
           {
            status === 'submitted' && (
                <div className='text-gray-500 text-center py-4'>Generating response...</div>
            )
           }
           {
            status === 'error' && (
                <div className='text-red-500 text-center py-4'>An error occurred.</div>
            )
           }
        </div>
    )
}

const UserChat = ({ content }: {content: string}) => {
    return (
        <div className="flex justify-end">
            <div className="bg-indigo-100 text-gray-800 p-4 rounded-xl max-w-lg border border-indigo-200">
                <p>{content}</p>
            </div>
        </div>
    )
}

const AssistantChat = ({ content } : {content: string}) => {
    return (
        <div className="flex flex-col gap-4">
            <div className="prose max-w-none text-gray-700">
                <ReactMarkdown 
                 components={{
                    a: ({href,children}) => (
                        <a target='_blank' href={href} className="text-blue-600 hover:text-blue-800 underline">{children}</a>
                    ),
                    p: ({children}) => (
                        <p className="mb-4">{children}</p>
                    ),
                    b: ({children}) => (
                        <b className="font-semibold">{children}</b>
                    ),
                    img: ({src, alt, ...props}) => (
                        <img src={src} alt={alt} className="rounded-lg object-cover w-full h-64 my-4" {...props} />
                    ),
                    iframe: ({src, ...props}) => (
                        <div className="my-6">
                            <div className="aspect-w-16 aspect-h-9">
                                <iframe 
                                    src={src} 
                                    className="rounded-lg w-full h-64" 
                                    allowFullScreen
                                    {...props} 
                                />
                            </div>
                        </div>
                    )
                 }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </div>
    )
}