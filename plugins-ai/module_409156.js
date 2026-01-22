/**
 * Module: module_409156
 * Original ID: 409156
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n, a, i, r) {

        var l;
        return (0, o.default)(this, t),
        (l = c(this, t))._meta = e,
        l._position = n  ||  {

            x: 0,
            y: 0,
            z: void 0
        },
    l._rotation = a  ||  0,
    l._host = r,
    l._scale = i,
    l
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            t = this._meta,
            n = t.replacedMaterial,
            a = t.productDataById,
            o = t.products.map((function(e) {

                if (void 0  ! ==   e.proxyId) return e.data  &&  e.data.position  &&  void 0  ! ==   e.data.posZ  &&  (e.data.position[2] = e.data.posZ), this.mgr.createRequest(HSFPConstants.RequestType.AddProxyModelRequest, [e]);
                var t = e.t3dRotation  ||  e.rotation,
                o = e.position;
                return o  &&  void 0  ! ==   e.posZ  &&  (o.z = e.posZ), this.mgr.createRequest(HSFPConstants.RequestType.AddContent, [a[e.id], o, t, e.scale, null, e.flip, e.replacedMaterial  ||  n])
            }), this);
        o.forEach((function(e) {

            e.commit(), this.append(e)
        }), this);
    var i, r = o.map((function(e) {

        return e.result
    }));
if (t.groups  &&  t.groups.length > 0)
for (var l = [], s = function() {

    var n = [];
    if (t.groups[c].subContent.forEach((function(e) {

        var t = r[e];
        t  &&  n.push(t)
    })), t.groups[c].subGroup.forEach((function(e) {

    var t = l[e];
    t  &&  n.push(t)
})), 0   == =  c) i = e.mgr.createRequest(HSFPConstants.RequestType.GroupContents, [n, t]);
else {

    var a = t.groups[c].metadata;
    a.contentType  &&  (a.contentType = new HSCatalog.ContentType(a.contentType)), i = e.mgr.createRequest(HSFPConstants.RequestType.GroupContents, [n, a])
}
i.commit(), e.append(i), l[c] = i.result
}, c = t.groups.length - 1; c  >=  0; c--) s();
else {

    if (1   == =  r.length) {

        var u = r[0];
        return u.x = this._position.x, u.y = this._position.y, void 0  ! ==   this._position.z  &&  (u.z = this._position.z), u.assemblySeekId = t.seekId, u
    }(i = this.mgr.createRequest(HSFPConstants.RequestType.GroupContents, [r, t])).commit(), this.append(i)
}
var p = i.result;
if (p.x = this._position.x, p.y = this._position.y, void 0  ! ==   this._position.z) p.z = this._position.z;
else if (t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached)) {

    var d = HSApp.App.getApp().floorplan;
    p.z = d.global_wall_height3d - p.ZSize
} else t.unit  &&  t.defaultHeight  &&  (p.z = t.defaultHeight);
return "number"  ==  typeof this._rotation ? p.ZRotation = this._rotation : (p.XRotation = this._rotation.x, p.YRotation = this._rotation.y, p.ZRotation = this._rotation.z), this._host  &&  p.assignTo(this._host), p
}
}])
}(HSCore.Transaction.Common.CompositeRequest)
}
