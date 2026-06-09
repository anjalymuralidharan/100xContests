t=[
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" }
]

t1=[]
for(let i=0;i<t.length;i++)
{
    let found=false;
    for(let j=0;j<t1.length;j++)
    {
        if(t[i].id===t1[j].id)
        {
            console.log(t[i])
            found=true;
        }
    }
if(found===false)
{
    t1.push(t[i])
} 
}

console.log(t1)