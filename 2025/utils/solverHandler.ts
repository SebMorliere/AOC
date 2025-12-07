import { Observable, Subscriber } from 'rxjs';
import fs from 'fs';
import readline from 'readline';
import { Logger } from './utils';

export class SolverHandler {
    private readonly start: number;
    private readonly logger = new Logger();

    constructor(private day: number,
                private part: number,
                private inputFile: string,
                private lineProcessor: (data: string, index: number) => void,
                private solverFn: () => string | number) {
        this.logger.info(`Init puzzle solver \x1b[42m[Day ${this.day} - Part ${this.part}]\x1b[0m`);
        this.start = new Date().getTime();
    }

    solve() {
        this.logger.info(`Start solving...`);
        let index = 0;
        const fileName = this.inputFile.startsWith('./d')
            ? this.inputFile
            : `./d${this.day.toString().padStart(2, '0')}/${this.inputFile}`;
        this.fileReader(fileName).subscribe({
            next: data => this.lineProcessor(data, index++),
            error: err => {
                this.logger.error(`ERROR while reading input file ${this.inputFile}:`, err);
            },
            complete: () => {
                const res = this.solverFn();
                const elapsed = new Date().getTime() - this.start;
                this.logger.info(`Puzzle response (${elapsed}ms) >>> \x1b[44m  ${res}  \x1b[0m`);
            },
        });
    }

    private fileReader(fileName: string): Observable<string> {
        this.logger.info(`Using input file: \x1b[42m${this.inputFile}\x1b[0m`);
        const stream: fs.ReadStream = fs.createReadStream(fileName, { encoding: 'utf-8', autoClose: true });
        const lineReaderEmitter: readline.Interface = readline.createInterface({
            input: stream,
            crlfDelay: Infinity
        });

        return new Observable((observer: Subscriber<string>) => {
            lineReaderEmitter.on('line', line => observer.next(line));
            lineReaderEmitter.on('close', () => observer.complete());
            lineReaderEmitter.on('error', err => observer.error(err));
        });
    }
}