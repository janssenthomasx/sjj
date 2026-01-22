/**
 * Module: module_555943
 * Original ID: 555943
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
l = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        r = u(this, t),
        i  ! ==   HSCore.Model.MoldingTypeEnum.Cornice  &&  i  ! ==   HSCore.Model.MoldingTypeEnum.Baseboard  &&  assert(!1, "invalid molding type"),
        assert(!(e instanceof HSCore.Model.WallMolding  &&  e.type  ! ==   i), "moldingType and type of the meta not match."),
        r._productMetas = e,
        r._obstacle = n,
        r._moldingType = i,
        r._originalMolding = void 0,
        r._newMolding = void 0,
        r
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this._originalMolding = this._obstacle.getMolding(this._moldingType), this._productMetas) {

                var e = this._productMetas;
                e instanceof HSCore.Model.WallMolding ? (this._newMolding = e.clone(), this._newMolding.material = e.material.clone()) : e.profile ? (this._newMolding = HSCore.Util.Molding.createFromType(this._moldingType), this._newMolding.initByMeta(e.profile), this._newMolding.material = HSCore.Material.Material.create(e.material)) : (this._newMolding = HSCore.Util.Molding.createFromType(this._moldingType), e.metadata ? this._newMolding.initByMeta(e.metadata) : this._newMolding.initByMeta(this._originalMolding.metadata), e.material ? this._newMolding.material = HSCore.Material.Material.create(e.material) : this._newMolding.material = this._originalMolding.material.clone(), this._newMolding.thickness = e.thickness ? e.thickness : this._originalMolding.thickness, this._newMolding.height = e.height ? e.height : this._originalMolding.height), assert(this._newMolding)
            }
        this._obstacle.setMolding(this._newMolding, this._moldingType)
    }
}, {

key: "onUndo",
value: function() {

    this._obstacle.setMolding(this._originalMolding, this._moldingType)
}
}, {

key: "onRedo",
value: function() {

    this._obstacle.setMolding(this._newMolding, this._moldingType)
}
}, {

key: "getDescription",
value: function() {

    if (!this._productMetas) return "柱子线条关闭";
    var e = "",
    t = Object.keys(this._productMetas);
    return "height"   == =  t[0] ? e = "高度" : "thickness"   == =  t[0] ? e = "宽度" : t.includes("profile")  &&  t.includes("material")  &&  (e = "打开"), "柱子线条" + e
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Request)
}
