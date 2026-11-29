import { map, OperatorFunction } from 'rxjs';
export const doubleValues: OperatorFunction<number, number> = map((value) => value * 2);
