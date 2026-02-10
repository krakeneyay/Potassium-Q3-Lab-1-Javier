const G = 6.67 * (10**-11);

function calculateTime() {
    let radius = parseFloat (document.getElementById("input-radius").value);
    let massOfStar = parseFloat (document.getElementById("input-massofstar").value);
    let time = Math.sqrt ((4*(Math.PI**2)*(radius**3)) / (G * massOfStar));

    let output = `The calculated orbital period is ${time}`;
    document.getElementById("result-time").innerText = output;
}