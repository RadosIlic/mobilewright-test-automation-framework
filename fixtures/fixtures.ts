import { test as base } from '@mobilewright/test';
import {HomeScreen} from '../pages/wdioApp/HomeScreen';
import {LoginScreen} from '../pages/wdioApp/LoginScreen';

type MyFixtures = {
    homeScreen: HomeScreen;
    loginScreen: LoginScreen;
}
export const test = base.extend<MyFixtures>({
    homeScreen: async ({screen, device}, use) => {
        const homeScreen = new HomeScreen(screen, device);
        await use(homeScreen);
    },
    loginScreen: async ({screen, device}, use) => {
        const loginScreen = new LoginScreen(screen, device);
        await use(loginScreen);
    }
})