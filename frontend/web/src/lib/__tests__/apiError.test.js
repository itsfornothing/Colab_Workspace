import { getApiErrorMessage } from '../apiError';

describe('getApiErrorMessage', () => {
  test('prefers error, then detail, then message', () => {
    expect(
      getApiErrorMessage(
        { response: { data: { error: 'Error field', detail: 'Detail field', message: 'Message field' } } },
        'Fallback',
      ),
    ).toBe('Error field');

    expect(
      getApiErrorMessage(
        { response: { data: { detail: 'Detail field', message: 'Message field' } } },
        'Fallback',
      ),
    ).toBe('Detail field');

    expect(
      getApiErrorMessage({ response: { data: { message: 'Message field' } } }, 'Fallback'),
    ).toBe('Message field');
  });

  test('uses the first field validation error when no top-level message exists', () => {
    expect(
      getApiErrorMessage(
        { response: { data: { email: ['Enter a valid email address.'], role: ['Invalid role.'] } } },
        'Fallback',
      ),
    ).toBe('Enter a valid email address.');
  });

  test('falls back for network, empty, and malformed server responses', () => {
    expect(getApiErrorMessage(new Error('Network Error'), 'Fallback')).toBe('Fallback');
    expect(getApiErrorMessage({ response: { data: { detail: '   ' } } }, 'Fallback')).toBe('Fallback');
    expect(getApiErrorMessage({ response: { data: [] } }, 'Fallback')).toBe('Fallback');
    expect(getApiErrorMessage(null, 'Fallback')).toBe('Fallback');
  });
});
