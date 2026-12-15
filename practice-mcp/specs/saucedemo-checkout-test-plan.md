# SCRUM-101 SauceDemo Checkout Test Plan

## Application Overview

Test the complete checkout flow at https://www.saucedemo.com using the standard_user account (shared demo password secret_sauce). Cover cart line items and pricing, required checkout fields, invalid data rejection, order overview/payment/shipping/totals, checkout cancellation and browser-back navigation, empty-cart rules, order completion/cart clearing, and a narrow mobile viewport. Run browser automation against Chromium only. Each authenticated test creates a fresh browser context, signs in, and sets up its required cart state; the authentication test intentionally starts signed out. Manual exploration already observed that special characters are accepted, the cart page has no total, checkout is available for an empty cart, and Cancel from overview returns to Products; these are expected acceptance checks, not assumptions to weaken.

## Test Scenarios

### 1. SauceDemo Checkout

**Seed:** `tests/seed.spec.ts`

#### 1.1. Cart review shows item details and navigation options

**File:** `tests/saucedemo-checkout/cart-review.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com and sign in as standard_user with the story's demo password.
    - expect: The Products page is displayed.
  2. Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart, then open the cart.
    - expect: The cart shows both product names, descriptions, unit prices, and quantity 1 for each.
  3. Select Continue Shopping.
    - expect: The Products page is displayed.
  4. Open the cart again and select Checkout.
    - expect: The Checkout: Your Information page is displayed.

#### 1.2. Cart displays a calculated total for its items

**File:** `tests/saucedemo-checkout/cart-total.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack and Sauce Labs Bike Light, and open the cart.
    - expect: Both products and their unit prices are visible.
  2. Verify the combined cart total.
    - expect: The cart displays a calculated total of $39.98.

#### 1.3. Checkout requires each information field

**File:** `tests/saucedemo-checkout/required-fields.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The First Name, Last Name, and Zip/Postal Code fields are visible.
  2. Leave all fields empty and select Continue.
    - expect: An error identifies First Name as required and the page remains on checkout information.
  3. Enter a first name only and select Continue.
    - expect: An error identifies Last Name as required and the page remains on checkout information.
  4. Enter a last name but leave Zip/Postal Code empty, then select Continue.
    - expect: An error identifies Postal Code as required and the page remains on checkout information.

#### 1.4. Checkout rejects special characters in customer and postal fields

**File:** `tests/saucedemo-checkout/rejects-invalid-checkout-data.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The checkout information form is displayed.
  2. Enter special-character-only values in First Name, Last Name, and Zip/Postal Code, then select Continue.
    - expect: A validation error is displayed and checkout does not advance to the overview page.

#### 1.5. Order overview shows order details and Cancel returns to cart

**File:** `tests/saucedemo-checkout/order-overview-and-cancel.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack and Sauce Labs Bike Light, open the cart, and select Checkout.
    - expect: The checkout information form is displayed.
  2. Enter Alex, Tester, and 10001, then select Continue.
    - expect: The Checkout: Overview page is displayed.
  3. Verify the two order lines, payment and shipping information, item subtotal, tax, and total.
    - expect: The order lists both products with quantity 1.
    - expect: Payment and shipping details are visible.
    - expect: Item total is $39.98, tax is $3.20, and total is $43.18.
  4. Select Cancel.
    - expect: The cart page is displayed with both items retained.

#### 1.6. An empty cart cannot proceed to checkout

**File:** `tests/saucedemo-checkout/empty-cart-guard.spec.ts`

**Steps:**
  1. Sign in and open the cart without adding any products.
    - expect: The cart is empty.
  2. Try to select Checkout, or verify that the action is unavailable.
    - expect: The user cannot reach checkout information while the cart is empty.

#### 1.7. Successful order confirmation clears the cart

**File:** `tests/saucedemo-checkout/order-completion.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack and Sauce Labs Bike Light, open the cart, and select Checkout.
    - expect: The checkout information form is displayed.
  2. Enter Alex, Tester, and 10001, continue, and verify the overview.
    - expect: The overview shows the expected products and total of $43.18.
  3. Select Finish.
    - expect: The order confirmation page displays Thank you for your order! and a Back Home button.
    - expect: The cart badge is empty.
  4. Select Back Home.
    - expect: The Products page is displayed and the cart remains empty.

#### 1.8. Browser Back from checkout information returns to cart

**File:** `tests/saucedemo-checkout/browser-back-navigation.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Backpack, open the cart, select Checkout, then use the browser Back action.
    - expect: The cart page is displayed and the product remains in the cart.

#### 1.9. Unauthenticated users cannot access checkout information

**File:** `tests/saucedemo-checkout/auth-required.spec.ts`

**Steps:**
  1. In a fresh browser context with no signed-in user, open `https://www.saucedemo.com/checkout-step-one.html`.
    - expect: The user is redirected to the login page and checkout information is not displayed.

#### 1.10. Checkout information remains usable at a mobile viewport

**File:** `tests/saucedemo-checkout/mobile-checkout-layout.spec.ts`

**Steps:**
  1. Set a Chromium page viewport to 390 by 844 pixels, sign in, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The checkout information form is displayed at the mobile viewport.
  2. Verify all three text fields and the Cancel and Continue buttons are visible and usable without horizontal page overflow.
    - expect: All fields and buttons remain visible and page content does not overflow horizontally.
