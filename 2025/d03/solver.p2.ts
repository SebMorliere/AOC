import { SolverHandler } from '../utils/solverHandler';
import { Logger, sum } from '../utils/utils';


const logger = new Logger('debug');
const solverHandler = new SolverHandler(3, 2,
    // 'example1.data',
    'input1.data',
    lineProcessor,
    solver);

const batteryBanks: number[][] = [];
function lineProcessor(line: string) {
    batteryBanks.push(line.split('').map(t => +t));

}
function solver() {
    const size = 12;
    return batteryBanks
        .map(bank => {
            logger.debug([
                `initial input - bank: ${bank.join('')} (${bank.length}) - size: ${12}`,
            ].join(' '));
            return +findBiggestJoltage(bank, [], bank.slice(bank.length - size, bank.length)).join('');
        })
        .map(v => {
            logger.debug(v);
            return v;
        })
        .reduce(sum, 0);

}

function findBiggestJoltage(bank: number[], left: number[], right: number[]): number[] {
    if (right.length === 0) {
        logger.debug(
            `>>> res: ${left.join('')}·${right.join('')} (final - all jolts exploited ${bank.join('')})
        `);
        return [...left, ...right];
    }

    const leftBank = bank.slice(0, bank.length - right.length);

    const biggestLeftJoltageIndex = indexOfBiggerOrEqualValueOnTheLeft(leftBank, right[0]);

    if (biggestLeftJoltageIndex > -1) {
        const newBank: number[] = bank.slice(biggestLeftJoltageIndex + 1, bank.length);
        const newLeft: number[] = [...left, bank[biggestLeftJoltageIndex]];
        const newRight: number[] = right.slice(1);
        logger.debug([
            `${bank.join('')}  sep: ${left.join('')}·${right.join('')}`,
            `rep: ${right[0]} with ${bank[biggestLeftJoltageIndex]} (idx ${biggestLeftJoltageIndex})`,
            `>>> inter-res: ${newLeft.join('')}·${newRight.join('')} (temp)`,
        ].join(' '));
        return findBiggestJoltage(newBank, newLeft, newRight);
    } else {
        const res = [...left, ...right];
        logger.debug(
            `>>> res: ${left.join('')}·${right.join('')} (final - no more power from ${bank.join('')})
        `);
        return res;
    }
}

function indexOfBiggerOrEqualValueOnTheLeft(bank: number[], min: number): number {
    const workingBank = [...bank];
    const biggestValue = workingBank.sort((a, b) => b - a)[0];
    if (biggestValue >= min) {
        return bank.indexOf(biggestValue);
    } else {
        return -1;
    }
}

solverHandler.solve();
