import { useState } from "react";

interface TicketCounterProps {
    movieTitle: string;
    maxTickets: number;
}

function TicketCounter({movieTitle, maxTickets}: TicketCounterProps){
    // состояние количества выбранных билетов
    const [ticketCount, setTicketCount] = useState<number>(0);

    // обновление количества билетов
    const handleAddTicket = () =>{
        setTicketCount((prev)=>{ // prev - текущее значение состояния
            if (prev >= maxTickets){
                return prev;
            }
            return prev + 1;
        });
    };

    // удаление билета
    const handleRemoveTicket = () => {
        setTicketCount((prev)=>{
            return Math.max(0, prev - 1);
        });
    };

    return (
        <section>
            <h4>{movieTitle}</h4>
            <button onClick={handleRemoveTicket}>-1 билет</button>
            <button onClick={handleAddTicket}>+1 билет</button>
        </section>
    );
}
export default TicketCounter;