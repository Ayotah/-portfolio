email= document.getElementById(email).value
Name = document.getElementById(nme).value
message= document.getElementById(message).value
btn = document.getElementById(btn).value




document.addEventListener("DOMContentLoaded", () => {
    document.querySelector('form#sendmail').addEventListener('submit', (e) => {
        e.preventDefault();
        const form = JSON.parse(getFormData());

        {

            emailjs.send("service_wpgs65f", "template_llc3cvy", {
                   name: form.name,
                  emal: form.email,
                    message: form.message,
                   
                })
                .then(function(response) {
                   alert('your message was sent successfully!!!!')
                }, function(error) {
                    console.log('FAILED...', error);
                    alert('An error occurred while sending the email.');
                });

        }

    });

});
