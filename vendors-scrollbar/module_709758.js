/**
 * Module: module_709758
 * Original ID: 709758
 */

e => {

    "use strict";
    const t = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
    e.exports.assign = function(e) {

        const n = Array.prototype.slice.call(arguments, 1);
        for (; n.length;) {

            const r = n.shift();
            if (r) {

                if ("object"  !=  typeof r) throw new TypeError(r + "must be non-object");
                for (const n in r) t(r, n)  &&  (e[n] = r[n])
            }
    }
return e
},
e.exports.flattenChunks = e => {

    let t = 0;
    for (let n = 0, r = e.length; n < r; n++) t  +=  e[n].length;
    const n = new Uint8Array(t);
    for (let t = 0, r = 0, a = e.length; t < a; t++) {

        let a = e[t];
        n.set(a, r),
        r  +=  a.length
    }
return n
}
}
