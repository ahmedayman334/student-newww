import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { catchError, map, of } from 'rxjs';

/**
 * Protects routes that require a logged-in user.
 * If the /me/ call succeeds the user is authenticated and access is granted.
 * If it fails (401 / network error) the user is redirected to /login.
 */
export const authGuard: CanActivateFn = () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    return authService.me().pipe(
        map(() => true),
        catchError(() => of(router.createUrlTree(['/login']))),
    );
};
