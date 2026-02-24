
document.addEventListener("DOMContentLoaded", function() {
    const enrolment = localStorage.getItem("enrolmentNumber");
    document.getElementById("displayEnrolment").textContent = enrolment;
});


document.getElementById("electiveForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const selected = document.querySelector('input[name="elective"]:checked');

    if(selected) {
        localStorage.setItem("selectedElective", selected.value);
        document.getElementById("message").textContent =
            "Elective '" + selected.value + "' saved successfully!";
    }
});