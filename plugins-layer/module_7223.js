/**
 * Module: module_7223
 * Original ID: 7223
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = n(508165);
t.default = [{

        getListenSignal: function(e) {

            return e.transManager.signalUndone
        },
    listen: function(e) {

        var t = e.data;
        if (t.request) {

            var n = t.request.type,
            r = (0, a.getBatchRequestInfo)(t.request),
            o = r.arg,
            s = r.description,
            l = r.group,
            u = {

                type: n,
                description: "撤销操作--".concat(s  ||  "需要添加描述"),
                argInfo: o,
                group: l
            };
        return [(0, i.createLogData)("undo.Design", u)]
    }
}
},
{

    getListenSignal: function(e) {

        return e.transManager.signalRedone
    },
listen: function(e) {

    var t = e.data;
    if (t.request) {

        var n = t.request.type,
        r = (0, a.getBatchRequestInfo)(t.request),
        o = r.arg,
        s = r.description,
        l = r.group,
        u = {

            type: n,
            description: "恢复操作--".concat(s  ||  "需要添加描述"),
            argInfo: o,
            group: l
        };
    return [(0, i.createLogData)("redo.Design", u)]
}
}
}]
}
