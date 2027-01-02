import { useState } from "react";
import s from "./demo.module.css";

const services = [
  { name:"Initial consultation", minutes:30 },
  { name:"Planning session", minutes:60 },
];
const days = [
  { date:"Mon 8 Feb", times:["09:00","10:30","14:00","16:00"] },
  { date:"Tue 9 Feb", times:["08:30","11:00","13:00","15:30"] },
  { date:"Wed 10 Feb", times:["09:30","11:30","14:30","16:00"] },
];

export function Reserve() {
  const [service, setService] = useState(0);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(0);
  const [confirmed, confirm] = useState(false);
  const selected = services[service];
  const appointment = days[day];
  return <div className={s.reserve}>
    <div className={s.bar}><b className={s.logo}>reserve.</b><small>Demo availability · February 2027</small></div>
    <div className={s.booking}>
      <small>BOOK AN APPOINTMENT</small>
      <h4 aria-live="polite">{confirmed ? "Appointment selected." : "Find a time that works for you."}</h4>
      {!confirmed && <>
        <label>Service
          <select value={service} onChange={e => setService(Number(e.target.value))}>
            {services.map(({name, minutes}, i) => <option key={name} value={i}>{name} · {minutes} min</option>)}
          </select>
        </label>
        <fieldset><legend>Choose a date</legend>
          {days.map(({date},i) => <button key={date} aria-pressed={day===i}
            onClick={() => {setDay(i); setTime(0);}}>{date}</button>)}
        </fieldset>
        <fieldset><legend>Available times · EAT</legend>
          {appointment.times.map((slot,i) => <button key={slot} aria-pressed={time===i} onClick={() => setTime(i)}>{slot}</button>)}
        </fieldset>
      </>}
      <div className={s.summary} role="status">
        <strong>{selected.name}</strong> · {selected.minutes} minutes · Online
        <p>{appointment.date} 2027 at {appointment.times[time]} EAT</p>
      </div>
      <button className={s.buy} onClick={() => confirm(!confirmed)}>{confirmed ? "Change selection" : "Continue →"}</button>
      <small>Demonstration only. No actual appointment has been booked.</small>
    </div>
  </div>;
}
