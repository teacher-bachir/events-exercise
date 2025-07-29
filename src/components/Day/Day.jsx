import { useEffect, useRef, useState } from 'react'
import './Day.css'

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


    const handleSubmit = (event) => {
        event.preventDefault();

        const newEvent = { _id: Date.now(), title: titleRef.current.value, start: date, end: date };
        setCurrentEvents([...currentEvents, newEvent]);

        setShowForm(false);
    };

    return (
        <div className='day' style={{
            backgroundColor: date.getDay() === 6 ? 'lightgreen' : !isCurrentMonth && 'whitesmoke',
            color: !isCurrentMonth && 'gray'
        }}
            onClick={() => setShowForm(true)}>
            <p>{date.getDate()}</p>
            {currentEvents.length !== 0 && <p>{currentEvents.length} events</p>}
            {showForm && (<form onSubmit={handleSubmit}>
                <input type="text" placeholder='enter title' ref={titleRef} />
                <button>add event</button>
            </form>)}
        </div>
    )
}
