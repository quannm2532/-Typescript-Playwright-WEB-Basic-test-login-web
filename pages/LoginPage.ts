import { expect, type Page, type Locator } from '@playwright/test'
import BasePage from './BasePage'

export class LoginPage extends BasePage {
    readonly usernameInput: Locator
    readonly passwordInput: Locator
    readonly submitButton: Locator

    constructor(page: Page) {
        super(page)
        this.usernameInput = page.getByRole('textbox', {name: 'username'})
        this.passwordInput = page.getByRole('textbox', {name: 'password'})
        this.submitButton = page.getByRole('button', {name: 'submit'})
    }

    async Login(username: string, password: string){
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.submitButton.click()
    }

    async checkErrorMessage(expectedMessage: string) {
        const errorMessageLocator = this.page.locator('#error.show')
        await expect(errorMessageLocator).toBeVisible()
        await expect(errorMessageLocator).toHaveText(expectedMessage)
    }
}

// export default LoginPage