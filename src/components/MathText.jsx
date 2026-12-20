import React, { useMemo } from 'react';
import katex from 'katex';

/**
 * Splits a string into display math ($$...$$), inline math ($...$), and plain text segments.
 * Carefully ignores currency values like "R$ 50" so they stay as plain text.
 */
function tokenizeMath(input) {
  const tokens = [];
  const text = String(input ?? '');
  let i = 0;

  while (i < text.length) {
    // Escaped literal dollar sign \$
    if (text[i] === '\\' && text[i + 1] === '$') {
      tokens.push({ type: 'text', value: '$' });
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (text[i] === '$' && text[i + 1] === '$') {
      const end = text.indexOf('$$', i + 2);
      if (end !== -1) {
        tokens.push({ type: 'display', value: text.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$ (avoid currency like "R$ 50" or "$ 50")
    if (text[i] === '$') {
      const prevChar = i > 0 ? text[i - 1] : '';
      const nextChar = text[i + 1] || '';
      const isCurrencyPrefix = prevChar === 'R';
      const startsWithSpace = /\s/.test(nextChar) || nextChar === '';

      if (!isCurrencyPrefix && !startsWithSpace) {
        let end = i + 1;
        while (end < text.length) {
          if (text[end] === '\\' && text[end + 1] === '$') {
            end += 2;
            continue;
          }
          if (text[end] === '\n') {
            end = -1;
            break;
          }
          if (text[end] === '$') {
            const charBeforeClose = text[end - 1];
            if (!/\s/.test(charBeforeClose)) {
              break;
            }
          }
          end++;
        }

        if (end !== -1 && end < text.length && text[end] === '$') {
          const expr = text.slice(i + 1, end);
          if (expr.length > 0) {
            tokens.push({ type: 'inline', value: expr });
            i = end + 1;
            continue;
          }
        }
      }
    }

    // Collect plain text until next potential token
    let j = i + 1;
    while (j < text.length && text[j] !== '$' && !(text[j] === '\\' && text[j + 1] === '$')) {
      j++;
    }
    tokens.push({ type: 'text', value: text.slice(i, j) });
    i = j;
  }

  return tokens;
}

/**
 * Renders lightweight inline markdown (**bold**, *italic*) while preserving math tokens inside.
 */
function renderFormattedText(raw, keyPrefix) {
  const parts = [];
  const pattern = /(\*\*[\s\S]+?\*\*|\*[^*\n]+?\*|\n)/g;
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = pattern.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <MathInlineChunk
          key={`${keyPrefix}-t-${idx++}`}
          text={raw.slice(lastIndex, match.index)}
        />
      );
    }

    const token = match[0];
    if (token === '\n') {
      parts.push(<br key={`${keyPrefix}-br-${idx++}`} />);
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx++}`}>
          <MathInlineChunk text={token.slice(2, -2)} />
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`${keyPrefix}-i-${idx++}`}>
          <MathInlineChunk text={token.slice(1, -1)} />
        </em>
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < raw.length) {
    parts.push(
      <MathInlineChunk key={`${keyPrefix}-t-${idx++}`} text={raw.slice(lastIndex)} />
    );
  }

  return parts;
}

function renderKatex(expr, displayMode) {
  try {
    return katex.renderToString(expr, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
    });
  } catch {
    return null;
  }
}

function MathInlineChunk({ text }) {
  const tokens = useMemo(() => tokenizeMath(text), [text]);

  return (
    <>
      {tokens.map((tok, i) => {
        if (tok.type === 'text') {
          return <React.Fragment key={i}>{tok.value}</React.Fragment>;
        }
        const isDisplay = tok.type === 'display';
        const html = renderKatex(tok.value, isDisplay);
        if (html === null) {
          return (
            <code key={i} className="math-fallback">
              {tok.value}
            </code>
          );
        }
        return isDisplay ? (
          <span
            key={i}
            className="math-display-wrap"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <span key={i} dangerouslySetInnerHTML={{ __html: html }} />
        );
      })}
    </>
  );
}

/**
 * MathText component: renders text containing KaTeX inline ($...$) and block ($$...$$)
 * math formulas, plus simple **bold**, *italic*, and line breaks.
 */
export default function MathText({ text, className = '', as: Tag = 'span', ...rest }) {
  const content = useMemo(() => {
    if (text === null || text === undefined) return null;
    const str = String(text);

    // First split around block display math $$...$$ so bold/italic regex never crosses blocks
    const blocks = [];
    let i = 0;
    let idx = 0;

    while (i < str.length) {
      const start = str.indexOf('$$', i);
      if (start === -1) {
        blocks.push(
          <React.Fragment key={`blk-${idx++}`}>
            {renderFormattedText(str.slice(i), `s-${idx}`)}
          </React.Fragment>
        );
        break;
      }

      if (start > i) {
        blocks.push(
          <React.Fragment key={`blk-${idx++}`}>
            {renderFormattedText(str.slice(i, start), `s-${idx}`)}
          </React.Fragment>
        );
      }

      const end = str.indexOf('$$', start + 2);
      if (end === -1) {
        blocks.push(
          <React.Fragment key={`blk-${idx++}`}>
            {renderFormattedText(str.slice(start), `s-${idx}`)}
          </React.Fragment>
        );
        break;
      }

      const expr = str.slice(start + 2, end).trim();
      const html = renderKatex(expr, true);
      if (html === null) {
        blocks.push(
          <code key={`blk-${idx++}`} className="math-fallback">
            {expr}
          </code>
        );
      } else {
        blocks.push(
          <span
            key={`blk-${idx++}`}
            className="math-display-wrap"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      i = end + 2;
    }

    return blocks;
  }, [text]);

  return (
    <Tag className={className} {...rest}>
      {content}
    </Tag>
  );
}
