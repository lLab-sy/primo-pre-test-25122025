import { merge } from './merge';

describe('merge function', () => {
  test('should merge three non-empty arrays correctly', () => {
    const collection_1 = [1, 3, 5, 7];
    const collection_2 = [8, 6, 4, 2];
    const collection_3 = [0, 9, 10];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test('should handle empty arrays', () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [];
    const collection_3: number[] = [];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([]);
  });

  test('should handle when only collection_1 has values', () => {
    const collection_1 = [1, 2, 3, 4];
    const collection_2: number[] = [];
    const collection_3: number[] = [];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([1, 2, 3, 4]);
  });

  test('should handle when only collection_2 has values', () => {
    const collection_1: number[] = [];
    const collection_2 = [5, 4, 3, 2, 1];
    const collection_3: number[] = [];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([1, 2, 3, 4, 5]);
  });

  test('should handle when only collection_3 has values', () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [];
    const collection_3 = [10, 20, 30];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([10, 20, 30]);
  });

  test('should handle arrays with duplicate values', () => {
    const collection_1 = [1, 2, 3];
    const collection_2 = [3, 2, 1];
    const collection_3 = [2, 3, 4];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([1, 1, 2, 2, 2, 3, 3, 3, 4]);
  });

  test('should handle arrays with negative numbers', () => {
    const collection_1 = [-5, -2, 0, 3];
    const collection_2 = [10, 5, 1, -1];
    const collection_3 = [-3, 2, 8];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([-5, -3, -2, -1, 0, 1, 2, 3, 5, 8, 10]);
  });

  test('should handle single element arrays', () => {
    const collection_1 = [5];
    const collection_2 = [3];
    const collection_3 = [7];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([3, 5, 7]);
  });

  test('should handle large arrays', () => {
    const collection_1 = [1, 4, 7, 10, 13, 16, 19];
    const collection_2 = [20, 17, 14, 11, 8, 5, 2];
    const collection_3 = [3, 6, 9, 12, 15, 18];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  });

  test('should handle arrays with same values in all collections', () => {
    const collection_1 = [5, 5, 5];
    const collection_2 = [5, 5, 5];
    const collection_3 = [5, 5, 5];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5]);
  });
});
