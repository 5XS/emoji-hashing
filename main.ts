export function ultraEmojiHash(text: string, length: number = 16): string {
    const ranges: [number, number][] = [
        [0x1F600, 0x1F64F], // Emoticons
        [0x1F300, 0x1F5FF], // Misc Symbols
        [0x1F680, 0x1F6FF], // Transport
        [0x1F900, 0x1F9FF]  // Supplemental Symbols
    ];

    const pool: number[] = [];
    for (const [start, end] of ranges) {
        for (let i = start; i <= end; i++) {
            pool.push(i);
        }
    }

    let h = 0xCBF29CE484222325n; // FNV offset basis
    const prime = 0x100000001B3n;  // FNV prime

    const data = new TextEncoder().encode(text);
    for (const byte of data) {
        h ^= BigInt(byte);
        h = (h * prime) & 0xFFFFFFFFFFFFFFFFn;
    }

    function mix(n: bigint): bigint {
        n ^= (n >> 33n);
        n = (n * 0xff51afd7ed558ccdn) & 0xFFFFFFFFFFFFFFFFn;
        n ^= (n >> 33n);
        n = (n * 0xc4ceb9fe1a85ec53n) & 0xFFFFFFFFFFFFFFFFn;
        n ^= (n >> 33n);
        return n;
    }

    const result: string[] = [];
    let state = mix(h);
    const poolLength = BigInt(pool.length);

    for (let i = 0; i < length; i++) {
        const index = Number(state % poolLength);
        result.push(String.fromCodePoint(pool[index]));

        state = mix(state + BigInt(i) + 0x9E3779B9n); // golden ratio
    }

    return result.join("");
}

// Example
const key1 = "password123";

console.log(`Key 1: ${ultraEmojiHash(key1)}`);
