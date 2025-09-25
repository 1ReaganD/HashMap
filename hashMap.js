export class HashMap {
    constructor(size = 4, loadFactorLimit = 0.75) {
        this.table = new Array(size);
        this.size = 0;
        this.loadFactorLimit = loadFactorLimit;
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }
        hashCode = hashCode % this.table.length;

        return hashCode;
    }

    set(key, value) {
        const index = this.hash(key);

        if (!this.table[index]) {
            this.table[index] = [];
        }

        for (let pair of this.table[index]) {
            if (pair[0] === key) {
                pair[1] = value;
                return;
            }
        }

        this.table[index].push([key, value]);
        this.size++;

        // Check load factor
        const loadFactor = this.size / this.table.length
        if (loadFactor > this.loadFactorLimit) {
            // console.log("Ime gonga hapa")
            this.resize()
        }
    }

    resize() {
        const oldTable = this.table;

        const newCapacity = this.table.length * 2;
        this.table = new Array(newCapacity);
        this.size = 0;

        // Re-insert all old entries
        for (let bucket of oldTable) {
            if (bucket) {
                for (let items of bucket) {
                    this.set(items[0], items[1])
                }
            }
        }
    }

    get(key) {
        const index = this.hash(key);
        if (!this.table[index]) {
            return null;
        }
        
        for (let i = 0; i < this.table[index].length; i++) {
            if (this.table[index][i][0] === key) {
                return this.table[index][i][1];
            }
        }
    }

    has(key) {
        const index = this.hash(key);

        if (!this.table[index]) {
            return false;
        }
        return true;
    }

    remove(key) {
        const index = this.hash(key);

        if (!this.table[index]) {
            return false;
        }

        for (let i = 0; i < this.table[index].length; i++) {
            if (key === this.table[index][i][0]) {
                this.table[index].splice(i, 1);
                this.size--;
                return true;
            }
        }
    }

    length() {
        return this.size;
    }

    clear() {
        if (!this.table) {
            return "There were no buckets";
        }

        this.table = new Array(this.table.length);
        this.size = 0;
        return true;
    }

    keys() {
        var arrayKeys = [];
        for (const bucket of this.table) {
            if (bucket != undefined) {
                for (const item of bucket) {
                    arrayKeys.push(item[0]);
                }
            }
        }
        return arrayKeys;
    }

    values() {
        var arrayValues = [];
        for (const bucket of this.table) {
            if (bucket != undefined) {
                for (const item of bucket) {
                    arrayValues.push(item[1]);
                }
            }
        }
        return arrayValues;
    }

    entries() {
        var array = [];
        if (this.table) {
            for (const bucket of this.table) {
                if (bucket != undefined) {
                    array.push(bucket);
                }
            }
        }
        return array;
    }
}



class hashSet {
    constructor (size = 4, loadFactorLimit = 0.75) {
        this.table = new Array(size);
        this.size = 0;
        this.loadFactorLimit = loadFactorLimit;
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }
        hashCode = hashCode % this.table.length;

        return hashCode;
    }

    set(key) {
        const index = this.hash(key);

        if (!this.table[index]) {
            this.table[index] = [];
        }

        this.table[index].push(key);
        this.size++;

        const loadFactor = this.size / this.table.length
        if (loadFactor > this.loadFactorLimit) {
            this.resize()
        }
    }

    resize() {
        const oldTable = this.table;

        const newCapacity = this.table.length * 2;
        this.table = new Array(newCapacity);
        this.size = 0;

        // Re-insert all old entries
        for (let bucket of oldTable) {
            if (bucket) {
                for (let item of bucket) {
                    this.set(item)
                }
            }
        }
    }

    get(key) {
        const index = this.hash(key);
        if (!this.table[index]) {
            return null;
        }

        return this.table[index];
    }

    has(key) {
        const index = this.hash(key);

        if (!this.table[index]) {
            return false;
        }
        return true;
    }

    remove(key) {
        const index = this.hash(key);

        if (!this.table[index]) {
            return false;
        }

        this.table[index].splice(0, 1);
        this.size--;
        return true;
    }

    length() {
        return this.size;
    }

    clear() {
        if (!this.table) {
            return "There were no buckets";
        }

        this.table = new Array(this.table.length);
        this.size = 0;
        return true;
    }

    keys() {
        var arrayKeys = [];
        for (const bucket of this.table) {
            if (bucket != undefined) {
                for (const item of bucket) {
                    arrayKeys.push(item);
                }
            }
        }
        return arrayKeys;
    }
}
