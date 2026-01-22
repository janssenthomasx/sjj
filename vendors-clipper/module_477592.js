/**
 * Module: module_477592
 * Original ID: 477592
 */

function(A, t, e) {

    var r,
    n,
    i,
    o = e(194243);
    i = function() {

        "use strict";

        function A(A) {

            for (var t = 1; t < arguments.length; t++) {

                var e = arguments[t];
                for (var r in e) A[r] = e[r]
            }
        return A
    }
var t = function t(e, r) {

    function n(t, n, i) {

        if ("undefined"  !=  typeof document) {

            "number"  ==  typeof(i = A({
            }, r, i)).expires  &&  (i.expires = new Date(Date.now() + 864e5 * i.expires)),
        i.expires  &&  (i.expires = i.expires.toUTCString()),
        t = encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
        var o = "";
        for (var a in i) i[a]  &&  (o  +=  ";
        " + a, !0  ! ==   i[a]  &&  (o  +=  "=" + i[a].split(";
        ")[0]));
        return document.cookie = t + "=" + e.write(n, t) + o
    }
}
return Object.create({

    set: n,
    get: function(A) {

        if ("undefined"  !=  typeof document  &&  (!arguments.length  ||  A)) {

            for (var t = document.cookie ? document.cookie.split("; ") : [], r = {
            }, n = 0; n < t.length; n++) {

            var i = t[n].split("="),
            o = i.slice(1).join("=");
            try {

                var a = decodeURIComponent(i[0]);
                if (r[a] = e.read(o, a), A   == =  a) break
            } catch (A) {
        }
}
return A ? r[A] : r
}
},
remove: function(t, e) {

    n(t, "", A({
    }, e, {

    expires: -1
}))
},
withAttributes: function(e) {

    return t(this.converter, A({
    }, this.attributes, e))
},
withConverter: function(e) {

    return t(A({
    }, this.converter, e), this.attributes)
}
}, {

attributes: {

    value: Object.freeze(r)
},
converter: {

    value: Object.freeze(e)
}
})
}({

read: function(A) {

    return '"'   == =  A[0]  &&  (A = A.slice(1, -1)), A.replace(/(%[\dA-F]{
        2
    })+/gi, decodeURIComponent)
},
write: function(A) {

    return encodeURIComponent(A).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent)
}
}, {

path: "/"
});
return t
},
"object"   == =  o(t) ? A.exports = i() : void 0   == =  (n = "function"  ==  typeof(r = i) ? r.call(t, e, t, A) : r)  ||  (A.exports = n)
}
