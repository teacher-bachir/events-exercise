import './Calender.css'
import Day from '../Day/Day'
import { useEffect, useState } from 'react';

export default function Calender() {
    const [days, setDays] = useState([]);

    useEffect(() => {
        const days = [];

        const now = new Date();
        const currentMonth = now.getMonth();

        let firstDate = new Date(now.getFullYear(), currentMonth);
        firstDate.setDate(firstDate.getDate() - firstDate.getDay());

        let endDate = new Date(now.getFullYear(), currentMonth + 1, 0);
        endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));

        console.log(firstDate);
        console.log(endDate);

        for (let i = firstDate; i <= endDate; i.setDate(i.getDate() + 1)) {
            days.push({
                date: new Date(i),
                isCurrentMonth: i.getMonth() === currentMonth,
                events: []
            });
        }

        setDays(days);
    }, [])


    return (
        <div className='calender'>
            {days.map((day, i) => <Day key={i} {...day} />)}
        </div>
    )
}
