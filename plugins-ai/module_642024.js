/**
 * Module: module_642024
 * Original ID: 642024
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.determineRoomType = function(e) {

    var t,
    n,
    o = a.RoomTypeRules.map((function(t) {

        return t.matchByCategoryOrContentType(e)
    })).filter((function(e) {

    return e.score > 3
})).sort((function(e, t) {

return t.score - e.score
}));
return null  ! ==   (t = null   == =  (n = o[0])  ||  void 0   == =  n ? void 0 : n.roomType)  &&  void 0  ! ==   t ? t : ""
},
t.getContentsInfoInRoom = function(e) {

    var t = [],
    n = e.getUniqueParent();
    n instanceof o.HSCore.Model.Layer  &&  n.forEachContent((function(n) {

        return n.isContentInRoom(e)  &&  t.push({

            entityId: n.id,
            seekId: n.metadata.seekId,
            contentType: n.metadata.contentType.getTypeString(),
            categoryId: n.metadata.categories[0]
        })
}));
return t
};
var a = n(11744),
o = n(635589)
}
