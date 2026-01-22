/**
 * Module: ResetRoofFaceMaterialRequest
 * Original ID: 330524
 * Exports: ResetRoofFaceMaterialRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ResetRoofFaceMaterialRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589);

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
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
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.ResetRoofFaceMaterialRequest = function(e) {

    function t(e, n, a, o) {

        var i;
        return (0, r.default)(this, t),
        (i = f(this, t))._entity = e,
        i._faceIds = n,
        i._defaultMaterialMap = a,
        i._facesMaterialMap = o,
        i
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n = d(this._faceIds);
            try {

                for (n.s(); !(e = n.n()).done;) {

                    var a = e.value,
                    r = this._entity.getFaceTagByMeshKey(a);
                    if (this._facesMaterialMap  &&  this._facesMaterialMap.has(r)) this._entity.setFaceMaterialByTag(r, this._facesMaterialMap.get(r).clone());
                    else if (this._defaultMaterialMap  &&  this._defaultMaterialMap.has(r)) {

                        var o = this._defaultMaterialMap.get(r);
                        this._entity.setMaterialData(r, o.material.clone(), o.sketchComId)
                    } else this._entity.removeFaceMaterial(a), this._entity.setMaterialData(r, this._entity.getFaceDefaultMaterialData(a))
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
this._entity.dirtyGeometry(), this._entity.dirtyClipGeometry(), this._entity.dirtyFaceMaterials(), h(t, "onCommit", this, 3)([])
}
}, {

key: "getDescription",
value: function() {

    return "重置参数化屋顶选定face的材质"
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "onUndo",
value: function() {

    h(t, "onUndo", this, 3)([]), this._entity.dirtyGeometry(this._faceIds), this._entity.dirtyClipGeometry(), this._entity.dirtyFaceMaterials()
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([]), this._entity.dirtyGeometry(this._faceIds), this._entity.dirtyClipGeometry(), this._entity.dirtyFaceMaterials()
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
