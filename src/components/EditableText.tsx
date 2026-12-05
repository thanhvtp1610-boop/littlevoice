import { useEffect, useRef, type ElementType, type KeyboardEvent, type ClipboardEvent } from 'react';

interface EditableTextProps {
  value: string;
  onChange: (nextValue: string) => void;
  as?: ElementType;
  className?: string;
  singleLine?: boolean;
  formatted?: boolean;
  ariaLabel?: string;
}

/**
 * Safely populates a DOM element from lightweight *italic* and **bold** markup
 * using pure DOM node creation (no innerHTML).
 */
function populateFormattedNodes(container: HTMLElement, text: string, formatted: boolean) {
  container.textContent = '';
  if (!formatted) {
    container.appendChild(document.createTextNode(text));
    return;
  }

  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const strong = document.createElement('strong');
      strong.className = 'font-bold text-[#3A2B22]';
      strong.appendChild(document.createTextNode(part.slice(2, -2)));
      container.appendChild(strong);
    } else if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      const em = document.createElement('em');
      em.className = 'italic';
      em.appendChild(document.createTextNode(part.slice(1, -1)));
      container.appendChild(em);
    } else {
      container.appendChild(document.createTextNode(part));
    }
  }
}

/**
 * Serializes a contentEditable element's child nodes back to lightweight
 * *italic* and **bold** markup (or plain text if formatted === false).
 */
function serializeNodes(node: Node, formatted: boolean, singleLine: boolean): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent ?? '';
  }
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return '';
  }

  const el = node as HTMLElement;
  const tag = el.tagName;

  if (tag === 'BR') {
    return singleLine ? ' ' : '\n';
  }

  let inner = '';
  el.childNodes.forEach((child) => {
    inner += serializeNodes(child, formatted, singleLine);
  });

  if (formatted) {
    if ((tag === 'STRONG' || tag === 'B') && inner.trim()) {
      return `**${inner}**`;
    }
    if ((tag === 'EM' || tag === 'I') && inner.trim()) {
      return `*${inner}*`;
    }
  }

  if ((tag === 'DIV' || tag === 'P') && el.previousSibling) {
    return (singleLine ? ' ' : '\n') + inner;
  }

  return inner;
}

export function EditableText({
  value,
  onChange,
  as: Tag = 'span',
  className = '',
  singleLine = false,
  formatted = false,
  ariaLabel,
}: EditableTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const isFocusedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || isFocusedRef.current) return;
    populateFormattedNodes(el, value, formatted);
  }, [value, formatted]);

  const handleFocus = () => {
    isFocusedRef.current = true;
  };

  const handleBlur = () => {
    isFocusedRef.current = false;
    const el = ref.current;
    if (!el) return;

    let raw = '';
    el.childNodes.forEach((child) => {
      raw += serializeNodes(child, formatted, singleLine);
    });

    const cleaned = singleLine
      ? raw.replace(/\s+/g, ' ').trim()
      : raw.replace(/\u00A0/g, ' ').replace(/\n{3,}/g, '\n\n').trim();

    if (cleaned !== value) {
      onChange(cleaned);
    } else {
      populateFormattedNodes(el, value, formatted);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (singleLine && e.key === 'Enter') {
      e.preventDefault();
      ref.current?.blur();
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      if (ref.current) {
        populateFormattedNodes(ref.current, value, formatted);
        ref.current.blur();
      }
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    const normalized = singleLine ? text.replace(/\r?\n/g, ' ') : text;
    const selection = window.getSelection();
    if (!selection || !selection.rangeCount) return;
    selection.deleteFromDocument();
    const textNode = document.createTextNode(normalized);
    const range = selection.getRangeAt(0);
    range.insertNode(textNode);
    range.setStartAfter(textNode);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  return (
    <Tag
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      spellCheck
      aria-label={ariaLabel}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      className={`outline-none cursor-text rounded-md transition-colors hover:bg-[#F6E9D8]/45 focus:bg-white/90 focus:ring-2 focus:ring-[#C89B74]/45 focus:px-1.5 focus:-mx-1.5 ${className}`}
    />
  );
}
