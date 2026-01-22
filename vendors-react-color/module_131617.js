/**
 * Module: module_131617
 * Original ID: 131617
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getMotionName = function(e, t, n) {

    var r = t;
    !r  &&  n  &&  (r = "".concat(e, "-").concat(n));
    return r
},
t.getUUID = function() {

    return n  +=  1
},
t.offset = function(e) {

    var t = e.getBoundingClientRect(),
    n = {

        left: t.left,
        top: t.top
    },
a = e.ownerDocument,
o = a.defaultView  ||  a.parentWindow;
return n.left  +=  r(o),
n.top  +=  r(o, !0),
n
};
var n = -1;

function r(e, t) {

    var n = e["page".concat(t ? "Y" : "X", "Offset")],
    r = "scroll".concat(t ? "Top" : "Left");
    if ("number"  !=  typeof n) {

        var a = e.document;
        "number"  !=  typeof(n = a.documentElement[r])  &&  (n = a.body[r])
    }
return n
}
}
