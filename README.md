# Seminar-Flow
SeminarFlow is a smart college seminar block management system that uses custom Interval Trees for clash-free room booking, Segment Trees for occupancy monitoring, and Union of Intervals Trees for optimizing power and AC operating duration. Built using HTML, CSS, and JavaScript to demonstrate practical applications of advanced data structures.

# SeminarFlow | College Seminar Block Management System

SeminarFlow is a web-based seminar block management system that demonstrates practical applications of advanced interval-based data structures. It enables clash-free room reservations, estimates occupancy at any given time, and calculates the required operating duration of shared power and air conditioning facilities.

Developed as a Unit II project for the Algorithm Design course, M.Tech Software Engineering.

## Features

- **Room booking:** Reserve seminar rooms by date, start time, end time and expected attendance.
- **Clash detection:** Reject overlapping bookings in the same room while allowing consecutive bookings.
- **Occupancy monitoring:** Query the total scheduled headcount at any minute and view peak occupancy.
- **Utility runtime:** Calculate total daily power and AC operating durations without double-counting overlapping events.
- **Booking management:** View, filter and cancel reservations.
- **Interactive dashboard:** Visualize room schedules, occupancy trends and utility operating windows.

## Data Structures Used

All three data structures are implemented from scratch in JavaScript, without external data structure libraries.

| Feature | Data Structure | Application |
|---|---|---|
| Clash-free room booking | Interval Tree | Detects overlapping time intervals in the same room. |
| Occupancy monitoring | Segment Tree | Performs weighted range updates and point queries. |
| Power and AC runtime | Tree for Union of Intervals | Computes the combined length of occupied time intervals. |

### 1. Interval Tree — Room Booking

An augmented binary search tree stores bookings ordered by their starting times. Each node stores the booking interval and the maximum ending time of its subtree. This additional information allows the search to skip subtrees that cannot contain an overlapping booking.

Two intervals overlap when:

```text
existing.start < requested.end
AND
requested.start < existing.end
```

Bookings are represented as half-open intervals [start, end), allowing one event to begin exactly when another ends.

### 2. Segment Tree — Occupancy Monitoring

A day is divided into 1,440 minute slots. Each booking contributes its expected attendance to its time interval using a range-add operation. The segment tree stores lazy update values and subtree maxima.

A point query returns the total expected attendance at a particular minute. The maximum value stored at the root gives the peak occupancy for the day.

For example, if three simultaneously active events have 85, 58 and 36 attendees, the estimated occupancy is 179 people.

### 3. Tree for Union of Intervals — Utility Runtime

The union tree maintains a coverage count and covered length for each node. If a node's entire interval is covered, its length is counted once regardless of how many events overlap it. Otherwise, the covered lengths of its children are added.

For example, events scheduled from 09:00–11:00 and 10:00–12:00 require a combined power runtime of three hours, rather than four hours.

The AC schedule includes 15 minutes of pre-cooling before each booking and 10 minutes of operation afterward, limited to the selected calendar day.

## Time Complexity

Let n be the number of bookings in a room, h the height of the interval tree and M = 1,440 the number of minute slots in a day.

| Operation | Time Complexity |
|---|---|
| Interval tree insertion | O(h), worst case O(n) |
| Interval tree overlap query | O(h), worst case O(n) |
| Segment tree range update | O(log M) |
| Segment tree point query | O(log M) |
| Segment tree peak query | O(1) |
| Union tree interval update | O(log M) |
| Union tree total covered length query | O(1) |

These complexities describe individual tree operations. The prototype rebuilds the indexes from the selected day's bookings when rendering the dashboard or after a cancellation. The interval tree implementation is not self-balancing.

## System Workflow

```mermaid
flowchart TD
    A[User enters booking details] --> B[Validate date, time and capacity]
    B --> C{Interval tree detects overlap?}
    C -->|Yes| D[Reject booking and show conflict]
    C -->|No| E[Save reservation]
    E --> F[Update segment tree]
    E --> G[Update union tree]
    F --> H[Compute occupancy and peak]
    G --> I[Compute power and AC runtime]
    H --> J[Refresh dashboard]
    I --> J
```

## Technology Stack

| Component | Technology |
|---|---|
| User interface | HTML5 and CSS3 |
| Application logic | JavaScript ES modules |
| Data structures | Custom JavaScript implementations |
| Data storage | Browser LocalStorage |
| Automated tests | Node.js built-in test runner |

## Project Structure

```text
SeminarFlow/
├── dist/
│   ├── index.html     # Website layout
│   ├── styles.css     # Styling and responsive design
│   ├── app.js         # Application logic and tree integration
│   └── trees.js       # Interval, segment and union trees
├── package.json       # Project scripts
├── tests.mjs          # Automated data structure tests
└── README.md          # Project documentation
```

## Installation and Usage

### Prerequisites

- Python 3 (for running the local web server)
- A modern web browser
- Node.js (optional, for automated testing)

### Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code or a terminal.
3. Start the local web server:

```bash
python -m http.server 8080 --directory dist
```

On Windows, if the python command is unavailable, use:

```bash
py -m http.server 8080 --directory dist
```

4. Open [http://localhost:8080](http://localhost:8080) in your browser.

No external libraries or npm package installation are required.

## Testing

With Node.js installed, run the following command from the project root:

```bash
npm test
```

The automated tests cover interval overlap detection, adjacent intervals, weighted occupancy and peak queries, coverage length, merged intervals and interval removal. Segment tree and union tree results are also checked against brute-force minute-by-minute calculations.

### Demo Scenarios

With the initial sample bookings for the day:

| Scenario | Expected Result |
|---|---|
| Book A101 from 10:00 to 11:00 | Rejected due to an existing booking |
| Book A101 from 11:30 to 12:00 | Accepted; no overlap |
| Query occupancy at 10:30 | 179 scheduled attendees before changes |
| Review initial power runtime | 7 hours 30 minutes |
| Review initial AC runtime | 7 hours 55 minutes |
| Cancel a booking | Dashboard and all indexes are refreshed |

## Limitations and Future Enhancements

- Occupancy is an estimate based on expected attendance, not real-time sensor readings.
- Reservations are stored locally in the browser, not in a shared multi-user database.
- The runtime report estimates operating duration, not actual electricity consumption or cost.
- The four demo rooms and AC operating buffers are prototype assumptions.

Future improvements could include a shared backend with atomic booking validation, authentication, real-time occupancy sensors, self-balancing interval trees, and energy consumption dashboards.




