function calculateBMI() {
    const height = document.getElementById("height").value / 100;
    const weight = document.getElementById("weight").value;
    const age = document.getElementById("age").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;

    if (height <= 0 || weight <= 0 || age <= 0) {
        alert("Please enter valid details");
        return;
    }

    const bmi = (weight / (height * height)).toFixed(1);

    document.getElementById("bmiValue").innerText = bmi;
    document.getElementById("resultBox").style.display = "block";

    document.querySelectorAll("tr").forEach(row => row.classList.remove("highlight"));

    let category = "", advice = "", image = "";

    if (bmi < 18.5) {
        category = "Underweight";
        advice = "Increase calorie intake and strength training.";
        image = gender === "male"
            ? "https://cdn-icons-png.flaticon.com/512/3048/3048122.png"
            : "https://cdn-icons-png.flaticon.com/512/3048/3048124.png";
        document.getElementById("under").classList.add("highlight");
    }
    else if (bmi < 25) {
        category = "Normal Weight";
        advice = "Excellent! Maintain your lifestyle.";
        image = gender === "male"
            ? "https://cdn-icons-png.flaticon.com/512/3048/3048127.png"
            : "https://cdn-icons-png.flaticon.com/512/3048/3048129.png";
        document.getElementById("normal").classList.add("highlight");
    }
    else if (bmi < 30) {
        category = "Overweight";
        advice = "Focus on cardio and balanced nutrition.";
        image = gender === "male"
            ? "https://cdn-icons-png.flaticon.com/512/3048/3048133.png"
            : "https://cdn-icons-png.flaticon.com/512/3048/3048135.png";
        document.getElementById("over").classList.add("highlight");
    }
    else if (bmi < 40) {
        category = "Obesity Class II";
        advice = "Structured fitness and medical guidance recommended.";
        image = gender === "male"
            ? "https://cdn-icons-png.flaticon.com/512/3048/3048140.png"
            : "https://cdn-icons-png.flaticon.com/512/3048/3048142.png";
        document.getElementById("obese").classList.add("highlight");
    }
    else {
        category = "Obesity Class III";
        advice = "Seek professional medical support.";
        image = gender === "male"
            ? "https://cdn-icons-png.flaticon.com/512/3048/3048144.png"
            : "https://cdn-icons-png.flaticon.com/512/3048/3048146.png";
        document.getElementById("extreme").classList.add("highlight");
    }

    document.getElementById("bmiCategory").innerText = category;
    document.getElementById("bmiAdvice").innerText = advice;
    document.getElementById("bodyImage").src = image;
}
