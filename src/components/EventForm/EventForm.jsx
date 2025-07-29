import { useRef } from 'react';
import './EventForm.css';

export default function EventForm() {
    const titleRef = useRef();

    const handleSubmit = (event) => {
        event.preventDefault();
    };
  
    return (
      <div className='event-form'>
          <form onSubmit={handleSubmit}>
                <input type="text" ref={titleRef} />
                <button>add event</button>
          </form>
    </div>
  )
}
