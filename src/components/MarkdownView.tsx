import React from 'react';
import {
  parseInlineMarkdown,
  parseMarkdownBlocks,
  type MathSegment,
} from '../utils/markdown';

function renderMathParts(parts: MathSegment[], keyPrefix: string): React.ReactNode {
  return (
    <span className="font-sans">
      {parts.map((part, idx) => {
        const key = `${keyPrefix}-${idx}`;
        if (part.kind === 'sup') {
          return (
            <sup key={key} className="text-[0.75em] leading-none">
              {part.value}
            </sup>
          );
        }
        if (part.kind === 'sub') {
          return (
            <sub key={key} className="text-[0.75em] leading-none">
              {part.value}
            </sub>
          );
        }
        if (part.kind === 'bold') {
          return (
            <strong key={key} className="font-semibold text-slate-900">
              {part.value}
            </strong>
          );
        }
        return <React.Fragment key={key}>{part.value}</React.Fragment>;
      })}
    </span>
  );
}

function renderInline(text: string, depth = 0): React.ReactNode {
  const tokens = parseInlineMarkdown(text);
  return tokens.map((token, idx) => {
    if (token.type === 'bold') {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {depth < 2 ? renderInline(token.text, depth + 1) : token.text}
        </strong>
      );
    }
    if (token.type === 'italic') {
      return (
        <em key={idx} className="italic text-slate-700">
          {depth < 2 ? renderInline(token.text, depth + 1) : token.text}
        </em>
      );
    }
    if (token.type === 'code') {
      return (
        <code
          key={idx}
          className="font-mono text-[0.88em] bg-slate-100 text-teal-800 px-1.5 py-0.5 rounded"
        >
          {token.text}
        </code>
      );
    }
    if (token.type === 'math') {
      return (
        <React.Fragment key={idx}>
          {renderMathParts(token.parts, `math-${depth}-${idx}`)}
        </React.Fragment>
      );
    }
    return <React.Fragment key={idx}>{token.text}</React.Fragment>;
  });
}

export function InlineMarkdownText({ text }: { text: string }) {
  return <>{renderInline(text)}</>;
}

interface MarkdownViewProps {
  content: string;
}

export function MarkdownView({ content }: MarkdownViewProps) {
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 max-w-[74ch]">
      {blocks.map((block, index) => {
        if (block.type === 'hr') {
          return <hr key={index} className="border-slate-200 my-6" />;
        }
        if (block.type === 'h1') {
          return (
            <h2
              key={index}
              className="text-2xl font-bold text-slate-900 tracking-tight pt-4 pb-1 border-b border-slate-200"
            >
              {renderInline(block.text)}
            </h2>
          );
        }
        if (block.type === 'h2') {
          return (
            <h3
              key={index}
              className="text-xl font-semibold text-teal-900 tracking-tight pt-5 pb-1"
            >
              {renderInline(block.text)}
            </h3>
          );
        }
        if (block.type === 'h3' || block.type === 'h4') {
          return (
            <h4
              key={index}
              className="text-base font-semibold text-sky-900 pt-3"
            >
              {renderInline(block.text)}
            </h4>
          );
        }
        if (block.type === 'blockquote') {
          return (
            <blockquote
              key={index}
              className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700"
            >
              {renderInline(block.text)}
            </blockquote>
          );
        }
        if (block.type === 'list') {
          if (block.ordered) {
            return (
              <ol key={index} className="list-decimal pl-6 space-y-1.5 text-slate-700">
                {block.items.map((item, idx) => (
                  <li key={idx} className="pl-1">
                    {renderInline(item)}
                  </li>
                ))}
              </ol>
            );
          }
          return (
            <ul key={index} className="list-disc pl-6 space-y-1.5 text-slate-700">
              {block.items.map((item, idx) => (
                <li key={idx} className="pl-1">
                  {renderInline(item)}
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === 'table') {
          return (
            <div key={index} className="overflow-x-auto rounded-lg border border-slate-200 my-4">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-900">
                  <tr>
                    {block.headers.map((header, idx) => (
                      <th key={idx} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {renderInline(header)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/70">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-4 py-2.5 text-slate-700 tabular-nums">
                          {renderInline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <p key={index} className="text-slate-700">
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}
