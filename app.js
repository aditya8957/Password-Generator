const btn = document.getElementById("genPass")
const newPass = document.getElementById("newPass")
const slider = document.getElementById("range")
const rangeVal = document.getElementById("rangeVal")

const upperCase = document.getElementById("caplet");
const lowerCase = document.getElementById("smalet");
const num = document.getElementById("number");
const symbol = document.getElementById("symbol");

const copyBtn = document.getElementById("copyBtn");




rangeVal.innerText = slider.value;

slider.addEventListener('input', (e) =>{
    rangeVal.innerText = e.target.value;
})

btn.addEventListener('click',()=>{
   let capitalLetter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
   let smallLetter = 'abcdefghijklmnopqrstuvwxyz';
   let numberStr = '0123456789';
   let symbolStr = '!@#$%^&*()_+{}'

   let finalStr = ''

   let latestPass = ''

   if(upperCase.checked){ //checked is inbuilt
         finalStr += capitalLetter;
   }
   
   if(lowerCase.checked){
         finalStr += smallLetter;
   }
   
   if(num.checked){
    finalStr += numberStr;
 }
   if(symbol.checked){
     finalStr += symbolStr;
  }
  if(finalStr === ''){
     alert("Please Select any field")
 }


   for(let i=0; i<slider.value; i++){
    let random = Math.floor(Math.random() * finalStr.length)
      latestPass += finalStr.charAt(random);
   }


   newPass.innerText = `${latestPass}`
})

// Copying password
copyBtn.addEventListener('click', () =>{
    // for copying
    window.navigator.clipboard.writeText(newPass.innerText);
})
