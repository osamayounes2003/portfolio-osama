import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.includes('api.github.com') && environment.githubToken) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${environment.githubToken}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });
    return next(cloned);
  }
  return next(req);
};
