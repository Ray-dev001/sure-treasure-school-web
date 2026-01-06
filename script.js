document.getElementById("enrollForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Enrollment submitted successfully!");
    this.reset();
});