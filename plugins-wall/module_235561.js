/**
 * Module: module_235561
 * Original ID: 235561
 */

(e, t, n) => {

    var i = n(420799),
    a = n(684190),
    o = n(999944),
    r = n(126007),
    l = n(474653),
    s = n(690294);

    function c(e, t, n) {

        return t = l(t),
        r(e, u() ? Reflect.construct(t, n  ||  [], l(e).constructor) : t.apply(e, n))
    }

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var d = n(635589).HSCore,
p = function(e) {

    "use strict";

    function t(e, n, i, o) {

        var r;
        return a(this, t),
        (r = c(this, t)).productMeta = e,
        r.face = n,
        r.moldingType = o,
        r.savedEntity = i,
        r.newEntity = void 0,
        r
    }
return s(t, e),
o(t, [{

        key: "onCommit",
        value: function() {

            if (d.Model.WallMolding.isValidMoldingType(this.moldingType)  &&  this.savedEntity) return this.newEntity = this._createEntity(this.productMeta), this._changeMoldingType(this.savedEntity, this.newEntity);
            assert(!1, "invalid molding type")
        }
}, {

key: "onUndo",
value: function() {

    this._changeMoldingType(this.newEntity, this.savedEntity)
}
}, {

key: "onRedo",
value: function() {

    this._changeMoldingType(this.savedEntity, this.newEntity)
}
}, {

key: "_changeMoldingType",
value: function(e, t) {

    if (e  &&  t) {

        this.face.removeMolding(e), this._addToFace(t);
        var n = HSApp.App.getApp().selectionManager;
        return n.selected()[0] instanceof d.Model.Face  ||  (n.unselectAll(), n.select(t)), t
    }
}
}, {

key: "_addToFace",
value: function(e) {

    var t = this;
    if (e) {

        if (e.assignTo(this.face), e instanceof d.Model.WallBoardBaseboard  ||  e instanceof d.Model.WallBoardWaistLine) {

            var n = this.face.getMolding(e.type);
            n  &&  n.forEach((function(e) {

                return t.face.removeMolding(e)
            }))
    }
this.face.addMolding(e), d.Util.Molding.dirtyNeighborMoldingsByFacetype(this.face, this.moldingType)
}
}
}, {

key: "_createEntity",
value: function(e) {

    var t, n = void 0,
    a = void 0;
    return e.material  &&  (a = d.Material.Material.create(e.material)), n = d.Util.Molding.createFromType(this.moldingType), this.moldingType   == =  d.Model.MoldingTypeEnum.WallBoardBaseboard  &&  (data.profileSizeX = this.savedEntity.metadata.profileSizeX, data.profileSizeY = this.savedEntity.metadata.profileSizeY), n.initByMeta(e.profile), n.material = a, (t = n.topoPathers).push.apply(t, i(this.savedEntity.topoPathers)), n
}
}])
}(d.Transaction.Request);
e.exports = {

    ChangeMoldingTypeRequest: p
}
}
