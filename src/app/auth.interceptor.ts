import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
// import { TodoService } from './services/todo.service';
import { tap } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {


  // console.log(url.req);

  // const todoService = inject(TodoService)

  const token = localStorage.getItem("token");

  const router = inject(Router);

  const authRequest = req.clone({
    headers: req.headers.set("Authorization", `Bearer ${token}`)
  })
  return next(authRequest).pipe(tap(event =>{
    console.log(event);
    if(event.type === HttpEventType.Response){
      if(event.status == 500){
        router.navigate(["login"])
      }
    }
}))
};
