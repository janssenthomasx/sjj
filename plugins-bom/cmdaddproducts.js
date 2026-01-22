/**
 * Module: CmdAddProducts
 * Original ID: 743077
 * Exports: CmdAddProducts
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAddProducts = void 0;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = a(518193),
d = a(635589);

function p(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.CmdAddProducts = function(e) {

    function t(e) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t))._data = void 0,
        a._data = e,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            u.HSApp.Selection.Manager.unselectAll();
            var e = this.context.transManager.startSession(),
            t = this.addProducts();
            return e.commit(), this.output = t, this.mgr.complete(this), this.output
        }
}, {

key: "addProducts",
value: function() {

    var e = this,
    t = this._data,
    a = [],
    n = t.diyProxyData,
    o = t.customizeProxyData,
    i = t.softModelData,
    l = {
    };
if (n.length > 0) {

    var c = this.addDiy2(n).result;
    null  !=  c  &&  c.length  &&  a.push.apply(a, (0, r.default)(c))
}
for (var s = 0; s < o.length; s++) {

    var u = this.addCustomizeProduct(o[s]);
    u.result  &&  (l[o[s].id] = u.result)
}
for (var d = function(t, a) {

    var n = [];
    if (t.members  &&  t.members.length > 0) {

        for (var o = [], i = t.members, l = 0; l < i.length; l++) {

            var c = i[l];
            o.push.apply(o, (0, r.default)(d(c, a)))
        }
    n.push(e.addGroup(t, o).result)
} else a[t.entityId] ? (n.push(a[t.entityId]), delete a[t.entityId]) : t.meta  &&  n.push(e.addProduct(t).result);
return n
}, p = 0; p < i.length; p++) {

var f = i[p];
a.push.apply(a, (0, r.default)(d(f, l)))
}
return Object.keys(l).forEach((function(e) {

    a.push(l[e])
})), a
}
}, {

key: "addGroup",
value: function(e, t) {

    var a = this.context.transManager,
    n = d.HSCore.Util.Content.getGroupContentType(t);
    Object.assign(e.meta, {

        contentType: n
    });
var r = a.createRequest(HSFPConstants.RequestType.GroupContents, [t, e.meta]);
return a.commit(r), r
}
}, {

key: "addDiy2",
value: function(e) {

    var t = this.context.transManager,
    a = t.createRequest(HSFPConstants.RequestType.AddProxyDiysRequest, [e]);
    return t.commit(a), a
}
}, {

key: "addCustomizeProduct",
value: function(e) {

    var t = this.context.transManager,
    a = t.createRequest(HSFPConstants.RequestType.AddProxyModelRequest, [e]);
    return t.commit(a), a
}
}, {

key: "addProduct",
value: function(e) {

    var t = e.meta,
    a = e.position,
    n = e.rotation,
    r = e.scale,
    o = e.materialMap,
    i = this.context.transManager,
    l = HSFPConstants.RequestType.AddProduct,
    c = [t, a, n, r, void 0, o  ||  new Map],
    s = i.createRequest(l, c);
    return i.commit(s), s
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "灵感库添加物品至画布"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(u.HSApp.Cmd.Command)
}
