let a=[10, 25, 8, 99, 67];
let large=a[0]
let sl=0
for(let i=0;i<a.length;i++)
{
    if(large<a[i])
    {
        large=a[i];
    }
}
for(let i=0;i<a.length;i++)
{
    if(sl<a[i]&&a[i]!=large)
    {
        sl=a[i];
    }
}
console.log(sl)