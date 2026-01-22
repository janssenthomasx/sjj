/**
 * Module: PreviewNCustomizedMoldingRequest
 * Original ID: 922167
 * Exports: PreviewNCustomizedMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PreviewNCustomizedMoldingRequest = void 0;
var a = i(n(797560)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = n(635589);

function d(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function p(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? d(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : d(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.PreviewNCustomizedMoldingRequest = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = g(this, t)).previewMolding = void 0,
        e.previewMolding = u.HSCore.Util.CustomizedModel.createNCustomizedModelMolding(),
        e
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onAbort",
        value: function() {

            this.removePreviewMolding()
        }
}, {

key: "updatePreviewMolding",
value: function(e, t, n, i) {

    var a, o;
    if (t) {

        var r, l = e.parent;
        if (l instanceof u.HSCore.Model.NCustomizedModelLightSlot  &&  (l = l.parent), l.id  ! ==   (null   == =  (a = this.previewMolding)  ||  void 0   == =  a  ||  null   == =  (a = a.getUniqueParent())  ||  void 0   == =  a ? void 0 : a.id)) null   == =  (r = this.previewMolding)  ||  void 0   == =  r  ||  null   == =  (r = r.getUniqueParent())  ||  void 0   == =  r  ||  r.removeChild(this.previewMolding), l.addChild(this.previewMolding);
        else if (this._isSamePath(t.pathCoedge3dsTags, null   == =  (o = this.previewMolding.parameters)  ||  void 0   == =  o ? void 0 : o.pathCoedge3dsTags)) return;
        var s = p(p({
        }, n.profile), {
    }, {

    contentTypeStr: n.profile.contentType.getTypeString()  ||  i
});
this.previewMolding.init(s, t), this.previewMolding.previewMode = !0, this.previewMolding.dirtyGeometry()
}
}
}, {

key: "removePreviewMolding",
value: function() {

    if (this.previewMolding  &&  this.previewMolding.getUniqueParent()) {

        var e = this.previewMolding.getUniqueParent();
        null  ==  e  ||  e.removeChild(this.previewMolding)
    }
}
}, {

key: "_isSamePath",
value: function(e, t) {

    if (!e  ||  !t  ||  e.length  ! ==   t.length) return !1;
    for (var n = 0; n < e.length; n++)
    if (e[n]  ! ==   t[n]) return !1;
    return !0
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
