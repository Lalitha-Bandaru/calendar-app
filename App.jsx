import { useState } from "react";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  addMonths,
  subMonths
} from "date-fns";

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [title, setTitle] = useState("");
  const [reminders, setReminders] = useState([]);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);

  const monthDays = eachDayOfInterval({
    start: monthStart,
    end: monthEnd
  });

  const addReminder = () => {
    if (!title || !selectedDate) return;

    setReminders([
      ...reminders,
      {
        id: Date.now(),
        title,
        date: selectedDate.toDateString()
      }
    ]);

    setTitle("");
  };

  const getReminders = (date) => {
    return reminders.filter(r => r.date === date.toDateString());
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📅 Calendar App</h2>

      {/* MONTH NAVIGATION */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button onClick={() => setCurrentDate(subMonths(currentDate, 1))}>
          ◀ Prev
        </button>

        <h3 style={{ margin: 0 }}>
          {format(currentDate, "MMMM yyyy")}
        </h3>

        <button onClick={() => setCurrentDate(addMonths(currentDate, 1))}>
          Next ▶
        </button>
      </div>

      <br />

      {/* CALENDAR GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: 10
      }}>
        {monthDays.map((day) => (
          <div
            key={day.toString()}
            onClick={() => setSelectedDate(day)}
            style={{
              border: "1px solid gray",
              padding: 10,
              minHeight: 80,
              cursor: "pointer",
              background:
                selectedDate?.toDateString() === day.toDateString()
                  ? "#dff0ff"
                  : "white"
            }}
          >
            <b>{format(day, "d")}</b>

            {getReminders(day).map((r) => (
              <div key={r.id} style={{ fontSize: 12 }}>
                🔔 {r.title}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* ADD REMINDER */}
      <div style={{ marginTop: 20 }}>
        <h3>Add Reminder</h3>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={addReminder} style={{ marginLeft: 10 }}>
          Add
        </button>

        <p>
          Selected Date:{" "}
          {selectedDate ? selectedDate.toDateString() : "None"}
        </p>
      </div>
    </div>
  );
}

export default App;