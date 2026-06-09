roles={ admin:["read","write"], user:["read"], staff: ["write"]}
checkRole="user",
action="write"
let f=0;
for(let key in roles)
{
    if(key===checkRole)
    {
        for(let value in roles[key])
        {
            if(value===action)
            {
                f=1;
            }
        }
    }
}
if(f===1)
{
    console.log("true")
}
else
{
    console.log("false")
}