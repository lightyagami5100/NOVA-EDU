import React, { FC } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

import { renderKatexToHtml } from '@/utils/app/katexRender';

interface MathTextProps {
  content: string;
  className?: string;
  inline?: boolean;
}

/**
 * Renders Markdown + LaTeX ($...$, $$...$$) cleanly offline using KaTeX.
 */
export const MathText: FC<MathTextProps> = ({ content, className = '', inline = false }) => {
  const normalized = inline && !content.includes('$') && /\\|[_^{}]/.test(content)
    ? `$${content}$`
    : content;

  return (
    <div className={`prose dark:prose-invert max-w-none prose-p:my-1 prose-headings:my-2 ${inline ? 'inline-block' : ''} ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        components={{
          ...(inline
            ? {
                p: ({ children }) => <span className="inline">{children}</span>,
              }
            : {}),
          pre({ node, children, ...props }: any) {
            const firstChild = node?.children?.[0];
            const classes = firstChild?.properties?.className || [];
            if (Array.isArray(classes) && classes.includes('language-math')) {
              return <>{children}</>;
            }
            return <pre {...props}>{children}</pre>;
          },
          code({ className: codeClassName, children, ...props }: any) {
            if ((codeClassName || '').includes('language-math')) {
              const isDisplay = (codeClassName || '').includes('math-display') && !inline;
              const html = renderKatexToHtml(String(children).replace(/\n$/, ''), isDisplay);
              return isDisplay ? (
                <div
                  className="my-2 overflow-x-auto py-1 text-center"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              ) : (
                <span
                  className="inline-block align-middle"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              );
            }
            return (
              <code className={codeClassName} {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
};
