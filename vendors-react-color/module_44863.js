/**
 * Module: module_44863
 * Original ID: 44863
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(103002)),
u = r(n(33557)),
c = r(n(929216)),
s = r(n(447006)),
f = r(n(556071)),
d = r(n(664245)),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
v = r(n(166861)),
h = r(n(779255)),
y = r(n(160838)),
m = r(n(668593)),
g = r(n(337321)),
b = r(n(784395));
var w = function(e) {

    (0, f.default)(n, e);
    var t = (0, d.default)(n);

    function n() {

        var e;
        return (0, c.default)(this, n),
        (e = t.apply(this, arguments)).state = {

            uid: (0, m.default)()
        },
    e.reqs = {
    },
e.onChange = function(t) {

    var n = t.target.files;
    e.uploadFiles(n),
    e.reset()
},
e.onClick = function(t) {

    var n = e.fileInput;
    if (n) {

        var r = e.props,
        a = r.children,
        o = r.onClick;
        if (a  &&  "button"   == =  a.type) {

            var i = n.parentNode;
            i.focus(),
            i.querySelector("button").blur()
        }
    n.click(),
    o  &&  o(t)
}
},
e.onKeyDown = function(t) {

    "Enter"   == =  t.key  &&  e.onClick(t)
},
e.onFileDrop = function(t) {

    var n = e.props.multiple;
    if (t.preventDefault(), "dragover"  ! ==   t.type)
    if (e.props.directory)(0, b.default)(Array.prototype.slice.call(t.dataTransfer.items), e.uploadFiles, (function(t) {

        return (0, g.default)(t, e.props.accept)
    }));
else {

    var r = Array.prototype.slice.call(t.dataTransfer.files).filter((function(t) {

        return (0, g.default)(t, e.props.accept)
    }));
!1   == =  n  &&  (r = r.slice(0, 1)),
e.uploadFiles(r)
}
},
e.uploadFiles = function(t) {

    var n = Array.prototype.slice.call(t);
    n.map((function(e) {

        return e.uid = (0, m.default)(), e
    })).forEach((function(t) {

    e.upload(t, n)
}))
},
e.saveFileInput = function(t) {

    e.fileInput = t
},
e
}
return (0, s.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this._isMounted = !0
        }
}, {

key: "componentWillUnmount",
value: function() {

    this._isMounted = !1, this.abort()
}
}, {

key: "upload",
value: function(e, t) {

    var n = this,
    r = this.props;
    if (r.beforeUpload) {

        var a = r.beforeUpload(e, t);
        a  &&  "boolean"  !=  typeof a  &&  a.then ? a.then((function(t) {

            var r = Object.prototype.toString.call(t);
            "[object File]"  ! ==   r  &&  "[object Blob]"  ! ==   r ? n.post(e) : n.post(t)
        })).catch((function(e) {
    })) : !1  ! ==   a  &&  Promise.resolve().then((function() {

    n.post(e)
}))
} else Promise.resolve().then((function() {

n.post(e)
}))
}
}, {

key: "post",
value: function(e) {

    var t = this;
    if (this._isMounted) {

        var n = this.props,
        r = n.onStart,
        a = n.onProgress,
        o = n.transformFile,
        i = void 0   == =  o ? function(e) {

            return e
        } : o;
    new Promise((function(t) {

        var r = n.action;
        return "function"  ==  typeof r  &&  (r = r(e)), t(r)
    })).then((function(o) {

    var l = e.uid,
    c = n.customRequest  ||  y.default;
    Promise.resolve(i(e)).then((function(e) {

        var t = n.data;
        return "function"  ==  typeof t  &&  (t = t(e)), Promise.all([e, t])
    })).catch((function(e) {

    console.error(e)
})).then((function(i) {

var s = (0, u.default)(i, 2),
f = s[0],
d = s[1],
p = {

    action: o,
    filename: n.name,
    data: d,
    file: f,
    headers: n.headers,
    withCredentials: n.withCredentials,
    method: n.method  ||  "post",
    onProgress: a ? function(t) {

        a(t, e)
    } : null,
onSuccess: function(r, a) {

    delete t.reqs[l], n.onSuccess(r, e, a)
},
onError: function(r, a) {

    delete t.reqs[l], n.onError(r, a, e)
}
};
r(e), t.reqs[l] = c(p)
}))
}))
}
}
}, {

key: "reset",
value: function() {

    this.setState({

        uid: (0, m.default)()
    })
}
}, {

key: "abort",
value: function(e) {

    var t = this.reqs;
    if (e) {

        var n = e.uid ? e.uid : e;
        t[n]  &&  t[n].abort  &&  t[n].abort(), delete t[n]
    } else Object.keys(t).forEach((function(e) {

    t[e]  &&  t[e].abort  &&  t[e].abort(), delete t[e]
}))
}
}, {

key: "render",
value: function() {

    var e, t = this.props,
    n = t.component,
    r = t.prefixCls,
    a = t.className,
    u = t.disabled,
    c = t.id,
    s = t.style,
    f = t.multiple,
    d = t.accept,
    y = t.children,
    m = t.directory,
    g = t.openFileDialogOnClick,
    b = t.onMouseEnter,
    w = t.onMouseLeave,
    k = (0, l.default)(t, ["component", "prefixCls", "className", "disabled", "id", "style", "multiple", "accept", "children", "directory", "openFileDialogOnClick", "onMouseEnter", "onMouseLeave"]),
    C = (0, v.default)((e = {
    }, (0, i.default)(e, r, !0), (0, i.default)(e, "".concat(r, "-disabled"), u), (0, i.default)(e, a, a), e)),
E = m ? {

    directory: "directory",
    webkitdirectory: "webkitdirectory"
} : {
},
x = u ? {
} : {

onClick: g ? this.onClick : function() {
},
onKeyDown: g ? this.onKeyDown : function() {
},
onMouseEnter: b,
onMouseLeave: w,
onDrop: this.onFileDrop,
onDragOver: this.onFileDrop,
tabIndex: "0"
};
return p.default.createElement(n, (0, o.default)({
}, x, {

className: C,
role: "button",
style: s
}), p.default.createElement("input", (0, o.default)({
}, (0, h.default)(k, {

aria: !0,
data: !0
}), {

id: c,
type: "file",
ref: this.saveFileInput,
onClick: function(e) {

    return e.stopPropagation()
},
key: this.state.uid,
style: {

    display: "none"
},
accept: d
}, E, {

multiple: f,
onChange: this.onChange
})), y)
}
}]),
n
}(p.Component);
t.default = w
}
