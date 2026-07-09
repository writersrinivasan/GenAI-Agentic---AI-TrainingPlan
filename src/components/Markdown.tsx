import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Markdown({ content, className = "" }: { content: string; className?: string }) {
  return (
    <div className={`text-sm leading-relaxed text-ink space-y-3 ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="text-lg font-semibold text-ink mt-4 first:mt-0">{children}</h1>,
          h2: ({ children }) => <h2 className="text-base font-semibold text-ink mt-4 first:mt-0">{children}</h2>,
          h3: ({ children }) => <h3 className="text-sm font-semibold text-ink mt-3 first:mt-0">{children}</h3>,
          p: ({ children }) => <p className="text-ink">{children}</p>,
          strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
          em: ({ children }) => <em className="italic">{children}</em>,
          ul: ({ children }) => <ul className="list-disc pl-5 space-y-1">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-5 space-y-1">{children}</ol>,
          li: ({ children }) => <li className="text-ink">{children}</li>,
          code: ({ children }) => (
            <code className="bg-cream-soft text-ink px-1 py-0.5 rounded text-xs font-mono">{children}</code>
          ),
          pre: ({ children }) => (
            <pre className="bg-ink text-cream rounded-lg p-3 text-xs overflow-x-auto">{children}</pre>
          ),
          a: ({ href, children }) => {
            if (href && href.startsWith("/")) {
              return (
                <Link href={href} className="text-primary hover:underline font-medium">
                  {children}
                </Link>
              );
            }
            return (
              <a href={href} className="text-primary hover:underline font-medium" target="_blank" rel="noreferrer">
                {children}
              </a>
            );
          },
          table: ({ children }) => (
            <div className="overflow-x-auto border border-line rounded-lg">
              <table className="w-full text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-cream-soft text-left text-ink-soft">{children}</thead>,
          th: ({ children }) => <th className="px-3 py-2 font-medium">{children}</th>,
          td: ({ children }) => <td className="px-3 py-2 border-t border-line align-top">{children}</td>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
