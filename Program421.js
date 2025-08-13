function CheckPerfect(no)
{
    let iSum = 0

    for(let i = 1; i <= (no / 2); i++)
    {
        if((no % i) == 0)
        {
            iSum = iSum + i
        }
    }

    return (iSum == no)
}

let Value = 28

let bRet = false

bRet = CheckPerfect(Value)

if(bRet == true)
{
    console.log(Value+" is a Perfect number")
}
else
{
    console.log(Value+" is not a Perfect number")
}

