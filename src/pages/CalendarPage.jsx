import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

export default function CalendarPage() {

  const today = new Date();

  const [month, setMonth] = useState(
    today.getMonth()
  );

  const [year, setYear] = useState(
    today.getFullYear()
  );

  const [selectedDate, setSelectedDate] =
    useState(null);

  const [eventName, setEventName] =
    useState("");

  const [events, setEvents] = useState(() => {
    return JSON.parse(
      localStorage.getItem(
        "calendarEvents"
      )
    ) || {};
  });

  useEffect(() => {

    localStorage.setItem(
      "calendarEvents",
      JSON.stringify(events)
    );

  }, [events]);

  const months = [
    "January","February","March",
    "April","May","June",
    "July","August","September",
    "October","November","December"
  ];

  const firstDay =
    new Date(year, month, 1).getDay();

  const totalDays =
    new Date(
      year,
      month + 1,
      0
    ).getDate();

  const saveEvent = () => {

    if (
      !selectedDate ||
      !eventName.trim()
    ) return;

    const key =
      `${year}-${month + 1}-${selectedDate}`;

    setEvents({
      ...events,
      [key]: [
        ...(events[key] || []),
        {
          id: Date.now(),
          title: eventName
        }
      ]
    });

    setEventName("");
  };

  const deleteEvent = (
    dateKey,
    id
  ) => {

    setEvents({
      ...events,
      [dateKey]:
        events[dateKey].filter(
          event =>
            event.id !== id
        )
    });
  };

  const renderDays = () => {

    const cells = [];

    for (
      let i = 0;
      i < firstDay;
      i++
    ) {
      cells.push(
        <div
          key={`empty-${i}`}
          className="calendar-cell empty"
        />
      );
    }

    for (
      let day = 1;
      day <= totalDays;
      day++
    ) {

      const key =
        `${year}-${month + 1}-${day}`;

      cells.push(

        <div
          key={day}
          className={
            selectedDate === day
              ? "calendar-cell selected"
              : "calendar-cell"
          }
          onClick={() =>
            setSelectedDate(day)
          }
        >

          <div className="date-number">
            {day}
          </div>

          {(events[key] || []).map(
            event => (

            <div
              key={event.id}
              className="event-tag"
            >
              {event.title}
            </div>

          ))}
        </div>
      );
    }

    return cells;
  };

  const selectedKey =
    `${year}-${month + 1}-${selectedDate}`;

  return (
    <div className="layout">

      <Sidebar />

      <div className="content">

        <h1>Calendar</h1>

        <div className="calendar-header">

          <button
            onClick={() => {

              if(month===0){
                setMonth(11);
                setYear(year-1);
              }
              else{
                setMonth(month-1);
              }

            }}
          >
            ◀
          </button>

          <h2>
            {months[month]} {year}
          </h2>

          <button
            onClick={() => {

              if(month===11){
                setMonth(0);
                setYear(year+1);
              }
              else{
                setMonth(month+1);
              }

            }}
          >
            ▶
          </button>

        </div>

        <div className="weekday-row">

          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>

        </div>

        <div className="calendar-grid">
          {renderDays()}
        </div>

        <div className="card">

          <h3>
            Selected Date:
            {" "}
            {selectedDate || "-"}
          </h3>

          <input
            placeholder="Event Name"
            value={eventName}
            onChange={(e)=>
              setEventName(
                e.target.value
              )
            }
          />

          <button
            onClick={saveEvent}
          >
            Save Event
          </button>

        </div>

        <br />

        {selectedDate && (

          <div className="card">

            <h3>
              Events
            </h3>

            {(events[selectedKey] || [])
              .map(event => (

              <div
                key={event.id}
                className="event-row"
              >

                <span>
                  {event.title}
                </span>

                <button
                  onClick={() =>
                    deleteEvent(
                      selectedKey,
                      event.id
                    )
                  }
                >
                  Delete
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}