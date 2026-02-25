import { useState } from "react"
import "./Weather.css"

function Weather() {

const [date,setDate] = useState("")
const [month,setMonth] = useState("")
const [year,setYear] = useState("")

const [dateData,setDateData] = useState(null)
const [monthData,setMonthData] = useState([])
const [stats,setStats] = useState(null)


const searchDate = async () => {

const res = await fetch(`http://localhost:5000/weather/date?date=${date}`)
const data = await res.json()

setDateData(data)

}


const searchMonth = async () => {

const res = await fetch(`http://localhost:5000/weather/month?month=${month}`)
const data = await res.json()

setMonthData(data)

}


const searchStats = async () => {

const res = await fetch(`http://localhost:5000/weather/stats?year=${year}`)
const data = await res.json()

setStats(data)

}



return(

<div className="container">


<h1>Weather Data System</h1>



<div className="box">

<h2>Search By Date</h2>

<input
type="date"
onChange={(e)=>setDate(e.target.value)}
/>

<button onClick={searchDate}>
Search
</button>


{dateData && (

<div className="result">

<p>Temperature : {dateData.temperature}</p>

<p>Humidity : {dateData.humidity}</p>

<p>Pressure : {dateData.pressure}</p>

<p>Condition : {dateData.condition}</p>

</div>

)}

</div>



<div className="box">

<h2>Search By Month</h2>

<input
type="number"
placeholder="Month (1-12)"
onChange={(e)=>setMonth(e.target.value)}
/>

<button onClick={searchMonth}>
Search
</button>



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

<input
type="number"
placeholder="Year"
onChange={(e)=>setYear(e.target.value)}
/>

<button onClick={searchStats}>
Search
</button>



{stats && (

<div className="result">

<p>Highest : {stats.high}</p>

<p>Median : {stats.median}</p>

<p>Minimum : {stats.low}</p>

</div>

)}

</div>


</div>

)

}

export default Weather