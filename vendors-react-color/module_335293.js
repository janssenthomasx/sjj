/**
 * Module: module_335293
 * Original ID: 335293
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.calculateNextValue = c,
t.ensureValueInRange = function(e, t) {

    var n = t.max,
    r = t.min;
    if (e  <=  r) return r;
    if (e  >=  n) return n;
    return e
},
t.ensureValuePrecision = function(e, t) {

    var n = t.step,
    r = isFinite(l(e, t)) ? l(e, t) : 0;
    return null   == =  n ? r : parseFloat(r.toFixed(u(n)))
},
t.getClosestPoint = l,
t.getHandleCenterPosition = function(e, t) {

    var n = t.getBoundingClientRect();
    return e ? n.top + .5 * n.height : window.pageXOffset + n.left + .5 * n.width
},
t.getKeyboardValueMutator = function(e, t, n) {

    var r = "increase",
    a = "decrease",
    o = r;
    switch (e.keyCode) {

        case i.default.UP:
        o = t  &&  n ? a : r;
        break;
        case i.default.RIGHT:
        o = !t  &&  n ? a : r;
        break;
        case i.default.DOWN:
        o = t  &&  n ? r : a;
        break;
        case i.default.LEFT:
        o = !t  &&  n ? r : a;
        break;
        case i.default.END:
        return function(e, t) {

            return t.max
        };
    case i.default.HOME:
    return function(e, t) {

        return t.min
    };
case i.default.PAGE_UP:
return function(e, t) {

    return e + 2 * t.step
};
case i.default.PAGE_DOWN:
return function(e, t) {

    return e - 2 * t.step
};
default:
return
}
return function(e, t) {

    return c(o, e, t)
}
},
t.getMousePosition = function(e, t) {

    return e ? t.clientY : t.pageX
},
t.getPrecision = u,
t.getTouchPosition = function(e, t) {

    return e ? t.touches[0].clientY : t.touches[0].pageX
},
t.isEventFromHandle = function(e, t) {

    try {

        return Object.keys(t).some((function(n) {

            return e.target   == =  (0, o.findDOMNode)(t[n])
        }))
} catch (e) {

return !1
}
},
t.isNotTouchEvent = function(e) {

    return e.touches.length > 1  ||  "touchend"   == =  e.type.toLowerCase()  &&  e.touches.length > 0
},
t.isValueOutOfRange = function(e, t) {

    var n = t.min,
    r = t.max;
    return e < n  ||  e > r
},
t.pauseEvent = function(e) {

    e.stopPropagation(),
    e.preventDefault()
};
var a = r(n(34197)),
o = n(276033),
i = r(n(730722));

function l(e, t) {

    var n = t.marks,
    r = t.step,
    o = t.min,
    i = t.max,
    l = Object.keys(n).map(parseFloat);
    if (null  ! ==   r) {

        var c = Math.pow(10, u(r)),
        s = Math.floor((i * c - o * c) / (r * c)),
        f = Math.min((e - o) / r, s),
        d = Math.round(f) * r + o;
        l.push(d)
    }
var p = l.map((function(t) {

    return Math.abs(e - t)
}));
return l[p.indexOf(Math.min.apply(Math, (0, a.default)(p)))]
}

function u(e) {

    var t = e.toString(),
    n = 0;
    return t.indexOf(".")  >=  0  &&  (n = t.length - t.indexOf(".") - 1),
    n
}

function c(e, t, n) {

    var r = {

        increase: function(e, t) {

            return e + t
        },
    decrease: function(e, t) {

        return e - t
    }
},
a = r[e](Object.keys(n.marks).indexOf(JSON.stringify(t)), 1),
o = Object.keys(n.marks)[a];
return n.step ? r[e](t, n.step) : Object.keys(n.marks).length  &&  n.marks[o] ? n.marks[o] : t
}
}
