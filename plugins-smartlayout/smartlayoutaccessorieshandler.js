/**
 * Module: SmartLayoutAccessoriesHandler
 * Original ID: 763259
 * Exports: SmartLayoutAccessoriesHandler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SmartLayoutAccessoriesHandler = void 0;
var a = o(n(796219)),
i = o(n(416996)),
r = o(n(751224)),
l = o(n(420799)),
s = o(n(684190)),
c = o(n(999944)),
u = n(379314),
d = n(635589),
p = o(n(408125)),
g = n(570348),
m = o(n(873185)),
h = n(554342);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return v(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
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

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}
t.SmartLayoutAccessoriesHandler = function() {

    return (0, c.default)((function e() {

        (0, s.default)(this, e), this._originAccessories = void 0, this._previousData = void 0, this._contents = void 0, this._customizedProducts = void 0, this._currentIndex = void 0, this._room = void 0, this._maxSchemeNum = 0, this._previousData = [], this._contents = [], this._customizedProducts = [], this._currentIndex = 0, this._originAccessories = new Map
    }), [{

        key: "reset",
        value: function() {

            this._contents = [], this._customizedProducts = [], this._currentIndex = 0, this._maxSchemeNum = 0, this._previousData = [], this._originAccessories.clear(), LiveHint.hide()
        }
}, {

key: "_filter",
value: function(e) {

    var t = this;
    e.forEach((function(e) {

        if (g.SmartLayoutUtil.isTopLevelCustomizedProduct(e))
        if (e instanceof d.HSCore.Model.Group) {

            var n, o = e.members.filter((function(e) {

                return g.SmartLayoutUtil.isTopLevelCustomizedProduct(e)
            }));
        (n = t._customizedProducts).push.apply(n, (0, l.default)(o))
    } else t._customizedProducts.push(e);
else g.SmartLayoutUtil.isSmartLayoutContent(e)  &&  t._contents.push(e)
}))
}
}, {

key: "collectOriginClearData",
value: function() {

    var e = this,
    t = [],
    n = (t = t.concat(this._customizedProducts).concat(this._contents)).map((function(e) {

        return e.id
    })),
o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts);
this._previousData = null  ==  o ? void 0 : o.collectClearContents(n), this._previousData.forEach((function(t) {

    if (t.host) {

        var n, o = {

            position: [t.x, t.y, t.z],
            rotation: [t.XRotation, t.YRotation, t.ZRotation],
            scale: [t.XScale, t.YScale, t.ZScale],
            id: t.seekId,
            materials: {
            },
        entityId: t.id,
        hostType: "others"
    };
e._originAccessories.get(t.host.id)  ||  e._originAccessories.set(t.host.id, []), null   == =  (n = e._originAccessories.get(t.host.id))  ||  void 0   == =  n  ||  n.push(o)
}
}))
}
}, {

key: "startSmartLayoutProcess",
value: (n = (0, r.default)(a.default.mark((function e(t) {

    var n, o, i, r, l, s, c, m, f, v, y, b, _, S = arguments;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = S.length > 1  &&  void 0  ! ==   S[1] ? S[1] : "", this.reset(), this._filter(t), this.collectOriginClearData(), !(this._customizedProducts.length < t.length - 1)) {

                e.next = 1;
                break
            }
        return e.abrupt("return", Promise.resolve());
        case 1:
        if (o = HSApp.App.getApp(), i = [], !(i = i = this._contents.length ? [this._contents[0]] : this._customizedProducts).length) {

            e.next = 10;
            break
        }
    if (!(r = d.HSCore.Util.Layer.getEntityLayer(i[0]))) {

        e.next = 9;
        break
    }
if (l = HSApp.Util.Recommend.getDesignStyle(), this._room = d.HSCore.Util.Content.getFloorContentIn(i[0], r), this._room) {

    e.next = 2;
    break
}
return e.abrupt("return", Promise.resolve());
case 2:
return m = [], this._contents.length ? (s = p.default.prepareRecommendData(this._room, i[0], l), m = g.SmartLayoutUtil.collectJids(i)) : (s = g.SmartLayoutUtil.prepareSmartLayoutData(this._room, l), f = o.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts), c = null  ==  f ? void 0 : f.getCabinetInnerSpaceInfo(i, n)), v = u.Short.uuid(), y = {

    house_id: o.designMetadata.get("designId")  ||  "",
    room_id: s.id,
    plat_id: this._contents.length ? i[0].seekId : "",
    plat_entity: this._contents.length ? i[0].id : "",
    house_data: {
    },
room_data: s,
customizedProductsInfo: c  ||  "",
modelIds: m,
layout_number: 2,
propose_number: 3,
layout_mode: 20,
requestId: v
}, this.showLoading(), e.prev = 3, e.next = 4, NWTK.mtop.SmartLayoutAccessory.getAccessories({

data: y,
options: {

    timeout: 15e3
}
});
case 4:
if (!(b = e.sent)  ||  !b.data) {

    e.next = 7;
    break
}
if (b.data.algoFlag  ! ==   h.EN_RESULT.Fail) {

    e.next = 5;
    break
}
return this._executeError("smart_accessory_error_no_space"), e.abrupt("return", Promise.reject("smart_accessory_error_no_space"));
case 5:
if (this._maxSchemeNum = this.calMaxSchemeLen(b.data), !this._maxSchemeNum) {

    e.next = 7;
    break
}
return _ = this._getCurUseData(b.data, this._currentIndex), e.next = 6, this._getDataAndExecuteCmd(i, _, this._previousData, this._contents.length ? this._contents[0] : void 0);
case 6:
return this._showTryOtherSchemeLiveHint(b.data, i), e.abrupt("return", Promise.resolve());
case 7:
return this._executeError("recommend_no_supported_target"), e.abrupt("return", Promise.reject(b.ret  ||  "getAccessories-error"));
case 8:
e.prev = 8, e.catch(3), this._executeError("recommend_error");
case 9:
case 10:
case "end":
return e.stop()
}
}), e, this, [
[3, 8]
])
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "_executeError",
value: function(e) {

    this.hideLoading(), LiveHint.show(ResourceManager.getString(e), 3e3, null, {

        status: LiveHint.statusEnum.warning,
        canclose: !0
    })
}
}, {

key: "_getCurUseData",
value: function(e, t) {

    var n = new Map;
    if (this._customizedProducts.length) n = this._readyCustomizedData(e, t);
    else if (e.group_scheme  &&  e.group_scheme.length) {

        var o = e.group_scheme;
        n.set(h.CONTENT_KEY, o[t])
    }
return n
}
}, {

key: "calMaxSchemeLen",
value: function(e) {

    var t = Number.MIN_VALUE;
    if (e.group_scheme) return t = e.group_scheme.length;
    var n = e.cabinet,
    o = e.countertop,
    a = e.desktop;
    for (var i in n)
    if (n.hasOwnProperty(i)) {

        var r = n[i].contents;
        t = Math.max(r.length, t)
    }
for (var l in o)
if (o.hasOwnProperty(l)) {

    var s = o[l].contents;
    t = Math.max(s.length, t)
}
for (var c in a)
if (a.hasOwnProperty(c)) {

    var u = a[c].contents;
    t = Math.max(u.length, t)
}
return t   == =  Number.MIN_VALUE  &&  (t = 0), t
}
}, {

key: "_readyCustomizedData",
value: function(e, t) {

    var n, o = new Map,
    a = e.cabinet,
    r = e.countertop,
    l = e.desktop,
    s = this._getAlgorithmData(a, t),
    c = this._getAlgorithmData(r, t),
    u = this._getAlgorithmData(l, t),
    d = f(s.entries());
    try {

        for (d.s(); !(n = d.n()).done;) {

            var p = (0, i.default)(n.value, 2),
            g = p[0],
            m = p[1];
            o.set(g, m)
        }
} catch (e) {

d.e(e)
} finally {

d.f()
}
var h, v = f(c.entries());
try {

    for (v.s(); !(h = v.n()).done;) {

        var y = (0, i.default)(h.value, 2),
        b = y[0],
        _ = y[1];
        o.set(b, _)
    }
} catch (e) {

v.e(e)
} finally {

v.f()
}
var S, w = f(u.entries());
try {

    for (w.s(); !(S = w.n()).done;) {

        var C = (0, i.default)(S.value, 2),
        k = C[0],
        x = C[1];
        o.set(k, x)
    }
} catch (e) {

w.e(e)
} finally {

w.f()
}
return o
}
}, {

key: "_getAlgorithmData",
value: function(e, t) {

    var n = new Map;
    for (var o in e)
    if (e.hasOwnProperty(o)) {

        var a = e[o].contents;
        if (a.length) {

            var i = t;
            a.length < t  &&  (i = this._randomIndex(a.length));
            var r = a[i];
            r  &&  n.set(o, r)
        }
}
return n
}
}, {

key: "_randomIndex",
value: function(e) {

    return Math.round(Math.random() * e)
}
}, {

key: "_getDataAndExecuteCmd",
value: (t = (0, r.default)(a.default.mark((function e(t, n, o, i) {

    var r, l, s = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (r = m.default.cloneDeep(n), !t.some((function(e) {

                return e.isFlagOn(d.HSCore.Model.EntityFlagEnum.removed)
            }))) {

            e.next = 1;
            break
        }
    return LiveHint.show(ResourceManager.getString("recommend_error_content_has_been_removed"), 3e3, null, {

        status: LiveHint.statusEnum.warning,
        canclose: !0
    }), e.abrupt("return");
case 1:
return l = function(e, t, n, o, a) {

    var i = HSApp.App.getApp().cmdManager,
    r = i.createCommand(HSFPConstants.CommandType.CmdSmartLayoutAccessories, [e, t, n, o, a]);
    s._previousData = i.execute(r)  ||  []
}, e.abrupt("return", new Promise((function(e) {

var t, n = d.HSCatalog.Manager.instance(),
o = [],
a = f(r.keys());
try {

    for (a.s(); !(t = a.n()).done;) {

        var i = t.value,
        l = r.get(i);
        l  &&  l.forEach((function(e) {

            o = o.concat(s._getSeekIds(e))
        }))
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
e(n.getProductsBySeekIds(o))
})).then((function(e) {

return s._getSoftClothData(e, r, i)
})).then((function(e) {

if (!e) return Promise.reject();
var n = e.productData,
a = e.algorithmData;
return l.call(s, t, a, n, o, i), s.hideLoading(), Promise.resolve()
})).catch((function(e) {

return console.error(e), s.hideLoading(), Promise.reject(e)
})));
case 2:
case "end":
return e.stop()
}
}), e)
}))), function(e, n, o, a) {

return t.apply(this, arguments)
})
}, {

key: "_showTryOtherSchemeLiveHint",
value: function(e, t) {

    var n = this,
    o = [(0, r.default)(a.default.mark((function e() {

            var o, i;
            return a.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (i = (null   == =  (o = n._room)  ||  void 0   == =  o ? void 0 : o.id)  ||  "", HSApp.Util.Recommend.isRoomExist({

                        id: i
                    })) {

                    e.next = 1;
                    break
                }
            return LiveHint.hide(), e.abrupt("return");
            case 1:
            return e.next = 2, n._getDataAndExecuteCmd(t, n._originAccessories, n._previousData, n._contents.length ? n._contents[0] : void 0);
            case 2:
            return LiveHint.hide(), e.abrupt("return");
            case 3:
            case "end":
            return e.stop()
        }
}), e)
}))), (0, r.default)(a.default.mark((function o() {

var i, r, l;
return a.default.wrap((function(o) {

    for (;;) switch (o.prev = o.next) {

        case 0:
        if (r = (null   == =  (i = n._room)  ||  void 0   == =  i ? void 0 : i.id)  ||  "", HSApp.Util.Recommend.isRoomExist({

            id: r
        })) {

        o.next = 1;
        break
    }
return LiveHint.hide(), o.abrupt("return");
case 1:
return n._currentIndex++, n._currentIndex > n._maxSchemeNum - 1  &&  (n._currentIndex = 0), n.showLoading(), l = n._getCurUseData(e, n._currentIndex), o.next = 2, n._getDataAndExecuteCmd(t, l, n._previousData, n._contents.length ? n._contents[0] : void 0);
case 2:
case "end":
return o.stop()
}
}), o)
})))],
i = "".concat(ResourceManager.getString("recommend_try_another_recommend")),
l = "&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-normal-button'>".concat(ResourceManager.getString("recommend_reset"), "</span>&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-active-button'>").concat(ResourceManager.getString("recommend_change_scheme"), "</span>");
LiveHint.show(i, void 0, o, {

    canclose: !0,
    undefined: void 0,
    append: l
})
}
}, {

key: "_getSoftClothData",
value: (e = (0, r.default)(a.default.mark((function e(t, n, o) {

    var i, r, l, s, c, u, p;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (e.prev = 0, i = [], !(r = n.get(h.CONTENT_KEY))  ||  !o) {

                e.next = 2;
                break
            }
        for (l = 0; l < r.length; l++) s = r[l], (c = t[s.id]).contentType  &&  c.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_SoftCloth)  &&  (u = d.HSCore.Model.SoftCloth.create(c))  &&  (u.x = s.position[0], u.y = s.position[1], u.z = s.position[2], u.XScale = s.scale[0], u.YScale = s.scale[1], u.ZScale = s.scale[2], u.XRotation = s.rotation[0], u.YRotation = s.rotation[1], u.ZRotation = s.rotation[2], i.push([l, HSApp.Util.SoftCloth.getSoftClothData(u, o, {

                host: o
            })]), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "accessories_soft_cloth_event", {

        sCategory: null   == =  (p = o.contentType)  ||  void 0   == =  p ? void 0 : p.getTypeString()
    }));
if (!(i.length > 0)) {

    e.next = 2;
    break
}
return e.next = 1, Promise.all(i.map((function(e) {

    return e[1]
})));
case 1:
e.sent.forEach((function(e, t) {

    r[i[t][0]].softClothData = e
}));
case 2:
return e.abrupt("return", {

    productData: t,
    algorithmData: n
});
case 3:
return e.prev = 3, e.catch(0), e.abrupt("return", null);
case 4:
case "end":
return e.stop()
}
}), e, null, [
[0, 3]
])
}))), function(t, n, o) {

return e.apply(this, arguments)
})
}, {

key: "_getSeekIds",
value: function(e) {

    var t = this,
    n = [];
    return n.push(e.id), e.sub_list  &&  e.sub_list.forEach((function(e) {

        n = n.concat(t._getSeekIds(e))
    })), n
}
}, {

key: "showLoading",
value: function() {

    HSApp.UI.FullScreenLoading.show(ResourceManager.getString("autoRecommend_loading"))
}
}, {

key: "hideLoading",
value: function() {

    HSApp.UI.FullScreenLoading.hide()
}
}]);
var e,
t,
n
}()
}
