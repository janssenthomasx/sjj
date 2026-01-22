/**
 * Module: module_463446
 * Original ID: 463446
 */

e => {

    "use strict";
    e.exports = (e, t, n, r) => {

        let a = 65535 & e | 0,
        i = e >>> 16 & 65535 | 0,
        s = 0;
        for (; 0  ! ==   n;) {

            s = n > 2e3 ? 2e3 : n,
            n  -=  s;
            do {

                a = a + t[r++] | 0,
                i = i + a | 0
            } while (--s);
        a %= 65521,
        i %= 65521
    }
return a | i << 16 | 0
}
}
