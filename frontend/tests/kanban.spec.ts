import { test, expect } from '@playwright/test';

test.describe('Kanban Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should display all 5 default columns', async ({ page }) => {
    await expect(page.locator('h3:has-text("To Do")')).toBeVisible();
    await expect(page.locator('h3:has-text("In Progress")')).toBeVisible();
    await expect(page.locator('h3:has-text("Review")')).toBeVisible();
    await expect(page.locator('h3:has-text("Testing")')).toBeVisible();
    await expect(page.locator('h3:has-text("Done")')).toBeVisible();
  });

  test('should add a new card to a column', async ({ page }) => {
    // Find the "To Do" column
    const todoColumn = page.locator('.bg-gray-50').filter({ hasText: 'To Do' }).first();
    
    // Click "Add a card"
    await todoColumn.locator('button:has-text("Add a card")').first().click();
    
    // Fill in the details
    await todoColumn.locator('input[placeholder="Card title"]').fill('New E2E Test Card');
    await todoColumn.locator('textarea[placeholder="Details (optional)"]').fill('E2E Test Details');
    
    // Click Add
    await todoColumn.locator('button:has-text("Add")').click();
    
    // Verify the card is added
    await expect(todoColumn.locator('h4:has-text("New E2E Test Card")')).toBeVisible();
    await expect(todoColumn.locator('p:has-text("E2E Test Details")')).toBeVisible();
  });

  test('should delete a card', async ({ page }) => {
    // Find the "To Do" column
    const todoColumn = page.locator('.bg-gray-50').filter({ hasText: 'To Do' }).first();
    
    // Hover over the first card to reveal the delete button
    const firstCard = todoColumn.locator('.bg-white').first();
    await firstCard.hover();
    
    // Click delete
    await firstCard.locator('button[aria-label="Delete card"]').first().click();
    
    // Verify the card is gone (assuming "Research competitors" was the first card)
    await expect(todoColumn.locator('h4:has-text("Research competitors")')).not.toBeVisible();
  });

  test('should rename a column', async ({ page }) => {
    // Click on the "To Do" title
    const todoTitle = page.getByTitle('Click to rename').first();
    await todoTitle.click();
    
    // Fill the input
    const input = page.locator('input[type="text"]').first();
    await input.waitFor({ state: 'visible' });
    await input.fill('Backlog');
    await input.press('Enter');
    
    // Verify the new title
    await expect(page.locator('h3:has-text("Backlog")')).toBeVisible();
    await expect(page.locator('h3:has-text("To Do")')).not.toBeVisible();
  });
});
