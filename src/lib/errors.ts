export function formatError(message: string, code = 'INTERNAL_ERROR') {
  return { success: false, error: { message, code } };
}