/**
 * Module: PickerModeMap
 * Original ID: 438214
 * Exports: PickerModeMap
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PickerModeMap = void 0,
t.addGlobalMouseDownEvent = function(e) {

    !c  &&  "undefined"  !=  typeof window  &&  window.addEventListener  &&  (c = function(e) {

        (0, a.default)(s).forEach((function(t) {

            t(e)
        }))
}, window.addEventListener("mousedown", c));
return s.add(e),
function() {

    s.delete(e),
    0   == =  s.size  &&  (window.removeEventListener("mousedown", c), c = null)
}
},
t.createKeyDownHandler = function(e, t) {

    var n = t.onLeftRight,
    r = t.onCtrlLeftRight,
    a = t.onUpDown,
    i = t.onPageUpDown,
    l = t.onEnter,
    u = e.which,
    c = e.ctrlKey,
    s = e.metaKey;
    switch (u) {

        case o.default.LEFT:
        if (c  ||  s) {

            if (r) return r(-1),
            !0
        } else if (n) return n(-1),
    !0;
    break;
    case o.default.RIGHT:
    if (c  ||  s) {

        if (r) return r(1),
        !0
    } else if (n) return n(1),
!0;
break;
case o.default.UP:
if (a) return a(-1),
!0;
break;
case o.default.DOWN:
if (a) return a(1),
!0;
break;
case o.default.PAGE_UP:
if (i) return i(-1),
!0;
break;
case o.default.PAGE_DOWN:
if (i) return i(1),
!0;
break;
case o.default.ENTER:
if (l) return l(),
!0
}
return !1
},
t.elementsContains = function(e, t) {

    return e.some((function(e) {

        return e  &&  e.contains(t)
    }))
},
t.getDefaultFormat = function(e, t, n, r) {

    var a = e;
    if (!a) switch (t) {

        case "time":
        a = r ? "hh:mm:ss a" : "HH:mm:ss";
        break;
        case "week":
        a = "gggg-wo";
        break;
        case "month":
        a = "YYYY-MM";
        break;
        case "quarter":
        a = "YYYY-[Q]Q";
        break;
        case "year":
        a = "YYYY";
        break;
        default:
        a = n ? "YYYY-MM-DD HH:mm:ss" : "YYYY-MM-DD"
    }
return a
},
t.getInputSize = function(e, t, n) {

    var r = "time"   == =  e ? 8 : 10,
    a = "function"  ==  typeof t ? t(n.getNow()).length : t.length;
    return Math.max(r, a) + 2
},
t.getTargetFromEvent = function(e) {

    var t,
    n = e.target;
    return e.composed  &&  n.shadowRoot  &&  (null   == =  (t = e.composedPath)  ||  void 0   == =  t ? void 0 : t.call(e)[0])  ||  n
},
t.scrollTo = function e(t, n, r) {

    u.get(t)  &&  cancelAnimationFrame(u.get(t));
    if (r  <=  0) return void u.set(t, requestAnimationFrame((function() {

        t.scrollTop = n
    })));
var a = (n - t.scrollTop) / r * 10;
u.set(t, requestAnimationFrame((function() {

    t.scrollTop  +=  a, t.scrollTop  ! ==   n  &&  e(t, n, r - 10)
})))
},
t.waitElementReady = function(e, t) {

    var n;
    return function r() {

        (0, l.default)(e) ? t(): n = (0, i.default)((function() {

            r()
        }))
}(),
function() {

    i.default.cancel(n)
}
};
var a = r(n(34197)),
o = r(n(730722)),
i = r(n(967297)),
l = r(n(535913)),
u = new Map;
var c = null,
s = new Set;
t.PickerModeMap = {

    year: function(e) {

        return "month"   == =  e  ||  "date"   == =  e ? "year" : e
    },
month: function(e) {

    return "date"   == =  e ? "month" : e
},
quarter: function(e) {

    return "month"   == =  e  ||  "date"   == =  e ? "quarter" : e
},
week: function(e) {

    return "date"   == =  e ? "week" : e
},
time: null,
date: null
}
}
