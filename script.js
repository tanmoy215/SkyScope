let btn = document.querySelector('#search-btn');

btn.addEventListener('click', function () {
  let input = document.querySelector('#city-input').value.trim();
  let tom = document.querySelector('#tom');
  
  if (input.length === 0) {
    tom.textContent = "Please provide a valid city name!";
    tom.style.color = "red";
    tom.style.fontWeight = "bold";
    return;
  } else {
    tom.textContent = ""; // Clear the message if the input is valid
  }

  let city_name = document.querySelector('#city-name');
  let temp = document.querySelector('#temperature');
  let description = document.querySelector('#description');
  let humidity = document.querySelector('#humidity');
  let wind_kph = document.querySelector('#wind-speed');
  let country = document.querySelector('#Country');

  let url = `http://api.weatherapi.com/v1/current.json?key=108f6ab5df7f4c9b87252636252601&q=${input}&aqi=no
  `;
    async function fun(){
       try{
          let res = await fetch(url);
          let data = await res.json();
           city_name.innerHTML = data.location.name;
           country.innerHTML = `Country: ${data.location.country}`
           description.innerHTML = `Description: ${data.current.condition.text}`;
           temp.innerHTML = `Temperature: ${data.current.temp_c} °C`
           wind_kph.innerHTML = `Wind Speed: ${data.current.wind_kph} km/h`
           humidity.innerHTML = `Humidity: ${data.current.humidity}%`
       }catch(err){
              console.log("error : ",err.message);
              tom.textContent = "Please provide a valid city name!";
    tom.style.color = "red";
    tom.style.fontWeight = "bold";
       }
    }
  
    fun();
  
});
