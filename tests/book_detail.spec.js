const { test, expect } = require("@playwright/test");

test.describe("Bookstore Search Detail", () => {
  test("should display all books on page load", async ({ page }) => {
    await page.goto("https://demoqa.com/books");

    const searchInput = page.getByPlaceholder("Type to search");
    await expect(searchInput).toBeVisible();

    // wait until the book list is loaded
    const book = page.getByText("Learning JavaScript Design Patterns");
    await expect(book).toBeVisible();
    // click book
    const bookButton = page.getByText("Learning JavaScript Design Patterns");
    await expect(bookButton).toBeVisible();
    await bookButton.click();
    // Veriify detail book is visible
    const isbn = page.getByText("ISBN");
    await expect(isbn).toBeVisible();
    // Verify author name is visible
    const author = page.getByText("Addy Osmani");
    await expect(author).toBeVisible();
    // Verify Back To Bookstore Button is visible
    const bookStoreButton = page.locator("#addNewRecordButton");
    await expect(bookStoreButton).toBeVisible();
  });
});
