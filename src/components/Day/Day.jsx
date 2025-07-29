import { useEffect, useRef, useState } from 'react'
import './Day.css'
import EventForm from '../EventForm/EventForm';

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

    const handleEventAdded = ({ title }) => {
        const newEvent = { _id: Date.now(), title: title, start: date, end: date };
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
            {showForm && <EventForm onClose={(event) => { setShowForm(false); event.stopPropagation() }} onEventAdded={handleEventAdded} />}
        </div>
    )
}
