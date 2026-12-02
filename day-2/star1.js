const fs = require('fs');
const input = fs.readFileSync('../inputs/day-2.txt').toString();

const sequence = 'roygbv';

let lastWaypoint = undefined;
let totalDistance = 0;

Array.from(input).forEach((waypoint, index) => {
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