import { createSandBaseAuth } from './src/auth.ts';
import type { PluginInput } from './src/config.ts';

export interface MagpiePluginInput extends PluginInput {
  magpie?: {
    options?: Record<string, unknown>;
    account?: (provider: string) => string;
    env?: Record<string, string | undefined>;
  };
  [key: string]: unknown;
}

// magpie 只调用 config / auth / provider.models / chat.headers，只返回这些。
export const SandBasePlugin = async (input?: MagpiePluginInput) => {
  const auth = createSandBaseAuth({ input: input ?? Object.create(null) });
  return auth.hooks;
};
