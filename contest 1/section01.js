let a=[[1,2,3,4], [5,6,7,8], [10,4,2,1], [1], [-10, 8]]
let sum=[]
for(let i=0;i<a.length;i++)
{
    let s=0
    for(let j=0;j<a[i].length;j++)
    {
        s=s+a[i][j];
    }
    if(s<0)
    {
        sum[i]=0;
    }
    else
        {
            sum[i]=s;
        }
}
console.log(sum)