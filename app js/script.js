let dist = document.getElementById('distro')
let user = document.getElementById('user')
let pass = document.getElementById("pass")
let removeMain = document.querySelector('.main-content')


dist.addEventListener('keyup', function(event){
    if (event.key === 'Enter') {
        if (dist.value === '') {
            dist.style.border = '2px red solid'
            dist.placeholder = 'input tidak boleh kosong!'
            dist.classList.add('error-placeholder')
        } else {
            user.focus()
            dist.classList.remove('error-placeholder')
            dist.style.border = 'none'
            dist.style.borderBottom = '1px black solid'
        }
    } else if (event.key === 'ArrowDown') {
        user.focus()
    }
});

user.addEventListener('keyup', function(event){
    if (event.key === 'Enter') {

        if (user.value === '') {
            user.style.border = '2px red solid'
            user.placeholder = 'input tidak boleh kosong!'
            user.classList.add('error-placeholder')
            user.focus()
        } else {
            user.classList.remove('error-placeholder')
            user.style.border = 'none'
            user.style.borderBottom = '1px black solid'
            pass.focus()
        }
        
        if (user.length > 6) {
            user = user.substring(0, 6)
        }
        
    } else if (event.key === 'ArrowUp') {
        dist.focus()
    } else if (event.key === 'ArrowDown') {
        pass.focus()
    } else {
        console.log(user.value);
        
    }
});

pass.addEventListener('keyup', function(event){
    if (event.key === 'Enter') {
        
        if (pass.value === '') {
            pass.style.border = '2px red solid'
            pass.placeholder = 'input tidak boleh kosong!'
            pass.classList.add('error-placeholder')
        } else {
            pass.classList.remove('error-placeholder')
            pass.style.border = 'none'
            pass.style.borderBottom = '1px black solid'
            removeMain.innerHTML = '<main class="main-content"><div class="canvas"><div class="title"><p>Di sini title Terminal</p></div><div class="terminal"><pre id="path">distro@user:<span id="text">setting terlebih dahulu!</span></pre><input type="text" placeholder=">" id="inputtext"></div></div></main>'

            let host = dist.value
            let name = user.value
            let passdisplay = pass.value

            let textdisplay = document.getElementById('text')
            let inputvalue = document.getElementById('inputtext')
            const path = document.getElementById('path')

            path.innerHTML = `<pre id="path">${host}@${name}: <span id="text">Welcome to terminal! to see your passwd you can try "pass?"</span></pre>`

            switch (textdisplay) {
                case 'passwd?':
                    textdisplay.textContent = `this is your password: ${passdisplay}`
                    break;
            
                default:
                    break;
            }

        } 

    } else if (event.key === 'ArrowUp') {
        user.focus()
        console.log('event.key = ArrowUp');
        
    }
});