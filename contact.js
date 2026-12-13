"use strict";
const getElement = selector => document.querySelector(selector);

const clearMessages = () => {
    getElement("#name").nextElementSibling.textContent = "";
    getElement("#email").nextElementSibling.textContent = "";
    getElement("#phone").nextElementSibling.textContent = "";
    getElement("#zip").nextElementSibling.textContent = "";
    getElement("#dob").nextElementSibling.textContent = "";
};

document.addEventListener("DOMContentLoaded", () => {
    const form = getElement("form");

    // turn off default HTML validation messages
    form.noValidate = true;

    // attach invalid event handler for form controls
    for (let element of form.elements) {
        element.addEventListener("invalid", evt => {
            const elem = evt.currentTarget;
            const msg = elem.title ? elem.title :
                elem.validationMessage;

            const span = elem.nextElementSibling;
            if (span) span.textContent = msg;
        });
    }

    form.addEventListener("submit", evt => {
        clearMessages();

        // validate email and phone
        const email = getElement("#email");
        const phone = getElement("#phone");

        email.setCustomValidity("");

        if (email.value === "" && phone.value === "") {
            email.setCustomValidity("Please enter an email or phone.");
        } else if (!email.checkValidity()) {
            email.setCustomValidity("Please enter a valid email.");
        }

        // validate date of birth
        const dobElement = getElement("#dob");
        const dob = new Date(dobElement.value + "T00:00:00");
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        if (dobElement.value === "") {
            dobElement.setCustomValidity("Please enter your date of birth.");
        } else if (dob >= today) {
            dobElement.setCustomValidity("DOB must be in the past.");
        } else {
            dobElement.setCustomValidity("");
        }

        // validate form
        if (!form.checkValidity()) {
            evt.preventDefault();
        }
    });

    getElement("#reset").addEventListener("click", () => {
        clearMessages();
        getElement("#email").setCustomValidity("");
        getElement("#dob").setCustomValidity("");
        getElement("#name").focus();
    });
});