import { expect, type Page, type Locator } from '@playwright/test'
import BasePage from './BasePage'

export class LoggedInPage extends BasePage {
    readonly heading: Locator
    readonly message: Locator
    readonly logoutButton: Locator

    constructor(page: Page) {
        super(page)
        this.heading = page.getByRole('heading', {name:'Logged In Successfully'})
        this.message = page.locator('xpath=//*[@id="loop-container"]//strong')
        this.logoutButton = page.locator('text=Log out')
    }

    async verifyLoginSuccess() {
        await expect(this.heading).toBeVisible()
        await expect(this.logoutButton).toBeEnabled()
        await expect(this.message).toHaveText('Congratulations student. You successfully logged in!')
    }
}

// export default LoggedInPage