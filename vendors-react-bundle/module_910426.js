/**
 * Module: module_910426
 * Original ID: 910426
 */

(e, t, r) => {

    "use strict";
    var n = r(283673),
    i = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.uploadToOSS = t.uploadFile = t.makeSign = t.createCancellableUpload = void 0;
var o = n(r(332541)),
a = n(r(751224)),
s = n(r(796219)),
u = r(528656),
c = n(r(587071)),
l = n(r(440521)),
p = n(r(406636)),
f = function(e, t) {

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
}(r(628549)),
d = r(856430);
var h = {

    expireTime: 0,
    signData: null
},
m = t.makeSign = function() {

    var e = (0, a.default)(s.default.mark((function e() {

        var t, r, n, i, o, a, u, l, f, m, _, y, b, g;
        return s.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (e.prev = 0, t = h.expireTime, r = h.signData, !(Date.now() - t < 27e4  &&  r)) {

                    e.next = 1;
                    break
                }
            return e.abrupt("return", r);
            case 1:
            return e.next = 2, (0, d.getGlobalOssSign)();
            case 2:
            if ("SUCCESS"  ! ==   (null  ==  (n = e.sent) ? void 0 : n.code)  ||  null  ==  n  ||  !n.result) {

                e.next = 3;
                break
            }
        return i = null  ==  n ? void 0 : n.result, o = i.accessId, a = void 0   == =  o ? "" : o, u = i.policy, l = void 0   == =  u ? "" : u, f = i.signature, m = void 0   == =  f ? "" : f, _ = i.dir, y = i.endpoint, b = i.callback, g = {

            OSSAccessKeyId: a,
            policy: l,
            signature: m,
            dir: _,
            endpoint: y
        }, b  &&  (g.callback = b), Object.assign(h, {

        expireTime: Date.now(),
        signData: g
    }), e.abrupt("return", g);
case 3:
e.next = 5;
break;
case 4:
e.prev = 4, e.catch(0), p.default.error(c.default.t("errMsg_network")  ||  "网络异常，请稍后重试");
case 5:
case "end":
return e.stop()
}
}), e, null, [
[0, 4]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(),
_ = function(e, t, r) {

    void 0   == =  r  &&  (r = "");
    var n = "",
    i = "",
    o = e.type;
    n = e instanceof File  &&  null  !=  e  &&  e.name ? e.name.replace(/.+(\..+)$/, (function(e, t) {

        return t
    })) : "." + o.split("/").pop();
var a = l.default.ossBucketPath,
s = t.dir ? t.dir : a + "/" + (0, u.v4)(),
c = t.dir ? (0, u.v4)() + "." : "";
return i = c ? s + "/" + c.replace(".", "") + n.toLowerCase().replace("jpeg", "jpg") : "" + s + n.toLowerCase().replace("jpeg", "jpg"),
/^(https:\/\/|http:\/\/|\/\/)+(\s\S)*/g.test(i)  &&  i.replace(/(.+)?\?.+/g, (function(e, t) {

    return t
})),
{

    key: i,
    imageUrl: r ? "" + l.default.ossCdn + i + "?x-oss-process=image/resize, w_" + r : "" + l.default.ossCdn + i,
    fileSuffix: n,
    uploadFile: e
}
},
y = t.uploadToOSS = function() {

    var e = (0, a.default)(s.default.mark((function e(t, r, n, i) {

        var a, u, d, h, m, y, b, g;
        return s.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (void 0   == =  n  &&  (n = !1), u = _(t, r), d = {

                    uid: null  ==  u ? void 0 : u.key,
                    name: null  ==  u  ||  null   == =  (a = u.uploadFile)  ||  void 0   == =  a ? void 0 : a.name,
                    url: u.imageUrl
                }, null  !=  u  &&  u.fileSuffix) {

                e.next = 1;
                break
            }
        return p.default.error(c.default.t("no.exten.re-upload")  ||  "未获取到文件后缀，请重新上传"), e.abrupt("return", (0, o.default)({
        }, d, {

        status: "error"
    }));
case 1:
return e.prev = 1, h = (0, o.default)({
}, r, {

key: null  ==  u ? void 0 : u.key,
file: null  ==  u ? void 0 : u.uploadFile,
success_action_status: "200"
}), m = new FormData, Object.entries(h).forEach((function(e) {

var t = e[0],
r = e[1];
m.append(t, r)
})), y = {

url: (null  ==  r ? void 0 : r.endpoint)  ||  l.default.ossHost,
method: "post",
data: m,
headers: {

    "Content-Type": "multipart/form-data",
    "x-oss-object-acl": n ? "private" : "default"
},
signal: null  ==  i ? void 0 : i.signal
}, e.next = 2, (0, f.default)(y);
case 2:
if (b = e.sent, 200  ! ==   b.status) {

    e.next = 3;
    break
}
return e.abrupt("return", (0, o.default)({
}, d, {

status: "done"
}));
case 3:
case 6:
return e.abrupt("return", (0, o.default)({
}, d, {

status: "error"
}));
case 4:
e.next = 7;
break;
case 5:
if (e.prev = 5, g = e.catch(1), !axios.isCancel(g)) {

    e.next = 6;
    break
}
return e.abrupt("return", (0, o.default)({
}, d, {

status: "cancelled"
}));
case 7:
case "end":
return e.stop()
}
}), e, null, [
[1, 5]
])
})));
return function(t, r, n, i) {

    return e.apply(this, arguments)
}
}(),
b = t.uploadFile = function() {

    var e = (0, a.default)(s.default.mark((function e(t, r, n) {

        var i, o;
        return s.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return void 0   == =  r  &&  (r = !1), e.next = 1, m();
                case 1:
                if (!(i = e.sent)) {

                    e.next = 3;
                    break
                }
            return e.next = 2, y(t, i, r, n);
            case 2:
            o = e.sent, e.next = 4;
            break;
            case 3:
            o = void 0;
            case 4:
            return e.abrupt("return", o);
            case 5:
            case "end":
            return e.stop()
        }
}), e)
})));
return function(t, r, n) {

    return e.apply(this, arguments)
}
}();
t.createCancellableUpload = function() {

    var e = (0, f.createAbortController)();
    return {

        upload: function(t, r) {

            return void 0   == =  r  &&  (r = !1),
            b(t, r, e)
        },
    cancel: function() {

        return e.abort()
    }
}
}
}
