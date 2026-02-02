function getWeather() {
    let city = document.getElementById("cityInput").value;

    if(city === "") {
        document.getElementById("result").innerHTML = "City name";
        return;
    }

    let apiKey = "bc95a555c96041ed99970949220107";
    let url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    fetch(url)
    .then(response => response.json())
    .then(data => {
        if(data.error) {
            document.getElementById("result").innerHTML = "Not a City";
        } else {
            document.getElementById("result").innerHTML = `
                <b>City:</b> ${data.location.name} <br>
                <b>Region:</b> ${data.location.region} <br>
                <b>Country:</b> ${data.location.country} <br>
                <b>Temperature:</b> ${data.current.temp_c} °C <br>
            `;
        }
    })
    .catch(error => {
        document.getElementById("result").innerHTML = "Error";
        console.log(error);
    });
}