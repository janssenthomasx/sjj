/**
 * Module: module_823
 * Original ID: 823
 */

e => {

    e.exports = function(e) {

        if ("undefined"  ==  typeof document) return {

            update: function() {
            },
        remove: function() {
        }
};
var n = e.insertStyleElement(e);
return {

    update: function(t) {

        ! function(e, n, t) {

            var o = "";
            t.supports  &&  (o  +=  "@supports (".concat(t.supports, ") {
                ")),
                t.media  &&  (o  +=  "@media ".concat(t.media, " {
                    "));
                    var i = void 0  ! ==   t.layer;
                    i  &&  (o  +=  "@layer".concat(t.layer.length > 0 ? " ".concat(t.layer) : "", " {
                        ")),
                        o  +=  t.css,
                        i  &&  (o  +=  "
                    }"),
                t.media  &&  (o  +=  "
            }"),
        t.supports  &&  (o  +=  "
    }");
var r = t.sourceMap;
r  &&  "undefined"  !=  typeof btoa  &&  (o  +=  "\n/*# sourceMappingURL=data:application/json;
base64, ".concat(btoa(unescape(encodeURIComponent(JSON.stringify(r)))), " */")),
n.styleTagTransform(o, e, n.options)
}(n, e, t)
},
remove: function() {

    ! function(e) {

        if (null   == =  e.parentNode) return !1;
        e.parentNode.removeChild(e)
    }(n)
}
}
}
}
