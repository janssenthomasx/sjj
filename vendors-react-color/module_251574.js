/**
 * Module: module_251574
 * Original ID: 251574
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(929216)),
l = r(n(447006)),
u = r(n(556071)),
c = r(n(664245)),
s = function(e, t) {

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
f = r(n(44863));

function d() {
}
var p = function(e) {

    (0, u.default)(n, e);
    var t = (0, c.default)(n);

    function n() {

        var e;
        return (0, i.default)(this, n),
        (e = t.apply(this, arguments)).saveUploader = function(t) {

            e.uploader = t
        },
    e
}
return (0, l.default)(n, [{

        key: "abort",
        value: function(e) {

            this.uploader.abort(e)
        }
}, {

key: "render",
value: function() {

    return s.default.createElement(f.default, (0, o.default)({
    }, this.props, {

    ref: this.saveUploader
}))
}
}]),
n
}(s.Component);
p.defaultProps = {

    component: "span",
    prefixCls: "rc-upload",
    data: {
    },
headers: {
},
name: "file",
multipart: !1,
onStart: d,
onError: d,
onSuccess: d,
multiple: !1,
beforeUpload: null,
customRequest: null,
withCredentials: !1,
openFileDialogOnClick: !0
};
t.default = p
}
