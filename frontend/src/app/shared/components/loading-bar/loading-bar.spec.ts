import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoadingBar } from './loading-bar';
import { Component } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';

@Component({ template: '' })
class ComponenteDestinoFalso {}

describe('LoadingBar Component', () => {
  let component: LoadingBar;
  let fixture: ComponentFixture<LoadingBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadingBar],
      providers: [provideRouter([{ path: 'rota-sucesso', component: ComponenteDestinoFalso }])],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadingBar);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('Deve criar um componente com sucesso', () => {
    expect(component).toBeTruthy();
  });

  it('Deve Renderizar a barra de carregamento inicialmente (Signal = true)', () => {
    const html: HTMLElement = fixture.nativeElement;

    const barra = html.querySelector('[data-testId = "loading-container"]');

    expect(barra).toBeTruthy();
  });

  it('Deve Remover a barra da tela quando o signal isLoading for false', () => {
    component.isLoading.set(false);

    fixture.detectChanges();

    const html: HTMLElement = fixture.nativeElement;
    const barra = html.querySelector('[data-testId = "loading-container"]');

    expect(barra).toBeNull();
  });

  it('deve exibir a barra ao iniciar a navegação e esconder 300ms após o sucesso (NavigationEnd)', async () => {
    vi.useFakeTimers();

    const router = TestBed.inject(Router);

    component.isLoading.set(false);
    fixture.detectChanges();

    const promessaNavegacao = router.navigate(['/rota-sucesso']);

    fixture.detectChanges();

    let barra = fixture.nativeElement.querySelector('[data-testId = "loading-container"]');

    expect(barra).toBeTruthy();

    await promessaNavegacao;

    vitest.advanceTimersByTime(300);
    fixture.detectChanges();

    barra = fixture.nativeElement.querySelector('[data-testId = "loading-container"]');
    expect(barra).toBeNull();

    vi.useRealTimers();
  });

  it('Deve exibir a barra e esconder 300ms após um erro de rota não encontrada (NavigationError)', async () => {
    vi.useFakeTimers();

    const router = TestBed.inject(Router);

    component.isLoading.set(false);
    fixture.detectChanges();

    const promessaErro = router.navigate(['/rota-inexistente']).catch(() => {});

    fixture.detectChanges();

    let barra = fixture.nativeElement.querySelector('[data-testId = "loading-container"]');
    expect(barra).toBeTruthy();

    await promessaErro;

    vi.advanceTimersByTime(300);
    fixture.detectChanges();

    barra = fixture.nativeElement.querySelector('[data-testId = "loading-container"]');

    expect(barra).toBeNull();

    vi.useRealTimers();
  });
});
