t=[
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
]
tran={}
for(let i=0;i<t.length;i++)
{
    let user = t[i].user
    if(tran[user]){
        tran[user] += t[i].amount
    } else {
         tran[user] = t[i].amount
    }
}
console.log(tran)