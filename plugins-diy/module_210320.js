/**
 * Module: module_210320
 * Original ID: 210320
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(509340);

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return u(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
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
var i,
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
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function u(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t))._previousMap = new Map,
        a._cabinets = e,
        a._height = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._previousMap = this._generationMap(), this._adjustsubcontent(this._previousMap, !0)
        }
}, {

key: "onUndo",
value: function() {

    this._adjustsubcontent(this._previousMap, !1)
}
}, {

key: "onRedo",
value: function() {

    this._adjustsubcontent(this._previousMap, !0)
}
}, {

key: "_generationMap",
value: function() {

    var e = this,
    t = new Map;
    return this._cabinets.forEach((function(n) {

        var a = new Map;
        Object.values(n.contents).forEach((function(t) {

            if (t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_OnTopCenterOfContent)) {

                var o = n.z + n.ZLength * n.ZScale + e._height,
                i = (0, c.getValueByPath)(["metadata", "extension", "objInfo", "planes", "cbnt_snap_plane", "points", "0", "z"], t),
                r = (0, c.getValueByPath)(["metadata", "contentType"], t);
                !i  &&  r.isTypeOf([HSCatalog.ContentTypeEnum.Sink])  &&  (i = .194), i  &&  (o  -=  i), a.set(t, [t.z, o])
            } else if (n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Countertop)  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_OnTopOfOthers)) {

            var l = n.getChild(HSCore.Model.CabinetMoldingEnum.NoDripEdge);
            if (l  &&  Array.isArray(l.paths)) {

                var s = 0;
                l.paths[0]  &&  l.paths[0][0]  &&  (s = l.paths[0][0].z);
                var d = s + e._height;
                a.set(t, [t.z, d])
            }
    }
})), t.set(n, a)
})), t
}
}, {

key: "_adjustsubcontent",
value: function(e, t) {

    var n, a = d(e.entries());
    try {

        for (a.s(); !(n = a.n()).done;) {

            var o, i = d(n.value[1]);
            try {

                for (i.s(); !(o = i.n()).done;) {

                    var r = o.value;
                    r[0].z = t ? r[1][1] : r[1][0]
                }
        } catch (e) {

        i.e(e)
    } finally {

    i.f()
}
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
}
}])
}(HSCore.Transaction.Request)
}
