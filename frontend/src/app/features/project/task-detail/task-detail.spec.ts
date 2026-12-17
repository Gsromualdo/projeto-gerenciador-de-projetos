import { of } from 'rxjs';
import { ITask } from '../../../core/models';
import { TestBed } from '@angular/core/testing';
import { TaskApi } from '../../../core/services/task-api';
import { provideRouter, Router } from '@angular/router';
import { TaskDetail } from './task-detail';
import { RouterTestingHarness } from '@angular/router/testing';

describe('Task Detail Component', () => {
  const mockTaskOriginal: ITask = {
    id: 't-123',
    title: 'Arrumar CSS',
    description: 'A tela tá feia',
    status: 'todo',
    projectId: 'p-1',
    assigneeId: 'u-1',
  };

  const mockTaskEdited = { ...mockTaskOriginal, title: 'Título Modificado' };

  let taskApiMock = {
    update: vi.fn().mockReturnValue(of(mockTaskEdited)),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: TaskApi, useValue: taskApiMock },
        provideRouter([
          {
            path: 'project/task',
            component: TaskDetail,
            data: {
              task: mockTaskOriginal,
            },
          },
        ]),
      ],
    });
  });

  it('Deve extrair a task da URL, permitir a digitação e salvar a tarefa chamando a API', async () => {
    const hearness = await RouterTestingHarness.create();
    const component = await hearness.navigateByUrl('/project/task', TaskDetail);
    await hearness.fixture.whenStable();

    const html = hearness.routeNativeElement!;

    const titleInput = html.querySelector('[data-testid="task-title-input"]') as HTMLInputElement;
    expect(titleInput.value).toBe('Arrumar CSS');

    titleInput.value = 'Título Modificado';
    //simulando a ação de um input
    titleInput.dispatchEvent(new Event('input'));

    hearness.detectChanges();
    expect(component.isDirty()).toBe(true);

    const saveBtn = html.querySelector('[data-testid="save-task-btn"]') as HTMLButtonElement;
    expect(saveBtn.disabled).toBe(false);

    saveBtn.click();

    expect(taskApiMock.update).toHaveBeenCalledWith(
      't-123',
      expect.objectContaining({
        title: 'Título Modificado',
      }),
    );
  });

  it('deve fechar o modal corretamente navegando o Router', async () => {
    const hearness = await RouterTestingHarness.create();
    const component = await hearness.navigateByUrl('/project/task', TaskDetail);
    await hearness.fixture.whenStable();
    const html = hearness.routeNativeElement!;

    const router = TestBed.inject(Router);
    const navigateSpy =vi.spyOn(router, 'navigate');

    const closeBtn = html.querySelector('[data-testid="close-modal-btn"]') as HTMLButtonElement;
    closeBtn.click();

    expect(navigateSpy).toHaveBeenCalledWith(
        [{outlets: {detail: null}}],
        expect.anything(),
    );
  });
});
