
async function generateTrip() {

const destination = document.getElementById("destination").value;
const budget = document.getElementById("budget").value;
const days = document.getElementById("days").value;
const mood = document.getElementById("mood").value;
const companion = document.getElementById("companion").value;

if(destination==="" || budget==="" || days===""){
alert("Please fill all fields");
return;
}

document.getElementById("aiResult").innerHTML="Generating your AI Trip...";
document.getElementById("weatherResult").innerHTML="Loading weather...";

getWeather(destination);

const prompt = `
You are an expert AI Travel Planner.

Create a personalized travel itinerary.

Destination: ${destination}

Budget: ₹${budget}

Days: ${days}

Mood: ${mood}

Companion: ${companion}

Generate:

🌍 Best places to visit

🍽 Local foods

🗓 Day-wise itinerary

🎒 Packing list

💰 Budget breakdown

💎 Hidden gems

⚠ Safety tips

Keep it simple and easy to read.
`;

try {

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }
                ]
            })
        }
    );

    const data = await response.json();

    console.log(data); // Check the response in the browser console

    if (!response.ok) {
        document.getElementById("aiResult").innerHTML =
            JSON.stringify(data, null, 2); 
        return;
    }

    const result = data.candidates[0].content.parts[0].text;

    document.getElementById("aiResult").innerHTML = result;

} catch (error) {

    console.error(error);

    document.getElementById("aiResult").innerHTML = error.message;

}

}

async function getWeather(city){

try{

const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`);

const data=await response.json();

document.getElementById("weatherResult").innerHTML=`

🌡 Temperature : ${data.main.temp} °C

☁ Weather : ${data.weather[0].main}

💧 Humidity : ${data.main.humidity} %

🌬 Wind : ${data.wind.speed} m/s

`;

}catch{

document.getElementById("weatherResult").innerHTML="Weather not found.";

}

}
function copyTrip(){

const text=document.getElementById("aiResult").innerText;

navigator.clipboard.writeText(text);

alert("Trip copied successfully!");

}

function downloadTrip(){

const text=document.getElementById("aiResult").innerText;

const blob=new Blob([text],{type:"text/plain"});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="AI_Travel_Plan.txt";

link.click();

}

function openMap(){

const destination=document.getElementById("destination").value;

window.open(`https://www.google.com/maps/search/${destination}`);

}