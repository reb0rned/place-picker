import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { HttpEventType, HttpHandlerFn, HttpRequest, provideHttpClient, withInterceptors } from '@angular/common/http';
import { tap } from 'rxjs';

const token = 'some_token'
function interceptorFn(request: HttpRequest<unknown>, next: HttpHandlerFn) {
  const req = request.clone({
    headers: request.headers.set('Authorization', `Bearer ${token}`)
  });
  return next(request)
  .pipe(
    tap({
      next: event => {
        if (event.type === HttpEventType.Response) {
          console.log('Incoming response...')
          console.log(event.status)
        }
      }
    })
  )
}

bootstrapApplication(AppComponent, {
  providers: [provideHttpClient(
    withInterceptors([interceptorFn])
  )]
}).catch((err) => console.error(err));
