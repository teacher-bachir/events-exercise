import { useEffect, useRef, useState } from 'react'
import './Day.css'
import EventForm from '../EventForm/EventForm';
import { addEvent } from '../../services/events.service';

/**
 * 
 * @param {{date:Date, events: string[]}} param0 
 * @returns 
 */
export default function Day({ date, isCurrentMonth, events = [] }) {
    const [showForm, setShowForm] = useState(false);
    const [currentEvents, setCurrentEvents] = useState([]);
    const titleRef = useRef();

    useEffect(() => {
        setCurrentEvents(events);
    }, [events]);

    const handleEventAdded = async ({ title }) => {
        const newEvent = await addEvent({ title: title, start: date, end: date });
        setCurrentEvents([...currentEvents, newEvent]);
    };

    return (
        <div className='day' style={{
            backgroundColor: date.getDay() === 6 ? 'lightgreen' : !isCurrentMonth && 'whitesmoke',
            color: !isCurrentMonth && 'gray'
        }}
            onClick={() => setShowForm(true)}>
            <p>{date.getDate()}</p>
            {currentEvents.length !== 0 && <p>{currentEvents.length} events</p>}
            {showForm && <EventForm onClose={() => setShowForm(false)} onEventAdded={handleEventAdded} />}
        </div>
    )
}
