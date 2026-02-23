import ReactMarkdown from "react-markdown";
import { Copy, Check, Phone, ExternalLink } from "lucide-react";
import { useState, useCallback, ReactNode, Children, isValidElement, cloneElement } from "react";

// Detect UPI IDs like psctbangalore@okaxis
const UPI_REGEX = /([a-zA-Z0-9._-]+@[a-zA-Z]{2,}(?![\w.]))/g;
// Detect phone numbers (Indian style +91, or 10-digit)
const PHONE_REGEX = /((?:\+91[-\s]?)?(?:\d[-\s]?){10})/g;

const SOCIAL_ICONS: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  twitter: "Twitter",
  whatsapp: "WhatsApp",
};

function getSocialLabel(url: string): string | null {
  const lower = url.toLowerCase();
  for (const [key, label] of Object.entries(SOCIAL_ICONS)) {
    if (lower.includes(key)) return label;
  }
  return null;
}

function CopyBadge({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 text-accent border border-accent/30 text-xs font-semibold hover:bg-accent/25 transition-colors cursor-pointer mx-0.5"
    >
      <span className="font-mono">{text}</span>
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
    </button>
  );
}

function isUpiId(value: string): boolean {
  // UPI IDs don't have dots after @ (unlike emails)
  const afterAt = value.split("@")[1];
  return !!afterAt && !afterAt.includes(".");
}

function processString(text: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = [];
  // Combined regex for UPI and phone
  const combined = new RegExp(`${UPI_REGEX.source}|${PHONE_REGEX.source}`, "g");
  let lastIndex = 0;
  let match;

  while ((match = combined.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const value = match[0].trim();
    if (value.includes("@") && isUpiId(value)) {
      parts.push(<CopyBadge key={`${keyPrefix}-${match.index}`} text={value} />);
    } else if (/\d{10}/.test(value.replace(/[-\s]/g, ""))) {
      const cleaned = value.replace(/[-\s]/g, "");
      parts.push(
        <a
          key={`${keyPrefix}-${match.index}`}
          href={`tel:${cleaned}`}
          className="inline-flex items-center gap-1 text-primary font-medium underline underline-offset-2 hover:text-primary/80 transition-colors"
        >
          <Phone className="w-3 h-3" />
          {value}
        </a>
      );
    } else {
      parts.push(value);
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

// Recursively walk children, processing string nodes for UPI/phone
function processChildren(children: ReactNode): ReactNode {
  return Children.map(children, (child, i) => {
    if (typeof child === "string") {
      const processed = processString(child, `s${i}`);
      return processed.length === 1 ? processed[0] : <>{processed}</>;
    }
    if (isValidElement(child) && child.props?.children) {
      return cloneElement(child, {
        ...child.props,
        children: processChildren(child.props.children),
      });
    }
    return child;
  });
}

interface MarkdownMessageProps {
  content: string;
}

const MarkdownMessage = ({ content }: MarkdownMessageProps) => {
  return (
    <div className="markdown-body text-sm leading-relaxed">
      <ReactMarkdown
        children={content}
        components={{
          p: ({ children }) => (
            <p className="mb-2 last:mb-0">{processChildren(children)}</p>
          ),
          strong: ({ children }) => (
            <strong className="font-bold text-foreground">{children}</strong>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-inside mb-2 space-y-1 ml-1">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside mb-2 space-y-1 ml-1">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="leading-relaxed">{processChildren(children)}</li>
          ),
          a: ({ href, children }) => {
            const socialLabel = href ? getSocialLabel(href) : null;
            if (socialLabel) {
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-semibold hover:bg-primary/20 transition-colors no-underline mx-0.5"
                >
                  <ExternalLink className="w-3 h-3" />
                  {socialLabel}
                </a>
              );
            }
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium underline underline-offset-2 hover:text-primary/80 transition-colors"
              >
                {children}
              </a>
            );
          },
          h1: ({ children }) => (
            <h1 className="text-base font-bold mb-2 mt-3 first:mt-0">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-sm font-bold mb-1.5 mt-2.5 first:mt-0">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-sm font-semibold mb-1 mt-2 first:mt-0">{children}</h3>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-3 border-primary/30 pl-3 my-2 italic text-muted-foreground">
              {children}
            </blockquote>
          ),
          code: ({ children }) => (
            <code className="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">
              {children}
            </code>
          ),
          hr: () => <hr className="my-3 border-border" />,
        }}
      />
    </div>
  );
};

export default MarkdownMessage;
