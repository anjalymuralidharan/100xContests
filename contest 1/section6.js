t=[
  { id: 1, category: "electronics", price: 100 },
  { id: 2, category: "clothes", price: 50 },
  { id: 3, category: "electronics", price: 200 }
]
t1={}
for(let i=0;i<t.length;i++)
{
    let category= t[i].category;
    if(t1[category]){
        t1[category] += t[i].price;
    } else
    {
         t1[category] = t[i].price;
    }
}
console.log(t1)