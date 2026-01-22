/**
 * Module: module_208991
 * Original ID: 208991
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.noRemind = function(e) {

    return s(NWTK.mtop.TeachingAbility.noRemind({

        data: e
    }))
},
t.queryArticleByKeyword = function(e) {

    return s(NWTK.mtop.TeachingAbility.queryArticleByKeyword({

        data: l(l({
        }, e), {
    }, {

    magic: (0, i.getMagic)(),
    domain: (0, i.getDomain)(),
    version: (0, i.getVersion)()
})
}))
},
t.queryArticleByLabel = function(e) {

    return s(NWTK.mtop.TeachingAbility.queryArticleByLabel({

        data: l(l({
        }, e), {
    }, {

    magic: (0, i.getMagic)(),
    domain: (0, i.getDomain)(),
    version: (0, i.getVersion)()
})
}))
},
t.queryArticleByPeriod = function(e) {

    return s(NWTK.mtop.TeachingAbility.queryArticleByPeriod({

        data: l(l({
        }, e), {
    }, {

    magic: (0, i.getMagic)(),
    domain: (0, i.getDomain)(),
    version: (0, i.getVersion)()
})
})).then((function(e) {

var t, n;
return null  ==  e  ||  null   == =  (t = e.items)  ||  void 0   == =  t  ||  null   == =  (n = t.forEach)  ||  void 0   == =  n  ||  n.call(t, (function(e) {

    var t, n = void 0;
    if ("string"  ==  typeof e.tag) try {

        n = JSON.parse(e.tag)
    } catch (e) {
}
"NEW"   == =  (null   == =  (t = n)  ||  void 0   == =  t ? void 0 : t.name)  &&  (n = null), e  &&  (e.tag = n)
})), e
}))
},
t.queryFunctionConfig = function(e) {

    return s(NWTK.mtop.TeachingAbility.queryFunctionConfig({

        data: l(l({
        }, e), {
    }, {

    magic: (0, i.getMagic)(),
    domain: (0, i.getDomain)(),
    version: (0, i.getVersion)()
})
}))
},
t.queryLabelList = function() {

    return s(NWTK.mtop.TeachingAbility.queryLabelList({

        data: {

            magic: (0, i.getMagic)(),
            domain: (0, i.getDomain)(),
            version: (0, i.getVersion)()
        }
}))
},
t.queryRemindFunctionList = function(e) {

    return s(NWTK.mtop.TeachingAbility.queryRemindFunctionList({

        data: l(l({
        }, e), {
    }, {

    magic: (0, i.getMagic)(),
    domain: (0, i.getDomain)(),
    version: (0, i.getVersion)()
})
}))
},
t.queryRemindNewUser = function() {

    return s(NWTK.mtop.TeachingAbility.queryRemindNewUser())
};
var a = o(n(797560)),
i = n(495844);

function r(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function l(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? r(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : r(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function s(e) {

    return e.then((function(e) {

        var t, n;
        return e  &&  e.ret  &&  e.ret[0].includes("SUCCESS") ? Promise.resolve(null  ! ==   (t = null  ==  e  ||  null   == =  (n = e.data)  ||  void 0   == =  n ? void 0 : n.result)  &&  void 0  ! ==   t ? t : null  ==  e ? void 0 : e.data) : Promise.reject(e)
    }))
}
}
