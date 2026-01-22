/**
 * Module: module_116057
 * Original ID: 116057
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.checkBelongTwoRooms = function(e) {

    return o.HSCore.Util.Room.getRoomsContentIn(e).length > 1
},
t.genCategoryDataFromContent = function(e) {

    var t = {

        seekId: e.seekId,
        aliModelId: e.metadata  &&  e.metadata.aliModelId,
        categoryType: e.metadata  &&  e.metadata.categories.join(", "),
        displayName: e.metadata  &&  e.metadata.name,
        textureUrl: e.metadata  &&  e.metadata.images  &&  e.metadata.images[0],
        brand: e.metadata  &&  e.metadata.v,
        brandId: e.metadata  &&  e.metadata.vId,
        price: e.metadata  &&  e.metadata.price
    };
if (e.metadata) {

    var a = [e.metadata.XLength,
        e.metadata.YLength,
        e.metadata.ZLength];
    e.metadata.hasOwnProperty("profileSizeX")  &&  "number"  ==  typeof e.metadata.profileSizeX  &&  (a = [e.metadata.profileSizeX, e.metadata.profileSizeY, e.metadata.profileSizeZ]),
    t.size = l.Utils.formatNumberPoints(a)
}
return t
},
t.genEntityTypeFromContent = function(e) {

    return {

        classType: e.Class,
        contentType: e.contentType  &&  e.contentType._types.join(", ")
    }
},
t.genInstanceDataFromContent = function(e) {

    var t = new r.InstanceData(e.id),
    a = l.Utils.formatNumberPoints([e.XLength * e.XScale, e.YLength * e.YScale, e.ZLength * e.ZScale]);
    if (t.addParameter(new r.Parameter("parentId", e.parent  &&  e.parent.id, r.DataType.String), new r.Parameter("center", l.Utils.formatNumberPoints([e.x, e.y, e.z]), r.DataType.ArrayPoint3D), new r.Parameter("rotation", [e.XRotation, e.YRotation, e.ZRotation], r.DataType.ArrayPoint3D), new r.Parameter("scale", [e.XScale, e.YScale, e.ZScale], r.DataType.ArrayPoint3D), new r.Parameter("size", a, r.DataType.ArrayPoint3D), new r.Parameter("materials", c(e))), e.metadata) {

        var n = [e.metadata.XLength,
            e.metadata.YLength,
            e.metadata.ZLength];
        void 0   == =  e.metadata.XLength  &&  (n = a),
        t.addParameter(new r.Parameter("metaSize", l.Utils.formatNumberPoints(n)))
    }
return t
},
t.genMaterialInfoFromMeta = function(e) {

    return e ? {

        category: {

            seekId: e.seekId,
            aliModelId: e.aliModelId,
            categoryType: e.categories  &&  e.categories.join(", "),
            displayName: e.name,
            textureUrl: e.textureURI,
            size: l.Utils.formatNumberPoints([e.tileSize_x, e.tileSize_y]),
            brand: e.v,
            brandId: e.vId
        }
} : {
}
},
t.get2DPathLength = function(e, t) {

    var a = function(e) {

        return {

            x: void 0  ! ==   e.X ? e.X : e.x,
            y: void 0  ! ==   e.Y ? e.Y : e.y
        }
},
n = e.slice();
t  &&  !o.HSCore.Util.Math.isSamePoint(n[0], n[n.length - 1])  &&  n.push(n[0]);
for (var r = 0, i = 0; i < n.length - 1; i++) {

    var c = a(n[i]),
    s = a(n[i + 1]);
    r  +=  o.HSCore.Util.Math.getDistance(c, s)
}
return l.Utils.formatNumberPoints(r)
},
t.get3DPathLength = s,
t.getArea = function(e) {

    return l.Utils.formatNumberPoints(Math.round(100 * i.default.PolygonUtils.getArea(e)) / 100)
},
t.getComponentMaterials = c,
t.getEntityLayer = function(e) {

    var t = e,
    a = new Set;
    for (; t;) {

        if (a.has(t)) return;
        if (a.add(t), t instanceof o.HSCore.Model.Layer) return t;
        t = t.parent
    }
return
},
t.getParentId = function(e) {

    var t = e.getFirstParent();
    return t  &&  t.id
},
t.getPathLength = function(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    a = 0;
    return e[0]  &&  Number.isFinite(e[0].x) ? s(e, t) : (e.forEach((function(e) {

        a  +=  s(e, t)
    })), l.Utils.formatNumberPoints(a))
};
var r = a(321465),
o = a(635589),
i = n(a(565274)),
l = a(919367);

function c(e) {

    var t = {
    };
if (!(e  &&  e instanceof o.HSCore.Model.Content)) return t;
for (var a = e.getMaterialList(), n = 0; n < a.length; n++) {

    var r = a[n];
    if (2   == =  r.length) t[r[0]] = {

        seekId: r[1].seekId
    }
}
return t
}

function s(e, t) {

    var a = e.slice();
    t  &&  !o.HSCore.Util.Math.isSamePoint3(a[0], a[a.length - 1])  &&  a.push(a[0]);
    for (var n = 0, r = a.length - 1, i = 0; i < r; i++) {

        var c = a[i],
        s = a[i + 1];
        n  +=  o.HSCore.Util.Math.getDistance3(c, s)
    }
return l.Utils.formatNumberPoints(n)
}
}
