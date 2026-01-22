/**
 * Module: AddFaceMoldingRequest
 * Original ID: 772548
 * Exports: AddFaceMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddFaceMoldingRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}

function g(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.AddFaceMoldingRequest = function(e) {

    function t(e, n, i) {

        var o;
        return (0, a.default)(this, t),
        (o = d(this, t)).productMetas = void 0,
        o.face = void 0,
        o.moldingType = void 0,
        o.productMetas = e,
        o.face = n,
        o.moldingType = i,
        o
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = this.moldingType;
            if (n   == =  u.HSCore.Model.MoldingTypeEnum.Cornice  ||  n   == =  u.HSCore.Model.MoldingTypeEnum.Baseboard  ||  n   == =  u.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard  ||  n   == =  u.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine) {

                var i = this.face.getMolding(n);
                if (i  &&  i.length  &&  this._removeFromFace(i), this.productMetas) {

                    var a = this.productMetas,
                    o = [];
                    if (a instanceof u.HSCore.Model.WallMolding)
                    if (n   == =  u.HSCore.Model.MoldingTypeEnum.Baseboard) u.HSCore.Model.BaseboardTopoPather.calcBaseSweepPath(this.face).forEach((function(e) {

                        var t = a.clone();
                        if (!(t.height  >=  e.zlimit)) {

                            var n = u.HSCore.Util.Molding.createBaseboardTopoPather(e);
                            t.addTopoPather(n)  &&  o.push(t)
                        }
                }));
            else if (n   == =  u.HSCore.Model.MoldingTypeEnum.Cornice) {

                u.HSCore.Model.CorniceTopoPather.calcBaseSweepPath(this.face).forEach((function(e) {

                    var t = a.clone();
                    if (t.offset = e.offset, !(t.height  >=  e.offsetZLimit)) {

                        var n = u.HSCore.Util.Molding.createCorniceTopoPather(e);
                        t.addTopoPather(n)  &&  o.push(t)
                    }
            }))
    } else {

    var r = a.clone();
    r.material = a.material.clone(), assert(r), o.push(r)
} else if (n   == =  u.HSCore.Model.MoldingTypeEnum.Baseboard) u.HSCore.Model.BaseboardTopoPather.calcBaseSweepPath(this.face).forEach((function(t) {

var n = e.createBaseboard(t);
n  &&  o.push(n)
}));
else if (n   == =  u.HSCore.Model.MoldingTypeEnum.Cornice) {

    u.HSCore.Model.CorniceTopoPather.calcBaseSweepPath(this.face).forEach((function(t) {

        var n = e.createCornice(t);
        o.push(n)
    }))
} else {

var l = u.HSCore.Util.Molding.createFromType(n);
assert(l, "添加墙面线条：不支持的线条类型"), l.initByMeta(a.profile), l.material = u.HSCore.Material.Material.create(a.material), o.push(l)
}
o.forEach((function(t) {

    u.HSCore.Util.Molding.copyMoldingAttribute(t, a), e._addToFace(t)
})), o.length > 0  &&  o[0] instanceof u.HSCore.Model.Baseboard ? u.HSCore.Util.Molding.autoConnectFaceBaseboards(this.face) : o.length > 0  &&  o[0] instanceof u.HSCore.Model.Cornice  &&  u.HSCore.Util.Molding.autoConnectFaceCornices(this.face)
}
g(t, "onCommit", this, 3)([])
} else assert(!1, "invalid molding type")
}
}, {

key: "createBaseboard",
value: function(e) {

    var t = u.HSCore.Util.Molding.createFromType(u.HSCore.Model.MoldingTypeEnum.Baseboard);
    if (assert(!!t, "生成踢脚线失败!"), t.initByMeta(this.productMetas.profile), t.material = u.HSCore.Material.Material.create(this.productMetas.material), !(t.height  >=  e.zlimit)) {

        var n = u.HSCore.Util.Molding.createBaseboardTopoPather(e);
        if (t.addTopoPather(n)) return t;
        assert(!1, "踢脚线添加路径失败!")
    }
}
}, {

key: "createCornice",
value: function(e) {

    var t = u.HSCore.Util.Molding.createFromType(u.HSCore.Model.MoldingTypeEnum.Cornice);
    if (assert(!!t, "生成石膏线失败"), t.initByMeta(this.productMetas.profile), t.material = u.HSCore.Material.Material.create(this.productMetas.material), t.offset = e.offset, !(t.height + t.offset  >=  e.offsetZLimit)) {

        var n = u.HSCore.Util.Molding.createCorniceTopoPather(e);
        if (t.addTopoPather(n)) return t;
        assert(!1, "石膏线添加路径失败!")
    }
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "_addToFace",
value: function(e) {

    if (e) {

        if (e.assignTo(this.face), this.face.addMolding(e), e instanceof u.HSCore.Model.Baseboard) e.offset > 0 ? u.HSCore.Util.Face.makeHoleForMolding(e) : u.HSCore.Util.Face.removeHoleForMolding(e);
        u.HSCore.Util.Molding.dirtyNeighborMoldingsByFacetype(this.face, this.moldingType)
    }
}
}, {

key: "_removeFromFace",
value: function(e) {

    var t = this;
    e.length  &&  (e.forEach((function(e) {

        e instanceof u.HSCore.Model.Baseboard  &&  u.HSCore.Util.Face.removeHoleForMolding(e), t.face.removeMolding(e)
    })), e.some((function(e) {

    return e instanceof u.HSCore.Model.Baseboard  &&  e.isInWall
}))  &&  (this.face.updateFaceMixpaint(), this.face.dirtyGeometry()), u.HSCore.Util.Molding.dirtyNeighborMoldingsByFacetype(this.face, this.moldingType))
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
