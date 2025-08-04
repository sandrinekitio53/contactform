    const mySubmit = document.getElementById('mySubmit');
    const succesPop = document.getElementById('popcontainer');
   

mySubmit.onclick = function(event){
    event.preventDefault();

    const fName = document.getElementById('fname').value.trim();
    const lName = document.getElementById('lname').value.trim();
    const email = document.getElementById('emails').value.trim();
    const message = document.getElementById('messages').value.trim();
    const radio1 = document.getElementById('radio1');
    const radio2= document.getElementById('radio2');
     const terms= document.getElementById('term');

    const fError = document.getElementById('ferror');
    const lError = document.getElementById('lerror');
    const eError = document.getElementById('Eerror');
    const typError = document.getElementById('typerror');
    const messError = document.getElementById('messerror');
    const termError = document.getElementById('termerror');

    let formIsValid = true;

    if(fName === ''){
        fError.textContent = "This field is required";
        document.getElementById("fname").style.borderColor = "hsl(0, 66%, 54%)";    
        formIsValid = false;
    }
    if(lName === ''){
        lError.textContent = "This field is required";
        document.getElementById("lname").style.borderColor = "hsl(0, 66%, 54%)";
        formIsValid = false;
    }
    if(message === ''){
        messError.textContent = "This field is required";
        document.getElementById("messages").style.borderColor = "hsl(0, 66%, 54%)";
        formIsValid = false;
    }
    if(email === ''){
        eError.textContent = "This field is required";
        document.getElementById("emails").style.borderColor = "hsl(0, 66%, 54%)";
        formIsValid = false;
    }else{
        const emailRegex = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]");
        if (!emailRegex.test(email)) {
           eError.textContent = "Please enter a  vaild email address";
           formIsValid = false;
        }
    }
    if(!radio1.checked && !radio2.checked){
        typError.textContent = `Please select a querry type`;
       formIsValid = false;
    }
    if(!terms.checked){
        termError.textContent = `To submit this form , please consent to being contacted`;
     formIsValid = false;
    }
    if(formIsValid){
        succesPop.style.display = 'flex';
        formIsValid = true;
    }
};