import './Calender.css'
import Day from '../Day/Day'

export default function Calender() {
    const days = Array(30).fill(0);

    return (
        <div className='calender'>
            {days.map((day, i) => <Day key={i} />)}
        </div>
    )
}
