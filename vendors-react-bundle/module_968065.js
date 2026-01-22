/**
 * Module: module_968065
 * Original ID: 968065
 */

(e, t, r) => {

    "use strict";
    var n = r(283673),
    i = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(r(751224)),
a = n(r(796219)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var r = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        a,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? n : r) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((a = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (a.get  ||  a.set) ? o(s, u, a) : s[u] = e[u]);
return s
}(e, t)
}(r(304883)),
u = r(538639),
c = n(r(968526)),
l = n(r(42653)),
p = r(910426),
f = r(85772);
r(679904);
var d = r(852909),
h = n(r(291523)),
m = n(r(57103)),
_ = n(r(587071));
t.default = function(e) {

    var t = e.isIPad,
    r = void 0  ! ==   t  &&  t,
    n = e.lang,
    i = void 0   == =  n ? "zh_CN" : n,
    y = e.aigcCount,
    b = e.aigcCostCount,
    g = e.freeCostCount,
    T = e.hasFetchCount,
    S = e.isMobile,
    R = void 0  ! ==   S  &&  S,
    v = e.styleType,
    w = void 0   == =  v ? "" : v,
    I = e.hasSignin,
    x = e.isHomestylerApp,
    P = void 0  ! ==   x  &&  x,
    E = e.isAndroid,
    M = void 0  ! ==   E  &&  E,
    O = e.parentContainerClass,
    C = e.imageUploadHeight,
    A = e.beforeGenerateClick,
    D = e.startGenerateCallback,
    F = e.generateSuccessCallback,
    B = e.updateTaskStatusSuccessCallback,
    N = e.buyMore,
    U = e.onImageUploadSuccess,
    k = e.onImageUploadError,
    L = e.onChange,
    V = e.handleIPadAPP;
    (0, d.initI18next)(i);
    var j = (0, s.useState)(!1),
    G = j[0],
    z = j[1],
    H = (0, s.useState)("600"),
    X = H[0],
    W = H[1],
    q = (0, s.useState)("600"),
    Q = q[0],
    Y = q[1],
    Z = (0, s.useState)(""),
    $ = Z[0],
    J = Z[1],
    K = (0, s.useState)(""),
    ee = K[0],
    te = K[1],
    re = (0, s.useState)(""),
    ne = re[0],
    ie = re[1],
    oe = (0, s.useState)(!1),
    ae = oe[0],
    se = oe[1],
    ue = (0, s.useState)(""),
    ce = ue[0],
    le = ue[1],
    pe = (0, s.useRef)(null),
    fe = (0, s.useRef)(null),
    de = (0, s.useState)(""),
    he = de[0],
    me = de[1],
    _e = (0, s.useRef)(null),
    ye = (0, s.useState)(""),
    be = ye[0],
    ge = ye[1];
    (0, s.useEffect)((function() {

        return function() {

            clearTimeout(pe.current)
        }
}), []);
var Te = function() {

    se(!1),
    J(""),
    me(""),
    _e.current = null,
    ge(""),
    fe.current = null
},
Se = function() {

    var e = (0, o.default)(a.default.mark((function e() {

        var t;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, null  ==  V ? void 0 : V();
                case 1:
                (t = e.sent)  &&  Re(t);
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})));
return function() {

    return e.apply(this, arguments)
}
}(),
Re = function(e) {

    _e.current = e,
    J("");
    var t = URL.createObjectURL(e);
    ge(t),
    le(t),
    se(!0),
    me(""),
    fe.current = null
},
ve = function() {

    var e = (0, o.default)(a.default.mark((function e(t) {

        var r, n;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.prev = 0, e.next = 1, (0, p.uploadFile)(t);
                case 1:
                if ("done"  ! ==   (r = e.sent).status  ||  !r.url) {

                    e.next = 2;
                    break
                }
            return null  ==  U  ||  U(r), e.abrupt("return", r);
            case 2:
            throw null  ==  k  ||  k(r), new Error("图片上传失败");
            case 3:
            e.next = 5;
            break;
            case 4:
            throw e.prev = 4, n = e.catch(0), null  ==  k  ||  k(n), n;
            case 5:
            case "end":
            return e.stop()
        }
}), e, null, [
[0, 4]
])
})));
return function(t) {

    return e.apply(this, arguments)
}
}(),
we = function() {

    var e = (0, o.default)(a.default.mark((function e() {

        var t, r, n, i, o;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (I) {

                    e.next = 1;
                    break
                }
            return e.abrupt("return");
            case 1:
            return e.prev = 1, e.next = 2, (0, f.updateTaskStatus)({

                taskCode: "APP_NEWBIE_AI_RENDER"
            });
        case 2:
        (t = e.sent)  &&  t.data  &&  (r = t.data  ||  {
        }, n = r.result, i = r.fistFlag, o = r.finishFlag, n  &&  i  &&  o  &&  B()), e.next = 4;
    break;
    case 3:
    e.prev = 3, e.catch(1);
    case 4:
    case "end":
    return e.stop()
}
}), e, null, [
[1, 3]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(),
Ie = function() {

    var e = (0, o.default)(a.default.mark((function e(t) {

        var r, n, i, o, s, c;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return z(!0), null  ==  D  ||  D(), e.prev = 1, e.next = 2, ve(t);
                case 2:
                return r = e.sent, n = r.url, i = {

                    length: Number(X) / 10,
                    width: Number(Q) / 10,
                    fromSource: P ? M ? 3 : 4 : 2,
                    originalImageUrl: n
                }, e.next = 3, (0, f.aigcIdentify)(i);
            case 3:
            (o = e.sent)  &&  o.queueId ? (s = o.queueId, Te(), we(), null  ==  F  ||  F(s), pe.current = setTimeout((function() {

                z(!1)
            }), 5e3)) : (null  !=  (c = o.ret  &&  o.ret[0])  &&  c.includes("FAIL_BIZ_PHOTO_STATUS_FAIL") ? (u.message.error(_.default.t("ai.modeler.upload.picture.error.tip")), Te()) : null  !=  c  &&  c.includes("FAIL_BIZ_NO_BENEFIT") ? u.message.error(_.default.t("no.benefit")) : null  !=  c  &&  c.includes("FAIL_BIZ_NO_ENOUGH_BENEFIT")  &&  u.message.error(_.default.t("not.enough.benefit")), z(!1)), e.next = 5;
        break;
        case 4:
        e.prev = 4, e.catch(1), z(!1), J(_.default.t("ai.modeler.upload.error.general", "图片上传失败，请重试"));
        case 5:
        case "end":
        return e.stop()
    }
}), e, null, [
[1, 4]
])
})));
return function(t) {

    return e.apply(this, arguments)
}
}(),
xe = function() {

    var e = (0, o.default)(a.default.mark((function e() {

        var t, r, n, i, o;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (se(!1), !(null  ==  A ? void 0 : A())) {

                    e.next = 1;
                    break
                }
            return e.abrupt("return");
            case 1:
            if (!(y < b  &&  -1  ! ==   y)  ||  g) {

                e.next = 2;
                break
            }
        return null  ==  N  ||  N("eAILackOfCreditsClick"), e.abrupt("return");
        case 2:
        if (t = !1, r = Number(X), n = Number(Q), i = "number"  ==  typeof r  &&  !isNaN(r), o = "number"  ==  typeof n  &&  !isNaN(n), i  &&  r > 0  &&  r  <=  9999 ? te("") : (te(_.default.t("ai.modeler.input.size.hint", {

            min: 0,
            max: 9999
        })), t = !0), o  &&  n > 0  &&  n  <=  9999 ? ie("") : (ie(_.default.t("ai.modeler.input.size.hint", {

        min: 0,
        max: 9999
    })), t = !0), !t) {

    e.next = 3;
    break
}
return e.abrupt("return");
case 3:
if (fe.current  ||  _e.current) {

    e.next = 4;
    break
}
return J(_.default.t("ai.modeler.upload.room.tip")), e.abrupt("return");
case 4:
Ie(fe.current  ||  _e.current);
case 5:
case "end":
return e.stop()
}
}), e)
})));
return function() {

    return e.apply(this, arguments)
}
}(),
Pe = (0, s.useCallback)((function() {

    var e = he  ||  be;
    if (!e) return null;
    var t = !ae  &&  ce;
    return s.default.createElement("div", {

        className: "image-preview-wrapper"
    }, s.default.createElement("img", {

    className: "img",
    src: e,
    alt: "预览图片"
}), s.default.createElement("div", {

className: "close-wrapper"
}, s.default.createElement(l.default, {

className: "close-icon",
type: "iconclose",
onClick: Te
})), t  &&  s.default.createElement("div", {

className: "manual-crop-button-wrapper"
}, s.default.createElement("div", {

onClick: function() {

    return se(!0)
},
className: "manual-crop-button"
}, s.default.createElement(l.default, {

className: "manual-crop-icon",
type: "iconhs_mian_shoudongkuangxuan"
}), _.default.t("search_picture_screenshot"))))
}), [he, be, ae, ce]),
Ee = T  &&  I ? -1   == =  y ? _.default.t("AIGC.dashboard.unlimitedgenerate.button") : y < b ? _.default.t("ai.modeler.lack.credit.num", {

    num: y
}) : _.default.t("AIGC.dashboard.generate.button", {

num: y
}) : _.default.t("AIGC.dashboard.generate.unlogin.button"),
Me = I  &&  T  &&  0   == =  y ? _.default.t("AIGC.dashboard.0credits.popup") : _.default.t("AIGC.dashboard.buymore"),
Oe = s.default.createElement("div", {

    className: "upload-card flex-c-c"
}, s.default.createElement("div", {

className: "upload-content"
}, s.default.createElement("img", {

src: h.default,
className: "upload-icon"
}), s.default.createElement("p", {

className: "upload-text"
}, _.default.t("AIGC.dashboard.upload.drag"))));
return s.default.createElement("div", {

    className: "ai-material-content-col " + (R ? "mobile" : "") + " " + w
}, ce  &&  s.default.createElement(c.default, {

imageSrc: ce,
onCropComplete: function(e) {

    fe.current = e.blob;
    var t = URL.createObjectURL(e.blob);
    me(t)
},
onClose: function() {

    se(!1)
},
parentContainerClass: O,
showCropper: ae,
isMobile: R
}), s.default.createElement("div", {

className: "content-box"
}, s.default.createElement("div", {

className: "upload-title"
}, s.default.createElement("span", {

className: "step"
}, _.default.t("design.stepnum", {

num: 1
})), _.default.t("ai.modeler.upload.title")), s.default.createElement("div", {

className: "upload-wrap flex-c-c",
style: {

    height: C + "px"
}
}, he  ||  be ? Pe() : r  &&  P ? s.default.createElement("div", {

onClick: Se
}, Oe) : s.default.createElement(u.Upload.Dragger, {

name: "file",
accept: "image/*",
beforeUpload: function(e) {

    return Re(e), !1
},
onChange: L,
showUploadList: !1
}, Oe)), $  &&  s.default.createElement("p", {

className: "form-block-error"
}, $)), s.default.createElement("div", {

className: "dimension-title"
}, s.default.createElement("span", {

className: "step"
}, _.default.t("design.stepnum", {

num: 2
})), _.default.t("ai.modeler.input.size")), s.default.createElement("div", {

className: "dimension-form"
}, s.default.createElement("div", {

className: "dimension-row"
}, s.default.createElement("label", {

className: "dimension-label"
}, _.default.t("ai.modeler.size.length")), s.default.createElement("div", {

className: "dimension-input-wrapper"
}, s.default.createElement(u.Input, {

value: X,
className: "dimension-input " + (ee ? "input-error" : ""),
onChange: function(e) {

    var t = e.target.value,
    r = Number(t),
    n = "number"  ==  typeof r  &&  !isNaN(r);
    W(t), te(n  &&  r > 0  &&  r  <=  9999 ? "" : _.default.t("ai.modeler.input.size.hint", {

        min: 0,
        max: 9999
    }))
},
onBlur: function() {

    var e = Number(X);
    !isNaN(e)  &&  e > 0  &&  W(e.toFixed(2))
},
suffix: s.default.createElement("span", {

    className: "dimension-unit"
}, "mm"),
required: !0
}), ee  &&  s.default.createElement("p", {

className: "dimension-error"
}, ee))), s.default.createElement("div", {

className: "dimension-row"
}, s.default.createElement("label", {

className: "dimension-label"
}, _.default.t("ai.modeler.size.width")), s.default.createElement("div", {

className: "dimension-input-wrapper"
}, s.default.createElement(u.Input, {

value: Q,
className: "dimension-input " + (ne ? "input-error" : ""),
onChange: function(e) {

    var t = e.target.value,
    r = Number(t),
    n = "number"  ==  typeof r  &&  !isNaN(r);
    if (Y(t), n  &&  r > 0  &&  r  <=  9999) ie("");
    else {

        var i = _.default.t("ai.modeler.input.size.hint", {

            min: 0,
            max: 9999
        });
    ie(i)
}
},
onBlur: function() {

    var e = Number(Q);
    !isNaN(e)  &&  e > 0  &&  Y(e.toFixed(2))
},
suffix: s.default.createElement("span", {

    className: "dimension-unit"
}, "mm"),
required: !0
}), ne  &&  s.default.createElement("p", {

className: "dimension-error"
}, ne)))), s.default.createElement("div", {

className: "generate-footer " + (R ? "mobile" : "")
}, b > 0  &&  s.default.createElement("p", {

className: "generate-cost-tips"
}, _.default.t("ai.modeler.generate.num", {

num: b
})), s.default.createElement("div", {

className: "generate-button " + (G ? "is-disabled" : ""),
onClick: xe
}, Ee, s.default.createElement(l.default, {

type: G ? "icona-iconloadingcopy" : "iconicon_start",
style: {

    fontSize: "24px",
    color: "white"
}
}), g > 0  &&  s.default.createElement("span", {

className: "free-trial-badge"
}, s.default.createElement("span", {

className: "free-trial-count"
}, g), s.default.createElement("span", {

className: "free-trial-text"
}, _.default.t("tm.freetrial")))), s.default.createElement("div", {

className: "buy-more",
onClick: function() {

    return N()
}
}, s.default.createElement("img", {

className: "logo",
src: m.default,
alt: "credits"
}), Me, s.default.createElement(l.default, {

type: "iconicon_start",
style: {

    fontSize: "24px",
    color: "#1c1c1c"
}
}))))
}
}
