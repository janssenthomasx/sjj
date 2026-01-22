/**
 * Module: module_pop
 * Original ID: pop
 */

function() {

    if (null  ==  this.h) return null;
    var A = this.h[0];
    return this.h = this.h[1],
    null  ==  this.h  &&  (this.q = null),
    this.length--,
    A
}
