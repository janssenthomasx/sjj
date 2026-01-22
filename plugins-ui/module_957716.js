/**
 * Module: module_957716
 * Original ID: 957716
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(796219)),
a = i(n(797560)),
r = i(n(751224)),
s = i(n(684190)),
l = i(n(999944)),
c = n(635589),
u = n(565160),
d = n(439679);

function p(e, t) {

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

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.default = function() {

    return (0, l.default)((function e() {

        (0, s.default)(this, e), this._arr = void 0, this._arr = u.submitDataHandleFunctionArr
    }), [{

        key: "addSubmitDataHandleItem",
        value: function(e) {

            this._arr.some((function(t) {

                return t.id   == =  e.id
            }))  ||  (this._arr.push(e), (0, d.insertSort)(this._arr))
    }
}, {

key: "deleteSubmitDataHandleItem",
value: function(e) {

    for (var t = this._arr, n = 0; n < t.length; n++) {

        t[n].id   == =  e  &&  this._arr.splice(n, 1)
    }
}
}, {

key: "formDataAdapter",
value: (t = (0, r.default)(o.default.mark((function e(t) {

    var n, i, a, r, s, l, u, d, p, f, g, m, v, y, b, _, C, k, x, S, w, T, M, P, E, A = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return u = t.formData, d = t.webSite, p = t.module, f = HSApp.App.getApp(), g = f.designMetadata.get("designId"), m = "fp"   == =  HSApp.Config.TENANT ? "global" : "tpzz"   == =  f.appParams.biz ? "tpzz" : "sjj", v = f.userTrackLogger.getStoreLog(30), y = f.activeEnvironmentId, b = (null   == =  (n = HSFPConstants.EnvironmentName[y])  ||  void 0   == =  n ? void 0 : n.name)  ||  y, _ = HSApp.Util.Url.getQueryStrings(location.search), C = (null  ==  _ ? void 0 : _.env)  ||  "default", k = null   == =  (i = adskUser)  ||  void 0   == =  i ? void 0 : i.uid, x = null   == =  (a = adskUser)  ||  void 0   == =  a ? void 0 : a.employeeId, S = null   == =  (r = adskUser)  ||  void 0   == =  r ? void 0 : r.enterpriseId, w = {
            }, Object.keys(u).forEach((function(e) {

            A._setKeyValue(w, e, u[e])
        })), Object.assign(w, {

        title: null   == =  (s = u.content)  ||  void 0   == =  s ? void 0 : s.substring(0, 30),
        biz: m,
        domain: C,
        environment: y,
        environmentName: b,
        webSite: d,
        module: p  ||  y,
        userTracks: v
    }), T = c.HSCore.Doc.FloorplanMeta.magic, Object.assign(null  ! ==   (l = w.extraData)  &&  void 0  ! ==   l ? l : w.extraData = {
}, {

magic: T
}), g  &&  (Object.assign(w, {

designId: g
}), Object.assign(w.extraData, {

designVersion: f.designMetadata.get("designVersion")
})), M = {

umsId: k
}, x  &&  Object.assign(M, {

employeeId: x,
enterpriseId: S
}), Object.assign(w, {

userInfo: M
}), e.next = 1, HSApp.Util.Feedback.collectFeedbackInfo();
case 1:
return (P = e.sent)  &&  Object.assign(w, {

    clientInfo: P
}), window.publishVersion  &&  (Object.assign(w.extraData, {

publishVersion: window.publishVersion
}), Object.assign(w.extraData, {

publishVersionByType: window.publishVersionByType
})), e.next = 2, this._handleCustomizedData(w, u);
case 2:
return E = e.sent, Object.assign(w, h({
}, E)), e.abrupt("return", w);
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "_handleCustomizedData",
value: (e = (0, r.default)(o.default.mark((function e(t, n) {

    var i, a, r, s;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            i = this._arr, a = {

                submitData: {
                },
            formData: {
            }
    }, Object.assign(a, {

    submitData: t
}, {

formData: n
}), r = 0;
case 1:
if (!(r < i.length)) {

    e.next = 4;
    break
}
return s = i[r].fn, e.next = 2, s(a);
case 2:
i[r].callback  &&  i[r].callback(h({
}, a));
case 3:
r++, e.next = 1;
break;
case 4:
return e.abrupt("return", a.submitData);
case 5:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, n) {

return e.apply(this, arguments)
})
}, {

key: "_setKeyValue",
value: function(e, t, n) {

    for (var i = t.split("."), o = e, a = 0; a < i.length - 1; a++) {

        var r = i[a];
        o[r]  &&  o[r] instanceof Object  ||  (o[r] = {
        }), o = o[r]
}
o[i[i.length - 1]] = n
}
}, {

key: "getSubmitDataHandleItem",
value: function() {

    return this._arr
}
}]);
var e,
t
}()
}
