/**
 * Module: module_131811
 * Original ID: 131811
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.addObserveTarget = function(e, n) {

    if (!e) return;
    var t = i.find((function(n) {

        return n.target   == =  e
    }));
t ? t.affixList.push(n) : (t = {

    target: e,
    affixList: [n],
    eventHandlers: {
    }
}, i.push(t), o.forEach((function(n) {

t.eventHandlers[n] = (0, a.default)(e, n, (function() {

    t.affixList.forEach((function(e) {

        e.lazyUpdatePosition()
    }))
}))
})))
},
n.getFixedBottom = function(e, n, t) {

    if (void 0  ! ==   t  &&  n.bottom < e.bottom + t) {

        return t + (window.innerHeight - n.bottom)
    }
return
},
n.getFixedTop = function(e, n, t) {

    if (void 0  ! ==   t  &&  n.top > e.top - t) return t + n.top;
    return
},
n.getObserverEntities = function() {

    return i
},
n.getTargetRect = function(e) {

    return e  ! ==   window ? e.getBoundingClientRect() : {

        top: 0,
        bottom: window.innerHeight
    }
},
n.removeObserveTarget = function(e) {

    var n = i.find((function(n) {

        var t = n.affixList.some((function(n) {

            return n   == =  e
        }));
    return t  &&  (n.affixList = n.affixList.filter((function(n) {

        return n  ! ==   e
    }))), t
}));
n  &&  0   == =  n.affixList.length  &&  (i = i.filter((function(e) {

    return e  ! ==   n
})), o.forEach((function(e) {

var t = n.eventHandlers[e];
t  &&  t.remove  &&  t.remove()
})))
};
var a = r(t(900930));
var o = ["resize",
    "scroll",
    "touchstart",
    "touchmove",
    "touchend",
    "pageshow",
    "load"],
i = []
}
