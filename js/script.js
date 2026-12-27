function printLine(count) {
    let line = '';
    //Mistake 3 — Creating a variable without let or const
    for (let i = 1; i <= count; i++) {
        line += '⭐';
    }

    console.log(line);
}

for (let i = 1; i <= 4; i++) {
    printLine(i);
}