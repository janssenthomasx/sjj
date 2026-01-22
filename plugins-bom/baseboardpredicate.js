/**
 * Module: BaseboardPredicate
 * Original ID: 308594
 * Exports: WallPredicate, TypePredicate, TypeArrayPredicate, SlabPredicate, RoomPredicate, PocketPredicate, PavePredicate, ParametricWindowPredicate, ParametricPocketPredicate, ParametricOpeningPredicate, OpeningPredicate, NormalMoldingPredicate, NParametricWindowSillPredicate, NCustomizedMoldingPredicate, LayerPredicate, FacePredicate, CustomizedPlatformPredicate, CustomizedMoldingPredicate, CustomizedCeilingPredicate, CustomizedBackgroundWallPredicate, CornicePredicate, ContentPredicate, ConcealedWorkPredicate, BaseboardPredicate
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallPredicate = t.TypePredicate = t.TypeArrayPredicate = t.SlabPredicate = t.RoomPredicate = t.PocketPredicate = t.PavePredicate = t.ParametricWindowPredicate = t.ParametricPocketPredicate = t.ParametricOpeningPredicate = t.OpeningPredicate = t.NormalMoldingPredicate = t.NParametricWindowSillPredicate = t.NCustomizedMoldingPredicate = t.LayerPredicate = t.FacePredicate = t.CustomizedPlatformPredicate = t.CustomizedMoldingPredicate = t.CustomizedCeilingPredicate = t.CustomizedBackgroundWallPredicate = t.CornicePredicate = t.ContentPredicate = t.ConcealedWorkPredicate = t.BaseboardPredicate = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(335778),
u = a(286349);

function d(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
var f = t.TypePredicate = function(e) {

    function t(e, a, n) {

        var o;
        return (0, r.default)(this, t),
        (o = d(this, t)).classType = e,
        o.contentType = a,
        o.categoryType = n,
        o
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "execute",
        value: function(e) {

            return e.type.classType   == =  this.classType  &&  ((!this.contentType  ||  e.type.contentType   == =  this.contentType)  &&  !(this.categoryType  &&  (!e.category  ||  e.category.categoryType  ! ==   this.categoryType)))
        }
}])
}(s.Predicate),
m = (t.LayerPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t), d(this, t, [u.ModelClassName.Layer])
    }
return (0, c.default)(t, e), (0, o.default)(t)
}(f), t.RoomPredicate = function(e) {

function t() {

    return (0, r.default)(this, t), d(this, t, [u.ModelClassName.Room])
}
return (0, c.default)(t, e), (0, o.default)(t)
}(f), t.TypeArrayPredicate = function(e) {

function t(e, a, n) {

    var o;
    return (0, r.default)(this, t), (o = d(this, t)).contentType = a, o.categoryType = n, o.classTypes = void 0, o.classTypes = new Set(e), o
}
return (0, c.default)(t, e), (0, o.default)(t, [{

        key: "execute",
        value: function(e) {

            return !!this.classTypes.has(e.type.classType)  &&  ((!this.contentType  ||  e.type.contentType   == =  this.contentType)  &&  !(this.categoryType  &&  (!e.category  ||  e.category.categoryType  ! ==   this.categoryType)))
        }
}])
}(s.Predicate));
t.FacePredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NgFloor, u.ModelClassName.NgFace, u.ModelClassName.NgCeiling]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.WallPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [u.ModelClassName.NgWall])
    }
return (0, c.default)(t, e),
(0, o.default)(t)
}(f),
t.SlabPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [u.ModelClassName.Slab])
    }
return (0, c.default)(t, e),
(0, o.default)(t)
}(f),
t.PavePredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [u.ModelClassName.MixPaint])
    }
return (0, c.default)(t, e),
(0, o.default)(t)
}(f),
t.OpeningPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NgHole, u.ModelClassName.NgDoor, u.ModelClassName.NgWindow, u.ModelClassName.NgOpening]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.ParametricWindowPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NgCornerWindow, u.ModelClassName.NgBayWindow, u.ModelClassName.NgCornerFlatWindow, u.ModelClassName.NgPOrdinaryWindow]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.ParametricOpeningPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.ParametricOpening]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.PocketPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [u.ModelClassName.NgPocket])
    }
return (0, c.default)(t, e),
(0, o.default)(t)
}(f),
t.ParametricPocketPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NgParametricWindowPocket, u.ModelClassName.NCustomizedModelMolding]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.ContentPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NgContent, u.ModelClassName.NgSoftCloth, u.ModelClassName.NgCurtain]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.NormalMoldingPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NgMolding, u.ModelClassName.NgWallMolding, u.ModelClassName.NgCornice, u.ModelClassName.NgBaseboard]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.CustomizedMoldingPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.CustomizedModelMolding, u.ModelClassName.CustomizedModelLightSlot, u.ModelClassName.CustomizedModelLightBand]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.NCustomizedMoldingPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NCustomizedModelMolding, u.ModelClassName.NCustomizedModelLightSlot, u.ModelClassName.NCustomizedModelLightBand]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.CornicePredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NgCornice]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.BaseboardPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NgBaseboard]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.CustomizedBackgroundWallPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NCustomizedBackgroundWall, u.ModelClassName.CustomizedBackgroundWall]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.CustomizedCeilingPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NCustomizedCeilingModel, u.ModelClassName.CustomizedCeilingModel]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.CustomizedPlatformPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NCustomizedPlatform, u.ModelClassName.CustomizedPlatform]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m),
t.ConcealedWorkPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [u.ModelClassName.ConcealedWork])
    }
return (0, c.default)(t, e),
(0, o.default)(t)
}(f),
t.NParametricWindowSillPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, [
            [u.ModelClassName.NgParametricWindowSill]
        ])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(m)
}
