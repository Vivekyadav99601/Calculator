function input(char)
{
    const a = document.getElementById("ques");
    if(char==="C")
    {
        a.value="";
    }
    else if(char==="=")
    { 
        const output = eval(a.value)
        a.value= output;
        // showalert(output);
    }
    else
    {
        a.value = a.value+char;
    }
   
}
 function showalert(output)
    {
        alert(output);
    }