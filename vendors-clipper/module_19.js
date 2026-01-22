/**
 * Module: module_19
 * Original ID: 19
 */

function(A) {

    return Number(1  ==  A ? 0 : 0  ==  A  ||  A % 100 > 1  &&  A % 100 < 11 ? 1 : A % 100 > 10  &&  A % 100 < 20 ? 2 : 3)
}
