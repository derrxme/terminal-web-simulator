let inputUser = document.querySelector('input');
let textDisplay = document.getElementById('textDisplay');
let userMode = document.getElementById('path');

var username = prompt('Input nama user, maksimal 6 kata!')
var distro = prompt('Masukan nama distro..')

if (username !== true) {
    console.log('Cancel');
    userMode.innerHTML = 'Access denied!'
} else {
    console.log('Oke');
    
}

if (username === '' && distro === '') {
    console.log('Tidak ada input');
    
} else {
    userMode.style.color = 'red'
    userMode.innerHTML = `${distro}@${username}:`
}


inputUser.addEventListener('keyup', function(event){
    let input = inputUser.value;
    
    if (event.key === 'Enter') {

        if (input === 'sudo su') {
        
            textDisplay.textContent = 'masih dalam pengembangan developer by : muhammadderiansyah'
            inputUser.value = ''
            // textDisplay.textContent = 'Hint pass for superuser mode "Kery"'

            // function password(event) {
            //     if (event.key === 'k' || event.key === 'r') {
            //         userMode.textContent = 'root@system:'
            //         textDisplay.textContent = 'You are rooted!'

            //     } else {
            //         textDisplay.textContent = 'Access denied!'
            //     }
                
            //     inputUser.removeEventListener('keyup', password)
            // }

            // inputUser.addEventListener('keyup', password)

        } else if (input === 'exit') {
            userMode.textContent = 'user@server:';
            userMode.style.color = 'rgb(158, 255, 94)';
            inputUser.value = ''

        } else if (input === 'sudo apt update') {
            textDisplay.textContent = 'update all peckage & all data on linux..';
            inputUser.value = ''

        } else if (input === 'whoami') {
            textDisplay.textContent = 'server'
            inputUser.value = ''

        } 
        
        else if (input === 'ls') {
            textDisplay.textContent = 'list current directory'
            inputUser.value = ''

        }

        else {
            textDisplay.textContent = `command not found: (${input}) bash can't understand "${input}", try with sudo apt install "${input}" or "help" to list bash command line.`;
            inputUser.value = '';
        }

    } else {
       console.log(inputUser.value);
       
    }
});

