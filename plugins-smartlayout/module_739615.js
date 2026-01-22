/**
 * Module: module_739615
 * Original ID: 739615
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(635589);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n,
        o = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
        i = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : [],
        r = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : [],
        l = arguments.length > 4  &&  void 0  ! ==   arguments[4]  &&  arguments[4];
        return (0, a.default)(this, t),
        (n = u(this, t))._anchorContent = void 0,
        n._algorithmData = void 0,
        n._productData = void 0,
        n._previousData = void 0,
        n._isRestore = void 0,
        n._transMgr = void 0,
        n._mergePreviousRequest = void 0,
        n._anchorContent = e,
        n._algorithmData = o,
        n._productData = i,
        n._previousData = r,
        n._isRestore = l,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = [],
            n = this._algorithmData,
            o = this._productData,
            a = this._previousData;
            if (this._transMgr = this.context.transManager, this._mergePreviousRequest = !1, this._isRestore) {

                var i = this.context.transManager.startSession();
                a.forEach((function(t) {

                    var n = e._transMgr.createRequest(HSFPConstants.RequestType.DeleteProduct, [t]);
                    e._transMgr.commit(n, e._mergePreviousRequest), e._mergePreviousRequest = !0
                })), i.commit()
        } else {

        var r = this.context.transManager.startSession();
        n.forEach((function(n) {

            t = t.concat(e._addProducts(o, n, e._anchorContent, []))
        })), a.forEach((function(t) {

        var n = e._transMgr.createRequest(HSFPConstants.RequestType.DeleteProduct, [t]);
        e._transMgr.commit(n, e._mergePreviousRequest), e._mergePreviousRequest = !0
    })), this.output = t, r.commit()
}
return this.mgr.complete(this), t
}
}, {

key: "_addProducts",
value: function(e, t, n, o) {

    var a = this,
    i = e[t.id],
    r = {

        x: t.position[0],
        y: t.position[1],
        z: t.position[2]
    },
l = {

    x: t.rotation[0],
    y: t.rotation[1],
    z: t.rotation[2]
},
s = {

    XScale: t.scale[0],
    YScale: t.scale[1],
    ZScale: t.scale[2]
},
u = this._transMgr.createRequest(HSFPConstants.RequestType.AddProduct, [i, r, l.z, s, n]);
this._transMgr.commit(u, this._mergePreviousRequest);
var d = u.result;
return d.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.ext_SoftCloth)  &&  this._addSoftCloth(d, t.softClothData), t.sub_list  &&  t.sub_list.forEach((function(t) {

    var n = o.concat(a._addProducts(e, t, d, o));
    o = n
})), this._mergePreviousRequest = !0, o.push(d), o
}
}, {

key: "_addSoftCloth",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    },
n = this._transMgr.createRequest(HSFPConstants.RequestType.PlaceSoftCloth, [e, t.meta, t.host]);
this._transMgr.commit(n)
}
}])
}(HSApp.Cmd.Command)
}
