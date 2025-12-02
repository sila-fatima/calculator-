
let answer = document.querySelector('input');
let bracket = 0
function append(value) {
    if (value === '()') {
        if (bracket > 0) {
            answer.value += ')'
            bracket--

        } else {
            answer.value += '('
            bracket++

        }

    } else {

        answer.value += value
    }


}
function clearscreen() {
    answer.value = ''

}
function backspace() {
    answer.value = answer.value.slice(0, -1)

}
function calculate
    () {
    try {
        c = answer.value.replace(/%/g, '/100').replace(/÷/g, '/')
        answer.value = eval(c)

    } catch (error) {
        answer.value = 'ERROR'
    }

}
document.addEventListener('keydown', (a) => {
    let keys = '1234567890-+%*/()'
    if (keys.includes(a.key)) {
        append(a.key)
    }
    else if (a.key === 'Enter') { calculate() }
    else if (a.key === 'Backspace') { backspace() }
    else if (a.key.toLowerCase() === 'c') { clearscreen() }
})