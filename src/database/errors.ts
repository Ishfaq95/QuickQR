import { fromDatabaseError } from '@/errors';

type DatabaseErrorContext = 'init' | 'load' | 'save' | 'delete';

export function toDatabaseErrorMessage(
  error: unknown,
  context: DatabaseErrorContext = 'load',
): string {
  return fromDatabaseError(context, error).message;
}
