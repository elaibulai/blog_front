"use client";
import { CodeBlock } from "@choice-ui/react";

interface Props{
    type: string,
    content: string,
    name: string
}

export default function test({type,content,name} : Props) {
  const code = content
  return (
    <CodeBlock lineThreshold={20} language={type} filename={name}>
      <CodeBlock.Header />
      <CodeBlock.Content>{code}</CodeBlock.Content>
      <CodeBlock.Footer className="footer" />
    </CodeBlock>
  );
}
