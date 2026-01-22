/**
 * Module: module_382766
 * Original ID: 382766
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, i, r) {

    var l = [],
    s = n  ||  o.CabinetStyle.getCabinetStyle();
    (0, a.getAllLightLines)(s.tag, r).forEach((function(t) {

        var n = e.createRequest(HSFPConstants.RequestType.DeletePAssembly, [t]);
        e.commit(n)
    }));
var c = s.getMetaById(o.StyleIds.LightlineMaterial);
c  ||  (c = s.getMetaById(o.StyleIds.DoorMaterial));
var d = s.getMetaById(o.StyleIds.LightlineStyle),
u = d.profileSizeX,
p = (0, a.calclightLine)(i, u),
g = (0, a.calclightLine)(i, u + .004);
return p.forEach((function(n, o) {

    p[o].lightstrip = g[o].lightstrip;
    var i = (0, a.fillInParameters)(t, n);
    i.children.forEach((function(e) {

        var n = function(n) {

            i.resources.splice(i.resources.indexOf(e.productId), 1), delete t.productDataById[e.productId], e.productId = n.seekId, -1   == =  i.resources.indexOf(n.seekId)  &&  i.resources.push(n.seekId), t.productDataById[n.seekId] = n
        };
    if ("lightline"   == =  e.localId  &&  (i.resources.splice(i.resources.indexOf(e.material), 1), delete t.productDataById[e.material], e.material = c.seekId, i.resources.push(c.seekId), t.productDataById[c.seekId] = c, d  &&  n(d)), "lightstrip"   == =  e.localId  &&  d) {

        var a = d.clone();
        a.seekId = "local_lightstrip_id", a.profile = "M0, -1 L1, -1 L1, 0", n(a)
    }
})), d  &&  i.states.forEach((function(e) {

"id_lightline_origin_width"   == =  e.localId  &&  d.profileSizeX ? e.value = d.profileSizeX : "id_lightline_origin_height"   == =  e.localId  &&  d.profileSizeY  &&  (e.value = d.profileSizeY)
})), i.material = c.seekId, t.userSchema = i;
var r = e.createRequest(HSFPConstants.RequestType.AddPAssembly, [t, null, null, null, n.host]);
l.push(r)
})),
l
};
var a = n(881063),
o = n(509398)
}
