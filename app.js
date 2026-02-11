function datetime(){
    var date = new Date()
    document.write(date)
}
datetime()
document.write("<br><br>________________<br>")

function fullname (a,b){
   var firstname =prompt("enter your firstname .") 
      var lastname =prompt("enter your lastname .") 
      var fullname = firstname+lastname
document.write("<br>HELLO!  Welcome to our website  ! " + fullname)
}
fullname()

document.write("<br><br>________________<br><br>")
function calculator(a,b,c){
    if(c==="+"){document.write(a + b)}
   else if(c==="-"){document.write(a - b)}
   else if(c==="*"){document.write(a *b)}
    else if(c==="/"){document.write(a / b)}
}

calculator(Number(prompt("enter a number")),Number(prompt("enter another number")),prompt("enter an operator."))


document.write("<br><br>________________<br><br>")


function squarenum(a){
    var square = a*a
    document.write("The square of  " +  a +   "is " +  square+ "  .")
}
squarenum(7)


document.write("<br><br>________________<br><br>")


function factorialofnum(b){
    var result  ;
    for(var i =b;i>b;i--){
        result= result*i

    }return result;
document.write("Factorial of " + b + "is :" + factorialofnum(b))}
factorialofnum(6)

