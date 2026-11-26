import {BaseScreen} from './BaseScreen';

export class HomeScreen extends BaseScreen {
    // locators
    
    readonly homeLink = this.screen.getByText('Home');
    readonly loginLink = this.screen.getByRole('text', { name: 'Login' });
    readonly formsLink = this.screen.getByRole('text', { name: 'Forms' });
    readonly swipeLink = this.screen.getByText('Swipe');
    readonly dragLink = this.screen.getByText('Drag');
    readonly menuLink = this.screen.getByText('Menu');

    //actions

    async tapOnHomeLink() {
        await this.homeLink.tap();
    }

    async tapOnLoginLink() {
        await this.loginLink.tap();
    }

    async tapOnFormsLink() {
        await this.formsLink.tap();
    }

    async tapOnSwipeLink() {
        await this.swipeLink.tap();
    }

    async tapOnDragLink() {
        await this.dragLink.tap();
    }

    async tapOnMenuLink() {
        await this.menuLink.tap();
    }
}