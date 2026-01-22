/**
 * Module: module_175531
 * Original ID: 175531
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

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t))._dependencies = e,
        n.type = "OpeningStrategy",
        n
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "isSuckable",
        value: function(e) {

            var t = e.entity;
            if (!t) return !1;
            if (t instanceof HSCore.Model.Pocket) return !0;
            var n = t.getFirstParent  &&  t.getFirstParent();
            return !!n  &&  (n instanceof HSCore.Model.Window  &&  t instanceof HSCore.Model.Parametrization.WindowSill  ||  ((n instanceof HSCore.Model.Window  ||  n instanceof HSCore.Model.Door)  &&  HSCore.Util.Content.isWallOpening(n), !1))
        }
}, {

key: "suck",
value: function(e) {

    var t, n = e.entity;
    if (n instanceof HSCore.Model.Pocket) {

        var i = n.getMaterial();
        i  &&  (t = i.getMaterialData())
    } else if (n instanceof HSCore.Model.Parametrization.WindowSill) {

    var a = n.parameters  &&  n.parameters.materialData;
    a  &&  (t = a)
} else t = n.material.getMaterialData();
return t ? {

    materialData: t
} : t
}
}, {

key: "isAppliable",
value: function(e, t) {

    if (!t) return !1;
    var n = e.entity;
    if (!n) return !1;
    if (n instanceof HSCore.Model.Pocket) return !0;
    var i = n.getFirstParent  &&  n.getFirstParent();
    return !!i  &&  (i instanceof HSCore.Model.Window  &&  n instanceof HSCore.Model.Parametrization.WindowSill  ||  ((i instanceof HSCore.Model.Window  ||  i instanceof HSCore.Model.Door)  &&  HSCore.Util.Content.isWallOpening(i), !1))
}
}, {

key: "apply",
value: function(e, t) {

    var n = e.entity,
    i = this._getMaterialDataFromSuckInfo(t);
    if (n instanceof HSCore.Model.Pocket) this._setEntityMaterial(n, i);
    else if (n instanceof HSCore.Model.Parametrization.WindowSill) n.parameters  &&  n.parameters.materialData  &&  (n.parameters.materialData.setMaterialData(i), n.dirtyMaterial());
    else if (n  &&  n.parents) {

        var a = Object.values(n.parents)[0];
        if (a instanceof HSCore.Model.Door) {

            var r = Object.values(a.faces.side),
            o = Object.values(a.faces.bottom)[0],
            s = a.getBottomFace();
            if (n   == =  s) {

                a.setDoorStoneMaterialStatus(!0);
                var l = HSCore.Material.Material.create(i);
                a.setBottomFaceMaterial(l)
            } else if (n   == =  o) {

            n.material.set(i), n.dirtyMaterial()
        } else {

        r.filter((function(e) {

            return e  ! ==   s
        })).forEach((function(e) {

        e.material.set(i), e.dirtyMaterial()
    }))
}
}
}
}
}, {

key: "getUndoData",
value: function(e) {

    var t = e.entity;
    return this._getUndoRedoData(t)
}
}, {

key: "getRedoData",
value: function(e) {

    var t = e.entity;
    return this._getUndoRedoData(t)
}
}, {

key: "undo",
value: function(e, t) {

    this._undoRedoImpl(t)
}
}, {

key: "redo",
value: function(e, t) {

    this._undoRedoImpl(t)
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    if (e instanceof HSCore.Model.Pocket) {

        var t = e.getMaterial();
        return t ? {

            entity: e,
            materialData: t.getMaterialData()
        } : null
}
if (e instanceof HSCore.Model.Parametrization.WindowSill) {

    if (e.parameters  &&  e.parameters.materialData) {

        var n = e.parameters.materialData.clone();
        return {

            entity: e,
            materialData: n
        }
}
return null
}
if (e  &&  e.parents) {

    var i = Object.values(e.parents)[0];
    if (i instanceof HSCore.Model.Door) {

        var a = Object.values(i.faces.side),
        r = Object.values(i.faces.bottom)[0],
        o = i.getBottomFace();
        if (e   == =  o  ||  e   == =  r) {

            var s = e.material.getMaterialData().clone();
            return {

                entity: [e],
                materialData: [s]
            }
    }
var l = a.filter((function(e) {

    return e  ! ==   o
})),
u = l.map((function(e) {

    return e.material.getMaterialData().clone()
}));
return {

    entity: l,
    materialData: u
}
}
}
return null
}
}, {

key: "_undoRedoImpl",
value: function(e) {

    var t = e.entity,
    n = e.materialData;
    if (t instanceof HSCore.Model.Pocket) this._setEntityMaterial(t, n);
    else if (t instanceof HSCore.Model.Parametrization.WindowSill) t.parameters  &&  t.parameters.materialData  &&  (t.parameters.materialData.setMaterialData(n), t.dirtyMaterial());
    else if (t  &&  t.parents) {

        var i = Object.values(t.parents)[0];
        if (i instanceof HSCore.Model.Door) {

            var a = Object.values(i.faces.side),
            r = Object.values(i.faces.bottom)[0],
            o = i.getBottomFace();
            if (t   == =  o) {

                i.setDoorStoneMaterialStatus(!0);
                var s = HSCore.Material.Material.create(n);
                i.setBottomFaceMaterial(s)
            } else if (t   == =  r) {

            t.material.set(n), t.dirtyMaterial()
        } else {

        a.filter((function(e) {

            return e  ! ==   o
        })).forEach((function(e) {

        e.material.set(n), e.dirtyMaterial()
    }))
}
}
} else t.forEach((function(e, t) {

e.material.set(n[t]), e.dirtyMaterial()
}))
}
}, {

key: "_setEntityMaterial",
value: function(e, t) {

    var n = e.getMaterial().clone();
    n.set(t), e.setMaterial(n)
}
}])
}(u.default)
}
