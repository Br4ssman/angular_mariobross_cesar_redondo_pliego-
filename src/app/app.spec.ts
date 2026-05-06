import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app'; // Cambiado de 'App' a 'AppComponent'

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent], // Cambiado aquí también
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
  
  // Ojo: Tu HTML tiene "MarioDex", no "Hello, prueba_ut2"
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.navbar-brand')?.textContent).toContain('MarioDex');
  });
});
