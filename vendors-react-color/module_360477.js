/**
 * Module: module_360477
 * Original ID: 360477
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.canDragX = function(e) {

    return "both"   == =  e.props.axis  ||  "x"   == =  e.props.axis
},
t.canDragY = function(e) {

    return "both"   == =  e.props.axis  ||  "y"   == =  e.props.axis
},
t.createCoreData = function(e, t, n) {

    var a = !(0, r.isNum)(e.lastX),
    i = o(e);
    return a ? {

        node: i,
        deltaX: 0,
        deltaY: 0,
        lastX: t,
        lastY: n,
        x: t,
        y: n
    } : {

    node: i,
    deltaX: t - e.lastX,
    deltaY: n - e.lastY,
    lastX: e.lastX,
    lastY: e.lastY,
    x: t,
    y: n
}
},
t.createDraggableData = function(e, t) {

    var n = e.props.scale;
    return {

        node: t.node,
        x: e.state.x + t.deltaX / n,
        y: e.state.y + t.deltaY / n,
        deltaX: t.deltaX / n,
        deltaY: t.deltaY / n,
        lastX: e.state.x,
        lastY: e.state.y
    }
},
t.getBoundPosition = function(e, t, n) {

    if (!e.props.bounds) return [t,
        n];
    var i = e.props.bounds;
    i = "string"  ==  typeof i ? i : function(e) {

        return {

            left: e.left,
            top: e.top,
            right: e.right,
            bottom: e.bottom
        }
}(i);
var l = o(e);
if ("string"  ==  typeof i) {

    var u,
    c = l.ownerDocument.defaultView;
    if ("parent"   == =  i) u = l.parentNode;
    else u = l.getRootNode().querySelector(i);
    if (!(u instanceof c.HTMLElement)) throw new Error('Bounds selector "' + i + '" could not find an element.');
    var s = u,
    f = c.getComputedStyle(l),
    d = c.getComputedStyle(s);
    i = {

        left: -l.offsetLeft + (0, r.int)(d.paddingLeft) + (0, r.int)(f.marginLeft),
        top: -l.offsetTop + (0, r.int)(d.paddingTop) + (0, r.int)(f.marginTop),
        right: (0, a.innerWidth)(s) - (0, a.outerWidth)(l) - l.offsetLeft + (0, r.int)(d.paddingRight) - (0, r.int)(f.marginRight),
        bottom: (0, a.innerHeight)(s) - (0, a.outerHeight)(l) - l.offsetTop + (0, r.int)(d.paddingBottom) - (0, r.int)(f.marginBottom)
    }
}(0, r.isNum)(i.right)  &&  (t = Math.min(t, i.right));
(0, r.isNum)(i.bottom)  &&  (n = Math.min(n, i.bottom));
(0, r.isNum)(i.left)  &&  (t = Math.max(t, i.left));
(0, r.isNum)(i.top)  &&  (n = Math.max(n, i.top));
return [t,
    n]
},
t.getControlPosition = function(e, t, n) {

    var r = "number"  ==  typeof t ? (0, a.getTouch)(e, t) : null;
    if ("number"  ==  typeof t  &&  !r) return null;
    var i = o(n),
    l = n.props.offsetParent  ||  i.offsetParent  ||  i.ownerDocument.body;
    return (0, a.offsetXYFromParent)(r  ||  e, l, n.props.scale)
},
t.snapToGrid = function(e, t, n) {

    var r = Math.round(t / e[0]) * e[0],
    a = Math.round(n / e[1]) * e[1];
    return [r,
        a]
};
var r = n(610323),
a = n(1880);

function o(e) {

    var t = e.findDOMNode();
    if (!t) throw new Error("<DraggableCore>: Unmounted during event!");
    return t
}
}
