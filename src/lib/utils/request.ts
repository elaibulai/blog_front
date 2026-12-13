// lib/apollo/request.ts
import { query as apolloQuery } from "./apollo";
import { getLocale } from "next-intl/server";
import type { TypedDocumentNode } from "@graphql-typed-document-node/core";

export default async function requestApi<TResult, TVars extends Record<string, any> = Record<string,any> >(
  
  options: {
    query: TypedDocumentNode<TResult, TVars>;
    variables?: TVars;
    context?: any;
  }
): Promise<{ data: TResult; error?: any }> {  // ✅ 改成 error，单数
  const locale = await getLocale();


  const result = await apolloQuery({
    query: options.query,
    variables: {
      locale,
      ...(options.variables ?? {} as TVars)
    },
    context: options.context
  });

  return {
    data: result.data as TResult,
    error: result.error  // ✅ 改成 error
  };
}