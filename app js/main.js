// mesin for terminal
let titleCanvas = document.getElementById('title')
let inputUser = document.getElementById('inputtext')
let consoleDisplay = document.getElementById('text')
let distroUser = document.getElementById('path')

//distro and user
let distro = document.getElementById('distro')
let username = document.getElementById('user')
let password = document.getElementById("pass")

password.addEventListener('keyup', function(event){
    if (event.key === 'Enter') {
        // value prompt distro and username

        switch (distro) {
            case 'kali':
            case 'debian':
            case 'ubuntu':
            case 'arch':
            case 'mint':
                distroUser.innerHTML = `${distro}@${username}: `
                distroUser.style.color = 'white'
                inputUser.value = ''
                inputUser.focus()
                break;

            default:
                console.log('no input from user: ...');
                distroUser.innerHTML = '<pre id="path">accses@denied:<span id="text">setting terlebih dahulu!</span></pre>'
                consoleDisplay.style.color = 'white'
                break;
        }
    }
});

