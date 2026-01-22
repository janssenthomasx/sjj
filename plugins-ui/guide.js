/**
 * Module: Guide
 * Original ID: 838296
 * Exports: Guide
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Guide = function(e) {

    var t = e.tip,
    n = e.stepNumber,
    i = e.stepTotal,
    c = e.onSkipAll,
    u = e.onNext,
    d = e.onFinish,
    p = e.onLearnMore,
    h = (0, a.useMemo)((function() {

        return "string"  ==  typeof t.target ? document.querySelector(t.target) : t.target instanceof HTMLElement ? t.target : null
    }), [t.target]);

function f() {

    if (h) {

        var e = h.getBoundingClientRect();
        return {

            left: e.left,
            top: e.top,
            width: e.width,
            height: e.height
        }
}
return t.target
}(0, a.useEffect)((function() {

if (t.listenTargetChange  &&  h) {

    var e = function(e, t) {

        var n = new ResizeObserver((function(e) {

            var n, i = function(e, t) {

                var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
                if (!n) {

                    if (Array.isArray(e)  ||  (n = function(e, t) {

                        if (e) {

                            if ("string"  ==  typeof e) return l(e, t);
                            var n = {
                            }.toString.call(e).slice(8, -1);
                        return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                    }
            }(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

            n  &&  (e = n);
            var i = 0,
            o = function() {
            };
        return {

            s: o,
            n: function() {

                return i  >=  e.length ? {

                    done: !0
                } : {

                done: !1,
                value: e[i++]
            }
    },
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a, r = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done, e
},
e: function(e) {

    s = !0, a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}(e);
try {

    for (i.s(); !(n = i.n()).done;) {

        var o = n.value;
        o.contentRect  &&  t(o.contentRect)
    }
} catch (e) {

i.e(e)
} finally {

i.f()
}
}));
return n.observe(e),
function() {

    n.unobserve(e)
}
}(h, (function(e) {

y(f())
}));
return function() {

    e()
}
}
}), [h, t.listenTargetChange]),
(0, a.useEffect)((function() {

    var e = function(e) {

        var t, n, i = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 2e3;
        return function() {

            for (var o = this, a = arguments.length, r = new Array(a), s = 0; s < a; s++) r[s] = arguments[s];
            n ? (clearTimeout(t), t = setTimeout((function() {

                Date.now() - n  >=  i  &&  (e.apply(o, r), n = Date.now())
            }), Math.max(i - (Date.now() - n), 0))) : (e.apply(this, r), n = Date.now())
    }
}((function() {

y(f())
}), 500);
return window.addEventListener("resize", e),
function() {

    window.removeEventListener("resize", e)
}
}), [h, t.target]);
var g = (0, a.useState)(f),
m = (0, o.default)(g, 2),
v = m[0],
y = m[1];
(0, a.useEffect)((function() {

    y(f())
}), [h, t.target]);
var b = (0, a.useMemo)((function() {

    return t.targetDiff ? {

        left: v.left + t.targetDiff.left,
        top: v.top + t.targetDiff.top,
        width: v.width - t.targetDiff.left + t.targetDiff.right,
        height: v.height - t.targetDiff.top + t.targetDiff.bottom
    } : v
}), [t.targetDiff, v]),
_ = (0, a.useMemo)((function() {

    if ("popup"  ! ==   (t.type  ||  "popup")) return null;
    var e = t.popupInfo;
    return React.createElement(s.Popup, {

        mediaType: e.mediaType,
        src: e.src,
        title: e.title,
        desc: e.desc,
        moreUrl: e.moreUrl,
        stepNumber: n,
        stepTotal: i,
        onSkipAll: c,
        onNext: u,
        onFinish: d,
        onLearnMore: p
    })
}), [t.type, t.popupInfo]);
return React.createElement(r.Common, {

    tip: t,
    rect: b,
    popupPlacement: t.popupPlacement,
    popup: _
})
};
var o = i(n(416996)),
a = n(304883),
r = n(327639),
s = n(259142);

function l(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
}
