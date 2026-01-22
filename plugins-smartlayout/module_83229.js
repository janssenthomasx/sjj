/**
 * Module: module_83229
 * Original ID: 83229
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.negate = t.isEqualTransform = t.isEqualDimensions = t.getRelativePosition = t.getMinScale = t.getDimensions = t.getContainerDimensions = t.getAutofitScale = t.constrain = void 0,
t.setRef = function(e, t) {

    "function"  ==  typeof e ? e(t) : e  &&  (e.current = t)
},
t.tryCancelEvent = t.snapToTarget = void 0;
var o = n(285930);
t.constrain = function(e, t, n) {

    return Math.min(t, Math.max(e, n))
},
t.negate = function(e) {

    return -1 * e
},
t.snapToTarget = function(e, t, n) {

    return Math.abs(t - e) < n ? t : e
};

function a(e, t) {

    if (t  &&  null  !=  e) {

        var n = "".concat(String(e), "e").split("e"),
        o = Math.round("".concat(n[0], "e").concat(+n[1] + t));
        return n = "".concat(String(o), "e").split("e"),
        +"".concat(n[0], "e").concat(+n[1] - t)
    }
return Math.round(e)
}
t.getRelativePosition = function(e, t) {

    var n = e.clientX,
    o = e.clientY,
    a = t.getBoundingClientRect();
    return {

        x: n - a.left,
        y: o - a.top
    }
};
t.isEqualDimensions = function(e, t) {

    return e   == =  t   == =  void 0  ||  void 0  ! ==   e  &&  void 0  ! ==   t  &&  (e.width   == =  t.width  &&  e.height   == =  t.height)
},
t.getDimensions = function(e) {

    if (void 0  ! ==   e) return {

        width: e.offsetWidth  ||  e.width,
        height: e.offsetHeight  ||  e.height
    }
},
t.getContainerDimensions = function(e) {

    return {

        width: e.parentNode.offsetWidth,
        height: e.parentNode.offsetHeight
    }
},
t.isEqualTransform = function(e, t) {

    return e   == =  t   == =  void 0  ||  void 0  ! ==   e  &&  void 0  ! ==   t  &&  (a(e.top, 5)   == =  a(t.top, 5)  &&  a(e.left, 5)   == =  a(t.left, 5)  &&  a(e.scale, 5)   == =  a(t.scale, 5))
};
var i = t.getAutofitScale = function(e, t) {

    var n = t  ||  {
    },
o = n.width,
a = n.height;
return o > 0  &&  a > 0 ? Math.min(e.width / o, e.height / a, 1) : 1
};
t.getMinScale = (0, o.createSelector)((function(e) {

    return e.containerDimensions
}), (function(e) {

return e.imageDimensions
}), (function(e, t) {

return t.minScale
}), (function(e, t, n) {

return "auto"   == =  String(n).toLowerCase() ? i(e, t) : n  ||  1
})),
t.tryCancelEvent = function(e) {

    return !1  ! ==   e.cancelable  &&  (e.preventDefault(), !0)
}
}
