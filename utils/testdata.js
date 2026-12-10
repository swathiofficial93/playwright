const { test } = require("@playwright/test");

exports.customtest=test.extend({ //customtest is a subclass of test
testDataForOrder:{
username : "standard_user",
password : "secret_sauce",
productName : "Sauce Labs Backpack"
}
})