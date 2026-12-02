import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contact } from './contact';

function dispatchPaste(input: HTMLInputElement, text: string): void {
  const event = new Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'clipboardData', {
    value: {
      getData: () => text,
    },
  });
  input.dispatchEvent(event);
}

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('applies EnglishOnly directive to Full name, Email, and Username fields', () => {
    const root = fixture.nativeElement as HTMLElement;
    const fullName = root.querySelector('#name') as HTMLInputElement;
    const email = root.querySelector('#email') as HTMLInputElement;
    const username = root.querySelector('#username') as HTMLInputElement;

    expect(fullName).toBeTruthy();
    expect(email).toBeTruthy();
    expect(username).toBeTruthy();

    dispatchPaste(fullName, 'Ali 123 يعل');
    expect(fullName.value).toBe('Ali 123 ');

    dispatchPaste(username, 'Ali 123 يعل');
    expect(username.value).toBe('Ali 123 ');

    dispatchPaste(email, 'ali_123-يعل@test.com');
    expect(email.value).toBe('ali_123-@test.com');
  });
});
