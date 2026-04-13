import { SolverHandler } from '../utils/solverHandler';
import { Logger } from '../utils/utils';


const logger = new Logger('debug');
const solverHandler = new SolverHandler(5, 1,
    // 'example1.data',
    'input1.data',
    lineProcessor,
    solver);

let isIdRange = true;
const rangeMap: [number, number][] = [];
const ingredientList: number[] = [];

function lineProcessor(line: string): void {
    if (line.trim().length === 0) {
        isIdRange = false;
        return;
    } else if(isIdRange) {
        const [newRangeLow, newRangeHigh] = line.split('-').map(t => +t);
        rangeMap.push([newRangeLow, newRangeHigh]);
    } else {
        ingredientList.push(+line);
    }
}

function solver(): string | number {
    return ingredientList.filter(id => isBetweenAnyRange(id, rangeMap)).length;
}

function isBetweenAnyRange(id: number, rangeMap: [number, number][]): boolean {
    return rangeMap.filter(m => {
        return m[0] <= id && m[1] >= id;
    }).length > 0;
}

solverHandler.solve();
