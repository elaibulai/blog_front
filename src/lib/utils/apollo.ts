// lib/apollo-client.ts
import { HttpLink } from "@apollo/client";
import { getLocale } from "next-intl/server";

import {
  registerApolloClient,
  ApolloClient,
  InMemoryCache,
} from "@apollo/client-integration-nextjs";
import type { TypedDocumentNode} from "@graphql-typed-document-node/core";
import type { OperationVariables } from "@apollo/client";
const backendUrl = process.env.BACKEND_URL || 'http://localhost:1337';
 
export const { getClient, query, PreloadQuery } = registerApolloClient(() => {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      uri: `${backendUrl}/graphql`,
    }),
  });
});
