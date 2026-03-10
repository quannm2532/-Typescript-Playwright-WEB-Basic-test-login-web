import {test, expect} from '@playwright/test'

const URL = 'https://practicetestautomation.com/practice-test-login/'

test.describe('Practice Automation Web', () => {
    test.beforeEach(async ({page}) => {
        await page.goto(URL)
    })

    test.afterEach(async ({page}) => {
        await page.close()
    })

    test('Test case 1: Positive LogIn test', async ({ page }) => {
        await expect(page.getByRole('heading', {name: 'Test Login'})).toBeVisible()
        await page.getByRole('textbox', {name: 'username'}).fill('student')
        await page.getByRole('textbox', {name: 'password'}).fill('Password123')
        await page.getByRole('button', {name: 'submit'}).click()
        const expectedURL = 'https://practicetestautomation.com/logged-in-successfully/'
        await expect(page).toHaveURL(expectedURL)
        await expect(page.getByRole('heading', {name:'Logged In Successfully'})).toBeVisible()
        const msg = await page.locator('xpath=//*[@id="loop-container"]//strong').textContent()
        console.log(msg)
        await expect(page.locator('text=Log out')).toBeEnabled()
    })
    
    test('Test case 2: Negative username test', async ({page}) => {
        await expect(page.getByRole('heading', {name: 'Test Login'})).toBeVisible()
        await page.getByRole('textbox', {name: 'username'}).fill('abc')
        await page.getByRole('textbox', {name: 'password'}).fill('Password123')
        await page.getByRole('button', {name: 'submit'}).click()
        await expect(page.locator('#error.show')).toBeVisible()
        await expect(page.getByText('Your username is invalid!').nth(0)).toBeVisible()
    })

    test('Test case 3: Negative password test', async ({page}) => {
        await expect(page.getByRole('heading', {name: 'Test Login'})).toBeVisible()
        await page.getByRole('textbox', {name: 'username'}).fill('student')
        await page.getByRole('textbox', {name: 'password'}).fill('123')
        await page.getByRole('button', {name: 'submit'}).click()
        await expect(page.locator('#error.show')).toBeVisible()
        await expect(page.getByText('Your password is invalid!').nth(0)).toBeVisible()
    })
})