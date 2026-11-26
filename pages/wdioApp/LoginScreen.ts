import {BaseScreen} from './BaseScreen';

export class LoginScreen extends BaseScreen {
    // locators

    readonly loginButton = this.screen.getByText('Login');
    readonly emailField = this.screen.getByLabel('input-email');
    readonly passwordField = this.screen.getByLabel('input-password');
    readonly loginFormButton = this.screen.getByLabel('button-LOGIN');
    readonly successText = this.screen.getByText('Success');
    readonly logedInText = this.screen.getByText('You are logged in!');
    readonly okButton = this.screen.getByText('OK');
    readonly invalidEmailMessage = this.screen.getByRole('text', { name: 'Please enter a valid email address' });

    // actions

    async login(email: string, password: string) {
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.loginFormButton.tap();
    }

    async tapOkloginSucessfullButton() {
        await this.okButton.tap();
    }

}