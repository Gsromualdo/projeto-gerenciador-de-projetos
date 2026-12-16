import { ResolveFn } from "@angular/router";
import { IProject } from "../models";
import { inject } from "@angular/core";
import { ProjectApi } from "../services/project-api";

export const projectResolver: ResolveFn<IProject> = (route) => {
    //atribuir as informações do projeto
    const projectApi = inject(ProjectApi);

    // pegar o id do projeto
    const projectId = route.paramMap.get('projectId')!;

    console.log('Route:',route);

    return projectApi.getById(projectId);

};
