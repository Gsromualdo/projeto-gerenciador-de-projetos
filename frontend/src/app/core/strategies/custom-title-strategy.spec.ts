import { TestBed } from '@angular/core/testing';
import { CustomTitleStrategy } from './custom-title-strategy';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot } from '@angular/router';

describe('custom title Strategy', () => {
  let strategy: CustomTitleStrategy;
  let titleServiceMock: any;
  beforeEach(() => {
    titleServiceMock = {
      setTitle: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [CustomTitleStrategy, { provide: Title, useValue: titleServiceMock }],
    });
    strategy = TestBed.inject(CustomTitleStrategy);
  });

  it('Deve Definir o titulo concatenado com o nome do app quando a rota possuir um título', () => {
    vi.spyOn(strategy, 'buildTitle').mockReturnValue('Dashboard');

    strategy.updateTitle({} as RouterStateSnapshot);

    expect(titleServiceMock.setTitle).toHaveBeenCalledWith('Dashboard | Gestão de Projetos');
  });

  it('Deve Definir apenas o nome do app caso a rota não possua título', () => {
    vi.spyOn(strategy, 'buildTitle').mockReturnValue(undefined);
    strategy.updateTitle({} as RouterStateSnapshot);

    expect(titleServiceMock.setTitle).toHaveBeenCalledWith('Gestão de Projetos');
  });
});
