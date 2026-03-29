import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class HttpErrorService {
  #snackbar = inject(MatSnackBar);

  handleError(error: HttpErrorResponse) {
    this.#snackbar.open(error.message, 'Закрыть', { duration: 5000 });
  }
}
