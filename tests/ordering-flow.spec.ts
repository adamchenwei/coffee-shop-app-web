import { test, expect } from "@playwright/test"
import { setupClerkTestingToken } from "@clerk/testing/playwright"

test.describe("Groundwork Coffee — Core Ordering Flow", () => {
  test.beforeEach(async ({ page }) => {
    await setupClerkTestingToken({ page })
    await page.goto("/")
    // Wait for the app shell to be interactive
    await page.waitForSelector("header")
  })

  // ----------------------------------------------------------------
  // 1. Homepage loads correctly
  // ----------------------------------------------------------------
  test("homepage renders hero, menu, header, and cart button", async ({
    page,
  }) => {
    // Hero section
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Best Served Often"
    )
    await expect(page.getByText("Specialty Coffee")).toBeVisible()
    await expect(page.getByRole("link", { name: "Order Now" })).toBeVisible()

    // Header brand name
    await expect(page.getByText("Groundwork")).toBeVisible()

    // Cart button
    await expect(
      page.getByRole("button", { name: /open cart/i })
    ).toBeVisible()

    // Menu section
    await expect(
      page.getByRole("heading", { name: "Crafted for You" })
    ).toBeVisible()

    // At least 7 menu items visible (we have 7 coffee items)
    const menuCards = page.locator("article")
    await expect(menuCards).toHaveCount(7)
  })

  // ----------------------------------------------------------------
  // 2. Menu category filtering
  // ----------------------------------------------------------------
  test("category tabs filter menu items correctly", async ({ page }) => {
    const menuSection = page.locator("#menu")

    // "All" tab should be active by default — 7 items
    await expect(menuSection.locator("article")).toHaveCount(7)

    // Click "Espresso" tab — should show 3 items (Espresso, Latte, Cappuccino)
    await page.getByRole("tab", { name: "Espresso" }).click()
    await expect(menuSection.locator("article")).toHaveCount(3)
    await expect(page.getByRole("heading", { name: "Espresso" }).first()).toBeVisible()
    await expect(page.getByRole("heading", { name: "Latte" })).toBeVisible()
    await expect(page.getByRole("heading", { name: "Cappuccino" })).toBeVisible()

    // Click "Specialty" tab — 2 items (Flat White, Mocha)
    await page.getByRole("tab", { name: "Specialty" }).click()
    await expect(menuSection.locator("article")).toHaveCount(2)

    // Click "Cold" tab — 1 item (Cold Brew)
    await page.getByRole("tab", { name: "Cold" }).click()
    await expect(menuSection.locator("article")).toHaveCount(1)
    await expect(page.getByRole("heading", { name: "Cold Brew" })).toBeVisible()

    // Click "Non-Coffee" tab — 1 item (Matcha Latte)
    await page.getByRole("tab", { name: "Non-Coffee" }).click()
    await expect(menuSection.locator("article")).toHaveCount(1)
    await expect(
      page.getByRole("heading", { name: "Matcha Latte" })
    ).toBeVisible()

    // Click "All" — back to all 7 items
    await page.getByRole("tab", { name: "All" }).click()
    await expect(menuSection.locator("article")).toHaveCount(7)
  })

  // ----------------------------------------------------------------
  // 3. Customize drink and add to cart
  // ----------------------------------------------------------------
  test("customize a latte and add to cart", async ({ page }) => {
    // Find and click the Latte card's customize button
    await page
      .getByRole("button", { name: /customize and add latte to cart/i })
      .click()

    // Customization drawer should open with the drink name
    await expect(
      page.getByRole("heading", { name: "Latte" }).last()
    ).toBeVisible()

    // Select Large size
    const largeSizeBtn = page.getByRole("button", { name: /large/i })
    await largeSizeBtn.click()
    await expect(largeSizeBtn).toHaveAttribute("aria-pressed", "true")

    // Select Oat Milk
    const oatMilkBtn = page.getByRole("button", { name: /oat milk/i })
    await oatMilkBtn.click()
    await expect(oatMilkBtn).toHaveAttribute("aria-pressed", "true")

    // Toggle Extra Shot
    const extraShotBtn = page.getByRole("button", { name: /extra shot/i })
    await extraShotBtn.click()
    await expect(extraShotBtn).toHaveAttribute("aria-pressed", "true")

    // The "Add to Cart" button should show the updated price
    // Latte base: $5.00 + Large: $1.50 + Oat: $0.60 + Extra Shot: $0.75 = $7.85
    const addBtn = page.getByRole("button", { name: /add to cart/i })
    await expect(addBtn).toContainText("$7.85")

    // Click Add to Cart
    await addBtn.click()

    // Drawer should close
    await expect(
      page.locator('[data-state="open"]').filter({ hasText: "Latte" })
    ).toHaveCount(0)

    // Cart badge should show 1
    const cartBadge = page.locator("header").getByText("1")
    await expect(cartBadge).toBeVisible()
  })

  // ----------------------------------------------------------------
  // 4. Cart management
  // ----------------------------------------------------------------
  test("cart shows items and supports quantity changes", async ({ page }) => {
    // First, add a Cappuccino with default options
    await page
      .getByRole("button", { name: /customize and add cappuccino to cart/i })
      .click()
    await page.getByRole("button", { name: /add to cart/i }).click()

    // Open the cart
    await page.getByRole("button", { name: /open cart/i }).click()

    // Cart drawer should be open with item
    await expect(
      page.getByRole("heading", { name: "Your Cart" })
    ).toBeVisible()
    await expect(page.getByText("1 item in your cart")).toBeVisible()

    // Cappuccino should appear
    const cartItem = page.locator('[class*="rounded-lg"]').filter({
      hasText: "Cappuccino",
    })
    await expect(cartItem.first()).toBeVisible()

    // Increase quantity
    const increaseBtn = page.getByLabel("Increase quantity")
    await increaseBtn.click()

    // Quantity should now show 2
    await expect(page.getByText("2").first()).toBeVisible()

    // Decrease quantity back to 1
    const decreaseBtn = page.getByLabel("Decrease quantity")
    await decreaseBtn.click()

    // Subtotal should match Cappuccino base with medium size
    // Cappuccino: $4.75 + Medium: $0.75 = $5.50
    await expect(page.getByText("$5.50").first()).toBeVisible()
  })

  // ----------------------------------------------------------------
  // 5. Checkout requires authentication
  // ----------------------------------------------------------------
  test("unauthenticated user sees sign-in prompt at checkout", async ({
    page,
  }) => {
    // Add an item to cart
    await page
      .getByRole("button", { name: /customize and add espresso to cart/i })
      .click()
    await page.getByRole("button", { name: /add to cart/i }).click()

    // Open cart
    await page.getByRole("button", { name: /open cart/i }).click()

    // Should see the "Sign in to order" button instead of "Place Order"
    await expect(
      page.getByTestId("sign-in-to-order")
    ).toBeVisible()
    await expect(
      page.getByTestId("sign-in-to-order")
    ).toContainText("Sign in to order")

    // The "Place Order" button should NOT be visible
    await expect(
      page.getByRole("button", { name: /place order/i })
    ).toHaveCount(0)
  })

  // ----------------------------------------------------------------
  // 6. Multiple items in cart
  // ----------------------------------------------------------------
  test("adding multiple different drinks to cart", async ({ page }) => {
    // Add a Latte (default options: medium, whole milk)
    await page
      .getByRole("button", { name: /customize and add latte to cart/i })
      .click()
    await page.getByRole("button", { name: /add to cart/i }).click()

    // Add a Cold Brew (default options: medium, whole milk)
    await page
      .getByRole("button", { name: /customize and add cold brew to cart/i })
      .click()
    await page.getByRole("button", { name: /add to cart/i }).click()

    // Cart badge should show 2
    const cartBadge = page.locator("header").getByText("2")
    await expect(cartBadge).toBeVisible()

    // Open the cart
    await page.getByRole("button", { name: /open cart/i }).click()

    // Should show 2 items
    await expect(page.getByText("2 items in your cart")).toBeVisible()

    // Both items should be visible
    await expect(page.getByText("Latte").first()).toBeVisible()
    await expect(page.getByText("Cold Brew").first()).toBeVisible()

    // Subtotal should be Latte ($5.00 + $0.75 medium) + Cold Brew ($4.50 + $0.75 medium) = $11.00
    await expect(page.getByText("$11.00").first()).toBeVisible()
  })
})
