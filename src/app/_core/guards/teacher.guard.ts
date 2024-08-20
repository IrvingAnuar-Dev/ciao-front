import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LocalStorageService } from '@services';

export const teacherGuard: CanActivateFn = (): boolean => {
    const sessionStorage: LocalStorageService = inject(LocalStorageService);
    const router: Router = inject(Router);

    if (sessionStorage.isTeacher) {
        return true;
    }

    router.navigate([ '/layout' ]);

    return false;
};

