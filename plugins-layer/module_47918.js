/**
 * Module: module_47918
 * Original ID: 47918
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(375717),
a = n(579007),
r = n(518193),
o = [{

        getListenSignal: function(e) {

            return e.cmdManager.signalCommandCreated
        },
    listen: function(e) {

        var t,
        n = e.data,
        o = r.HSApp.App.getApp(),
        s = null  ==  n  ||  null   == =  (t = n.cmd)  ||  void 0   == =  t ? void 0 : t.type;
        if (!a.CommandTypes[s]) return [];
        var l = "",
        u = "",
        c = a.CommandTypes[s];
        if (c instanceof Object  &&  null  !=  c  &&  c.getParams) {

            var d = c.getParams(o, n),
            p = d.actionType,
            f = d.description;
            if (d.notUseful) return;
            l = p  ||  "",
            u = f  ||  ""
        }
    return l = l  ||  s,
    u = u  ||  n.cmd.getDescription()  ||  l,
    [{

            actionType: l,
            options: {

                triggerType: i.LogTriggerType.START,
                notSend: !0,
                enableNotes: !1
            },
        params: {

            description: u,
            group: l,
            groupName: u
        }
}]
}
},
{

    getListenSignal: function(e) {

        return e.cmdManager.signalCommandTerminated
    },
listen: function(e) {

    var t,
    n = e.data,
    o = r.HSApp.App.getApp(),
    s = null  ==  n  ||  null   == =  (t = n.cmd)  ||  void 0   == =  t ? void 0 : t.type;
    if (a.CommandTypes[s]) {

        var l = "",
        u = "",
        c = a.CommandTypes[s];
        if (c instanceof Object  &&  null  !=  c  &&  c.getParams) {

            var d = c.getParams(o, n),
            p = d.actionType,
            f = d.description;
            if (d.notUseful) return;
            l = p  ||  "",
            u = f  ||  ""
        }
    return l = l  ||  s,
    u = u  ||  n.cmd.getDescription()  ||  l,
    [{

            actionType: l,
            options: {

                triggerType: i.LogTriggerType.END
            },
        params: {

            description: u,
            status: n.status,
            group: l,
            groupName: u
        }
}]
}
}
}];
t.default = o
}
