import React, { useState, useEffect } from "react";
import { Clock, Plus, Trash2 } from "lucide-react";
import "./App.css";

function App() {
  const [activities, setActivities] = useState([]);

  const [inputText, setInputText] = useState("");

  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  const addActivity = () => {
    if (inputText.trim() !== "") {
      const newActivity = {
        id: Date.now(),
        text: inputText,
        time: new Date().toLocaleTimeString(),
      };

      setActivities([newActivity, ...activities]);
      setInputText("");
    }
  };

  const deleteActivity = (id) => {
    setActivities(activities.filter((item) => item.id !== id));
  };

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h1>Daily Tracker</h1>
          <div className="clock-badge">
            <Clock size={16} /> {time}
          </div>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="What did you do?"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addActivity()}
          />
          <button onClick={addActivity}>
            <Plus size={20} />
          </button>
        </div>

        <div className="list-container">
          {activities.length === 0 ? (
            <p className="empty-msg">No activities yet. Add one!</p>
          ) : (
            activities.map((item) => (
              <div key={item.id} className="list-item">
                <div className="item-info">
                  <span className="item-time">{item.time}</span>
                  <span className="item-text">{item.text}</span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => deleteActivity(item.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
