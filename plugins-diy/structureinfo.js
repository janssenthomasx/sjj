/**
 * Module: StructureInfo
 * Original ID: 127752
 * Exports: StructureInfo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.StructureInfo = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(635589);
t.StructureInfo = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this.id = void 0, this.entity = void 0, this.outline = void 0, this.isRemoveAdd = void 0, this.area = void 0, this.classType = void 0, this.size = void 0, this.id = t.id, this.classType = t.Class, this.entity = t, this.size = {

            XSize: t.XSize,
            YSize: t.YSize,
            ZSize: t.ZSize
        }, this.area = this.getSurfaceAreaForStructure(t), this.isRemoveAdd = !0
}), [{

    key: "changeRemoveAddStatus",
    value: function(e) {

        this.isRemoveAdd = e
    }
}, {

key: "getSurfaceAreaForStructure",
value: function(e) {

    var t = this.getDeduplicationFaces(e),
    n = 0;
    return t.forEach((function(e) {

        var t = r.HSCore.Util.TgWall.getArea(e.realPath2d);
        n  +=  t
    })), n
}
}, {

key: "getDeduplicationFaces",
value: function(e) {

    var t = [],
    n = e.getUniqueParent();
    return e.faceList.forEach((function(a) {

        var o = r.HSCore.Util.Face.getFaceType(a);
        ("bottom"  ! ==   o  ||  e.instanceOf(r.HSConstants.ModelClass.NCustomizedBeam))  &&  ("top"  !=  o  ||  n.height > e.height3d)  &&  t.push(a)
    })), t
}
}])
}()
}
