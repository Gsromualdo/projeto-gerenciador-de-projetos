import { provideRouter, RouterLink } from '@angular/router';
import { NotFound } from './not-found';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

describe('NotFound Component', () => {
  let component: NotFound; // conseguir acessar os métodos
  let fixture: ComponentFixture<NotFound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFound],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(NotFound); // vai envelopar o template com a classe do componente e sua instância  e consegue capturar o html
    component = fixture.componentInstance; // acessar o typescript

    fixture.detectChanges();
  });
  it('Deve criar um componente com sucesso', () => {
    expect(component).toBeTruthy();
  });

  it('Deve Exibir o titulo de página não encontrada',() => {
    const html: HTMLElement = fixture.nativeElement;
    const tituloH1 = html.querySelector('h1');

    expect(tituloH1?.textContent).toBe('Página não encontrada');
  });

  it('Deve ter um link de redirecionamento para página inicial (/)', () => {
    const html: HTMLElement = fixture.nativeElement;
    const link = html.querySelector('a');

    expect(link?.getAttribute('href')).toBe('/')
  });
  it('Deve exibir a descrição as páginas de forma resiliente (usando data-tested)',()=> {
    const html: HTMLElement = fixture.nativeElement;

    const description = html.querySelector('[data-testid="page-description"]');

    expect(description).toBeTruthy();
    expect(description?.textContent).toContain('não existe ou foi movida');
  });

  it('Deve encontrar o link usando o debugElement',() => {
    const debugDOM = fixture.debugElement;
    const linkDebug = debugDOM.query(By.directive(RouterLink));

    expect(linkDebug).toBeTruthy();

    const htmlA: HTMLAnchorElement = linkDebug.nativeElement;
    expect(htmlA.getAttribute('href')).toBe('/');
  });
});
