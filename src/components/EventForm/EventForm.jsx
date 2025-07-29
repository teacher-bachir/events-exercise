import { useRef } from 'react';
import './EventForm.css';

export default function EventForm({ onEventAdded, onClose }) {
    const titleRef = useRef();

    const handleSubmit = (event) => {
        event.preventDefault();

        onEventAdded({ title: titleRef.current.value });
        onClose();
    };

    return (
        <div className='event-form' onClick={onClose}>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='enter title' ref={titleRef} />
                <button>add event</button>
            </form>
        </div>
    )
}
