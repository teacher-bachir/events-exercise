import './Calender.css'
import Day from '../Day/Day'
import { useEffect, useState } from 'react';

export default function Calender() {
    const [days, setDays] = useState([]);

    useEffect(() => {
        const days = [];

        const now = new Date();
        const firstDate = new Date(now.getFullYear(), now.getMonth());
        const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

        console.log(firstDate);
        console.log(endDate);

        for (let i = firstDate.getDate(); i <= endDate.getDate(); i++) {
            days.push({
                date: new Date(now.getFullYear(), now.getMonth(), i),
                isCurrentMonth: true,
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
