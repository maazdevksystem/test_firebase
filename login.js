

// let myfun = () => {
//       alert('working...')
// }


// {
//     " ",
//     " "
// }

function myfun(){
    // alert('working...')
    let email =  document.getElementById('email').value
    let password =  document.getElementById('password').value
   
    if(email == '' || password ==''){
        // alert('fill the inputs')
        Swal.fire({
  icon: "error",
  title: "Oops... please fill the inputs",

});

    } else{
        firebase.auth().signInWithEmailAndPassword(email, password)
  .then((userCredential) => {
    // Signed in
    var user = userCredential.user;
    alert('user validd')
    window.location.href = './home.html'
    // ...
  })
  .catch((error) => {
    var errorCode = error.code;
    var errorMessage = error.message;
    alert(errorCode + errorMessage)
  });
    }
    
}








// function sent(){
//     alert('Working')
// }


// let email = document.getElementById('eamil').value
// let password = document.getElementById('password').value

// if(email === '' || password === ''){
//     alert('Fill The Inputs')
// }else{
//     console.log(email + " " + password);
    
// }