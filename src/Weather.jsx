import { useState } from "react"
import "./Weather.css"

function Weather() {

const [date,setDate] = useState("")
const [month,setMonth] = useState("")
const [year,setYear] = useState("")

const [dateData,setDateData] = useState(null)
const [monthData,setMonthData] = useState([])
const [stats,setStats] = useState(null)

const DELHI = {
lat:28.6139,
lon:77.2090
}


const searchDate = async () => {

if(!date){
alert("Select Date")
return
}

const url =
`https://archive-api.open-meteo.com/v1/archive?latitude=${DELHI.lat}&longitude=${DELHI.lon}&start_date=${date}&end_date=${date}&hourly=temperature_2m,relative_humidity_2m,pressure_msl&timezone=Asia%2FKolkata`

const res = await fetch(url)

const data = await res.json()

const h = data.hourly

if(!h){
alert("No data")
return
}

setDateData({

condition:"Normal",

temperature:h.temperature_2m[0],
humidity:h.relative_humidity_2m[0],
pressure:h.pressure_msl[0]

})

}



const searchMonth = async () => {

if(!month){
alert("Enter Month")
return
}

const m = month.padStart(2,'0')

const start=`2020-${m}-01`
const end=`2020-${m}-28`

const url =
`https://archive-api.open-meteo.com/v1/archive?latitude=${DELHI.lat}&longitude=${DELHI.lon}&start_date=${start}&end_date=${end}&hourly=temperature_2m,relative_humidity_2m,pressure_msl&timezone=Asia%2FKolkata`

const res = await fetch(url)

const data = await res.json()

const h=data.hourly

if(!h){
alert("No data")
return
}

let list=[]

for(let i=0;i<20;i++){

if(h.temperature_2m[i]){

list.push({

date:h.time[i],

temperature:h.temperature_2m[i],

humidity:h.relative_humidity_2m[i],

pressure:h.pressure_msl[i]

})

}

}

setMonthData(list)

}


const searchStats = async () => {

if(!year){
alert("Enter Year")
return
}

const url =
`https://archive-api.open-meteo.com/v1/archive?latitude=${DELHI.lat}&longitude=${DELHI.lon}&start_date=${year}-01-01&end_date=${year}-12-31&hourly=temperature_2m&timezone=Asia%2FKolkata`

const res = await fetch(url)

const data = await res.json()

const temps=data.hourly.temperature_2m

if(!temps){
alert("No data")
return
}

const sorted=[...temps].sort((a,b)=>a-b)

const high=Math.max(...temps)
const low=Math.min(...temps)
const median=sorted[Math.floor(sorted.length/2)]

setStats({

high,
median,
low

})

}



return(

<div className="container">

<h1>Weather Data System</h1>


<div className="box">

<h2>Search By Date</h2>

<div>

<input
type="date"
onChange={(e)=>setDate(e.target.value)}
/>

<button onClick={searchDate}>
Search
</button>

</div>


{dateData && (

<div className="result">

<p>Temperature : {dateData.temperature} °C</p>
<p>Humidity : {dateData.humidity} %</p>
<p>Pressure : {dateData.pressure} hPa</p>
<p>Condition : {dateData.condition}</p>

</div>

)}

</div>



<div className="box">

<h2>Search By Month</h2>

<div>

<input
type="number"
placeholder="Month (1-12)"
onChange={(e)=>setMonth(e.target.value)}
/>

<button onClick={searchMonth}>
Search
</button>

</div>


{monthData.length>0 && (

<table>

<thead>

<tr>

<th>Date</th>
<th>Temp</th>
<th>Humidity</th>
<th>Pressure</th>

</tr>

</thead>

<tbody>

{monthData.map((d,i)=>(

<tr key={i}>

<td>{d.date}</td>
<td>{d.temperature}</td>
<td>{d.humidity}</td>
<td>{d.pressure}</td>

</tr>

))}

</tbody>

</table>

)}

</div>



<div className="box">

<h2>Temperature Stats</h2>

<div>

<input
type="number"
placeholder="Year (e.g 2020)"
onChange={(e)=>setYear(e.target.value)}
/>

<button onClick={searchStats}>
Search
</button>

</div>


{stats && (

<div className="result">

<p>Highest : {stats.high} °C</p>
<p>Median : {stats.median} °C</p>
<p>Minimum : {stats.low} °C</p>

</div>

)}

</div>


</div>

)

}

export default Weatherimport { useState } from "react"
import "./Weather.css"

function Weather() {

const [date,setDate] = useState("")
const [month,setMonth] = useState("")
const [year,setYear] = useState("")

const [dateData,setDateData] = useState(null)
const [monthData,setMonthData] = useState([])
const [stats,setStats] = useState(null)

const DELHI = {
lat:28.6139,
lon:77.2090
}


const searchDate = async () => {

if(!date){
alert("Select Date")
return
}

const url =
`https://archive-api.open-meteo.com/v1/archive?latitude=${DELHI.lat}&longitude=${DELHI.lon}&start_date=${date}&end_date=${date}&hourly=temperature_2m,relative_humidity_2m,pressure_msl&timezone=Asia%2FKolkata`

const res = await fetch(url)

const data = await res.json()

const h = data.hourly

if(!h){
alert("No data")
return
}

setDateData({

condition:"Normal",

temperature:h.temperature_2m[0],
humidity:h.relative_humidity_2m[0],
pressure:h.pressure_msl[0]

})

}



const searchMonth = async () => {

if(!month){
alert("Enter Month")
return
}

const m = month.padStart(2,'0')

const start=`2020-${m}-01`
const end=`2020-${m}-28`

const url =
`https://archive-api.open-meteo.com/v1/archive?latitude=${DELHI.lat}&longitude=${DELHI.lon}&start_date=${start}&end_date=${end}&hourly=temperature_2m,relative_humidity_2m,pressure_msl&timezone=Asia%2FKolkata`

const res = await fetch(url)

const data = await res.json()

const h=data.hourly

if(!h){
alert("No data")
return
}

let list=[]

for(let i=0;i<20;i++){

if(h.temperature_2m[i]){

list.push({

date:h.time[i],

temperature:h.temperature_2m[i],

humidity:h.relative_humidity_2m[i],

pressure:h.pressure_msl[i]

})

}

}

setMonthData(list)

}


const searchStats = async () => {

if(!year){
alert("Enter Year")
return
}

const url =
`https://archive-api.open-meteo.com/v1/archive?latitude=${DELHI.lat}&longitude=${DELHI.lon}&start_date=${year}-01-01&end_date=${year}-12-31&hourly=temperature_2m&timezone=Asia%2FKolkata`

const res = await fetch(url)

const data = await res.json()

const temps=data.hourly.temperature_2m

if(!temps){
alert("No data")
return
}

const sorted=[...temps].sort((a,b)=>a-b)

const high=Math.max(...temps)
const low=Math.min(...temps)
const median=sorted[Math.floor(sorted.length/2)]

setStats({

high,
median,
low

})

}



return(

<div className="container">

<h1>Weather Data System</h1>


<div className="box">

<h2>Search By Date</h2>

<div>

<input
type="date"
onChange={(e)=>setDate(e.target.value)}
/>

<button onClick={searchDate}>
Search
</button>

</div>


{dateData && (

<div className="result">

<p>Temperature : {dateData.temperature} °C</p>
<p>Humidity : {dateData.humidity} %</p>
<p>Pressure : {dateData.pressure} hPa</p>
<p>Condition : {dateData.condition}</p>

</div>

)}

</div>



<div className="box">

<h2>Search By Month</h2>

<div>

<input
type="number"
placeholder="Month (1-12)"
onChange={(e)=>setMonth(e.target.value)}
/>

<button onClick={searchMonth}>
Search
</button>

</div>


{monthData.length>0 && (

<table>

<thead>

<tr>

<th>Date</th>
<th>Temp</th>
<th>Humidity</th>
<th>Pressure</th>

</tr>

</thead>

<tbody>

{monthData.map((d,i)=>(

<tr key={i}>

<td>{d.date}</td>
<td>{d.temperature}</td>
<td>{d.humidity}</td>
<td>{d.pressure}</td>

</tr>

))}

</tbody>

</table>

)}

</div>



<div className="box">

<h2>Temperature Stats</h2>

<div>

<input
type="number"
placeholder="Year (e.g 2020)"
onChange={(e)=>setYear(e.target.value)}
/>

<button onClick={searchStats}>
Search
</button>

</div>


{stats && (

<div className="result">

<p>Highest : {stats.high} °C</p>
<p>Median : {stats.median} °C</p>
<p>Minimum : {stats.low} °C</p>

</div>

)}

</div>


</div>

)

}

export default Weather
