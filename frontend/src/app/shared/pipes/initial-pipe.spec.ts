import { InitialsPipe } from './initials-pipe';
describe('Initial Pipes', () => {
  let pipe: InitialsPipe;

  beforeEach(() => {
    pipe = new InitialsPipe();
  });

  it('Deve Retornar vazio se o valor for nulo ou indefinido', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
    expect(pipe.transform('')).toBe('');
  });

  it('Deve Retornar a primeira letra maiúscula se houver apenas um nome', () => {
    expect(pipe.transform('joão')).toBe('J');
  });

  it('Deve Retornar as duas primeiras iniciais maiúsculas em nomes compostos', () => {
    expect(pipe.transform('joão Silva')).toBe('JS');
  });

  it('Deve ignorar espaços extras e ainda funcionar', () => {
    expect(pipe.transform('joão   Silva')).toBe('J');
  });
});
