/**
 * Module: module_w
 * Original ID: w
 */

function() {

    return function(e, t, r, n) {

        try {

            for (var i = 0, o = 0; o < r; o++) {

                for (var a = O[t + 8 * o >> 2], s = O[t + (8 * o + 4) >> 2], u = 0; u < s; u++) $.printChar(e, P[a + u]);
                i  +=  s
            }
        return O[n >> 2] = i,
        0
    } catch (e) {

    return "undefined"  !=  typeof FS  &&  e instanceof FS.ErrnoError  ||  wt(e),
    -e.errno
}
}.apply(null, arguments)
}
