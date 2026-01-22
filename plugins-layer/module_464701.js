/**
 * Module: module_464701
 * Original ID: 464701
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = i(n(85093));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = c(this, t)).type = "WindowStrategy",
        e
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "isSuckable",
        value: function(e) {

            var t = this._getCurrentEntity(e);
            return !!t  &&  !!this._getMaterialData(t)
        }
}, {

key: "suck",
value: function(e) {

    var t = this._getCurrentEntity(e);
    if (t) {

        var n = this._getMaterialData(t);
        if (n) return {

            materialData: n
        }
}
return null
}
}, {

key: "isAppliable",
value: function(e, t) {

    return !(!this._getCurrentEntity(e)  ||  !t)
}
}, {

key: "apply",
value: function(e, t) {

    var n = this,
    i = this._getMaterialDataFromSuckInfo(t);
    if (i  &&  e) {

        var a = t.paint  &&  t.paint.pattern;
        this._prepareBrickPattern(a, i).then((function() {

            var t = i.instanceOf  &&  i.instanceOf(HSConstants.ModelClass.NgMaterial) ? i.getMaterialData() : i,
            a = e[0].getUniqueParent();
            e.forEach((function(e) {

                var i;
                i = e.instanceOf(HSConstants.ModelClass.NgParametricWindow) ? e.parameters.frame.materialData.clone() : e.parameters.materialData.clone(), HSCore.Material.Util.setMaterialData(i, t), n._changeMaterial(e, i, a)
            }))
    }))
}
}
}, {

key: "getUndoData",
value: function(e) {

    var t;
    return e  &&  (t = e.map((function(e) {

        return e.instanceOf(HSConstants.ModelClass.NgParametricWindow) ? e.parameters.frame.materialData.clone() : e.instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  e.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling) ? e.parameters.innerMaterialData  &&  e.parameters.innerMaterialData.clone() : e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole) ? e.parameters.sideMaterialData  &&  e.parameters.sideMaterialData.clone() : e.parameters.materialData.clone()
    }))), {

    target: e,
    material: t
}
}
}, {

key: "getRedoData",
value: function(e) {

    var t;
    return e  &&  (t = e.map((function(e) {

        var t;
        return e.instanceOf(HSConstants.ModelClass.NgParametricWindow)  &&  (t = e.parameters.frame.materialData.clone()), (e.instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  e.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling))  &&  (t = e.parameters.innerMaterialData  &&  e.parameters.innerMaterialData.clone()), e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)  &&  (t = e.parameters.sideMaterialData  &&  e.parameters.sideMaterialData.clone()), t  ||  (t = e.parameters.materialData.clone()), t
    }))), {

    target: e,
    material: t
}
}
}, {

key: "undo",
value: function(e, t) {

    this._executeUndoRedo(t)
}
}, {

key: "redo",
value: function(e, t) {

    this._executeUndoRedo(t)
}
}, {

key: "_executeUndoRedo",
value: function(e) {

    var t = this,
    n = e.target,
    i = e.material,
    a = n[0].getUniqueParent();
    n.forEach((function(e, n) {

        t._changeMaterial(e, i[n].clone(), a)
    }))
}
}, {

key: "_entityIsAvailed",
value: function(e) {

    return !!(e.instanceOf(HSConstants.ModelClass.NgParametricWindowSill)  ||  e.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  ||  e.instanceOf(HSConstants.ModelClass.NgParametricWindow))
}
}, {

key: "_getCurrentMesh",
value: function(e, t) {

    var n = HSApp.View.T3d.Util,
    i = n.getMeshId,
    a = n.getMeshChildren;
    if (t  &&  t.node) {

        var r = a(t.node);
        if (r) return r.find((function(t) {

            return i(t)   == =  e
        }))
}
return null
}
}, {

key: "_getCurrentEntity",
value: function(e) {

    var t, n = e.entity,
    i = e.meshId,
    a = e.viewObject,
    r = e.pickResults;
    if (n instanceof HSCore.Model.CornerWindow) {

        if (a ? t = a : r  &&  r[0]  &&  (t = r[0].viewObject), !t) return !1;
        var o = this._getCurrentMesh(i, t);
        if (o) {

            var s = o.entityId,
            l = n.children[s];
            if (l) {

                if (l.instanceOf(HSConstants.ModelClass.NgParametricWindowSill)  ||  l.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)) return [l];
                if (l.instanceOf(HSConstants.ModelClass.NgParametricWindow)) return Object.values(n.children).filter((function(e) {

                    return e.instanceOf(HSConstants.ModelClass.NgParametricWindow)
                }));
            if (l.instanceOf(HSConstants.ModelClass.NgParametricWall)) return Object.values(n.children).filter((function(e) {

                return e.instanceOf(HSConstants.ModelClass.NgParametricWall)
            }));
        if (l.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)) return Object.values(n.children).filter((function(e) {

            return e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)
        }));
    if (l.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling)) return Object.values(n.children).filter((function(e) {

        return e.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling)
    }))
}
}
}
return !1
}
}, {

key: "_getMaterialData",
value: function(e) {

    var t = e[0];
    return t ? t.instanceOf(HSConstants.ModelClass.NgParametricWindow) ? t.parameters.frame.materialData : t.instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  t.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling) ? t.parameters.innerMaterialData  ||  t.parameters.materialData : t.instanceOf(HSConstants.ModelClass.NgParametricWindowHole) ? t.parameters.sideMaterialData : t.parameters.materialData : null
}
}, {

key: "_changeMaterial",
value: function(e, t, n) {

    e.instanceOf(HSConstants.ModelClass.NgParametricWindow) ? e.parameters.frame.materialData = t.clone() : e.instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  e.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling) ? e.parameters.innerMaterialData = t.clone() : e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole) ? (e.parameters.sideMaterialData = t.clone(), e.parameters.topMaterialData = t.clone(), n.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)  &&  (e.parameters.bottomMaterialData = t.clone())) : e.parameters.materialData = t.clone(), e.onParametersChanged(), e.dirtyMaterial(), e.getUniqueParent().dirtyMaterial()
}
}, {

key: "commitRequest",
value: function(e, t) {

    var n = HSCore.Doc.getDocManager().transManager,
    i = this._getCurrentEntity(e),
    a = n.createRequest(HSFPConstants.RequestType.MaterialBrush, [this.type, i, t]);
    n.commitAsync(a)
}
}])
}(u.default)
}
