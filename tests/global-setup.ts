import { clerkSetup } from "@clerk/testing/playwright"
import { FullConfig } from "@playwright/test"

/**
 * Global setup for Playwright tests.
 * Calls clerkSetup() which provisions a Clerk Testing Token that
 * allows the test suite to bypass Clerk authentication flows.
 */
export default async function globalSetup(config: FullConfig) {
  await clerkSetup({ ...config })
}
