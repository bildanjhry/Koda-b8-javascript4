function hitungLuas(r, validateR, calculateL){
    const result = calculateL(r, validateR) 
    if(!r) return 

    printing('Luas dari lingkaran', result)
}

function hitungKeliling(r, validateR, calculateK){
    const result = calculateK(r, validateR) 
    if(!r) return

    printing('Keliling dari lingkaran', result)
}

function printing(text, result){
    console.log(`${text} = ${result}`)
}

function checkPI(r){
    if(r % 7 == 0){
        return 22/7
    } else {
        return 3.14
    }
}

function calculateL(r, validateR){
    const newR = validateR(r)
    const PI = checkPI(newR)
    return PI + r * r
}

function calculateK(r, validateR){
    const newR = validateR(r)
    const PI = checkPI(newR)
    return 2 * PI  * newR
}

function validateR(r){
    if(r === 0){
        return console.log(`Nilai r tidak boleh ${r}`)
    }
    if(typeof r !== "number"){
        return console.log(`Input bukan number`)
    }
    return r
}

hitungLuas(4, validateR, calculateL)
hitungKeliling(4, validateR, calculateK)