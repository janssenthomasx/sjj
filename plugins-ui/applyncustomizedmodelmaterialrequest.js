/**
 * Module: ApplyNCustomizedModelMaterialRequest
 * Original ID: 334277
 * Exports: ApplyNCustomizedModelMaterialRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyNCustomizedModelMaterialRequest = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(797560)),
s = i(n(684190)),
l = i(n(999944)),
c = i(n(126007)),
u = i(n(474653)),
d = i(n(713688)),
p = i(n(690294)),
h = n(635589);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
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
var a,
r = !0,
s = !1;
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

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function m(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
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

    var o = (0, d.default)((0, u.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.ApplyNCustomizedModelMaterialRequest = function(e) {

    function t(e, n) {

        var i,
        o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
        };
    return (0, s.default)(this, t),
    (i = m(this, t)).MixPaintUtil = void 0,
    i.dirtyMaterialFaceTag = void 0,
    i.dirtyEntities = void 0,
    i._entity = void 0,
    i._materialMap = void 0,
    i._options = void 0,
    i.MixPaintUtil = HSApp.PaintPluginHelper.Util.MixPaintUtil,
    i.dirtyMaterialFaceTag = [],
    i.dirtyEntities = [],
    i._entity = e,
    i._materialMap = n,
    i._options = o,
    i
}
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "_meetConditionForApplyOneFace",
        value: function() {

            if (Array.from(this._materialMap.values()).every((function(e) {

                return e instanceof h.HSCore.Model.MixPaint
            }))) {

            if (1   == =  this._materialMap.size) return !0;
            var e = Array.from(this._materialMap.keys());
            if (e.length > 0  &&  h.HSCore.Util.NCustomizedFaceGroup.isFaceGroup(this._entity, e[0])) {

                var t = this._entity.getFaceMaterial(e[0]);
                if (t.mixpaint) {

                    var n = t.mixpaint.faceGroup.getFaceIds();
                    return e.every((function(e) {

                        return n.includes(e)
                    }))
            }
    }
}
return !1
}
}, {

key: "_applyToOneFaceId",
value: function() {

    var e = Array.from(this._materialMap.keys())[0],
    t = this._materialMap.get(e);
    if (t instanceof h.HSCore.Model.MixPaint) {

        var n = this._entity.getFaceMaterial(e)  ||  this._entity.createFaceMaterial(e);
        h.HSCore.Util.NCustomizedFaceGroup.isFaceGroup(this._entity, e) ? HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.updateNCusomizedFaceGroupMixPaint(this._entity, e, t) : (n.mixpaint = t, this._entity.setFaceMaterial(e, n), this._entity.dirtyFaceMaterial([e]))
    }
}
}, {

key: "onCommit",
value: function() {

    var e = this;
    if (this._meetConditionForApplyOneFace()) return this._applyToOneFaceId(), void y(t, "onCommit", this, 3)([]);
    var n, i = Array.from(this._materialMap.keys()),
    o = this.MixPaintUtil.extractCustomizedModelFaceGroupIds(this._entity, i)  ||  [],
    a = new Map,
    r = [];
    this._materialMap.forEach((function(t, i) {

        return t instanceof h.HSCore.Model.MixPaint ? ((n = e._entity.getFaceMaterial(i)  ||  e._entity.createFaceMaterial(i)).mixpaint = t, e._entity.setFaceMaterial(i, n), void r.push(i)) : (n = e._entity.getFaceMaterial(i))  &&  n.mixpaint  &&  n.mixpaint.faceGroupId ? (n.mixpaint.clear(t), void e._entity.dirtyFaceMaterial(n.mixpaint.getFaceIds())) : (e._entity.hasFaceMaterial(i)  &&  e._entity.removeFaceMaterial(i), void a.set(i, t))
    })), this.dirtyEntities.push({

    entity: this._entity,
    faceIds: i
}), r.length > 0  &&  o.forEach((function(t) {

var o = t.split(";")  ||  [],
a = h.HSCore.Util.CustomizedFeatureModel.getNCustomizedModelAutoGroupData(e._entity, o),
r = [];
a[1].forEach((function(t) {

    if (!i.includes(t.faceMeshKey)) {

        var o = n.mixpaint,
        a = n.clone();
        a.mixpaint = o, t.entity.setFaceMaterial(t.faceMeshKey, a), e.dirtyEntities.push({

            entity: t.entity,
            faceIds: [t.faceMeshKey]
        })
}
r.push(t.entity)
})), h.HSCore.Util.Paints.updateNCusomizedModelMixPaintWithGroupBackground(r, a[0], n)
})), a.forEach((function(t, n) {

var i = e._entity.getFaceTagByMeshKey(n);
e._entity.setMaterialData(i, t)
})), this.dirtyMaterialFaceTag = Array.from(a.keys()), this._options.refreshAll  &&  Array.from(this._materialMap.keys()).forEach((function(t) {

h.HSCore.Util.Paints.updateEntityFacePaint(e._entity, t)
})), this.dirtyMaterial(), y(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    y(t, "onUndo", this, 3)([]), this.dirtyMaterial()
}
}, {

key: "onRedo",
value: function() {

    y(t, "onRedo", this, 3)([]), this.dirtyMaterial()
}
}, {

key: "dirtyMaterial",
value: function() {

    this.dirtyMaterialFaceTag.length > 0 ? this._entity.dirtyGeometry() : this.dirtyEntities.forEach((function(e) {

        e.entity.dirtyFaceMaterial(e.faceIds, !1)
    }))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}], [{

key: "stringifyRequestArgs",
value: function(e) {

    var t, n = HSApp.Transcription.Transcript.instance(),
    i = [],
    o = f(e);
    try {

        for (o.s(); !(t = o.n()).done;) {

            var a = t.value;
            try {

                var s = n.stringify(a);
                i.push(s)
            } catch (e) {

            console.error(e)
        }
}
} catch (e) {

o.e(e)
} finally {

o.f()
}
var l, c = new Set,
u = f(e[1].values());
try {

    for (u.s(); !(l = u.n()).done;) {

        var d = l.value;
        if (d instanceof h.HSCore.Material.MaterialData) c.add(d.seekId);
        else if (d instanceof h.HSCore.Model.MixPaint) {

            var p, g = f(d.mixPave.refs());
            try {

                for (g.s(); !(p = g.n()).done;) {

                    var m = p.value;
                    c.add(m)
                }
        } catch (e) {

        g.e(e)
    } finally {

    g.f()
}
}
}
} catch (e) {

u.e(e)
} finally {

u.f()
}
var v = JSON.stringify((0, r.default)({
}, "seekIds", Array.from(c).filter((function(e) {

return e
}))));
return i.push(v), i
}
}, {

key: "parseRequestArgsAsync",
value: (n = (0, a.default)(o.default.mark((function e(t) {

    var n, i;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = t[t.length - 1], i = JSON.parse(n).seekIds, e.next = 1, HSApp.App.getApp().catalogManager.getProductsBySeekIds(i);
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function(e) {

return n.apply(this, arguments)
})
}]);
var n
}(h.HSCore.Transaction.Common.StateRequest)
}
