import { SolverHandler } from '../utils/solverHandler';
import { Logger, sum } from '../utils/utils';


const logger = new Logger('info');
const solverHandler = new SolverHandler(3, 1,
    //'example2.data',
    'input1.data',
    lineProcessor,
    solver);

const batteryBanks: number[][] = [];
function lineProcessor(line: string) {
    batteryBanks.push(line.split('').map(t => +t));

}
function solver() {
    return batteryBanks.map(banks => findBiggestJoltage(banks)).reduce(sum, 0);

}

function findBiggestJoltage(bank: number[]): number {
    for (let i = 99; i > 10; i--) {
        const firstDigitIndex = bank.findIndex(b => b === (i / 10) >> 0);
        const lastDigitIndex = bank.findLastIndex(b => b === i % 10);
        if (firstDigitIndex > -1 && lastDigitIndex > -1 && firstDigitIndex < lastDigitIndex) {
            logger.debug(`joltage found ${i} with indexes ${firstDigitIndex} and ${lastDigitIndex} in bank ${bank.join('')}`);
            return i;
        }
    }
    return 11;
}

solverHandler.solve();
