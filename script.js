const apiKey = "1e0c8b5f99a6486d893191411261807";

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if(city===""){
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(data.error){

            alert(data.error.message);
            return;

        }

        document.getElementById("weatherCard").style.display="block";

        document.getElementById("location").innerHTML=
        `${data.location.name}, ${data.location.country}`;

        document.getElementById("temp").innerHTML=
        `${data.current.temp_c}°C`;

        document.getElementById("condition").innerHTML=
        data.current.condition.text;

        document.getElementById("humidity").innerHTML=
        data.current.humidity+"%";

        document.getElementById("wind").innerHTML=
        data.current.wind_kph+" km/h";

        document.getElementById("time").innerHTML=
        data.location.localtime;

        document.getElementById("icon").src=
        "https:"+data.current.condition.icon;

    }

    catch(error){

        alert("Unable to fetch weather.");

    }

}