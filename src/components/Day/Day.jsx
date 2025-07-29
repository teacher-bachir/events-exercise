import './Day.css'

export default function Day({ date, events }) {
    return (
        <div className='day'>
            {date.getDate()}
        </div>
    )
}
