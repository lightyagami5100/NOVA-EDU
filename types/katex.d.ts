declare module 'katex' {
  export interface KatexOptions {
    displayMode?: boolean;
    output?: 'html' | 'mathml' | 'htmlAndMathml';
    leqno?: boolean;
    fleqn?: boolean;
    throwOnError?: boolean;
    errorColor?: string;
    macros?: Record<string, string>;
    minRuleThickness?: number;
    colorIsTextColor?: boolean;
    maxSize?: number;
    maxExpand?: number;
    strict?: boolean | string | ((errorCode: string, errorMsg: string, token: unknown) => boolean | string | void);
    trust?: boolean;
    globalGroup?: boolean;
  }
  export function renderToString(tex: string, options?: KatexOptions): string;
  const katex: {
    renderToString: typeof renderToString;
  };
  export default katex;
}

