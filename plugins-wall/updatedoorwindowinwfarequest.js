/**
 * Module: UpdateDoorWindowInWFARequest
 * Original ID: 996171
 * Exports: UpdateDoorWindowInWFARequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UpdateDoorWindowInWFARequest = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(420799)),
l = i(n(684190)),
s = i(n(999944)),
c = i(n(126007)),
u = i(n(474653)),
d = i(n(713688)),
p = i(n(690294)),
g = n(635589),
h = n(791973);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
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
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function v(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.UpdateDoorWindowInWFARequest = function(e) {

    function t() {

        return (0, l.default)(this, t),
        v(this, t, arguments)
    }
return (0, p.default)(t, e),
(0, s.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, a, o, l = this.params,
            s = l.assets,
            c = l.contents,
            p = l.matrix4,
            h = l.sameLineFaces,
            f = s.length,
            m = c.length,
            v = [];
            if (0   == =  m) {

                var y = (new g.HSCore.Model.WallFaceAssemblyApi).createDoorOrWindow(s, p, h);
                v.push.apply(v, (0, r.default)(y))
            } else c.forEach((function(e, t) {

            var n, i, a = null  ! ==   (n = s[t])  &&  void 0  ! ==   n ? n : s[f - 1];
            a.recordData.openingType   == =  g.HSConstants.Constants.OpeningType ? i = new g.HSCore.Model.OpeningDecorator(e) : a.recordData.openingType   == =  g.HSConstants.Constants.ParametricOpeningType  &&  (i = new g.HSCore.Model.PODecorator(e)), i.loadOther(a.recordData, !0), i.loadDoorStone(a.recordData.doorStone), v.push(e)
        }));
    return (e = t, n = "onCommit", i = this, a = 3, o = (0, d.default)((0, u.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(i, e)
    } : o)([]), v
}
}], [{

key: "stringifyRequestArgs",
value: function(e) {

    var t, n = HSApp.Transcription.Transcript.instance(),
    i = [],
    a = f(e);
    try {

        for (a.s(); !(t = a.n()).done;) {

            var o = t.value;
            try {

                var r = n.stringify(o);
                i.push(r)
            } catch (e) {

            console.error(e)
        }
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
var l = new Set,
s = new Set;
e[0].assets.forEach((function(e) {

    if (e.recordData.openingType   == =  g.HSConstants.Constants.OpeningType) g.HSCore.Model.OpeningDecorator.getAllSeekIds(e.recordData).forEach((function(e) {

        return l.add(e)
    }));
else if (e.recordData.openingType   == =  g.HSConstants.Constants.ParametricOpeningType) {

    g.HSCore.Model.PODecorator.getAllSeekIds(e.recordData).forEach((function(e) {

        return l.add(e)
    })), s.add(e.seekId)
}
}));
var c = JSON.stringify({

    normalSeekIds: Array.from(l).filter((function(e) {

        return e
    })),
parametricOpeningSeekIds: Array.from(s).filter((function(e) {

    return e
}))
});
return i.push(c), i
}
}, {

key: "parseRequestArgsAsync",
value: (n = (0, o.default)(a.default.mark((function e(t) {

    var n, i, o, r, l, s, c, u, d;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            n = t[t.length - 1], i = JSON.parse(n), o = i.normalSeekIds, r = i.parametricOpeningSeekIds, l = f(r), e.prev = 1, l.s();
            case 2:
            if ((s = l.n()).done) {

                e.next = 5;
                break
            }
        return c = s.value, e.next = 3, HSApp.App.getApp().catalogManager.getProductBySeekId(c);
        case 3:
        return u = e.sent, e.next = 4, g.HSCore.Model.ParametricOpening.preFetchDependentMeta(u);
        case 4:
        e.next = 2;
        break;
        case 5:
        e.next = 7;
        break;
        case 6:
        e.prev = 6, d = e.catch(1), l.e(d);
        case 7:
        return e.prev = 7, l.f(), e.finish(7);
        case 8:
        return e.next = 9, HSApp.App.getApp().catalogManager.getProductsBySeekIds(o);
        case 9:
        case "end":
        return e.stop()
    }
}), e, null, [
[1, 6, 7, 8]
])
}))), function(e) {

return n.apply(this, arguments)
})
}]);
var n
}(h.CreateInWFABaseRequest)
}
