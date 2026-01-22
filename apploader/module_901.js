/**
 * Module: module_901
 * Original ID: 901
 */

function(e, n, t) {

    var o = this  &&  this.__awaiter  ||  function(e, n, t, o) {

        return new(t  ||  (t = Promise))(function(i, r) {

            function a(e) {

                try {

                    l(o.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(o.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var n;
    e.done ? i(e.value) : (n = e.value, n instanceof t ? n : new t(function(e) {

        e(n)
    })).then(a, s)
}
l((o = o.apply(e, n  ||  [])).next())
})
},
i = this  &&  this.__generator  ||  function(e, n) {

    var t,
    o,
    i,
    r,
    a = {

        label: 0,
        sent: function() {

            if (1 & i[0]) throw i[1];
            return i[1]
        },
    trys: [],
    ops: []
};
return r = {

    next: s(0),
    throw: s(1),
    return: s(2)
},
"function"  ==  typeof Symbol  &&  (r[Symbol.iterator] = function() {

    return this
}),
r;

function s(s) {

    return function(l) {

        return function(s) {

            if (t) throw new TypeError("Generator is already executing.");
            for (; r  &&  (r = 0, s[0]  &&  (a = 0)), a;) try {

                if (t = 1, o  &&  (i = 2 & s[0] ? o.return : s[0] ? o.throw  ||  ((i = o.return)  &&  i.call(o), 0) : o.next)  &&  !(i = i.call(o, s[1])).done) return i;
                switch (o = 0, i  &&  (s = [2 & s[0], i.value]), s[0]) {

                    case 0:
                    case 1:
                    i = s;
                    break;
                    case 4:
                    return a.label++,
                    {

                        value: s[1],
                        done: !1
                    };
                case 5:
                a.label++,
                o = s[1],
                s = [0];
                continue;
                case 7:
                s = a.ops.pop(),
                a.trys.pop();
                continue;
                default:
                if (!((i = (i = a.trys).length > 0  &&  i[i.length - 1])  ||  6  ! ==   s[0]  &&  2  ! ==   s[0])) {

                    a = 0;
                    continue
                }
            if (3   == =  s[0]  &&  (!i  ||  s[1] > i[0]  &&  s[1] < i[3])) {

                a.label = s[1];
                break
            }
        if (6   == =  s[0]  &&  a.label < i[1]) {

            a.label = i[1],
            i = s;
            break
        }
    if (i  &&  a.label < i[2]) {

        a.label = i[2],
        a.ops.push(s);
        break
    }
i[2]  &&  a.ops.pop(),
a.trys.pop();
continue
}
s = n.call(e, a)
} catch (e) {

s = [6,
    e],
o = 0
} finally {

t = i = 0
}
if (5 & s[0]) throw s[1];
return {

    value: s[0] ? s[1] : void 0,
    done: !0
}
}([s, l])
}
}
},
r = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
};
Object.defineProperty(n, "__esModule", {

    value: !0
});
var a,
s = t(734),
l = r(t(166));
! function(e) {

    e.Good = "good",
    e.Bad = "bad",
    e.OffLine = "offLine"
}(a  ||  (a = {
}));
var c = function() {

    function e(e) {

        this.grade = "fp"   == =  e ? {

            good: 1200,
            average: 1990,
            poor: 7590
        } : {

        good: 680,
        average: 1250,
        poor: 3300
    },
this.biz = e
}
return e.prototype.detectNetworkSpeed = function(e) {

    var n = this,
    t = new Image;
    t.src = "".concat(e, "?_t=").concat(Date.now());
    var o = Date.now(),
    i = (0, s.getQueryStringsFromUrl)(location.search),
    r = {

        actionType: "".concat(l.default.DEPLOY_3D_RES_BUCKET),
        currentTime: Date.now(),
        logName: "mtopApiLogger",
        traceId: (0, s.getUUID)(),
        customizedInfo: {

            designId: i.assetId,
            description: "打开工具网络检测",
            group: "tool",
            groupName: "工具部署资源"
        },
    userInfo: {

        biz: "homestyler"   == =  this.biz ? "sjj" : this.biz,
        domain: i.env
    }
};
return new Promise(function(e) {

    t.onload = function() {

        var t = Date.now() - o,
        i = {

            intensity: t < n.grade.poor ? a.Good : a.Bad,
            duration: t,
            status: "success",
            grade: n.grade
        };
    e(i), r.customizedInfo.argInfo = i, r.customizedInfo.realDuration = t, (0, s.sendLog)(r)
}, t.onerror = function() {

var t = Date.now() - o,
i = {

    intensity: t < n.grade.poor ? a.Good : a.Bad,
    duration: t,
    status: "fail",
    grade: n.grade
};
e(i), r.customizedInfo.argInfo = i, r.customizedInfo.realDuration = t, (0, s.sendLog)(r)
}
})
},
e.prototype.detectOpenToolNetwork = function(e) {

    return o(this, void 0, void 0, function() {

        return i(this, function(n) {

            switch (n.label) {

                case 0:
                return [4, this.detectNetworkSpeed(e)];
                case 1:
                return [2, n.sent()]
            }
    })
})
},
e.prototype.detectinternalNetwork = function() {

    return o(this, void 0, void 0, function() {

        var e;
        return i(this, function(n) {

            switch (n.label) {

                case 0:
                return [4, Promise.race([new Promise(function(e) {

                            return setTimeout(function() {

                                return e({

                                    status: !1
                                })
                        }, 3e3)
                }), fetch("https://dev.g.alicdn.com/flabfe/foo/0.0.1/a.js", {

                method: "HEAD"
            })])];
case 1:
return (e = n.sent())  &&  200   == =  e.status ? [2, Promise.resolve(["您当前正使用内网访问(非稳定环境), 请勿对外演示、培训等业务", "内网访问中(非稳定环境)"])] : [2, Promise.reject([])]
}
})
})
},
e
}();
n.default = {

    NetworkDetect: c,
    NetworkIntensity: a
}
}
