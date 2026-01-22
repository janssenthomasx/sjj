/**
 * Module: module_316766
 * Original ID: 316766
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(577215),
a = n(985785);
t.default = [{

        getListenSignal: function(e) {

            return e.environmentManager.signalEnvironmentActivated
        },
    lastEnviroment: {

        environmentId: ""
    },
listen: function(e) {

    var t = this,
    n = e.data  ||  {
    },
r = n.newEnvironmentId,
o = n.oldEnvironmentId,
s = n.env,
l = n.oldEnv;
if (r  ! ==   o) {

    var u,
    c = o;
    if (!c) {

        var d = HSApp.App.getApp().getPendingSuspendedEnvironment();
        c = d  &&  d.id
    }
var p = i.computerLogList.find((function(e) {

    return (0, e.test)({

        newEnvironmentId: r,
        oldEnvironmentId: c,
        lastEnviroment: t.lastEnviroment
    })
}));
return p  &&  (u = p.getLogDataList({

    newEnvironmentId: r,
    oldEnvironmentId: c,
    lastEnviroment: this.lastEnviroment,
    env: s,
    oldEnv: l
})),
this.lastEnviroment = {

    environmentId: o,
    currentTime: Date.now(),
    performanceCurrentTime: (0, a.performanceDateNow)()
},
u
}
}
},
{

    getListenSignal: function(e) {

        return e.environmentManager.signalEnvironmentResumed
    },
listen: function(e) {

    var t = this,
    n = e.data  ||  {
    },
a = n.environmentId,
r = n.oldEnvironmentId,
o = n.env,
s = n.oldEnv;
if (a  ! ==   r) {

    var l,
    u = r,
    c = i.computerLogList.find((function(e) {

        return (0, e.test)({

            newEnvironmentId: a,
            oldEnvironmentId: u,
            lastEnviroment: t.lastEnviroment
        })
}));
return c  &&  (l = c.getLogDataList({

    newEnvironmentId: a,
    oldEnvironmentId: u,
    lastEnviroment: this.lastEnviroment,
    env: o,
    oldEnv: s
})),
l
}
}
}]
}
