import { HttpInterceptorFn } from '@angular/common/http';
import { HttpResponse } from '@angular/common/http';
import { of, tap } from 'rxjs';
import { environment } from '@environments/environment';

const cache = new Map<string, HttpResponse<unknown>>();

export const cachingInterceptor: HttpInterceptorFn = (req, next) => {
  const isPokeApi = req.method === 'GET' && req.url.startsWith(environment.pokeApi);

  if (!isPokeApi) {
    return next(req);
  }

  const cached = cache.get(req.urlWithParams);
  if (cached) {
    return of(cached.clone());
  }

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        cache.set(req.urlWithParams, event.clone());
      }
    })
  );
};
