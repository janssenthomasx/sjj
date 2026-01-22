/**
 * Module: CreateNCPBgWallsInWFARequest
 * Original ID: 447817
 * Exports: CreateNCPBgWallsInWFARequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateNCPBgWallsInWFARequest = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(635589),
g = n(791973);

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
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

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function m(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}

function y(e, t, n, i) {

    var a = (0, u.default)((0, c.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CreateNCPBgWallsInWFARequest = function(e) {

    function t() {

        var e;
        (0, r.default)(this, t);
        for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
        return (e = m(this, t, [].concat(i)))._specs = [],
        e
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this.params,
            n = e.assets,
            i = e.matrix4,
            a = e.sameLineFaces,
            o = new p.HSCore.Model.WallFaceAssemblyApi;
            return this._specs = o.createNCPBgWalls(n, i, a), y(t, "onCommit", this, 3)([]), this._specs.map((function(e) {

                return e.content
            }))
    }
}, {

key: "onUndo",
value: function() {

    this._specs.forEach((function(e) {

        return p.HSCore.Util.Content.removeCustomizedModel(e.content)
    })), y(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    this._specs.forEach((function(e) {

        return p.HSCore.Util.Content.addCustomizedModel(e)
    })), y(t, "onRedo", this, 3)([])
}
}], [{

key: "stringifyRequestArgs",
value: function(e) {

    var t, n = HSApp.Transcription.Transcript.instance(),
    i = [],
    a = h(e);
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
var l, s = new Set,
c = h(e[0].assets);
try {

    for (c.s(); !(l = c.n()).done;) {

        var u = l.value;
        s.add(u.seekId), p.HSCore.Model.NCPBackgroundWallBaseDecorator.getRecordSeekIdsByRecordData(u.recordData).forEach((function(e) {

            return s.add(e)
        }))
}
} catch (e) {

c.e(e)
} finally {

c.f()
}
var d = JSON.stringify({

    seekIds: Array.from(s).filter((function(e) {

        return e
    }))
});
return i.push(d), i
}
}, {

key: "parseRequestArgsAsync",
value: (n = (0, o.default)(a.default.mark((function e(t) {

    var n, i, o, r, l, s;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            n = t[t.length - 1], i = JSON.parse(n).seekIds, o = h(i), e.prev = 1, o.s();
            case 2:
            if ((r = o.n()).done) {

                e.next = 4;
                break
            }
        return l = r.value, e.next = 3, HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(l);
        case 3:
        e.next = 2;
        break;
        case 4:
        e.next = 6;
        break;
        case 5:
        e.prev = 5, s = e.catch(1), o.e(s);
        case 6:
        return e.prev = 6, o.f(), e.finish(6);
        case 7:
        return e.next = 8, HSApp.Util.ParametricModelHelper.getInstance().preFetchDefaultMolding();
        case 8:
        case "end":
        return e.stop()
    }
}), e, null, [
[1, 5, 6, 7]
])
}))), function(e) {

return n.apply(this, arguments)
})
}]);
var n
}(g.CreateInWFABaseRequest)
}
