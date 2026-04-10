"use strict";

require("./style.css");
var city = "Yangon";
console.log("Hello ".concat(city));
var message = function message(country) {
  return "Hello ".concat(country);
};
document.getElementById('app').textContent = message("Myanmar");
