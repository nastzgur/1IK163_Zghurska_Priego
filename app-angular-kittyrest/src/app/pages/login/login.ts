
import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  passwordMessage = '';
  passwordValid = false;

  checkPassword(password: string): void {

    const hasMinimumLength = password.length >= 8;

    const uppercaseLetters = password.match(/[A-Z]/g) || [];
    const hasTwoUppercase = uppercaseLetters.length >= 2;

    const hasNumber = /[0-9]/.test(password);

    const hasSpecialCharacter = /[^A-Za-z0-9]/.test(password);

    this.passwordValid =
      hasMinimumLength &&
      hasTwoUppercase &&
      hasNumber &&
      hasSpecialCharacter;

    if (this.passwordValid) {

      this.passwordMessage = 'Your password is valid!';

    } else {

      this.passwordMessage =
        'Your password does not meet all the requirements.';

    }

  }

}
