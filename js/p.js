let n=100;

let p=[];
for(let i=2;i<=n;i++){
    if(!p[i]){
        for(let j=i*i;j<=n;j+=i){
            p[j]=true;
        }
        console.log(i);
    }
}