// require 'date' -> import Date from 'date'

import Swal from "sweetalert2";

console.log("Hello from JavaScript!");

const url = "https://api.github.com/users/gkglau";

// Promise # 1 -> making an http request
// console.log(fetch(url));

// setup the http request details
// fetch(url)
//   .then((response) => {
//     // Promise # 2 -> parsing the response and turning into a JS object
//     return response.json();
//   })
//   .then((data) => {
//     // what do we want to do with the data?
//     const header = document.createElement("h1");
//     header.innerText = data.name;
//     const container = document.querySelector(".container");
//     container.insertAdjacentElement("afterbegin", header);
//   });

// 1. select the form
const form = document.querySelector("form");
// 2. listen to submit
form.addEventListener("submit", (event) => {
  // we need the email
  const email = document.querySelector("#email").value;
  // we need the password
  const password = document.querySelector("#password").value;

  event.preventDefault();
  // console.log(email, password);

  const requestDetails = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": "reqres_4e6046c68a394d8584083e3b15aac1ae",
    },
    body: JSON.stringify({ email: email, password: password }),
  };

  fetch("https://reqres.in/api/register", requestDetails)
    .then((response) => {
      if (response.status === 200) {
        Swal.fire({
          title: "Success",
          text: "You are connected",
          icon: "success",
        });
      } else {
        Swal.fire({
          title: "Error!",
          text: "Oups! Something went wrong",
          icon: "error",
        });
      }
    })
    .then((data) => {
      console.log(data);
    });
});
// VendingMachine.refill
