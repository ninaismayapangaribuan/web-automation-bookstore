const { test, expect } = require("@playwright/test");

test.describe("Bookstore Search Feature", () => {
  test("should display search input", async ({ page }) => {
    await page.goto("https://demoqa.com/books");

    const searchInput = page.getByPlaceholder("Type to search");
    await expect(searchInput).toBeVisible();
  });

  test("should display all books on page load", async ({ page }) => {
    await page.goto("https://demoqa.com/books");

    const book1 = page.getByText("Git Pocket Guide");
    await book1.scrollIntoViewIfNeeded();
    await expect(book1).toBeVisible();

    const book2 = page.getByText("Learning JavaScript Design Patterns");
    await book2.scrollIntoViewIfNeeded();
    await expect(book2).toBeVisible();

    const book3 = page.getByText("Designing Evolvable Web APIs with ASP.NET");
    await book3.scrollIntoViewIfNeeded();
    await expect(book3).toBeVisible();

    const book4 = page.getByText("Speaking JavaScript");
    await book4.scrollIntoViewIfNeeded();
    await expect(book4).toBeVisible();

    const book5 = page.getByText("Understanding ECMAScript 6");
    await book5.scrollIntoViewIfNeeded();
    await expect(book5).toBeVisible();

    const book6 = page.getByText("Programming JavaScript Applications");
    await book6.scrollIntoViewIfNeeded();
    await expect(book6).toBeVisible();

    const book7 = page.getByText("Eloquent JavaScript, Second Edition");
    await book7.scrollIntoViewIfNeeded();
    await expect(book7).toBeVisible();
  });

  test("should filter book by exact title", async ({ page }) => {
    await page.goto("https://demoqa.com/books");

    const searchInput = page.getByPlaceholder("Type to search");
    await searchInput.fill("Learning JavaScript Design Patterns");

    // tunggu sampai result muncul
    const book = page.getByText("Learning JavaScript Design Patterns");
    await expect(book).toBeVisible();
  });

  test("should filter books by partial keyword", async ({ page }) => {
    await page.goto("https://demoqa.com/books");

    const keyword = "Git";
    await page.getByPlaceholder("Type to search").fill(keyword);

    const titles = page.getByText("Git Pocket Guide");
    const allTitles = await titles.allTextContents();

    const filtered = allTitles.filter((t) => t.trim() !== "");

    expect(filtered.length).toBeGreaterThan(0);

    for (const title of filtered) {
      expect(title.toLowerCase()).toContain(keyword.toLowerCase());
    }
  });

  test("should return no result for invalid search", async ({ page }) => {
    await page.goto("https://demoqa.com/books");

    await page.getByPlaceholder("Type to search").fill("zzzzzzz");

    const titles = page.locator(".rt-tbody .rt-tr-group .rt-td:nth-child(2)");
    const allTitles = await titles.allTextContents();

    const filtered = allTitles.filter((t) => t.trim() !== "");

    expect(filtered.length).toBe(0);
  });
});
