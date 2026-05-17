function validate()
{
    var error="";
    var result=0;

    if(document.forms[0].UserInfo.value=="")
    {
        error+="name field is required \n";
        document.getElementById("UserInfo").style.backgroundColor="yellow";

    }
    else
    {
        document.getElementById("UserInfo").style.backgroundColor="white";
        var name=document.forms[0].UserInfo.value;

    }
    if(document.forms[0].Q1.value=="")
    {
        error+="please answer Question 1 \n";
        document.getElementById("Q1").style.backgroundColor="yellow";
    }
    else
    {
        document.getElementById("Q1").style.backgroundColor="white";
        if(document.forms[0].Q1.value=="c")
            result=result+1;
    }
    //--------------------------------------------------------------
    var tick=0;
    if(document.forms[0].Q2a.checked==false)
        tick++;
    if(document.forms[0].Q2b.checked==false)
        tick++;
    if(document.forms[0].Q2c.checked==false)
        tick++;
    if(document.forms[0].Q2d.checked==false)
        tick++;

if(tick>2){
    error+="Choose at least 2 options for Question 2 \n";
    document.getElementById("Q2").style.backgroundColor="yellow";
}
else {
    document.getElementById("Q2").style.backgroundColor="white";
    var node_list=document.forms[0].elements;

    for(var i=0;i<node_list.length;i++){
        var node = node_list[i];

        if(node.getAttribute('type')=='checkbox'){
            if(node_list[i].checked==true)
                var answer2=new Array(node_list[i].id);
        }
    }
}
if(document.forms[0].Q2a.checked==true)
    result++;
if(document.forms[0].Q2b.checked==true)
    result+= 0.5;
if(document.forms[0].Q2c.checked==true)
    result++;
if(document.forms[0].Q2d.checked==true)
    result+= 0.5;








    document.forms[0].thisScore.value=result;
    if(error=="")
    {
        alert('your score: '+result+' out of 5 \n the answers and score will be to the server');
        return true;
    }
    else
    {
        alert (error);
        return false;
    }

}