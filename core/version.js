/**
 * Module: Version
 * Original ID: 66263
 * Exports: Version
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Version = void 0;
const o = {

    compare(e, t) {

        let o = 0,
        i = !0;
        if ("string"  ==  typeof e  &&  "string"  ==  typeof t) {

            const n = e.split("."),
            r = t.split(".");
            if (2   == =  n.length  &&  2   == =  r.length) {

                let e,
                t,
                a,
                s;
                for (e = 0, t = n.length; e < t  &&  (a = parseInt(n[e], 10), s = parseInt(r[e], 10), !isNaN(a)  &&  !isNaN(s)); e++)
                if (a  ! ==   s) {

                    o = a - s > 0 ? 1 : -1,
                    i = !1;
                    break
                }
            t   == =  e  &&  (i = !1)
        }
}
return i  &&  assert.error("The input version format is invalid", "HSCore.Util"),
o
},
isEarlierThan: (e, t) => !!e  &&  o.compare(e, t) < 0,
isLaterThan: (e, t) => !!e  &&  o.compare(e, t) > 0
};
t.Version = o
}
