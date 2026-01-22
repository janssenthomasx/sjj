/**
 * Module: module_577215
 * Original ID: 577215
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.computerLogList = void 0;
var i = n(985785);
t.computerLogList = [{

        test: function(e) {

            var t = e.newEnvironmentId,
            n = e.oldEnvironmentId,
            i = HSFPConstants.Environment.Empty;
            return !(!t  ||  t   == =  i  ||  !n  ||  n   == =  i)
        },
    getLogDataList: function(e) {

        var t = e.newEnvironmentId,
        n = e.oldEnvironmentId,
        r = e.env,
        o = e.oldEnv,
        s = [],
        l = r  &&  r.getClickRatioData  &&  r.getClickRatioData(r),
        u = o  &&  o.getClickRatioData  &&  o.getClickRatioData(o);
        if (n) {

            var c = a(n),
            d = "退出".concat(c, "环境");
            s.push({

                name: "".concat(n, ".env"),
                params: {

                    description: d,
                    activeEnvironmentId: n,
                    activeEnvironmentName: c,
                    activeSectionName: "切换环境",
                    activeSection: "switchenv",
                    clicksRatio: u ? {

                        id: "exit-".concat(u.id),
                        name: "退出-".concat(u.name)
                    } : {

                    id: "exit-".concat(n, ".env"),
                    name: d
                }
        },
    sendNow: !0,
    triggerType: "end",
    enableNotes: !0,
    currentTime: Date.now(),
    performanceCurrentTime: (0, i.performanceDateNow)()
})
}
if (t) {

    var p = "进入".concat(a(t), "环境");
    s.push({

        name: "".concat(t, ".env"),
        params: {

            description: p,
            activeSectionName: "切换环境",
            activeSection: "switchenv",
            clicksRatio: l ? {

                id: "enter-".concat(l.id),
                name: "进入-".concat(l.name)
            } : {

            id: "enter-".concat(t, ".env"),
            name: p
        }
},
sendNow: !1,
triggerType: "start",
enableNotes: !0,
endParamsCallback: function() {

    return {

        description: "退出".concat(a(t), "环境")
    }
},
currentTime: Date.now(),
performanceCurrentTime: (0, i.performanceDateNow)()
})
}
return s
}
},
{

    test: function(e) {

        var t = e.newEnvironmentId,
        n = e.oldEnvironmentId,
        i = e.lastEnviroment,
        a = HSFPConstants.Environment.Empty;
        return !(!t  ||  t   == =  a  ||  n  ! ==   a  ||  i.environmentId   == =  a  ||  t   == =  i.environmentId)
    },
getLogDataList: function(e) {

    var t = e.newEnvironmentId,
    n = e.lastEnviroment,
    r = [];
    if (n.environmentId) {

        var o = a(n.environmentId),
        s = "退出".concat(o, "环境");
        r.push({

            name: "".concat(n.environmentId, ".env"),
            params: {

                description: s,
                activeEnvironmentId: n.environmentId,
                activeEnvironmentName: o
            },
        sendNow: !0,
        triggerType: "end",
        enableNotes: !0,
        currentTime: n.currentTime  ||  Date.now(),
        performanceCurrentTime: n.performanceCurrentTime  ||  (0, i.performanceDateNow)()
    })
}
if (t) {

    var l = "进入".concat(a(t), "环境");
    r.push({

        name: "".concat(t, ".env"),
        params: {

            description: l
        },
    sendNow: !1,
    triggerType: "start",
    enableNotes: !0,
    endParamsCallback: function() {

        return {

            description: "退出".concat(a(t), "环境")
        }
},
currentTime: Date.now(),
performanceCurrentTime: (0, i.performanceDateNow)()
})
}
return r
}
}];

function a(e) {

    return HSFPConstants.EnvironmentName[e]  &&  HSFPConstants.EnvironmentName[e].name  ||  e
}
}
