/**
 * Module: module_21
 * Original ID: 21
 */

function(A) {

    return Number(A % 100  ==  1 ? 1 : A % 100  ==  2 ? 2 : A % 100  ==  3  ||  A % 100  ==  4 ? 3 : 0)
}
