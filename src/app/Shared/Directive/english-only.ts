import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appEnglishOnly]',
})
export class EnglishOnly {
  // السماح بالحروف الإنجليزية، الأرقام، المسافة، والرموز: . , - _ @
  private readonly allowedCharRegex = /^[a-zA-Z0-9 .,_\-@]$/;

  // تعبير نمطي لحذف أي رمز غير مسموح به عند اللصق أو الإدخال
  private readonly disallowedCharsGlobalRegex = /[^a-zA-Z0-9 .,_\-@]/g;

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    // 1. السماح باختصارات لوحة المفاتيح (Ctrl/Cmd + A, C, V, X, Z)
    if (event.ctrlKey || event.metaKey) {
      return;
    }

    // 2. السماح بمفاتيح التنقل والحذف الأساسية
    const allowedControlKeys = [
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
    ];

    if (allowedControlKeys.includes(event.key)) {
      return;
    }

    // 3. منع أي حرف أو رمز لا يطابق القائمة المسموحة
    if (!this.allowedCharRegex.test(event.key)) {
      event.preventDefault();
    }
  }

  // معالجة اللصق (Paste): حذف الأحرف غير المدعومة والإبقاء على المسموحة فقط
  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();

    const pastedText = event.clipboardData?.getData('text') ?? '';
    const sanitizedText = pastedText.replace(this.disallowedCharsGlobalRegex, '');

    const input = event.target as HTMLInputElement;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;

    // إدراج النص المنظف في موضع المؤشر وتحديث القيمة
    input.setRangeText(sanitizedText, start, end, 'end');

    // إطلاق حدث input يدوياً حتى يتحدث [(ngModel)] أو Reactive Forms في Angular
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // طبقة حماية إضافية لحدث input (مثلاً عند السحب والإفلات أو الإكمال التلقائي)
  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(this.disallowedCharsGlobalRegex, '');

    if (input.value !== cleaned) {
      const cursorPosition = input.selectionStart ?? cleaned.length;
      input.value = cleaned;
      input.setSelectionRange(cursorPosition, cursorPosition);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
}
