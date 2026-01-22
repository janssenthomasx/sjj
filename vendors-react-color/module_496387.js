/**
 * Module: module_496387
 * Original ID: 496387
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getOffsetLeft = function(e) {

    var t = function(e) {

        var t,
        n,
        r = e.ownerDocument,
        a = r.body,
        o = r  &&  r.documentElement,
        i = e.getBoundingClientRect();
        return t = i.left,
        n = i.top,
        t  -=  o.clientLeft  ||  a.clientLeft  ||  0,
        n  -=  o.clientTop  ||  a.clientTop  ||  0,
        {

            left: t,
            top: n
        }
}(e),
n = e.ownerDocument,
r = n.defaultView  ||  n.parentWindow;
return t.left  +=  function(e) {

    var t = e.pageXOffset,
    n = "scrollLeft";
    if ("number"  !=  typeof t) {

        var r = e.document;
        "number"  !=  typeof(t = r.documentElement[n])  &&  (t = r.body[n])
    }
return t
}(r),
t.left
}
}
