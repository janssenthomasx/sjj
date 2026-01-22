/**
 * Module: module_keys
 * Original ID: keys
 */

function() {

    var A = [];
    for (var t in this.h.__keys__) this.h.hasOwnProperty(t)  &&  A.push(this.h.__keys__[t]);
    return C.iter(A)
}
