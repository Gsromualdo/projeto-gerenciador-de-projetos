import { TestBed } from '@angular/core/testing';
import {CustomPreloadingStrategy} from './custom-preloading-strategy'
import { Route } from '@angular/router';
import { EMPTY, of } from 'rxjs';
describe('Custom preload Strategy',()=>{
    let strategy: CustomPreloadingStrategy;

    beforeEach(()=>{
        TestBed.configureTestingModule({
            providers: [CustomPreloadingStrategy],
        });

        strategy = TestBed.inject(CustomPreloadingStrategy);
    });

    it('Deve Executar a função load() se a rota tiver data.preload = true',()=>{
        const routeMock: Route = {data: {preload: true}};

        const loadSpy = vi.fn().mockReturnValue(of('Módulo Carregado'));

        strategy.preload(routeMock, loadSpy);

        expect(loadSpy).toHaveBeenCalled();
    });
    it('Deve Retornar empty(Cancelar carregamento) se a rota não tiver preload = true',()=>{
        const routeMock: Route = {data: {}};
        const loadFnSpy = vi.fn();

        const result = strategy.preload(routeMock, loadFnSpy);

        expect(loadFnSpy).not.toHaveBeenCalled();
        expect(result).toBe(EMPTY);
    });
});