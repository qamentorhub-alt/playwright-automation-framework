@smoke
Feature: Checkout on SauceDemo
  As a logged in customer
  I want to add an item to my cart and check out
  So that I receive an order confirmation

  Scenario: A standard user checks out one item successfully
    Given the standard user is logged in
    When they add "Sauce Labs Backpack" to the cart
    And they proceed through checkout as "Abhijeet" "Jagtap" "411001"
    Then the order confirmation should be shown
