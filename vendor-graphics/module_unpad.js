/**
 * Module: module_unpad
 * Original ID: unpad
 */

function(t) {

    var r = 255 & t.words[t.sigBytes - 1 >>> 2];
    t.sigBytes  -=  r
}
