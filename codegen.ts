import type { CodegenConfig } from '@graphql-codegen/cli'
const backendUrl = process.env.BACKEND_URL || 'http://localhost:1337';

const config: CodegenConfig = {
    schema: `${backendUrl}/graphql/`,
    documents: ['src/api/**/*.graphql'],
    ignoreNoDocuments: true,
    generates: {
        './src/types/gpl/': {
            preset: 'client',
            plugins: ['typescript'],
            config: {
                // flattenGeneratedTypes: false,
                // documentMode: 'string'
                //   inlineFragmentTypes: 'combine', 
            }
        }
    }
}

export default config