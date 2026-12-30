import { test, expect } from '@playwright/test'

test('has form', async ({ page }) => {
  await page.goto('http://localhost:5173')

  await expect(page.getByLabel('Bill')).toBeVisible()
})

test('calculates a simple tip', async ({ page }) => {
  await page.goto('http://localhost:5173')

  await page.getByLabel('Bill').fill('100')
  await page.getByLabel('Number Of People').fill('2')
  await page.getByText('10%').click()

  await expect(page.getByText('$55.00')).toBeVisible()
  await expect(page.getByText('$5.00')).toBeVisible()
})

test('calculates a custom tip', async ({ page }) => {
  await page.goto('http://localhost:5173')

  await page.getByLabel('Bill').fill('200')
  await page.getByLabel('Number Of People').fill('4')
  await page.getByPlaceholder('Custom').click()
  await page.getByPlaceholder('Custom').fill('9')

  expect(page.getByText('$54.50')).toBeVisible()
  expect(page.getByText('$4.50')).toBeVisible()
})

test('shows error for 0 persons', async ({ page }) => {
  await page.goto('http://localhost:5173')
  await page.getByLabel(/bill/i).fill('100')
  await page.getByText('10%').click()

  await expect(page.getByText("Can't be zero")).toBeVisible()
})

test('resets form', async ({ page }) => {
  await page.goto('http://localhost:5173')

  await page.getByLabel('Bill').fill('1000')
  await page.getByText('25%').click()
  await page.getByLabel('Number Of People').fill('2')

  await expect(page.getByText('$625.00')).toBeVisible()
  await expect(page.getByText('$125.00')).toBeVisible()

  await page.getByText(/reset/i).click()

  //   use await for any of playwright functions
  // if mulitple items have that value use .toHaveCount
  await expect(page.getByText('$0.00')).toHaveCount(2)
  await expect(page.getByLabel(/bill/i)).toHaveValue('0')
  await expect(page.getByLabel(/number of people/i)).toHaveValue('0')
})
