Feature: Login

Scenario: Successful login
  Given I am on the login page
  When I enter my username "standard_user"
  And I enter my password "secret_sauce"
  And I click the login Button
  Then I should see the products page


Scenario: Locked out user
  Given I am on the login page
  When I enter my username "locked_out_user"
  And I enter my password "secret_sauce"
  And I click the login Button
  Then I should see an error message "Sorry, this user has been locked out."