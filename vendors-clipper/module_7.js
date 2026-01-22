/**
 * Module: module_7
 * Original ID: 7
 */

function(A) {

    return Number(1  ==  A ? 0 : A % 10  >=  2  &&  A % 10  <=  4  &&  (A % 100 < 10  ||  A % 100  >=  20) ? 1 : 2)
}
