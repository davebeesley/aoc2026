const fs = require('fs');
const input = fs.readFileSync('../inputs/day-2.txt').toString();

const sequence = "roygbv";
let priority = [(sequence[0]), ...Array.from(sequence.substring(1)).reverse()];

const sortedInput = Array.from(input).sort((a, b) => priority.indexOf(a) - priority.indexOf(b));

let lastWaypoint = undefined;
let totalDistance = 0;

Array.from(sortedInput).forEach((waypoint) => {
    waypointIndex = sequence.indexOf(waypoint);
    lastWaypointIndex = lastWaypoint ? sequence.indexOf(lastWaypoint) : 0;

    totalDistance += waypointIndex > lastWaypointIndex ? waypointIndex - lastWaypointIndex : (sequence.length - lastWaypointIndex) + waypointIndex;

    lastWaypoint = waypoint;
})

console.log(totalDistance);

