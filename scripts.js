document.addEventListener("DOMContentLoaded", function() {
      document.querySelector("form").addEventListener("submit", function(event) { 
          let email = document.getElementById("email").value.trim(); //Collect input
          let msg;

          if (email === "") {   //the conditions
              msg = `Please enter a valid email address`;
              event.preventDefault();  //prevents page from refreshing
          } else {
              msg = `Thank you! Your email address ${email} has been added to our mailing list!`;
              event.preventDefault();
          }

          document.querySelector(".message").textContent = msg;  //changes message
      }); 
    });
