document.getElementById('calcForm').addEventListener('submit', function(e) {
    const hours = document.querySelector('input[name="c_hours"]').value;

    if (hours < 1) {
        alert("يرجى إدخال عدد ساعات صحيح");
        e.preventDefault();
    }
});
