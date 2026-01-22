/**
 * Module: module_229246
 * Original ID: 229246
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(34197)),
o = r(n(447006)),
i = r(n(929216)),
l = r(n(446170)),
u = r(n(460849)),
c = r(n(816475)),
s = 0,
f = [],
d = "ant-scrolling-effect",
p = new RegExp("".concat(d), "g"),
v = new Map;
t.default = (0, o.default)((function e(t) {

    var n = this;
    (0, i.default)(this, e), (0, l.default)(this, "lockTarget", void 0), (0, l.default)(this, "options", void 0), (0, l.default)(this, "getContainer", (function() {

        var e;
        return null   == =  (e = n.options)  ||  void 0   == =  e ? void 0 : e.container
    })), (0, l.default)(this, "reLock", (function(e) {

    var t = f.find((function(e) {

        return e.target   == =  n.lockTarget
    }));
t  &&  n.unLock(), n.options = e, t  &&  (t.options = e, n.lock())
})), (0, l.default)(this, "lock", (function() {

var e;
if (!f.some((function(e) {

    return e.target   == =  n.lockTarget
})))
if (f.some((function(e) {

    var t, r = e.options;
    return (null  ==  r ? void 0 : r.container)   == =  (null   == =  (t = n.options)  ||  void 0   == =  t ? void 0 : t.container)
}))) f = [].concat((0, a.default)(f), [{

    target: n.lockTarget,
    options: n.options
}]);
else {

    var t = 0,
    r = (null   == =  (e = n.options)  ||  void 0   == =  e ? void 0 : e.container)  ||  document.body;
    (r   == =  document.body  &&  window.innerWidth - document.documentElement.clientWidth > 0  ||  r.scrollHeight > r.clientHeight)  &&  "hidden"  ! ==   getComputedStyle(r).overflow  &&  (t = (0, u.default)());
    var o = r.className;
    if (0   == =  f.filter((function(e) {

        var t, r = e.options;
        return (null  ==  r ? void 0 : r.container)   == =  (null   == =  (t = n.options)  ||  void 0   == =  t ? void 0 : t.container)
    })).length  &&  v.set(r, (0, c.default)({

    width: 0  ! ==   t ? "calc(100% - ".concat(t, "px)") : void 0,
    overflow: "hidden",
    overflowX: "hidden",
    overflowY: "hidden"
}, {

element: r
})), !p.test(o)) {

var i = "".concat(o, " ").concat(d);
r.className = i.trim()
}
f = [].concat((0, a.default)(f), [{

        target: n.lockTarget,
        options: n.options
    }])
}
})), (0, l.default)(this, "unLock", (function() {

var e, t = f.find((function(e) {

    return e.target   == =  n.lockTarget
}));
if (f = f.filter((function(e) {

    return e.target  ! ==   n.lockTarget
})), t  &&  !f.some((function(e) {

var n, r = e.options;
return (null  ==  r ? void 0 : r.container)   == =  (null   == =  (n = t.options)  ||  void 0   == =  n ? void 0 : n.container)
}))) {

var r = (null   == =  (e = n.options)  ||  void 0   == =  e ? void 0 : e.container)  ||  document.body,
a = r.className;
p.test(a)  &&  ((0, c.default)(v.get(r), {

    element: r
}), v.delete(r), r.className = r.className.replace(p, "").trim())
}
})), this.lockTarget = s++, this.options = t
}))
}
