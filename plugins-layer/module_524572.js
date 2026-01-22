/**
 * Module: module_524572
 * Original ID: 524572
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(194243)),
r = i(n(797560));

function o(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function s(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? o(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.default = [{

        getListenSignal: function(e) {

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalSaveFailed
        },
    listen: function(e) {

        var t = e.data,
        n = void 0   == =  t ? {
        } : t,
    i = l(n.error),
    a = i.errorStack,
    r = i.errorInfo;
    return [{

            name: "save.error",
            params: {

                description: "保存过程出错",
                group: "customizeError",
                errorStack: a,
                errorInfo: s(s({
                }, r = r  ||  {
            }), {
        }, {

        saveType: n.saveType,
        saveReturnData: JSON.parse(JSON.stringify(n.saveReturnData  ||  null))
    })
}
}]
}
},
{

    getListenSignal: function(e) {

        return e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalAutoSaveFailed
    },
listen: function(e) {

    var t = e.data,
    n = void 0   == =  t ? {
    } : t,
i = l(n.error);
return [{

        name: "autoSave.error",
        params: {

            description: "自动保存过程出错",
            group: "customizeError",
            errorStack: i.errorStack,
            errorInfo: s(s({
            }, i.errorInfo), {
        }, {

        saveReturnData: JSON.parse(JSON.stringify(n.saveReturnData  ||  null))
    })
}
}]
}
}];

function l(e) {

    return e ? e instanceof Error ? {

        errorStack: e
    } : "object"   == =  (0, a.default)(e)  &&  e.originError instanceof Error ? {

    errorStack: e.originError,
    errorInfo: e
} : "string"  ==  typeof e  ||  "number"  ==  typeof e ? {

errorInfo: {

    message: e
}
} : {

errorInfo: e
} : {
}
}
}
