import { useState } from 'react';

import "./roomlistitem.css";

const RoomListItem = ({ key, roomName, onJoin }) => {

    const [capacity, setCapacity] = useState("0/10");

    return (
        <div className="room-list-item" onClick={() => onJoin(roomName)}>
            <div className='room-name'>{roomName}</div>
            <div className='capacity'>{capacity}</div>
        </div>
    );
};

export default RoomListItem;