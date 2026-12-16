# SCRUM-101 SauceDemo Exploratory Testing Results

## Execution details

- Application: https://www.saucedemo.com
- Browser: Chromium via Playwright MCP; mobile viewport check at 390 x 844 CSS pixels
- Account: `standard_user` with the story's shared demo credentials
- Date: 2026-12-15
- Scope: Checkout acceptance criteria, business rules, navigation, validation, and confirmation

## Results

| Scenario | Result | Observation |
| --- | --- | --- |
| Cart review | **Fail** | Backpack and Bike Light appear with correct descriptions, unit prices, and quantity 1. Continue Shopping returns to Products and Checkout opens the information form. No cart total is displayed, despite AC1 requiring a total calculation. |
| Required checkout fields | **Pass** | Empty submission reported `First Name is required`; entering only a first name reported `Last Name is required`; entering first and last names without a postal code reported `Postal Code is required`. |
| Special-character validation | **Fail** | Values `!@#$`, `<>?/`, and `!@#` were accepted and the flow advanced to Checkout: Overview. This does not meet AC5's invalid-data rejection requirement. |
| Order overview | **Pass** | Two items displayed with payment and shipping details. Item total was $39.98, tax $3.20, and total $43.18. |
| Cancel from checkout information | **Pass** | Cancel returned to the cart. |
| Cancel from order overview | **Fail** | Cancel returned to Products (`/inventory.html`) rather than the cart, contrary to the stated business rule that cancellation returns to the cart. Items remained in the cart. |
| Empty-cart guard | **Fail** | Checkout remained enabled in an empty cart and opened the checkout information page. |
| Order completion | **Pass** | Finish displayed “Thank you for your order!” and Back Home. The cart badge was empty on confirmation and remained empty after returning to Products. |
| Browser Back | **Pass** | Browser Back from checkout information returned to the cart, retaining its contents. |
| Login requirement | **Pass** | Direct navigation to `/checkout-step-one.html` in a fresh unauthenticated browser context redirected to the login page. |
| Mobile layout | **Partial pass** | At 390 x 844, the accessibility snapshot showed all three information fields, Cancel, and Continue. The screenshot is retained as visual evidence; automated overflow checking is included in the generated suite. |

## Defects / acceptance gaps

1. **AC1 – Cart total missing:** The cart page lists item details and unit prices but does not show a calculated total.
2. **AC5 – Invalid values accepted:** Special characters in all three checkout fields are accepted; the user advances to the overview without a validation error.
3. **Business rule 3 – Empty cart allowed:** The Checkout action is enabled for an empty cart and opens checkout information.
4. **Business rule 5 – Cancel destination inconsistent:** Cancel from checkout information returns to the cart, but Cancel from the overview returns to Products.

These are application behavior gaps, not test-selector or timing failures. Automated assertions should preserve the stated requirements and must not be changed merely to make these cases pass.

## Automation execution and healing

- Initial Chromium run: **5 passed, 5 failed**.
- Test issue healed: the cart-review test matched two same-named product-detail links. The locator now scopes to the matching `.cart_item` row.
- Final Chromium run: **6 passed, 4 failed**.
- Passing: cart review/navigation, required fields, order completion, browser Back, unauthenticated route guard, and mobile layout.
- Remaining failures: cart total missing, special characters accepted, empty-cart checkout enabled, and overview Cancel returns to Products.
- No application code was changed. The four remaining failures reproduce documented application behavior and were retained as failing acceptance checks rather than weakened or skipped.
- The custom planner/generator/healer agent invocations were rejected by the runtime (`400 The requested model is not supported`). The planner MCP saved the plan; tests were authored directly after the generator MCP writer required a generator page setup. The healer failure was resolved directly by narrowing the cart-row locator, then rerunning the suite.

## Screenshot evidence

- [Cart review showing item details and no total](./saucedemo-checkout-cart-review.png)
- [Required-field error state](./saucedemo-checkout-required-field-error.png)
- [Order overview and totals](./saucedemo-checkout-overview.png)
- [Order confirmation and empty cart](./saucedemo-order-confirmation.png)
- [Checkout form at mobile viewport](./saucedemo-checkout-mobile.png)

## Revalidation — 2026-12-16

The checkout workflow was manually re-executed with Playwright MCP on Chromium. A previously populated cart was cleared before establishing fresh test data.

| Scenario | Result | Current observation |
| --- | --- | --- |
| Cart review and navigation | **Pass** | Both items, descriptions, quantities, and prices were correct; Continue Shopping and Checkout worked. |
| Cart total | **Fail** | The cart did not display the expected $39.98 combined total. |
| Required checkout fields | **Pass** | Empty, first-name-only, and missing-postal-code submissions produced the expected First Name, Last Name, and Postal Code errors. |
| Invalid special-character data | **Fail** | `!@#$`, `<>?/`, and `!@#` were accepted and navigated to Checkout: Overview. |
| Order overview and Cancel | **Fail** | Products, payment, shipping, subtotal ($39.98), tax ($3.20), and total ($43.18) were correct. Cancel navigated to Products instead of the cart. |
| Empty-cart guard | **Fail** | Checkout was enabled and opened the information form with an empty cart. |
| Order completion | **Pass** | Confirmation and Back Home appeared; the cart was empty on confirmation and after returning to Products. |
| Browser Back | **Pass** | Back from checkout information returned to the cart with the item retained. |
| Authentication guard | **Pass** | Direct navigation to checkout without a session returned to the login page. |
| Mobile checkout | **Pass** | The three fields and both actions were visible at 390 × 844; document width was 390px, so there was no horizontal overflow. |

Fresh screenshots for this revalidation are linked from the [test execution report](../test-results/SCRUM-101-checkout-test-report.md). Browser console also logged a Permissions Policy `unload` warning and 401 responses from SauceDemo's Backtrace telemetry endpoints; these did not block the tested flows. Direct access to the protected checkout route logged a 404 response while the browser URL returned to the login page.
