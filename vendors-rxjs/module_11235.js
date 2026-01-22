/**
 * Module: module_11235
 * Original ID: 11235
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.replaceHTMLImgBlobURL = void 0;
var n = function(e) {

    return /<img.*?src=\\?"(.*?)\\?".*?\/?>/.test(e)
};
t.replaceHTMLImgBlobURL = function(e, t, r) {

    if (void 0   == =  r  &&  (r = function(e) {

        return void 0  ! ==   e ? e.toString() : e
    }), "string"  !=  typeof e) return console.error("[Type Error]: content is not string"),
"";
if (!Object.keys(t).length  &&  n(e)) return console.error("[File Error]: files is empty"),
e;
if (/<(\S*?) [^>]*>.*?<\/\1>|<.*?>/gm.test(e)  &&  n(e)) {

    var i = function(e) {

        for (var t, n = [], r = /<img.*?src=\\?"(.*?)\\?".*?\/?>/gi, i = e.replace('\\"', '"'); null  ! ==   t;)(t = r.exec(i))  &&  n.push(t);
        return n
    }(e);
if (i.length) {

    var o = e;
    return i.map((function(e) {

        if (e  &&  e[0]) {

            var n = e[1],
            i = t[n];
            i  &&  (o = o.replace(e[1], r(i)))
        }
})),
o
}
}
return e
}
}
