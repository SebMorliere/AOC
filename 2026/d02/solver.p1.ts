const input = `brrgoooogrovgvrovoobovrrorogbbvbovrvvoobgvobrvorgbvorgbvooorrbbvbboorvrbrbbgoogorvogrgvvobvbovogvrogooobbgoggroorrobrvobvbborbboovobvgvgvobovrrovvgggrorobvrggorgoggrrovobgrborrorggrgvoborrbggvorgvgooobooogbrrgvvvgbovvbgrgobrvvogbrvvoggvgogbogbogvbrvorbvorvoobobvgobvgbvrgorbobrogggrgogovrobbrgrgrgogbgogvovbvboorgbvgbvvbogvrgggvorvoggvbrrrrgbvbgbboobborbovgogvoobgbgrborgooogvvrrbvovobbvgvgvbovovgbrvbggvrogrovvbgbvbgobobbrbrorrbobvbbgorogggoggggovrbbobvvrvvbbrogobgvrvrbrvgvvggoorrbbogbvrrrbbogrggoborgrobvoobbgvbgbgogvvbvbvbvrrvorbrbbbggvgbggggbvobobogrvvbrgrobvvgoggbbvrgbbrogrooobvoogoovbvovbvobovbgoobvogvovborvrvrorgooorbogggoooggogbrvvgovrbbvborovbbvrrbvvgoggrgvoggbrbobgoggorgbgvgggooovooroorobgooggbobogvoooggogorggorgovgovgoboooggbgoggbgogobrggrovgbrovrgvovvvorogoobgovbrvvogbvbrgborooogrbbovgrbborvorgvgbbooogrvgborvbgvvvrrboorggoggrorogbvroggobovvgbgvvbgrvrobovvrggbovvvrobboogovvgbgogvgbbgobbbbgbg`;
const examples: {program: string, expectedResult: number}[] = [
    {program: 'obbvb', expectedResult: 16},
    {program: 'roygbv', expectedResult: 11},
    {program: 'vbgyor', expectedResult: 30},
    {program: 'vvvvvv', expectedResult: 35},
];

function inputProcessor(input: string) {
    const waypoints = 'roygbv';
    let actualPosition = 'r';
    let totalMove = 0;

    input.split('')
        .filter(n => n !== '')
        .forEach(nextWP => {
            const indexAP = waypoints.indexOf(actualPosition);
            const indexNextWP = waypoints.indexOf(nextWP);
            if (indexAP < indexNextWP) {
                totalMove += (indexNextWP - indexAP);
            } else if (indexAP === indexNextWP) {
                totalMove += waypoints.length;
            } else if (indexAP > indexNextWP) {
                totalMove += (waypoints.length - indexAP + indexNextWP);
            }
            actualPosition = nextWP;
        });
    return totalMove;
}

function getResponse(...args: any): string | number {
    if (args.length !== 1) {
        throw new Error('Incorrect number of args');
    }
    return inputProcessor(args[0]);
}

const examplesRes = examples.map((example) => ([getResponse(example.program), example.expectedResult]));
if (examplesRes.every(exampleRes => exampleRes[0] === exampleRes[1])) {
    console.log('all tests passed!');
    console.log('>>> response for real input:', getResponse(input));
} else {
    console.log('One or more tests didn\'t pass! Check ');
    examplesRes.forEach((exRes, i) => {
        if (exRes[0] !== exRes[1]) {
            console.log(`program '${examples[i].program}': expected result '${exRes[1]}' but got '${exRes[0]}'`);
        }
    });
}
