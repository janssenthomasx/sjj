/**
 * Module: module_851731
 * Original ID: 851731
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, r) {

    var l = [],
    s = n  ||  i.CabinetStyle.getCabinetStyle();
    (0, a.getAllTopLines)(s.tag, r).forEach((function(t) {

        var n = e.createRequest(HSFPConstants.RequestType.DeletePAssembly, [t]);
        e.commit(n)
    }));
var c = s.getMetaById(i.StyleIds.ToplineMaterial);
c  ||  (c = s.getMetaById(i.StyleIds.DoorMaterial));
var d = s.getMetaById(i.StyleIds.ToplineStyle),
u = {

    "71579603-1f07-440f-bf46-cfc5023b7e80": .0613,
    "6cf72b84-d5f7-4432-b468-815ab08c73ba": .0647,
    "9e6b1862-4c97-480e-b38d-ae88b83716ff": .0602
},
p = HSConstants.Constants.CABINET_TOP_LINE_OFFSET;
d  &&  u[d.id]  &&  (p = u[d.id]);
var g = (0, o.getTopLineOffset)(d);
0  ! ==   g  &&  (p = g);
return (0, a.calctopLine)(p, r).forEach((function(n) {

    var o = (0, a.fillInParameters)(t, n);
    o.children.forEach((function(e) {

        "topline"   == =  e.localId  &&  (o.resources.splice(o.resources.indexOf(e.material), 1), delete t.productDataById[e.material], e.material = c.seekId, o.resources.push(c.seekId), t.productDataById[c.seekId] = c, d  &&  (o.resources.splice(o.resources.indexOf(e.productId), 1), delete t.productDataById[e.productId], e.productId = d.seekId, -1   == =  o.resources.indexOf(d.seekId)  &&  o.resources.push(d.seekId), t.productDataById[d.seekId] = d))
    })), d  &&  o.states.forEach((function(e) {

    "id_topline_origin_width"   == =  e.localId  &&  d.profileSizeX ? e.value = d.profileSizeX : "id_topline_origin_height"   == =  e.localId  &&  d.profileSizeY  &&  (e.value = d.profileSizeY)
})), o.material = c.seekId, t.userSchema = o;
var i = e.createRequest(HSFPConstants.RequestType.AddPAssembly, [t, null, null, null, n.host]);
l.push(i)
})),
l
};
var a = n(360352),
o = n(496933),
i = n(509398)
}
