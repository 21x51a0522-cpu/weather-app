async function fetchWeather(event){

    event.preventDefault();

    const cityField =
        document.getElementById("city-field");

    const cityValue =
        cityField.value.trim();

    if(cityValue === ""){
        alert("City name required");
        return;
    }

    const cityRule = /^[A-Za-z\s]+$/;

    if(!cityRule.test(cityValue)){
        alert("Enter valid city");
        return;
    }

    const loader =
        document.getElementById("spinner-box");

    loader.style.display = "inline-block";

    const endpoint =
        `https://api.weatherapi.com/v1/forecast.json?key=930bce3227bb459086e63050261105&q=${cityValue}&days=7`;

    try{

        const apiResponse =
            await fetch(endpoint);

        const weatherInfo =
            await apiResponse.json();

        if(weatherInfo.error){
            alert(weatherInfo.error.message);
            return;
        }

        renderWeather(weatherInfo);

    }
    catch(err){

        alert("Unable to fetch weather");

    }
    finally{

        loader.style.display = "none";

        cityField.value = "";

    }
}



function openSearchBox(){

    document.getElementById("welcome-panel")
        .style.display = "none";

    document.getElementById("search-panel")
        .style.display = "block";
}



function renderWeather(info){

    let hourlyCards = "";

    const todayHours =
        info.forecast.forecastday[0].hour;

    for(let index = 0; index < todayHours.length; index += 3){

        hourlyCards += `

            <div class="col text-center border-end">

                <small>
                    ${todayHours[index].time.split(" ")[1]}
                </small>

                <div>
                    <img src="https:${todayHours[index].condition.icon}">
                </div>

                <h6 class="mt-2">
                    ${todayHours[index].temp_c}°C
                </h6>

            </div>

        `;
    }



    let weeklyCards = "";

    info.forecast.forecastday.forEach((dayItem,pos)=>{

        const currentDate =
            new Date(dayItem.date);

        const label =
            pos === 0
            ? "Today"
            : currentDate.toLocaleDateString("en-US",{
                weekday:"long"
            });

        weeklyCards += `

            <div class="d-flex justify-content-between align-items-center py-3 border-bottom">

                <h6>${label}</h6>

                <img src="https:${dayItem.day.condition.icon}" width="40">

                <span>
                    ${dayItem.day.condition.text}
                </span>

                <strong>
                    ${dayItem.day.maxtemp_c}° /
                    ${dayItem.day.mintemp_c}°
                </strong>

            </div>

        `;
    });



    const finalUI = `

        <div class="row g-4">

            <!-- LEFT -->
            <div class="col-lg-8">

                <div class="glass-card p-4">

                    <div class="row align-items-center">

                        <div class="col-md-8">

                            <h2>
                                ${info.location.name}
                            </h2>

                            <p class="text-info">
                                ${info.current.condition.text}
                            </p>

                            <div class="city-temp">
                                ${info.current.temp_c}°C
                            </div>

                            <p>
                                Feels like
                                ${info.current.feelslike_c}°C
                            </p>

                        </div>

                        <div class="col-md-4 text-center">

                            <img src="https:${info.current.condition.icon}"
                                width="140">

                        </div>

                    </div>

                </div>



                <div class="glass-card p-4 mt-3">

                    <h5 class="mb-4">
                        Hourly Forecast
                    </h5>

                    <div class="row forecast-box">

                        ${hourlyCards}

                    </div>

                </div>



                <div class="glass-card p-4 mt-3">

                    <div class="row g-4">

                        <div class="col-md-6">

                            <p>
                                <i class="fa-solid fa-wind"></i>
                                Wind
                            </p>

                            <h4>
                                ${info.current.wind_kph} km/h
                            </h4>

                        </div>



                        <div class="col-md-6">

                            <p>
                                <i class="fa-solid fa-droplet"></i>
                                Moisture
                            </p>

                            <h4>
                                ${info.current.humidity}%
                            </h4>

                        </div>



                        <div class="col-md-6">

                            <p>
                                <i class="fa-solid fa-temperature-high"></i>
                                Feels
                            </p>

                            <h4>
                                ${info.current.feelslike_c}°C
                            </h4>

                        </div>



                        <div class="col-md-6">

                            <p>
                                <i class="fa-solid fa-sun"></i>
                                UV
                            </p>

                            <h4>
                                ${info.current.uv}
                            </h4>

                        </div>

                    </div>

                </div>

            </div>



            <!-- RIGHT -->
            <div class="col-lg-4">

                <div class="glass-card p-4 side-panel">

                    <h5 class="mb-4">
                        Weekly Weather
                    </h5>

                    ${weeklyCards}

                </div>

            </div>

        </div>

    `;

    document.getElementById("weather-area")
        .innerHTML = finalUI;
}