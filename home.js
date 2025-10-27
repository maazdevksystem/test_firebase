

function getfulldata(){

    let name = document.getElementById('name').value
    let fname = document.getElementById('fname').value
    let age = document.getElementById('age').value
    let cnic = document.getElementById('cnic').value
    let address = document.getElementById('address').value
    let phoneno = document.getElementById('phoneno').value
    let occuption = document.getElementById('occuption').value


    if(name == "" || fname == ""){
        alert('fill the inputs')
    } else{



     let fulldata =    db.collection('get full data of user').doc()

     

        let obj = {
            userName : name,
            userfname : fname,
            userage : age,
            usercnic : cnic ,
            useraddress : address ,
            phoneno : phoneno,
            useroccption : occuption,
            date : Date()
        }

        fulldata.set(obj)
        alert('data save..')


    }
    
}



    //  let obj = {

    //     name  : 'maaz',
    //     age : 22,
    //     address : 'kda',
    //     registra : 12312321,

    //  }

    //  console.log(obj.name);
     

    // let anyname = {
    //     name : 'maaz',
    //     age : 22
    // }