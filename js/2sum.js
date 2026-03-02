let arr = [2,3,6,7,8];
let sum=12,flag=false;

let set=new Set();
for(let i=0;i<arr.length;i++){
    if(set.has(sum-arr[i])){
        flag=true;
    }
    set.add(arr[i]);
}

console.log(flag);