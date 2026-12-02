import { inlineHtml, type Block } from '../data/blog';

// Content is our own static data (src/data/blog.ts); inlineHtml escapes it
// and only adds <strong> and <a>.
const Html = ({ as: Tag, text }: { as: 'p' | 'h2' | 'h3' | 'li'; text: string }) => (
    <Tag dangerouslySetInnerHTML={{ __html: inlineHtml(text) }} />
);

function renderBlock(b: Block, i: number) {
    switch (b.type) {
        case 'p': return <Html key={i} as="p" text={b.text} />;
        case 'h2': return <Html key={i} as="h2" text={b.text} />;
        case 'h3': return <Html key={i} as="h3" text={b.text} />;
        case 'ul': return <ul key={i}>{b.items.map((t, j) => <Html key={j} as="li" text={t} />)}</ul>;
        case 'ol': return <ol key={i}>{b.items.map((t, j) => <Html key={j} as="li" text={t} />)}</ol>;
        case 'quote':
            return (
                <blockquote key={i}>
                    <p>“{b.text}”</p>
                    {b.cite && <cite>{b.cite}</cite>}
                </blockquote>
            );
        case 'code':
            return (
                <pre key={i} className="not-prose my-6 overflow-x-auto rounded-[16px] bg-[#f5f5f7] p-4 md:p-5 text-[13px] leading-[1.55] text-[#1d1d1f]">
                    <code className="font-mono">{b.text}</code>
                </pre>
            );
    }
}

export default function ArticleBody({ blocks, className = '' }: { blocks: Block[]; className?: string }) {
    return <div className={`article-body ${className}`}>{blocks.map(renderBlock)}</div>;
}
