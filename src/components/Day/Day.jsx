import './Day.css'

/**
 * 
 * @param {{date:Date, events: string[]}} param0 
 * @returns 
 */
export default function Day({ date, isCurrentMonth, events = [] }) {  
    return (
        <div className='day' style={{
            backgroundColor: date.getDay() === 6 ? 'lightgreen' : !isCurrentMonth && 'whitesmoke',
            color: !isCurrentMonth && 'gray'
        }}>
            <p>{date.getDate()}</p>
            {events.length !== 0 && <p>{events.length} events</p>}
        </div>
    )
}
