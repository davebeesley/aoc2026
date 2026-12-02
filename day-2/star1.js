const fs = require('fs');
const input = fs.readFileSync('../inputs/day-2.txt').toString();

const sequence = 'roygbv';

let lastWaypoint = undefined;
let totalDistance = 0;

Array.from(input).forEach((waypoint) => {
    waypointIndex = sequence.indexOf(waypoint);
    lastWaypointIndex = lastWaypoint ? sequence.indexOf(lastWaypoint) : 0;

    totalDistance += waypointIndex > lastWaypointIndex ? waypointIndex - lastWaypointIndex : (sequence.length - lastWaypointIndex) + waypointIndex;

    lastWaypoint = waypoint;
})

console.log(totalDistance);