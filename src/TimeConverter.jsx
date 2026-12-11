import {useState, useRef} from "react";
import {ToastContainer,toast} from "react-toastify";

function TimeConverter()
{

const rTime=useRef();

const [time,setTime]=useState("");
const [source,setSource]=useState("hour");
const [target,setTarget]=useState("hour");
const [msg,setMsg]=useState("");


const hTime=(event)=>{setTime(event.target.value);}
const hSource=(event)=>{setSource(event.target.value);}
const hTarget=(event)=>{setTarget(event.target.value);}

const convert=(event)=>{
	event.preventDefault();

	if (time===""){
		toast.error("Time shud not be empty");
		rTime.current.focus();
		setMsg("");
		return;
	}

	let t=parseFloat(time);
	let ans=0.0;
	let res="";

	if (source==="hour")
	{
		if (target==="hour")
		{
			ans=t;
			res=t+" hours = "+ans.toFixed(2)+" hours";
		}
		else if (target==="minute")
		{
			ans=t*60;
			res=t+" hours = "+ans.toFixed(2)+" minutes";
		}
		else if (target==="second")
		{
			ans=t*60*60;
			res=t+" hours = "+ans.toFixed(2)+" seconds";
		}
	}
	else if (source==="minute")
	{
		if (target==="hour")
		{
			ans=t/60;
			res=t+" minutes = "+ans.toFixed(2)+" hours";
			setMsg(ans);
		}
		else if (target==="minute")
		{
			ans=t;
			res=t+" minutes = "+ans.toFixed(2)+" minutes";
		}
		else if (target==="second")
		{
			ans=t*60;
			res=t+" minutes = "+ans.toFixed(2)+" seconds";
		}
	}
	else if (source==="second")
	{
		if (target==="hour")
		{
			ans=t/3600;
			res=t+" seconds = "+ans.toFixed(2)+" hours";
		}
		else if (target==="minute")
		{
			ans=t/60;
			res=t+" seconds = "+ans.toFixed(2)+" minutes";
		}
		else if (target==="second")
		{
			ans=t;
			res=t+" seconds = "+ans.toFixed(2)+" seconds";
		}
	}
	setMsg(res);
}

	return(
	<>
		<h1> Time Converter </h1>
		<ToastContainer/>
		<div className="fc">
			<form onSubmit={convert}>
				<label> Time </label>
				<input type="number"
					step="0.01"
					placeholder="Enter Time"
					ref={rTime}
					onChange={hTime}
				/>
				<br/><br/>
				<label> Source </label>
				<select onChange={hSource} >
					<option value="hour">Hour</option>
					<option value="minute">Minute</option>
					<option value="second">Second</option>
				</select>
				<label> Target </label>
				<select onChange={hTarget} >
					<option value="hour">Hour</option>
					<option value="minute">Minute</option>
					<option value="second">Second</option>
				</select>
				<br/><br/>
				<input type="submit"
					value="Convert"
				/>
			</form>
		</div>
		<br/><br/>
		<h2> {msg} </h2>
	</>
	);
}

export default TimeConverter;