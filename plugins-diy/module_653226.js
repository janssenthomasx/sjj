/**
 * Module: module_653226
 * Original ID: 653226
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.generateCreateToekickRequests = function(e, t, n, i) {

    var r = [],
    l = n  ||  o.CabinetStyle.getCabinetStyle();
    (0, a.getAllToeKicks)(l.tag, i).forEach((function(t) {

        var n = e.createRequest(HSFPConstants.RequestType.DeletePAssembly, [t]);
        r.push(n)
    }));
var s = l.getMetaById(o.StyleIds.ToekickMaterial),
c = l.getMetaById(o.StyleIds.ToekickStyle);
return (0, a.calctoeKick)(i).forEach((function(n) {

    var o = (0, a.fillInToekickParameters)(t, n, "toekick");
    o.children.forEach((function(e) {

        "toekick"   == =  e.localId  &&  (o.resources.splice(o.resources.indexOf(e.material), 1), delete t.productDataById[e.material], e.material = s.seekId, o.resources.push(s.seekId), t.productDataById[s.seekId] = s, o.resources.splice(o.resources.indexOf(e.productId), 1), delete t.productDataById[e.productId], e.productId = c.seekId, -1   == =  o.resources.indexOf(c.seekId)  &&  o.resources.push(c.seekId), t.productDataById[c.seekId] = c)
    })), o.material = s.seekId, t.userSchema = o;
var i = e.createRequest(HSFPConstants.RequestType.AddPAssembly, [t]);
r.push(i)
})),
r
},
t.generateCreateWrapToekickRequests = function(e, t, n, i, r) {

    var l = [];
    if ((0, a.getAllWrapToeKicks)(r).forEach((function(t) {

        var n = e.createRequest(HSFPConstants.RequestType.DeletePAssembly, [t]);
        l.push(n)
    })), n.toekickparam  &&  n.toekickparam.wraptoekick) {

    var s = n  ||  o.CabinetStyle.getCabinetStyle(),
    c = s.getMetaById(o.StyleIds.ToekickMaterial),
    d = s.getMetaById(o.StyleIds.ToekickHeight),
    u = s.getMetaById(o.StyleIds.ToekickStyle);
    (0, a.calcWrapToeKick)(i).forEach((function(n) {

        null  ! ==   d  &&  (n.height = d);
        var o = (0, a.fillInWrapToekickParameters)(t, n, "wraptoekick");
        o.children.forEach((function(e) {

            "wraptoekick"   == =  e.localId  &&  (o.resources.splice(o.resources.indexOf(e.material), 1), delete t.productDataById[e.material], e.material = c.seekId, o.resources.push(c.seekId), t.productDataById[c.seekId] = c, o.resources.splice(o.resources.indexOf(e.productId), 1), delete t.productDataById[e.productId], e.productId = u.seekId, -1   == =  o.resources.indexOf(u.seekId)  &&  o.resources.push(u.seekId), t.productDataById[u.seekId] = u)
        })), o.material = c.seekId, t.userSchema = o;
    var i = e.createRequest(HSFPConstants.RequestType.AddPAssembly, [t]);
    l.push(i)
}))
}
return l
};
var a = n(949283),
o = n(509398)
}
