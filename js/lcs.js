let a = "ace";
let b = "abcde";

let lcs = new Array(b.length + 1);

for (let i = 0; i <= b.length; i++) {
    lcs[i] = new Array(a.length + 1).fill(0);
}

for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {

        lcs[i][j] =
            (b[i - 1] == a[j - 1])
                ? lcs[i - 1][j - 1] + 1
                : Math.max(lcs[i - 1][j], lcs[i][j - 1]);
    }
}

console.log(lcs[b.length][a.length]);