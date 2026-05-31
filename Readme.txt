Dining Quest Website
Student ID: 105913365


1. WEBSITE STRUCTURE

The website consists of five pages:

1. index.html

   * Home page introducing Dining Quest.
   * Provides information about the purpose of the website.
   * Includes popular cuisines and restaurant planning tips.

2. restaurants.html

   * Displays a list of restaurants from different cuisines.
   * Shows restaurant details, signature dishes, price ranges and deposit amounts.
   * Includes links to the reservation page.

3. recommend.html

   * Allows users to select dining preferences.
   * JavaScript provides restaurant recommendations based on user selections.

4. register.html

   * User registration form.
   * Collects username, email address, phone number, password, password confirmation and dietary preference.
   * JavaScript validation checks user input before submission.

5. reservation.html

   * Allows users to reserve a table.
   * Collects customer details, reservation date and time, number of guests, payment information and billing email.
   * JavaScript validation checks reservation details before submission.
   * Dynamic JavaScript updates deposit amounts and shows/hides payment fields.

Project folders:

* css/

  * style.css

* js/

  * script.js

* images/

  * logo.png
  * restaurant images


2. JAVASCRIPT VALIDATION 

Register Form Validation

The register form validation checks:

* Username is not empty.
* Username contains only letters, numbers and underscores.
* Username must contain at least 5 characters.
* Email address is not empty and follows a valid email format.
* Phone number is not empty and must contain between 8 and 15 digits.
* Password is not empty.
* Password must contain:

  * at least 10 characters
  * one uppercase letter
  * one lowercase letter
  * one number
  * one special character
* Confirm password field is not empty.
* Password and confirm password must match.

If validation fails, an error popup window is displayed and form submission is prevented.

Reservation Form Validation

The reservation form validation checks:

* Full name is not empty.
* Email address is not empty and follows a valid format.
* Phone number is not empty.
* A restaurant is selected.
* Reservation date is selected.
* Reservation date and time are not in the past.
* Number of guests is greater than zero.
* A payment method is selected.
* If online payment is selected:

  * credit card field must be completed
  * card number must contain either 15 or 16 digits

If validation fails, an error popup window is displayed and form submission is prevented.

Dynamic JavaScript Features

* Deposit amount automatically updates when a restaurant is selected.
* Payment fields appear or disappear depending on the selected payment method.
* Billing email can automatically copy the reservation email when "Same as email" is checked.
* Restaurant recommendations are displayed based on selected dining preferences.


3. KNOWN ISSUES OR LIMITATIONS

* Credit card validation only checks the number length (15 or 16 digits) and does not verify whether the card is real.
* Recommendation results are based on simple predefined rules and do not use a database.
* The website uses static restaurant information and does not support real-time updates.
* The website has no Estimated Bill Calculator function or page that allows users to calculate an estimated total cost.


4. REFERENCES

Design.com (n.d.) Logo maker. Available at: https://www.design.com/
	All logos used in this project were created using Design.com's logo generator.

jQuery (2024) jQuery JavaScript Library. Available at: https://jquery.com/


W3Schools (n.d.) HTML, CSS and JavaScript tutorials. Available at: https://www.w3schools.com/