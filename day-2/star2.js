const fs = require('fs');
const input = fs.readFileSync('../inputs/day-2.txt').toString();

const sequence = "roygbv";
let priority = [(sequence[0]), ...Array.from(sequence.substring(1)).reverse()];

const sortedInput = Array.from(input).sort((a, b) => {
    if (priority.indexOf(a) < priority.indexOf(b)) return -1;
    if (priority.indexOf(a) > priority.indexOf(b)) return 1;

    return 0
});

let lastWaypoint = undefined;
let totalDistance = 0;

Array.from(sortedInput).forEach((waypoint, index) => {
    waypointIndex = sequence.indexOf(waypoint);
    lastWaypointIndex = lastWaypoint ? sequence.indexOf(lastWaypoint) : 0;

    if (waypointIndex > lastWaypointIndex) {
        totalDistance += waypointIndex - lastWaypointIndex;
    } else {
        totalDistance += (sequence.length - lastWaypointIndex) + waypointIndex;
    }

    lastWaypoint = waypoint;
})

console.log(totalDistance);

