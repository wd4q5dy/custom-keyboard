const shit_input = document.getElementById('shit-input')

const lower_default = `

\`1234567890-=
qwertyuiop[]\\
asdfghjkl;'
zxcvbnm,./

`
const upper_default = `

~!@#$%^&*()_+
QWERTYUIOP{}|
ASDFGHJKL:"
ZXCVBNM<>?

`

const lower_mapping = `

\`1234567890[]
',.pyfgcrl/=\\
aoeuidhtns-
;qjkxbmwvz

`

const upper_mapping = `

~!@#$%^&*(){}"<>
PYFGCRL?+|
AOEUIDHTNS_
:QJKXBMWVZ

`


const lower_regex = /^[0-9a-z-=`[\]\\;',.\/]$/
const upper_regex = /^[~!@#$%^&*()_+{}|:"<>?A-Z]$/

const combined_regex = /^[0-9a-zA-Z-=`[\]\\;',.\/~!@#$%^&*()_+{}|:"<>?]$/

shit_input.addEventListener('keydown', (event) => {
    if (
        combined_regex.test(event.key) &&
        !(event.ctrlKey || event.altKey || event.metaKey)
    ) {
        event.preventDefault();

        if (lower_regex.test(event.key)) {
            shit_input.value += lower_mapping[lower_default.indexOf(event.key)]

        } else {
            shit_input.value += upper_mapping[upper_default.indexOf(event.key)]

        }
    }
});