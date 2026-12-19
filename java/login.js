document.getElementById('loginform').addEventListener('submit',function(e)
{
   e.preventDefault();
    const username =document.getElementById('username').value.trim ();
    const password = document.getElementById('password').value.trim();

    const usernameerror=document.getElementById('usernameerror');
    const passworderror=document.getElementById('passworderror');

    usernameerror.textContent='';
    passworderror.textContent='';

    let isvalid = true;

    if(username==='')
    {
        usernameerror.textContent='Username is requirde.';
        isvalid=false;
    }
    else if(username.length <3)
    {
        usernameerror.textContent='Username must be at least 3 charactors.';
        isvalid =false;
    }
    else if(username.length >15)
    {
        usernameerror.textContent='User name cannot exeed 15 charactors.';
        isvalid =false;
    }
    else if (!/^[a-zA-Z0-9]+$/.test(username))
    {
        usernameerror.textContent='Username must be alphanumeric only.';
        isvalid = false;
    }
    if(password==='')
    {
        passworderror.textContent='Passeord is required.';
        isvalid=false;
    }
    else if(password.length <3)
    {
        passworderror.textContent='Password must be at least 6 character.';
        isvalid =false;
    }
    else if(password.length >15)
    {
        passworderror.textContent='password cannot exeed 20 charactors.';
        isvalid =false;
    }
    else if (!/[A-Z]/.test(password))
    {
        passworderror.textContent='password must contain at least one uppercase .';
        isvalid = false;
    }
    else if (!/[a-z]/.test(password))
    {
        passworderror.textContent='password must contain at least one lowercase .';
        isvalid = false;
    }
    else if (!/[0-9]/.test(password))
    {
        passworderror.textContent='password must contain at least one digit .';
        isvalid = false;
    }
    else if (/\s/.test(password))
    {
        passworderror.textContent='password cannot contain spaces .';
        isvalid = false;
    }
    if (isvalid)
    {
        alert('Login succesfull');
    }
});