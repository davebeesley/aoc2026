const fs = require('fs');
const input = fs.readFileSync('../inputs/day-1.txt').toString().split("\n");

const bottomThree = (array) => {
    const counts = new Map();

    array.forEach((item, index) => {
        const entry = counts.get(item);

        if (entry) {
            entry.count += 1;
        } else {
            counts.set(item, { count: 1, firstIndex: index});
        }
    });

    return [...counts.entries()]
        .map(([item, data]) => ({
            item,
            count: data.count,
            firstIndex: data.firstIndex
        }))
        .sort((a, b) => b.count - a.count || a.firstIndex - b.firstIndex)
        .slice(-3)
        .map(({ item, count }) => ({ item, count }));
}

console.log(
    bottomThree(input)
        .map((item) => parseInt(item.item))
        .reduce((result, value) => result * value)
);
