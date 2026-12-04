import { isGoogleAppsScriptEndpoint } from './contactSubmission';

export interface CommentFormInput {
  name: string;
  comment: string;
}

export interface CommentSubmissionPayload {
  type: 'comment';
  name: string;
  comment: string;
  timestamp: string;
}

export type CommentValidationResult =
  | { valid: true; data: CommentFormInput }
  | { valid: false; error: string };

export interface CommentSubmissionResult {
  status: 'success' | 'error';
  delivery: 'validation' | 'unconfigured' | 'endpoint' | 'network-error';
  text: string;
}

export function validateCommentInput(
  input: CommentFormInput
): CommentValidationResult {
  const name = input.name.trim();
  const comment = input.comment.trim();

  if (!name || !comment) {
    return {
      valid: false,
      error: 'Please enter both your name and a comment before posting.',
    };
  }

  return {
    valid: true,
    data: { name, comment },
  };
}

export function buildCommentPayload(
  data: CommentFormInput,
  timestamp: string = new Date().toISOString()
): CommentSubmissionPayload {
  return {
    type: 'comment',
    name: data.name,
    comment: data.comment,
    timestamp,
  };
}

export interface SubmitCommentOptions {
  input: CommentFormInput;
  endpoint?: string;
  timestamp?: string;
  fetchImpl?: typeof fetch;
}

export async function submitComment({
  input,
  endpoint = '',
  timestamp = new Date().toISOString(),
  fetchImpl = typeof fetch !== 'undefined' ? fetch : undefined,
}: SubmitCommentOptions): Promise<CommentSubmissionResult> {
  const validation = validateCommentInput(input);
  if (!validation.valid) {
    return {
      status: 'error',
      delivery: 'validation',
      text: validation.error,
    };
  }

  const trimmedEndpoint = endpoint.trim();
  if (!trimmedEndpoint) {
    return {
      status: 'error',
      delivery: 'unconfigured',
      text: 'Comment submissions are currently unavailable because the comments endpoint is not configured.',
    };
  }

  if (!fetchImpl) {
    return {
      status: 'error',
      delivery: 'network-error',
      text: 'Unable to submit your comment right now. Please try again later.',
    };
  }

  const payload = buildCommentPayload(validation.data, timestamp);

  try {
    const useAppsScriptMode = isGoogleAppsScriptEndpoint(trimmedEndpoint);
    const requestInit: RequestInit = {
      method: 'POST',
      ...(useAppsScriptMode ? { mode: 'no-cors' as RequestMode } : {}),
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    };

    const response = await fetchImpl(trimmedEndpoint, requestInit);

    const isAcceptedOpaque = useAppsScriptMode && response.type === 'opaque';
    if (!response.ok && !isAcceptedOpaque) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return {
      status: 'success',
      delivery: 'endpoint',
      text: 'Submitted for review—thanks for sharing!',
    };
  } catch {
    return {
      status: 'error',
      delivery: 'network-error',
      text: 'Could not reach the comments service right now. Please check your connection and try again.',
    };
  }
}
