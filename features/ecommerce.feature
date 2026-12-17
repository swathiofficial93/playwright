Feature: Ecommerce Application Validation

@regression
Scenario: End to End Automation of shopping cart application
Given the username "standard_user" And password "secret_sauce",and click on the login button
When the dashboard is displayed and the product "Sauce Labs Backpack" is added to cart,and click on the shopping cart icon
Then mycart is displayed and click on the checkout button
When the shipping details are entered and click on the continue button
Then the cart summary is displayed
When the finish button clicked
Then the product is ordered and the message - Thank you for your order! is displayed

@validation
Scenario Outline: Log in to ecommerce application using wrong username
Given The wrong username "<username>" and password "<password>" and click on the login button
Then Verify the error message that is displayed

Examples:
    |username     |password    |
    |standarduser |secret_sauce|
    |standarduser1|secret_sauce|