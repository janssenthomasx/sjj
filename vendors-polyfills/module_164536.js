/**
 * Module: module_164536
 * Original ID: 164536
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
i = r(t(564919)),
l = r(t(34197)),
c = r(t(33557)),
s = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
u = r(t(711375)),
d = r(t(166861)),
f = r(t(608849)),
p = r(t(321559)),
m = t(614304),
h = r(t(26069)),
b = r(t(224211)),
g = t(367524),
v = r(t(420020)),
y = r(t(952791)),
w = r(t(345603));
var x = function(e, n) {

    var t,
    r = e.fileList,
    a = e.defaultFileList,
    f = e.onRemove,
    x = e.showUploadList,
    k = e.listType,
    O = e.onPreview,
    E = e.onDownload,
    C = e.onChange,
    P = e.previewFile,
    _ = e.disabled,
    M = e.locale,
    j = e.iconRender,
    S = e.isImageUrl,
    N = e.progress,
    I = e.prefixCls,
    T = e.className,
    D = e.type,
    R = e.children,
    z = e.style,
    A = e.itemRender,
    W = e.maxCount,
    L = s.useState("drop"),
    F = (0, c.default)(L, 2),
    B = F[0],
    U = F[1],
    H = (0, y.default)(),
    Y = (0, w.default)(r  ||  a  ||  [], r),
    X = (0, c.default)(Y, 2),
    q = X[0],
    V = X[1],
    K = s.useRef();
    s.useEffect((function() {

        (0, v.default)("fileList" in e  ||  !("value" in e), "Upload", "`value` is not a valid prop, do you mean `fileList`?"), (0, v.default)(!("transformFile" in e), "Upload", "`transformFile` is deprecated. Please use `beforeUpload` directly.")
    }), []),
s.useEffect((function() {

    var e = Date.now();
    (r  ||  []).forEach((function(n, t) {

        var r;
        n.uid = null  ! ==   (r = n.uid)  &&  void 0  ! ==   r ? r : "__AUTO__".concat(e, "_").concat(t, "__")
    }))
}), [r]);
var $ = function(e) {

    var n = (0, l.default)(e.fileList);
    1   == =  W ? n = n.slice(-1) : W  &&  (n = n.slice(0, W)),
    V(n),
    null  ==  C  ||  C((0, i.default)((0, i.default)({
    }, e), {

    fileList: n
}))
},
Z = function(e) {

    var n = (0, m.fileToObject)(e);
    n.status = "uploading";
    var t = q().concat(),
    r = t.findIndex((function(e) {

        return e.uid   == =  n.uid
    }));
- 1   == =  r ? t.push(n) : t[r] = n,
$({

    file: n,
    fileList: t
})
},
G = function(e, n, t) {

    try {

        "string"  ==  typeof e  &&  (e = JSON.parse(e))
    } catch (e) {
}
var r = (0, m.getFileItem)(n, q());
r  &&  (r.status = "done", r.response = e, r.xhr = t, $({

    file: (0, i.default)({
    }, r),
fileList: q().concat()
}))
},
J = function(e, n) {

    var t = (0, m.getFileItem)(n, q());
    t  &&  (t.percent = e.percent, $({

        event: e,
        file: (0, i.default)({
        }, t),
    fileList: q().concat()
}))
},
Q = function(e, n, t) {

    var r = (0, m.getFileItem)(t, q());
    r  &&  (r.error = e, r.response = n, r.status = "error", $({

        file: (0, i.default)({
        }, r),
    fileList: q().concat()
}))
},
ee = function(e) {

    var n;
    Promise.resolve("function"  ==  typeof f ? f(e) : f).then((function(t) {

        var r;
        if (!1  ! ==   t) {

            var a = q(),
            o = (0, m.removeFileItem)(e, a);
            o  &&  (n = (0, i.default)((0, i.default)({
            }, e), {

            status: "removed"
        }), null  ==  a  ||  a.forEach((function(e) {

        var t = void 0  ! ==   n.uid ? "uid" : "name";
        e[t]   == =  n[t]  &&  (e.status = "removed")
    })), null   == =  (r = K.current)  ||  void 0   == =  r  ||  r.abort(n), $({

    file: n,
    fileList: o
}))
}
}))
},
ne = function(e) {

    U(e.type)
};
s.useImperativeHandle(n, (function() {

    return {

        onStart: Z,
        onSuccess: G,
        onProgress: J,
        onError: Q,
        fileList: q(),
        upload: K.current,
        forceUpdate: H
    }
}));
var te = s.useContext(g.ConfigContext),
re = te.getPrefixCls,
ae = te.direction,
oe = re("upload", I),
ie = (0, i.default)((0, i.default)({

    onStart: Z,
    onError: Q,
    onProgress: J,
    onSuccess: G
}, e), {

prefixCls: oe,
beforeUpload: function(n, t) {

    var r = e.beforeUpload;
    if (!r) return !0;
    var a = r(n, t);
    if (!1   == =  a) {

        var o = [];
        return q().concat(t.map(m.fileToObject)).forEach((function(e) {

            o.every((function(n) {

                return n.uid  ! ==   e.uid
            }))  &&  o.push(e)
    })), $({

    file: n,
    fileList: o
}), !1
}
return !a  ||  !a.then  ||  a
},
onChange: void 0
});
delete ie.className,
delete ie.style,
R  &&  !_  ||  delete ie.id;
var le = function(e) {

    return x ? s.createElement(h.default, {

        componentName: "Upload",
        defaultLocale: b.default.Upload
    }, (function(n) {

    var t = "boolean"  ==  typeof x ? {
    } : x,
r = t.showRemoveIcon,
a = t.showPreviewIcon,
o = t.showDownloadIcon,
l = t.removeIcon,
c = t.downloadIcon;
return s.createElement(p.default, {

    listType: k,
    items: q(!0),
    previewFile: P,
    onPreview: O,
    onDownload: E,
    onRemove: ee,
    showRemoveIcon: !_  &&  r,
    showPreviewIcon: a,
    showDownloadIcon: o,
    removeIcon: l,
    downloadIcon: c,
    iconRender: j,
    locale: (0, i.default)((0, i.default)({
    }, n), M),
isImageUrl: S,
progress: N,
appendAction: e,
itemRender: A
})
})) : e
};
if ("drag"   == =  D) {

    var ce,
    se = (0, d.default)(oe, (ce = {
    }, (0, o.default)(ce, "".concat(oe, "-drag"), !0), (0, o.default)(ce, "".concat(oe, "-drag-uploading"), q().some((function(e) {

    return "uploading"   == =  e.status
}))), (0, o.default)(ce, "".concat(oe, "-drag-hover"), "dragover"   == =  B), (0, o.default)(ce, "".concat(oe, "-disabled"), _), (0, o.default)(ce, "".concat(oe, "-rtl"), "rtl"   == =  ae), ce), T);
return s.createElement("span", null, s.createElement("div", {

    className: se,
    onDrop: ne,
    onDragOver: ne,
    onDragLeave: ne,
    style: z
}, s.createElement(u.default, (0, i.default)({
}, ie, {

ref: K,
className: "".concat(oe, "-btn")
}), s.createElement("div", {

className: "".concat(oe, "-drag-container")
}, R))), le())
}
var ue = (0, d.default)(oe, (t = {
}, (0, o.default)(t, "".concat(oe, "-select"), !0), (0, o.default)(t, "".concat(oe, "-select-").concat(k), !0), (0, o.default)(t, "".concat(oe, "-disabled"), _), (0, o.default)(t, "".concat(oe, "-rtl"), "rtl"   == =  ae), t)),
de = s.createElement("div", {

    className: ue,
    style: R ? void 0 : {

        display: "none"
    }
}, s.createElement(u.default, (0, i.default)({
}, ie, {

ref: K
})));
return "picture-card"   == =  k ? s.createElement("span", {

    className: (0, d.default)("".concat(oe, "-picture-card-wrapper"), T)
}, le(de)) : s.createElement("span", {

className: T
}, de, le())
},
k = s.forwardRef(x);
k.Dragger = f.default,
k.displayName = "Upload",
k.defaultProps = {

    type: "select",
    multiple: !1,
    action: "",
    data: {
    },
accept: "",
beforeUpload: m.T,
showUploadList: !0,
listType: "text",
className: "",
disabled: !1,
supportServerRender: !0
};
n.default = k
}
