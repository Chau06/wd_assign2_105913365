/* functions that define the action for each event */
/* register form validation */
function validateRegisterForm() {
console.log("Register validation running");

    var username = $("#userName").val();
    var email = $("#emailAdd").val();
    var phone = $("#phoneNum").val();
    var password = $("#password").val();
    var confirmPass = $("#confirmPass").val();
    var dietary = $("#dietary").val();

    var errMsg = "";        /* stores the error message */
    var result = true;      /* assumes no errors */

/* regular expressions */
var usernamePattern = /^[A-Za-z0-9_]{5,}$/;     /* letters, numbers, underscores only; minimum 5 characters */
var emailPattern = /^\S+@\S+\.\S+$/;            /* basic email format: text@text.text, no spaces */
var phonePattern = /^\d{8,15}$/;                /* numbers only; length between 8 and 15 digits */
var passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{10,}$/;         /* minimum 10 chars; at least 1 lowercase, 1 uppercase, 1 digit, 1 special character */

/* all fields are required */
if (username == "") {                                   /* if username is equal to an empty value (nothing has been entered), do */
    errMsg += "<li>Username cannot be empty.</li>";     /* take the current error message and add 'username cannot be empty' to it */
    result = false;
}

if(email =="") {
    errMsg += "<li>Email cannot be empty.</li>";
    result = false;
}

if (phone == "") {
    errMsg += "<li>Phone number cannot be empty.</li>";
    result = false;
}

if (password == "") {
    errMsg += "<li>Password cannot be empty.</li>";
    result = false;
}

if (confirmPass == "") {
    errMsg += "<li>Confirm password cannot be empty.</li>";
    result = false;
}

/* username validation */
if (username != "" && !usernamePattern.test(username)) {
    errMsg += "<li>Username must be at least 5 characters (letters, numbers, underscores only).</li>";      /* if username is not empty, and username does not match required format, add error message */
    result = false;
}

/* email validation */
if (email != "" && !emailPattern.test(email)) {
    errMsg += "<li>Invalid email format.</li>";         /* If email entered, but not in valid email format, add an error message */
    result = false;
}

/* phone validation */
if (phone != "" && !phonePattern.test(phone)) {
    errMsg += "<li>Phone number must be 8–15 digits only.</li>"; /* if phone number  entered, but not between 8 and 15 digits long or contains non-numeric characters, add error message */
    result = false;
}

/* password validation */
if (password != "" && !passwordPattern.test(password)) {
    errMsg += "<li>Password must be at least 10 characters with uppercase, lowercase, number and special character.</li>"; /* if user entered a password, must be at least 10 characters long and include an uppercase letter, lowercase letter, number, and special character */
    result = false;
}
/* password confirmation validation */
if (password != "" && confirmPass != "" && password != confirmPass) {
    errMsg += "<li>Passwords do not match.</li>";
    result = false;
}

/* display error -- pop-up window */
if (errMsg != "") {
    $("#scrnOverlay").remove();
    $("#errWin").remove();
    
    errMsg = "<div id='scrnOverlay'></div>"
        + "<section id='errWin' class='window'><ul>"
        + errMsg
        + "</ul><a href='#' id='errBtn' class='button'>Close</a></section>";

    var numOfItems = ((errMsg.match(/<li>/g)).length) + 6;

    $("body").append(errMsg);
    $("#scrnOverlay").css('visibility', 'visible');
    $("#errWin").css('height', numOfItems.toString() + 'em');
    $("#errWin").css('margin-top', (numOfItems / -2).toString() + 'em');
    $("#errWin").show();

    $("#errBtn").click(function () {
        $("#scrnOverlay").remove();
        $("#errWin").remove();
    });

    result =false;
}

return result;
}

/* execute function init() when window loads */
$(document).ready(init);

/* link html elements to event function */
function init() {

    $("#regform").submit(validateRegisterForm); /* link validation to form submit */
    $("#reservForm").submit(validateReservationForm);
    $("#recommendationForm").submit(showRecommendations);

    /* dynamic features */
    $("#restaurantSelect").change(updateDeposit);
    $("input[name='payment']").change(togglePayment);
    $("#sameEmail").change(copyEmail);

}

/* reservation form validation */
function validateReservationForm() {

    var name = $("#fullName").val();
    var email = $("#email").val();
    var phone = $("#phone").val();
    var restaurant = $("#restaurantSelect").val();
    var date = $("#reservDate").val();
    var time = $("#reservTime").val();
    var guests = $("#guestNo").val();
    var payment = $("input[name='payment']:checked").val();
    var card = $("#cardNumber").val();

    var errMsg = "";
    var result = true;

    var emailPattern = /^\S+@\S+\.\S+$/;
    var phonePattern = /^\d{10,}$/;
    var card16 = /^\d{16}$/;
    var card15 = /^\d{15}$/;

    /* required fields */
    if (name == "") {
        errMsg += "<li>Full name cannot be empty.</li>";
        result = false;
    }

    if (email == "") {
        errMsg += "<li>Email cannot be empty.</li>";
        result = false;
    }

    if (phone == "") {
        errMsg += "<li>Phone cannot be empty.</li>";
        result = false;
    }

    if (restaurant == "") {
        errMsg += "<li>Please select a restaurant.</li>";
        result = false;
    }

    if (date == "") {
        errMsg += "<li>Please select a date.</li>";
        result = false;
    }

    if (guests == "" || guests <= 0) {
        errMsg += "<li>Guests must be greater than 0.</li>";
        result = false;
    }

    /* email format */
    if (email != "" && !emailPattern.test(email)) {
        errMsg += "<li>Invalid email format.</li>";
        result = false;
    }

    /* phone */
    if (phone != "" && !phonePattern.test(phone)) {
        errMsg += "<li>Phone must be at least 10 digits.</li>";
        result = false;
    }

    /* date and time check */
    if (date != "" && time != "") {
        var reservationDateTime =
            new Date(date + "T" + time);
        var now = new Date ();
        if(reservationDateTime <now) {
            errMsg += "<li> Reservation date and time cannot be in the past.</li>";
        
            result = false;
        }
    }

    /* payment */
    if (!payment) {
        errMsg += "<li>Select payment method.</li>";
        result = false;
    }

    if (payment == "online") {
        if (card == "") {
            errMsg += "<li>Card number required.</li>";
            result = false;
        } else if (!card16.test(card) && !card15.test(card)) {
            errMsg += "<li>Card must be 15 or 16 digits.</li>";
            result = false;
        }
    }

    /* SAME popup error system */
    if (errMsg != "") {

        errMsg = "<div id='scrnOverlay'></div>"
        + "<section id='errWin' class='window'><ul>"
        + errMsg
        + "</ul><a href='#' id='errBtn'>Close</a></section>";

        $("body").append(errMsg);

        $("#errBtn").click(function () {
            $("#scrnOverlay").remove();
            $("#errWin").remove();
        });

        result = false;
    }

    return result;
}

/* show recommendations */
function showRecommendations(){

    var occasion = $("input[name='occasion']:checked").val();
    var budget = $("#budgetRange").val();
    var dietary = $("#dietaryPref").val();

    var output = "<ul>";

    if (dietary == "halal" && occasion == "family") {
        output += "<li>Sahara Flame</li><li>Thai Orchid</li>";
    }
    else if (occasion == "corporate") {
        output += "<li>Bella Roma</li><li>Casa Maya</li>";
    }
    else if (budget == "budget" && occasion == "friends") {
        output += "<li>Casa Maya</li><li>Seoul Garden</li>";
    }
    else if (dietary == "vegan") {
        output += "<li>Thai Orchid</li><li>Sahara Flame</li>";
    }
    else {
        output += "<li>No matching restaurants found.</li>";
    }

    output += "</ul>";

    $("#reccResult").html(output);

    return false;
}

/* deposit amount */
const depositData = {
    bellaRoma: 25,
    seoulGarden: 20,
    casaMaya: 15,
    thaiOrchid: 18,
    goldenDragon: 30,
    lePetitParis: 35,
    saharaFlame: 20,
    savannahTaste: 18,
    rioGrill: 25
};
/* update deposit function */
function updateDeposit() {
    console.log("updateDeposit fired");
    var selected = $("#restaurantSelect").val();

    console.log(selected);

    if (selected in depositData) {
        $("#deposit").val("$" + depositData[selected]);
    } else {
        $("#deposit").val("");
    }
}

/* payment function */
function togglePayment() {
    var payment = $("input[name='payment']:checked").val();

    if (payment == "voucher") {
        $("#voucherSection").show();
        $("#cardSection").hide();
    } else if (payment == "online") {
        $("#voucherSection").hide();
        $("#cardSection").show();
    }
}

/* billing function */
function copyEmail() {
    if ($("#sameEmail").is(":checked")) {
        $("#billingEmail").val($("#email").val());
    } else {
        $("#billingEmail").val("");
    }
}

