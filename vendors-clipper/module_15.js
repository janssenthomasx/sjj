/**
 * Module: module_15
 * Original ID: 15
 */

function(A) {

    return Number(A % 10  ==  1  &&  A % 100  !=  11 ? 0 : A % 10  >=  2  &&  (A % 100 < 10  ||  A % 100  >=  20) ? 1 : 2)
}
