function checkEligibility(){
  const age = prompt('What is your age?');
  const language = prompt('What programming language do you know?');

  if (Number(age) >= 18 && language.toLowerCase()=== 'javascript'){
    alert('You are eligible to apply! Welcome developer!');
  } else if (Number(age) >= 18 && language.toLowerCase()!== 'javascript'){
    alert('We are only hiring JavaScript developers at the moment')
  }else {
    alert ('Sorry, you must be 18 or older to apply')
  }
 


}