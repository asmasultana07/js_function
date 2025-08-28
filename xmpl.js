/**
 * @param {number} rowsCount
 * @param {number} colsCount
 * @return {Array<Array<number>>}
 */
Array.prototype.snail = function (rowsCount, colsCount) {
    if((rowsCount * colsCount) !== number.length) {
        return [];
    }
    let arr = [];
    for(let j = 0; j < rowsCount; j++) {
        arr.push(Array(colsCount).fill(0));
    }

    let reverse = false, index = 0;
    for (let h = 0; h < colsCount; ++h) {
        if(!reverse) {
            for(let i = 0; i < rowsCount; i++) {
                arr[i][h] = this[index++];
            }
        }
        else {
            for(let i = rowsCount - 1; i >= 0; --i) {
                arr[i][h] = this[index++];
            }
        }
        reverse = !reverse;
    }
    return arr;
}



/**
 * const arr = [1,2,3,4];
 * arr.snail(1,4); // [[1,2,3,4]]
 */