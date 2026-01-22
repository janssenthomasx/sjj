/**
 * Module: module_127207
 * Original ID: 127207
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(796219)),
r = i(n(797560)),
o = i(n(751224)),
s = i(n(684190)),
l = i(n(999944)),
u = n(985785);

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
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
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
var p = {

    key: "excellent",
    localName: "network_detect_quality_strong"
},
f = {

    key: "good",
    localName: "network_detect_quality_medium"
},
h = {

    key: "poor",
    localName: "network_detect_quality_poor"
},
g = {

    key: "offLine",
    localName: "network_detect_quality_offline"
};
t.default = function() {

    return (0, l.default)((function e(t) {

        (0, s.default)(this, e), this.app = void 0, this.DetectResType = void 0, this.DetectStatus = void 0, this.ossBuckets = void 0, this.detectResTypeDes = void 0, this.DetectStatus = {
        }, this.ossBuckets = {
    }, this.app = t, this.DetectResType = {

    TOOL: "tool",
    GATEWAY: "gateway"
}, this.detectResTypeDes = {

tool: {

    name: ResourceManager.getString("network_detect_tool_msg"),
    subTitle: ResourceManager.getString("network_detect_tool_msg_subTitle")
},
gateway: {

    name: ResourceManager.getString("network_detect_gateway_msg"),
    subTitle: ResourceManager.getString("network_detect_gateway_msg_subTitle")
}
}
}), [{

    key: "detectNetworkSpeed",
    value: function(e, t, n) {

        var i = this;
        if (e.url.endsWith(".png")  ||  e.url.endsWith(".jpg")) {

            var a = new Image;
            a.src = "".concat(e.url, "?_t=").concat(Date.now());
            var r = Date.now(),
            o = e.name,
            s = this.detectResTypeDes[t].name;
            return HSApp.Logger.mtopApiLogger.push("".concat(n), {

                description: "".concat(o, "网络检测"),
                group: t,
                groupName: s,
                type: n,
                typeName: o
            }, {

            triggerType: u.LogTriggerType.START
        }), new Promise((function(l, c) {

        a.onload = function() {

            var a = Date.now() - r,
            c = {

                type: t,
                name: e.name,
                intensity: i.getNetworkIntensity(a, e.grade),
                grade: e.grade,
                status: "success",
                description: "请求和加载图片成功"
            };
        l(c), HSApp.Logger.mtopApiLogger.push("".concat(n), {

            description: "".concat(o, "网络检测成功"),
            group: t,
            groupName: s,
            type: n,
            typeName: o
        }, {

        triggerType: u.LogTriggerType.END,
        sendNow: !0
    })
}, a.onerror = function() {

var a = Date.now() - r,
l = {

    type: t,
    name: e.name,
    intensity: i.getNetworkIntensity(a, e.grade),
    grade: e.grade,
    status: "onloadImageError",
    description: "请求图片成功，但加载失败"
};
c(l), HSApp.Logger.mtopApiLogger.push("".concat(n), {

    description: "".concat(o, "网络检测失败"),
    group: t,
    groupName: s,
    type: n,
    typeName: o
}, {

triggerType: u.LogTriggerType.END,
sendNow: !0
})
}
}))
}
var l = {

    type: t,
    name: e.name,
    intensity: {

        duration: 0,
        grade: g.key,
        name: "断开"
    },
grade: e.grade,
status: "inCorrectImage",
description: "测试网速的图片格式不对，不是目标文件"
};
return Promise.reject(l)
}
}, {

key: "detectToolNetworkByRes",
value: (t = (0, o.default)(a.default.mark((function e() {

    var t, n, i, o, s, l, c, d, p, f, h, y, v = this,
    m = arguments;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = m.length > 0  &&  void 0  ! ==   m[0]  &&  m[0], this.DetectStatus = {
            }, this.ossBuckets = t ? {
        } : {

        tool: [(0, r.default)({
            }, HSApp.Config.DEPLOY_3D_RES_BUCKET, {

            url: HSApp.Config.NETWORK_CHECK_IMG,
            name: "存储3D工具资源",
            grade: "fp"   == =  HSApp.Config.TENANT ? {

                excellent: 400,
                good: 2e3,
                poor: 4300
            } : {

            excellent: 680,
            good: 1250,
            poor: 3300
        }
})]
}, n = this.detectResTypeDes[this.DetectResType.GATEWAY].name, HSApp.Logger.mtopApiLogger.push("bffApp", {

description: "".concat(n, "网络检测"),
group: this.DetectResType.GATEWAY,
groupName: n
}, {

triggerType: u.LogTriggerType.START
}), i = Date.now(), e.next = 1, NWTK.mtop.NetWork.detect();
case 1:
if (o = e.sent, s = Date.now() - i, l = "fp"   == =  HSApp.Config.TENANT ? {

    excellent: 1400,
    good: 5e3,
    poor: 1e4
} : {

excellent: 1755,
good: 2484,
poor: 5376
}, !(o  &&  o.ret  &&  o.ret[0].includes("SUCCESS"))) {

e.next = 4;
break
}
if (c = {

    bffApp: {

        name: "bff应用",
        intensity: this.getNetworkIntensity(s, l),
        grade: l,
        status: "success",
        description: "请求成功"
    }
}, this.DetectStatus[this.DetectResType.GATEWAY] = Object.assign({
}, this.detectResTypeDes[this.DetectResType.GATEWAY], this.getTypeGrade(c), {

type: this.DetectResType.GATEWAY,
checkLists: c
}), HSApp.Logger.mtopApiLogger.push("bffApp", {

description: "".concat(n, "网络检测"),
group: this.DetectResType.GATEWAY,
groupName: n,
status: "success",
argInfo: c
}, {

triggerType: u.LogTriggerType.END,
sendNow: !0
}), !o.data  ||  !o.data.result) {

e.next = 3;
break
}
for (o.data.result.forEach((function(e) {

    v.DetectResType[e.type.toUpperCase()] = e.type;
    var t = e.buckets;
    v.ossBuckets[e.type] = t.map((function(e) {

        return (0, r.default)({
        }, e.bucket, {

        url: e.ossUrl,
        name: e.name,
        grade: e.grade
    })
})), v.detectResTypeDes[e.type] = {

name: e.name,
subTitle: e.name
}
})), d = [], p = 0, f = Object.values(this.DetectResType); p < f.length; p++) h = f[p], d.push(this.detectCoreResNetwork(h));
return e.next = 2, Promise.allSettled(d);
case 2:
return e.sent.forEach((function(e) {

    if (e.value) {

        var t = Object.values(e.value)[0].type;
        v.DetectStatus[t] = Object.assign({
        }, v.getTypeGrade(e.value), v.detectResTypeDes[t], {

        type: t,
        checkLists: e.value
    })
}
})), HSApp.Logger.mtopApiLogger.push("3D_TOOL_NETWORK_DETECT", {

description: "网络检测-3D核心资源",
argInfo: this.DetectStatus
}, {

sendNow: !0
}), e.abrupt("return", Promise.resolve(Object.assign({
}, this.getNetworkOverview(this.DetectStatus), {

statuses: this.DetectStatus
})));
case 3:
e.next = 5;
break;
case 4:
return y = {

    bffApp: {

        name: "bff应用",
        intensity: {

            grade: g.key,
            gradeName: ResourceManager.getString(g.localName),
            duration: s
        },
    grade: l,
    status: "fail",
    description: "请求失败"
}
}, this.DetectStatus[this.DetectResType.GATEWAY] = Object.assign({
}, this.detectResTypeDes[this.DetectResType.GATEWAY], this.getTypeGrade(y), {

type: this.DetectResType.GATEWAY,
checkLists: y
}), HSApp.Logger.mtopApiLogger.push("bffApp", {

description: "".concat(n, "网络检测失败"),
group: this.DetectResType.GATEWAY,
groupName: n,
status: "fail",
argInfo: y
}, {

triggerType: u.LogTriggerType.END,
sendNow: !0
}), e.abrupt("return", Promise.resolve(Object.assign({
}, this.getNetworkOverview(this.DetectStatus), {

statuses: this.DetectStatus
})));
case 5:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "getNetworkOverview",
value: function(e) {

    var t = Object.values(e);
    return t.every((function(e) {

        return e.grade   == =  p.key
    })) ? {

    grade: p.key,
    gradeName: ResourceManager.getString(p.localName)
} : t.every((function(e) {

return e.grade   == =  f.key
})) ? {

grade: f.key,
gradeName: ResourceManager.getString(f.localName)
} : {

grade: h.key,
gradeName: ResourceManager.getString(h.localName)
}
}
}, {

key: "getTypeGrade",
value: function(e) {

    var t = Object.values(e);
    return t.some((function(e) {

        return e.intensity.grade   == =  p.key
    })) ? {

    grade: p.key,
    gradeName: ResourceManager.getString(p.localName)
} : t.some((function(e) {

return e.intensity.grade   == =  f.key
})) ? {

grade: f.key,
gradeName: ResourceManager.getString(f.localName)
} : {

grade: h.key,
gradeName: ResourceManager.getString(h.localName)
}
}
}, {

key: "getNetworkIntensity",
value: function(e, t) {

    return e  <=  (null  ==  t ? void 0 : t.excellent) ? {

        grade: p.key,
        gradeName: ResourceManager.getString(p.localName),
        duration: e
    } : e > (null  ==  t ? void 0 : t.excellent)  &&  e  <=  (null  ==  t ? void 0 : t.good) ? {

    grade: f.key,
    gradeName: ResourceManager.getString(f.localName),
    duration: e
} : {

grade: h.key,
gradeName: ResourceManager.getString(h.localName),
duration: e
}
}
}, {

key: "detectCoreResNetwork",
value: (e = (0, o.default)(a.default.mark((function e(t) {

    var n, i, r, o, s, l, u, d;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = {
            }, i = this.ossBuckets[t]) {

            e.next = 1;
            break
        }
    return e.abrupt("return", null);
    case 1:
    r = c(i), e.prev = 2, r.s();
    case 3:
    if ((o = r.n()).done) {

        e.next = 6;
        break
    }
return s = o.value, l = Object.keys(s)[0], u = Object.values(s)[0], e.next = 4, this.detectNetworkSpeed(u, t, l);
case 4:
n[l] = e.sent;
case 5:
e.next = 3;
break;
case 6:
e.next = 8;
break;
case 7:
e.prev = 7, d = e.catch(2), r.e(d);
case 8:
return e.prev = 8, r.f(), e.finish(8);
case 9:
return e.abrupt("return", n);
case 10:
case "end":
return e.stop()
}
}), e, this, [
[2, 7, 8, 9]
])
}))), function(t) {

return e.apply(this, arguments)
})
}]);
var e,
t
}()
}
