import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnglishOnly } from './english-only';

@Component({
  imports: [EnglishOnly],
  template: `
    <input id="full-name" type="text" appEnglishOnly />
    <input id="email" type="email" appEnglishOnly />
    <input id="username" type="text" appEnglishOnly />
  `,
})
class TestHostComponent {}

function dispatchPaste(input: HTMLInputElement, text: string): Event {
  const event = new Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'clipboardData', {
    value: {
      getData: (type: string) => (type === 'text' || type === 'text/plain' ? text : ''),
    },
  });
  input.dispatchEvent(event);
  return event;
}

describe('EnglishOnly', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let fullNameInput: HTMLInputElement;
  let emailInput: HTMLInputElement;
  let usernameInput: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    fullNameInput = root.querySelector('#full-name') as HTMLInputElement;
    emailInput = root.querySelector('#email') as HTMLInputElement;
    usernameInput = root.querySelector('#username') as HTMLInputElement;
  });

  it('should create an instance', () => {
    const directive = new EnglishOnly();
    expect(directive).toBeTruthy();
  });

  it('allows English letters, digits, spaces, and . , - _ @ on keydown', () => {
    const allowedChars = ['A', 'z', '0', '9', ' ', '.', ',', '-', '_', '@'];
    for (const key of allowedChars) {
      const event = new KeyboardEvent('keydown', { key, cancelable: true });
      fullNameInput.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
    }
  });

  it('blocks Arabic letters and unsupported special characters on keydown', () => {
    const blockedChars = ['ي', 'ع', 'ل', '!', '#', '$', '%', '&', '*'];
    for (const key of blockedChars) {
      const event = new KeyboardEvent('keydown', { key, cancelable: true });
      fullNameInput.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(true);
    }
  });

  it('keeps Ctrl/Cmd + A, C, V, X, Z shortcuts working', () => {
    for (const key of ['a', 'c', 'v', 'x', 'z', 'A', 'V']) {
      const ctrlEvent = new KeyboardEvent('keydown', { key, ctrlKey: true, cancelable: true });
      fullNameInput.dispatchEvent(ctrlEvent);
      expect(ctrlEvent.defaultPrevented).toBe(false);

      const cmdEvent = new KeyboardEvent('keydown', { key, metaKey: true, cancelable: true });
      fullNameInput.dispatchEvent(cmdEvent);
      expect(cmdEvent.defaultPrevented).toBe(false);
    }
  });

  it('sanitizes pasted text on Full name, Email, and Username fields', () => {
    for (const input of [fullNameInput, usernameInput]) {
      const event = dispatchPaste(input, 'Ali 123 يعل');
      expect(event.defaultPrevented).toBe(true);
      expect(input.value).toBe('Ali 123 ');
    }

    // Native <input type="email"> trims leading/trailing whitespace per HTML spec.
    const emailEvent = dispatchPaste(emailInput, 'ali.123_يعل@test-mail.com');
    expect(emailEvent.defaultPrevented).toBe(true);
    expect(emailInput.value).toBe('ali.123_@test-mail.com');
  });

  it('sanitizes unsupported characters on input event (e.g. IME or autofill)', () => {
    fullNameInput.value = 'Ali.123_user-name,@!يعل';
    fullNameInput.dispatchEvent(new Event('input', { bubbles: true }));
    expect(fullNameInput.value).toBe('Ali.123_user-name,@');
  });
});
