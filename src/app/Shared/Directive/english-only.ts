import { Directive, HostListener } from '@angular/core';

const ALLOWED_CHAR_REGEX = /^[a-zA-Z0-9 .,_@-]$/;
const ALLOWED_CHARS_GLOBAL_REGEX = /[a-zA-Z0-9 .,_@-]/g;
const DISALLOWED_CHARS_REGEX = /[^a-zA-Z0-9 .,_@-]/g;

const ALLOWED_CONTROL_KEYS = new Set([
  'Backspace',
  'Tab',
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Delete',
  'Home',
  'End',
  'Enter',
  'Escape',
  'Shift',
  'Control',
  'Alt',
  'Meta',
  'CapsLock',
]);

const ALLOWED_SHORTCUT_KEYS = new Set(['a', 'c', 'v', 'x', 'z']);

type TextFieldElement = HTMLInputElement | HTMLTextAreaElement;

/**
 * Restricts text fields to English letters, digits, spaces, and `. , - _ @`.
 * Preserves common editing shortcuts and sanitizes pasted or IME/autofill text.
 */
@Directive({
  selector: '[appEnglishOnly]',
})
export class EnglishOnly {
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && ALLOWED_SHORTCUT_KEYS.has(event.key.toLowerCase())) {
      return;
    }

    if (ALLOWED_CONTROL_KEYS.has(event.key) || ALLOWED_CHAR_REGEX.test(event.key)) {
      return;
    }

    event.preventDefault();
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    const target = event.target;
    if (!this.isTextField(target)) {
      return;
    }

    const pastedText = event.clipboardData?.getData('text') ?? '';
    const cleanedText = pastedText.replace(DISALLOWED_CHARS_REGEX, '');

    event.preventDefault();

    const range = this.getSelectionRange(target);
    if (range) {
      target.value = target.value.slice(0, range.start) + cleanedText + target.value.slice(range.end);
      this.setCaretPosition(target, range.start + cleanedText.length);
    } else {
      target.value = target.value + cleanedText;
    }

    target.dispatchEvent(new Event('input', { bubbles: true }));
  }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const target = event.target;
    if (!this.isTextField(target)) {
      return;
    }

    const sanitized = target.value.replace(DISALLOWED_CHARS_REGEX, '');
    if (sanitized === target.value) {
      return;
    }

    const range = this.getSelectionRange(target);
    const cursor = range ? range.start : null;
    const removedBeforeCursor =
      cursor !== null
        ? target.value.slice(0, cursor).replace(ALLOWED_CHARS_GLOBAL_REGEX, '').length
        : 0;

    target.value = sanitized;

    if (cursor !== null) {
      this.setCaretPosition(target, Math.max(0, cursor - removedBeforeCursor));
    }

    target.dispatchEvent(new Event('input', { bubbles: true }));
  }

  private isTextField(target: EventTarget | null): target is TextFieldElement {
    return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
  }

  private getSelectionRange(target: TextFieldElement): { start: number; end: number } | null {
    try {
      const start = target.selectionStart;
      const end = target.selectionEnd;
      if (start === null || end === null) {
        return null;
      }
      return { start, end };
    } catch {
      // Input types like "email" throw InvalidStateError when accessing selectionStart/End.
      return null;
    }
  }

  private setCaretPosition(target: TextFieldElement, position: number): void {
    try {
      target.setSelectionRange(position, position);
    } catch {
      // Input types like "email" do not support setSelectionRange in browsers.
    }
  }
}
