/**
 * Module: CmdSmartLayoutAccessories
 * Original ID: 603338
 * Exports: CmdSmartLayoutAccessories
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdSmartLayoutAccessories = void 0;
var a = o(n(416996)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = n(635589),
d = n(570348);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}

function m(e, t, n) {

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
t.CmdSmartLayoutAccessories = function(e) {

    function t(e, n) {

        var o,
        a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : [],
        r = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : [],
        l = arguments.length > 4 ? arguments[4] : void 0;
        return (0, i.default)(this, t),
        (o = m(this, t))._anchorContent = void 0,
        o._models = void 0,
        o._algorithmData = void 0,
        o._productData = void 0,
        o._previousData = void 0,
        o._transMgr = void 0,
        o._mergePreviousRequest = void 0,
        o._models = e,
        o._algorithmData = n,
        o._productData = a,
        o._previousData = r,
        o._mergePreviousRequest = !1,
        o._anchorContent = l,
        o
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this;
            if (0   == =  this._models.length) return [];
            var t = [],
            n = this._algorithmData,
            o = this._productData,
            i = this._previousData;
            this._transMgr = this.context.transManager, this._mergePreviousRequest = !1, i.forEach((function(t) {

                var n = e._transMgr.createRequest(HSFPConstants.RequestType.DeleteProduct, [t]);
                e._transMgr.commit(n, e._mergePreviousRequest), e._mergePreviousRequest = !0
            }));
        var r, l = p(n.entries());
        try {

            var s = function() {

                var n = (0, a.default)(r.value, 2),
                i = n[0];
                n[1].forEach((function(n) {

                    var a, r = e._anchorContent ? e._anchorContent : e._models[0],
                    l = null  ! ==   (a = d.SmartLayoutUtil.getDModelById(i))  &&  void 0  ! ==   a ? a : r;
                    t = t.concat(e._addProducts(o, n, l, []))
                }))
        };
    for (l.s(); !(r = l.n()).done;) s()
} catch (e) {

l.e(e)
} finally {

l.f()
}
return this.output = t, this.mgr.complete(this), t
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
c = this._transMgr.createRequest(HSFPConstants.RequestType.AddProduct, [i, r, l.z, s, n]);
this._transMgr.commit(c, this._mergePreviousRequest);
var d = c.result;
return d.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.ext_SoftCloth)  &&  this._addSoftCloth(d, t.softClothData), t.sub_list  &&  t.sub_list.forEach((function(t) {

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
