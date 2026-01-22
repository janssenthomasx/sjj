/**
 * Module: module_984462
 * Original ID: 984462
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = u(this, t)).contentInfo = e,
        o.face = n,
        o.moldingType = a,
        o.savedEntity = void 0,
        o
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            if (HSCore.Model.WallMolding.isValidMoldingType(this.moldingType)) {

                var e = this._createEntity(this.contentInfo);
                e  &&  this._changeMoldingType(e)
            } else assert(!1, "invalid molding type")
    }
}, {

key: "onUndo",
value: function() {

    this.savedEntity  &&  this._changeMoldingType(this.savedEntity)
}
}, {

key: "onRedo",
value: function() {

    this.savedEntity  &&  this._changeMoldingType(this.savedEntity)
}
}, {

key: "_changeMoldingType",
value: function(e) {

    var t = this.moldingType,
    n = this.face.getMolding(t);
    this.savedEntity = n, this._addToWall(e)
}
}, {

key: "_addToWall",
value: function(e) {

    var t = this;
    if (e) {

        if (e.assignTo(this.face), e instanceof HSCore.Model.WallBoardBaseboard  ||  e instanceof HSCore.Model.WallBoardWaistLine) {

            var n = this.face.getMolding(e.type);
            n  &&  n.forEach((function(e) {

                return t.face.removeMolding(e)
            }))
    }
this.face.addMolding(e), e.dirtyNeighborMoldingsByFacetype()
}
}
}, {

key: "_createEntity",
value: function(e) {

    var t = this.moldingType,
    n = this.face.getMolding(t);
    if (n  &&  0  ! ==   n.length) {

        var a = void 0,
        r = void 0;
        if (e.userFreeData.materialMeta) r = HSCore.Material.Material.create(e.userFreeData.materialMeta), delete e.userFreeData.materialMeta;
        else {

            var o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).getParametricCeilingPresets().getDefaultMoldingMaterial();
            r = HSCore.Material.Material.create(o)
        }
    return a = HSCore.Util.Molding.createFromType(this.moldingType), t   == =  HSCore.Model.MoldingTypeEnum.WallBoardBaseboard  &&  (e.profileSizeX = n[0].metadata.profileSizeX, e.profileSizeY = n[0].metadata.profileSizeY), a.initByMeta(e), a.material = r, a
}
}
}])
}(HSCore.Transaction.Request)
}
