/**
 * Module: module_6372
 * Original ID: 6372
 */

e => {

    var t = /^(?:0|[1-9]\d*)$/;
    e.exports = function(e, i) {

        var n = typeof e;
        return !!(i = null  ==  i ? 9007199254740991 : i)  &&  ("number"  ==  n  ||  "symbol"  !=  n  &&  t.test(e))  &&  e > -1  &&  e % 1  ==  0  &&  e < i
    }
}
