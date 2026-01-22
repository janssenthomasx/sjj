/**
 * Module: module_3823
 * Original ID: 3823
 */

e => {

    "use strict";
    e.exports = function(e) {

        if ("undefined"  ==  typeof document) return {

            update: function() {
            },
        remove: function() {
        }
};
var t = e.insertStyleElement(e);
return {

    update: function(i) {

        ! function(e, t, i) {

            var n = "";
            i.supports  &&  (n  +=  "@supports (".concat(i.supports, ") {
                ")),
                i.media  &&  (n  +=  "@media ".concat(i.media, " {
                    "));
                    var s = void 0  ! ==   i.layer;
                    s  &&  (n  +=  "@layer".concat(i.layer.length > 0 ? " ".concat(i.layer) : "", " {
                        ")),
                        n  +=  i.css,
                        s  &&  (n  +=  "
                    }"),
                i.media  &&  (n  +=  "
            }"),
        i.supports  &&  (n  +=  "
    }");
var o = i.sourceMap;
o  &&  "undefined"  !=  typeof btoa  &&  (n  +=  "\n/*# sourceMappingURL=data:application/json;
base64, ".concat(btoa(unescape(encodeURIComponent(JSON.stringify(o)))), " */")),
t.styleTagTransform(n, e, t.options)
}(t, e, i)
},
remove: function() {

    ! function(e) {

        if (null   == =  e.parentNode) return !1;
        e.parentNode.removeChild(e)
    }(t)
}
}
}
}
