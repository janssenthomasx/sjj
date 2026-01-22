/**
 * Module: module_214249
 * Original ID: 214249
 */

e => {

    e.exports = function(e, t) {

        var r = null  ==  e ? null : "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
        if (null  !=  r) {

            var a,
            n,
            o,
            u,
            i = [],
            l = !0,
            c = !1;
            try {

                if (o = (r = r.call(e)).next, 0   == =  t) {

                    if (Object(r)  ! ==   r) return;
                    l = !1
                } else
            for (; !(l = (a = o.call(r)).done)  &&  (i.push(a.value), i.length  ! ==   t); l = !0);
        } catch (e) {

        c = !0,
        n = e
    } finally {

    try {

        if (!l  &&  null  !=  r.return  &&  (u = r.return(), Object(u)  ! ==   u)) return
    } finally {

    if (c) throw n
}
}
return i
}
},
e.exports.__esModule = !0,
e.exports.default = e.exports
}
