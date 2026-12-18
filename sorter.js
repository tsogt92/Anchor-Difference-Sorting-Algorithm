
function anchorDifferenceSort(numbers) {
    if (numbers.length <= 1) return numbers;

    let anchor1 = Math.min(...numbers);
    let anchor2 = Math.max(...numbers);

    let result = [anchor1];

    if (anchor1 !== anchor2) {
        result.push(anchor2);
    }

    for (const number of numbers) {
        if (number === anchor1 || number === anchor2) continue;

        if (number < anchor1) {
            result.unshift(number);
            anchor1 = number;
        } else if (number > anchor2) {
            result.push(number);
            anchor2 = number;
        } else {
            result.push(number);
        }
    }

    let changed = true;

    while (changed) {
        changed = false;

        for (let i = 0; i < result.length - 1; i++) {
            if (result[i] > result[i + 1]) {
                [result[i], result[i + 1]] =
                    [result[i + 1], result[i]];
                changed = true;
            }
        }
    }

    return result;
}

// Generate 10,000 random numbers.
const numbers = Array.from(
    { length: 10000 },
    () => Math.floor(Math.random() * 20001) - 10000
);

// Sort using ADS.
const sorted = anchorDifferenceSort(numbers);

// Display both lists.
document.getElementById("old-list").textContent =
    numbers.join(", ");

document.getElementById("sorted-list").textContent =
    sorted.join(", ");
