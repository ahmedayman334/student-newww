import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { catchError, map, of } from 'rxjs';

/**
 * Protects guest-only routes (login, register).
 * If the user is already authenticated they are redirected to /dashboard.
 */
export const guestGuard: CanActivateFn = () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    return authService.me().pipe(
        map((res) => {
            // Already logged in – redirect based on role
            const target = res?.student?.role === 'student' ? '/student/dashboard' : '/dashboard';
            return router.createUrlTree([target]);
        }),
        catchError(() => of(true)), // Not logged in – allow access to the login/register page
    );
};
