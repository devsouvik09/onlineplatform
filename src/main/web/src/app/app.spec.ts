import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the landing page and featured courses', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('level up.');
    expect(compiled.querySelectorAll('app-course-card')).toHaveLength(4);
  });

  it('should render login and signup routes', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/login');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain('Log in');

    const loginPage = fixture.nativeElement as HTMLElement;
    const loginEmail = loginPage.querySelector<HTMLInputElement>('input[type="email"]')!;
    const loginPassword = loginPage.querySelector<HTMLInputElement>('input[type="password"]')!;
    loginEmail.value = 'learner@example.com';
    loginEmail.dispatchEvent(new Event('input', { bubbles: true }));
    loginPassword.value = 'password123';
    loginPassword.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.nativeElement.querySelector('form')!.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role="status"]')?.textContent)
      .toContain('not connected yet');

    await router.navigateByUrl('/signup');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain('Start learning');
  });

  it('should filter courses by search and category', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const search = compiled.querySelector<HTMLInputElement>('#course-search')!;
    search.value = 'photography';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    search.closest('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(compiled.querySelectorAll('app-course-card')).toHaveLength(1);

    const designCategory = Array.from(compiled.querySelectorAll<HTMLButtonElement>('button.category-chip'))
      .find((button) => button.textContent?.trim() === 'Design')!;
    designCategory.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('app-course-card')).toHaveLength(0);
    expect(compiled.querySelector('[role="status"]')?.textContent).toContain('No courses');
  });
});
