/**
 * Limits and defaults of the server routes (never imported by the client).
 * Secrets stay in environment variables: ANTHROPIC_API_KEY, RESEND_API_KEY.
 */
export const SERVER = {
  claude: {
    url: 'https://api.anthropic.com/v1/messages',
    version: '2023-06-01',
    /** Override with ROBOT_MODEL. */
    model: 'claude-opus-5-6',
    effort: 'low',
    maxTokens: 1600,
    timeoutMs: 25000,
    fallbackBeta: 'server-side-fallback-2026-07-01',
  },
  mail: {
    url: 'https://api.resend.com/emails',
    /** Resend's shared sender: it can only write to the address of the Resend account. Override with CONTACT_FROM. */
    from: 'Zelli at the museum <onboarding@resend.dev>',
    timeoutMs: 12000,
  },
  maxBodyBytes: 24000,
  /** Per visitor and per server instance: a brake on abuse, not an exact quota. */
  limits: {
    ask: { perVisitor: 12, windowMs: 60_000, perDay: 400 },
    contact: { perVisitor: 4, windowMs: 600_000, perDay: 60 },
  },
};
