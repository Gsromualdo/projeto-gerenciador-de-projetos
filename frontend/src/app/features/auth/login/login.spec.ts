import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { of, throwError } from 'rxjs';
import { AuthManager } from '../../../core/services/auth-manager';
import { Router } from '@angular/router';
import { By } from '@angular/platform-browser';
describe('LoginComponent', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  const authManagerMock = {
    //espiar a função de login sempre que a função de login for chamada
    login: vi.fn().mockReturnValue(of({ token: '123', user: { nome: 'Teste' } })),
    logout: vi.fn(),
    isAuthenticated: vi.fn().mockReturnValue(false),
  };

  const routerMock = {
    navigate: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks(); // zerando os mocks para a contagem de clicks
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        { provide: AuthManager, useValue: authManagerMock },
        { provide: Router, useValue: routerMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('Deve criar um componente com sucesso', () => {
    expect(component).toBeTruthy();
  });

  it('Deve navegar para /dashboard quando o login for um sucesso',() => {
    const email = 'felipe@exemplo.com'
    
    component.email = email;

    component.login();
    // testando a autenticação e vendo se a navegação é chamada
    expect(authManagerMock.login).toHaveBeenCalledWith(email);
    expect(authManagerMock.login).toHaveBeenCalledTimes(1);

    expect(routerMock.navigate).toHaveBeenCalledWith(['/dashboard'])
  });

  it('Deve exibir a mensagem de erro e parar o loading quando o login falhar',() => {
    authManagerMock.login.mockReturnValueOnce(throwError(() => new Error('Não autorizado')));

    const email = 'felipe@exemplo.com';

    component.email = email;

    component.login()
    
    expect(authManagerMock.login).toHaveBeenCalledWith(email);
    expect(authManagerMock.login).toHaveBeenCalledTimes(1);

    expect(routerMock.navigate).not.toHaveBeenCalled();
    expect(component.error).toBe('Email inválido. Tente felipe@example.com ou ana@example.com');
    expect(component.isLoading).toBe(false);
    
  });

  it('Deve atualizar o email via ngModel quando o usuário digitar no input',async ()=> {
    const inputEL: HTMLInputElement = fixture.nativeElement.querySelector('[data-testid="email-input"]');

    const email = 'aluno@Teste.com';

    inputEL.value = email;
    // espera o valor do input
    inputEL.dispatchEvent(new Event('input'));

    fixture.detectChanges();

    await fixture.whenStable();

    expect(component.email).toBe(email);
  });

  it('Deve adcionar o login ao submeter o formulário (ngSubmit)', async () =>{
    const inputEL: HTMLInputElement = fixture.nativeElement.querySelector('[data-testid="email-input"]');

    const email = 'aluno@teste.com';
    inputEL.value = email; 
    inputEL.dispatchEvent(new Event('input')); 
    fixture.detectChanges();
    await fixture.whenStable();// esperando o input ficar estável

    const formDebug = fixture.debugElement.query(By.css('[data-testid="login-form"]'));

    formDebug.triggerEventHandler('submit',null);

    expect(authManagerMock.login).toHaveBeenCalledWith(email);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/dashboard']);

  });

  it('Deve Renderizar a mensagem de erro no HTML quando a variável error estiver preenchida',()=>{
    const errorMessage = 'Crendenciais inválidas. Tente Novamente'
    component.error =errorMessage ;

    fixture.detectChanges();

    const errorEl: HTMLElement = fixture.nativeElement.querySelector('[data-testid="error-message"]');

    expect(errorEl).toBeTruthy();

    expect(errorEl.textContent).toContain(errorMessage);
  });

  it('Deve desabilitar o botão e alterar o texto enquanto estiver carregando (isLoading)',()=> {
    component.isLoading = true;

    fixture.detectChanges();

    const buttonEl: HTMLButtonElement = fixture.nativeElement.querySelector('[data-testid="submit-button"]');

    expect(buttonEl.disabled).toBe(true);
    expect(buttonEl.textContent).toContain('Autenticando');
  });
});
