import './Calender.css'
import Day from '../Day/Day'
import { useEffect, useState } from 'react';
import { getAllEvents } from '../../services/events.service';

export default function Calender() {
    const [days, setDays] = useState([]);
    const [events, setEvents] = useState([]);

    const createDaysArray = () => {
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
        return days;
    };

    const initEvents = async (days) => {
        try {
            const data = await getAllEvents();

            const fullEvents = data.flatMap(x => {
                const arr = [];
                for (let i = new Date(x.start); i <= new Date(x.end); i.setDate(i.getDate() + 1)) {
                    arr.push({
                        date: new Date(i),
                        event: { _id: x._id, title: x.title }
                    });
                }
                return arr;
            });

            const map = Object.groupBy(fullEvents, ev => ev.date.toLocaleDateString());

            const copy = [...days];
            for (const key of Object.keys(map)) {
                const dayIndex = copy.findIndex(d => d.date.toLocaleDateString() === key);
                if (dayIndex !== -1) {
                    copy[dayIndex] = { ...copy[dayIndex], events: map[key].map(full => full.event) }
                }
            }
            setDays(copy);
        } catch (error) {
            console.log(error.message);
        }
    }

    useEffect(() => {
        const daysArray = createDaysArray();
        initEvents(daysArray);
    }, []);

    return (
        <div className='calender'>
            {days.map((day, i) => <Day key={day.date.toLocaleDateString()} {...day} />)}
        </div>
    )
}
