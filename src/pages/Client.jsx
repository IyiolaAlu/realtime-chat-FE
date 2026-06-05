import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const Client = () => {
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isJoin, setIsJoin] = useState(false);

  const socketRef = useRef(null)

  useEffect(()=>{
    const token = localStorage.getItem('token')

    socketRef.current = io('http://localhost:5002/',{
      auth: {token: token}
    })
    console.log(socketRef.current);

    socketRef.current.on('connect', ()=>{
      setIsJoin(true)
      console.log(socketRef.current.id);
      
    })
    
    socketRef.current.on('receive-message', (data)=>{
        console.log('data.socketId:', data.socketId)
  console.log('my socketId:', socketRef.current.id)
  console.log('isOwn:', data.socketId === socketRef.current.id)
      const isOwn = data.socketId === socketRef.current.id
      setMessages(prev=> [...prev, {...data, isOwn }])
    })
     socketRef.current.on('message-history', (history)=>{
        setMessages(history)
      })

    return ()=> socketRef.current.disconnect()

  },[])
 
 const handleMessages = ()=>{
    socketRef.current.emit('send-message', message)
    console.log(socketRef.current);
    
 }

  const handleRoom = ()=>{
    socketRef.current.emit('join-room', room, message=>{
      console.log(message);
      
    })
    
 }

 useEffect(()=>{
console.log(messages);

 },[messages])

  return (
    <>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            {/* Header */}
            <div className="text-center mb-4">
              <div className="display-4 mb-2">💬</div>
              <h1 className="h2 fw-bold">Chat Room</h1>
              <p className="text-muted">Connect with others in real-time</p>
            </div>

            {/* Join Room Section */}
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-white py-3">
                <h5 className="mb-0 fw-semibold">Join a Room</h5>
              </div>
              <div className="card-body">
                <div className="input-group">
                  <input
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    type="text"
                    className="form-control"
                    id="room"
                    placeholder="Enter room name..."
                  />
                  <button onClick={handleRoom} className="btn btn-primary">Join</button>
                </div>
              </div>
            </div>

            {/* Chat Messages Area */}
            <div className="card shadow-sm">
              <div className="card-header bg-white py-3">
                <h5 className="mb-0 fw-semibold">Messages</h5>
              </div>
              <div className="card-body p-0">
                <div
                  className="p-3"
                  style={{ height: "400px", overflowY: "auto" }}
                >
                  {messages.map((message, index) => (
                    <div key={index} className={message.isOwn ? 'message-own' : 'message-other'}>
                      <p>{message?.user?.lastName || 'User'}: {message.content}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card-footer bg-white">
                <div className="input-group">
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    type="text"
                    className="form-control"
                    id="message"
                    placeholder="Type your message..."
                  />
                  <button onClick={handleMessages} className="btn btn-primary">
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Client;
