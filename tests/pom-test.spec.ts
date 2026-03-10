import {LoginPage, LoggedInPage} from '../pages'
import { test } from '@playwright/test'

test.describe('POM Test', () => {
    const URL = 'https://practicetestautomation.com/practice-test-login/'
    let loginPage: LoginPage
    let loggedInPage: LoggedInPage
    
    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page)
        await loginPage.navigateTo(URL)
    })

    test.afterEach(async ({page}) => {
        await page.close()
    })

    test('Test case 1: Positive LogIn test', async ({page}) => {
        await loginPage.Login('student', 'Password123')
        const expectedURL = 'https://practicetestautomation.com/logged-in-successfully/'
        loggedInPage = new LoggedInPage(page)
        await loggedInPage.verifyLoginSuccess()
    })

    test('Test case 2: Negative username test', async ({page}) => {
        await loginPage.Login('abc', 'Password123')
        await loginPage.checkErrorMessage('Your username is invalid!')
    })

    test('Test case 3: Negative password test', async ({page}) => {
        await loginPage.Login('student', '123')
        await loginPage.checkErrorMessage('Your password is invalid!')
    })
})