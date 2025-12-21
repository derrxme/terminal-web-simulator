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
            removeMain.innerHTML = '<main class="main-content"><div class="canvas"><div class="title"><p>Kali Linux 2024.4</p></div><div class="terminal"><pre id="path">distro@user:<span id="text">setting terlebih dahulu!</span></pre><input type="text" placeholder=">" id="inputtext"></div></div></main>'

            let host = dist.value
            let name = user.value
            let passdisplay = pass.value

            let inputv = document.getElementById('inputtext')
            const path = document.getElementById('path') 
            
            path.innerHTML = `<pre id="path">${host}@${name}: <span id="text">Welcome to terminal! to see your passwd you can try "pass?"</span></pre>`
            
            inputv.focus()
            
            inputv.addEventListener('keyup', function(event){
                if (event.key === 'Enter') {
                    
                    path.innerHTML = `<pre id="path">${host}@${name}: <span id="text"></span></pre>`
                    
                    let textdisplay = document.getElementById
                    ('text')

                    switch (inputv.value.trim()) {
                        case 'passwd':
                            textdisplay.textContent = `ini adalah password kamu: ${pass.value}`
                            inputv.value = ''
                            break
                        case 'ls':
                            textdisplay.textContent = 'ls adalah command line untuk melihat list current directory'
                            inputv.value = ''
                            break
                        case 'cd':
                            textdisplay.textContent = 'cd adalah perintah untuk berpindah directoy.'
                            inputv.value = ''
                            break
                        case 'whoami':
                            textdisplay.textContent = `${name}`
                            inputv.value = ''
                            break
                        case 'ip':
                            textdisplay.textContent = '192.168.0.0.1'
                            inputv.value = ''
                            break
                        case'clear -h':
                           textdisplay.textContent = 'Membersihkan layar'
                           inputv.value = ''
                            break
                        case'help':
                            textdisplay.textContent = 'bantuan.'
                            inputv.value = ''
                            break
                        case'wget':
                            textdisplay.textContent = 'wget command'
                            inputv.value = ''
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        case'':
                            break
                        default:
                            if (inputv.value.trim() !== '') {
                                textdisplay.textContent = `bash: ${inputv.value}: command not found`
                            }
                            break
                    }

                    if (inputv.value.trim() === 'clear') {
                        textdisplay.textContent = ''
                        inputv.value = ''

                    } else if (inputv.value.trim() === 'exit') {
                        let say = confirm('Do you want to go?')
                        
                        if (say) {
                            alert('good bay!')
                            window.close()
                        } else {
                            textdisplay.textContent = `bash: ${inputv.value}: canceled.`
                            inputv.value = ''
                            console.log('Tidak terjadi apa-apa');
                        }
                    }
                }
            });

        } 

    } else if (event.key === 'ArrowUp') {
        user.focus()
        console.log('event.key = ArrowUp');
        
    }
});

let body = document.body

body.addEventListener('keyup', function(event){
    if (event.key === 'Tab') {
        dist.focus()
    } else if (event.key === 'Escape ') {
        let conf = confirm('Keluar dari halaman?')
        if (conf) {
            alert('Good bay, friend!')
            window.close()
        } else {
            console.log('tidak terjadi apa-apa!');
        }
    } else if (event.key === 'Shift') {
        location.reload()
    }
});